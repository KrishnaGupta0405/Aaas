import { useState } from 'react';
import { executionAPI } from '../lib/api';

export function useAgentExecution(agentId) {
    const [status, setStatus] = useState('idle');
    const [logs, setLogs] = useState([]);
    const [output, setOutput] = useState(null);
    const [error, setError] = useState(null);

    const addLog = (message) => {
        const timestamp = new Date().toLocaleTimeString();
        setLogs(prev => [...prev, { timestamp, message }]);
    };

    const execute = async (inputs) => {
        setStatus('running');
        setLogs([]);
        setOutput(null);
        setError(null);

        try {
            addLog('Starting execution...');
            addLog('Validating inputs...');

            const result = await executionAPI.execute(agentId, inputs);

            addLog('Processing complete');
            addLog(`Execution time: ${result.duration}ms`);

            setOutput(result.output);
            setStatus('complete');
        } catch (err) {
            addLog(`Error: ${err.message}`);
            setError(err.message);
            setStatus('failed');
        }
    };

    const reset = () => {
        setStatus('idle');
        setLogs([]);
        setOutput(null);
        setError(null);
    };

    return {
        execute,
        reset,
        status,
        logs,
        output,
        error,
        isRunning: status === 'running',
        isComplete: status === 'complete',
        isFailed: status === 'failed',
    };
}

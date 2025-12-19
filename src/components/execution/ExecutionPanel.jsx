import { useState } from 'react';
import { useAgentExecution } from '../../hooks/useAgentExecution';
import InputForm from './InputForm';
import LogViewer from './LogViewer';
import OutputViewer from './OutputViewer';

export default function ExecutionPanel({ agent }) {
    const { execute, reset, status, logs, output, error, isRunning } = useAgentExecution(agent.id);
    const [inputs, setInputs] = useState({});

    const handleRun = async () => {
        await execute(inputs);
    };

    return (
        <div className="glass rounded-2xl border border-dark-200 dark:border-dark-700 overflow-hidden">
            {/* Header */}
            <div className="bg-dark-50 dark:bg-dark-800 px-6 py-4 border-b border-dark-200 dark:border-dark-700">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="font-display font-bold text-xl flex items-center gap-2">
                            <span className="text-2xl">{agent.icon}</span>
                            {agent.name}
                        </h2>
                        <p className="text-sm text-dark-600 dark:text-dark-400 mt-1">
                            Execute agent with custom inputs
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={reset} className="btn-secondary text-sm py-2 px-4">
                            Reset
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-6">
                {/* Input Form */}
                <div className="mb-6">
                    <h3 className="font-semibold mb-3">Input Configuration</h3>
                    <InputForm
                        schema={agent.inputSchema}
                        values={inputs}
                        onChange={setInputs}
                    />
                </div>

                {/* Run Button */}
                <button
                    onClick={handleRun}
                    disabled={isRunning}
                    className="btn-primary w-full mb-6 disabled:opacity-50"
                >
                    {isRunning ? '⏳ Running...' : '🚀 Run Agent'}
                </button>

                {/* Logs */}
                {logs.length > 0 && (
                    <div className="mb-6">
                        <h3 className="font-semibold mb-3">Execution Logs</h3>
                        <LogViewer logs={logs} />
                    </div>
                )}

                {/* Output */}
                {output && (
                    <div>
                        <h3 className="font-semibold mb-3">Output</h3>
                        <OutputViewer output={output} />
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                        <p className="text-red-600 dark:text-red-400">Error: {error}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

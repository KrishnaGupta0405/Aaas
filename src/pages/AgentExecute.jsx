import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { agentsAPI } from '../lib/api';
import { useAgentExecution } from '../hooks/useAgentExecution';
import ExecutionPanel from '../components/execution/ExecutionPanel';

export default function AgentExecute() {
    const { id } = useParams();
    const [agent, setAgent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAgent();
    }, [id]);

    const fetchAgent = async () => {
        try {
            const data = await agentsAPI.getById(id);
            setAgent(data);
        } catch (error) {
            console.error('Failed to fetch agent:', error);
        }
        setLoading(false);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    if (!agent) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Agent not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900">
            <div className="container-custom py-8">
                <ExecutionPanel agent={agent} />
            </div>
        </div>
    );
}

import { Link } from 'react-router-dom';

export default function AgentCard({ agent }) {
    return (
        <Link to={`/agent/${agent.id}`}>
            <div className="glass rounded-2xl p-6 border border-dark-200 dark:border-dark-700 card-hover h-full">
                <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{agent.icon}</div>
                    <div className="flex items-center gap-1 text-sm">
                        <span className="text-yellow-500">⭐</span>
                        <span className="font-medium">{agent.rating}</span>
                    </div>
                </div>

                <h3 className="font-display font-bold text-xl mb-2">{agent.name}</h3>
                <p className="text-dark-600 dark:text-dark-400 text-sm mb-4 line-clamp-2">
                    {agent.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                    <span className="text-xs bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 px-3 py-1 rounded-full">
                        {agent.category}
                    </span>
                    <span className="text-xs text-dark-500">
                        {agent.runs.toLocaleString()} runs
                    </span>
                </div>

                <div className="flex items-center justify-between border-t border-dark-200 dark:border-dark-700 pt-4">
                    <div>
                        {agent.price === 0 ? (
                            <span className="font-bold text-green-600">Free</span>
                        ) : (
                            <span className="font-bold text-xl">${agent.price}</span>
                        )}
                    </div>
                    <button className="btn-primary text-sm py-2 px-4">
                        Try Now
                    </button>
                </div>
            </div>
        </Link>
    );
}

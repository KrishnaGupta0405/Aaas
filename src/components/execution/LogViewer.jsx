import { useEffect, useRef } from 'react';

export default function LogViewer({ logs }) {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className="bg-dark-900 text-green-400 rounded-xl p-4 font-mono text-sm max-h-64 overflow-y-auto">
            {logs.map((log, index) => (
                <div key={index} className="mb-1">
                    <span className="text-dark-500">[{log.timestamp}]</span>{' '}
                    <span>{log.message}</span>
                </div>
            ))}
            <div ref={bottomRef} />
        </div>
    );
}

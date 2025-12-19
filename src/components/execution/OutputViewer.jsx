export default function OutputViewer({ output }) {
    return (
        <div className="bg-dark-50 dark:bg-dark-800 rounded-xl p-4 border border-dark-200 dark:border-dark-700">
            <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-green-600 flex items-center gap-2">
                    <span>✓</span> Success
                </span>
                <button
                    onClick={() => navigator.clipboard.writeText(JSON.stringify(output, null, 2))}
                    className="text-sm text-brand-600 hover:text-brand-700"
                >
                    Copy
                </button>
            </div>
            <pre className="text-sm overflow-auto max-h-96 text-dark-900 dark:text-dark-100">
                {JSON.stringify(output, null, 2)}
            </pre>
        </div>
    );
}

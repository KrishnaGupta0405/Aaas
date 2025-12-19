export default function InputForm({ schema, values, onChange }) {
    const handleChange = (key, value) => {
        onChange({ ...values, [key]: value });
    };

    const renderField = (key, fieldSchema) => {
        const value = values[key] || '';

        switch (fieldSchema.type) {
            case 'string':
                if (fieldSchema.format === 'textarea') {
                    return (
                        <textarea
                            value={value}
                            onChange={(e) => handleChange(key, e.target.value)}
                            className="input-field min-h-32 resize-none"
                            placeholder={fieldSchema.description}
                        />
                    );
                }
                return (
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => handleChange(key, e.target.value)}
                        className="input-field"
                        placeholder={fieldSchema.description}
                    />
                );

            case 'number':
                return (
                    <input
                        type="number"
                        value={value}
                        onChange={(e) => handleChange(key, parseFloat(e.target.value))}
                        className="input-field"
                        placeholder={fieldSchema.description}
                    />
                );

            case 'boolean':
                return (
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={value}
                            onChange={(e) => handleChange(key, e.target.checked)}
                            className="w-5 h-5 rounded border-dark-300 text-brand-600 focus:ring-brand-500"
                        />
                        <span>{fieldSchema.description || key}</span>
                    </label>
                );

            default:
                return (
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => handleChange(key, e.target.value)}
                        className="input-field"
                    />
                );
        }
    };

    return (
        <div className="space-y-4">
            {schema?.properties && Object.entries(schema.properties).map(([key, fieldSchema]) => (
                <div key={key}>
                    <label className="block font-medium text-sm mb-2">
                        {fieldSchema.title || key}
                        {schema.required?.includes(key) && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {renderField(key, fieldSchema)}
                </div>
            ))}
        </div>
    );
}

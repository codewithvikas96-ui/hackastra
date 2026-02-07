export default function Input({
    label,
    error,
    className = '',
    ...props
}) {
    return (
        <div className="mb-4">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
                    {label}
                </label>
            )}
            <input
                className={`
                    w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400
                    transition-all duration-200 ease-in-out
                    focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:outline-none
                    disabled:opacity-50 disabled:cursor-not-allowed
                    hover:border-gray-300
                    ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : ''}
                    ${className}
                `}
                {...props}
            />
            {error && (
                <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1 ml-1 animate-in fade-in slide-in-from-top-1">
                    <span className="w-1 h-1 rounded-full bg-red-600"></span>
                    {error}
                </p>
            )}
        </div>
    );
}

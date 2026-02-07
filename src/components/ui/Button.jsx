export default function Button({
    children,
    variant = 'primary',
    size = 'lg',
    className = '',
    ...props
}) {
    const baseClasses = 'btn';
    const variantClasses = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
    const sizeClasses = size === 'lg' ? 'btn-lg' : 'btn-md';

    return (
        <button
            className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

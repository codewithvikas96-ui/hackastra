export default function Skeleton({ className = '', variant = 'default' }) {
    const variants = {
        default: 'h-4 w-full',
        title: 'h-8 w-3/4',
        text: 'h-4 w-full',
        circle: 'h-12 w-12 rounded-full',
        card: 'h-48 w-full',
    };

    return (
        <div className={`animate-pulse bg-gray-200 rounded ${variants[variant]} ${className}`} />
    );
}

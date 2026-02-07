export default function ProgressBar({ value, max = 100, className = '' }) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={`progress-bar ${className}`}>
            <div
                className="progress-fill"
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
}

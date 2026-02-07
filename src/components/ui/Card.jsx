export default function Card({ children, className = '', hover = true }) {
    return (
        <div className={`card ${className}`}>
            {children}
        </div>
    );
}

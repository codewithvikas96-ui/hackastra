export default function FeatureCard({ icon, title, description }) {
    return (
        <div className="card p-6">
            <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                <div className="text-primary-600">
                    {icon}
                </div>
            </div>
            <h3 className="heading-md mb-2">{title}</h3>
            <p className="text-muted">{description}</p>
        </div>
    );
}

export default function SectionWrapper({
    children,
    className = '',
    background = 'white'
}) {
    const bgClasses = {
        white: 'bg-white',
        gray: 'bg-gray-50',
        gradient: 'bg-gradient-to-b from-gray-50 to-white',
    };

    return (
        <section className={`section-padding ${bgClasses[background]} ${className}`}>
            <div className="container-main">
                {children}
            </div>
        </section>
    );
}

import SectionWrapper from '../ui/SectionWrapper';

const steps = [
    {
        number: '01',
        title: 'Create Your Profile',
        description: 'Sign up and tell us about your learning goals and interests.',
    },
    {
        number: '02',
        title: 'Get Personalized Path',
        description: 'Our AI creates a customized learning journey just for you.',
    },
    {
        number: '03',
        title: 'Learn & Grow',
        description: 'Complete lessons, take quizzes, and track your progress.',
    },
];

export default function HowItWorks() {
    return (
        <SectionWrapper background="gray">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="heading-lg mb-4">How it works</h2>
                <p className="text-body">
                    Get started in three simple steps and begin your learning journey today.
                </p>
            </div>

            {/* Steps */}
            <div className="grid md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <div key={index} className="card p-8 text-center relative">
                        {/* Step Number */}
                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-primary-600 font-bold">{step.number}</span>
                        </div>

                        {/* Content */}
                        <h3 className="heading-md mb-2">{step.title}</h3>
                        <p className="text-muted">{step.description}</p>

                        {/* Connector Line */}
                        {index < steps.length - 1 && (
                            <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gray-200 -translate-y-1/2"></div>
                        )}
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
}

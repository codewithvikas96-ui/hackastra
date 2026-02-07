import SectionWrapper from '../ui/SectionWrapper';

const benefits = {
    students: [
        'Learn at your own pace with flexible scheduling',
        'Access comprehensive course materials 24/7',
        'Real-time progress tracking and analytics',
        'Personalized learning paths based on your goals',
    ],
    mentors: [
        'Powerful tools to create and manage courses',
        'Analytics to track student performance',
        'Flexible scheduling and session management',
        'Competitive compensation and growth opportunities',
    ],
};

export default function Benefits() {
    return (
        <SectionWrapper background="white">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="heading-lg mb-4">Built for everyone</h2>
                <p className="text-body">
                    Whether you're learning or teaching, we've got you covered.
                </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid md:grid-cols-2 gap-8">
                {/* Students */}
                <div className="card p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                        </div>
                        <h3 className="heading-md">For Students</h3>
                    </div>
                    <ul className="space-y-3">
                        {benefits.students.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-gray-600">{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Mentors */}
                <div className="card p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h3 className="heading-md">For Mentors</h3>
                    </div>
                    <ul className="space-y-3">
                        {benefits.mentors.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-gray-600">{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </SectionWrapper>
    );
}

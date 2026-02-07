import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="container-main">
                {/* Hero Content */}
                <div className="max-w-3xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-6">
                        <span className="w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                        Trusted by 10,000+ learners worldwide
                    </div>

                    {/* Heading */}
                    <h1 className="heading-xl mb-6">
                        Master new skills with{' '}
                        <span className="text-primary-600">personalized learning</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-body text-lg mb-8 max-w-2xl mx-auto">
                        Experience adaptive education powered by AI. Learn at your own pace with expert-curated courses and real-time progress tracking.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link to="/signup" className="btn btn-primary btn-lg">
                            Get Started Free
                        </Link>
                        <Link to="/features" className="btn btn-secondary btn-lg">
                            Explore Features
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">10K+</div>
                            <div className="text-sm text-gray-500">Active Learners</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">500+</div>
                            <div className="text-sm text-gray-500">Expert Mentors</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">95%</div>
                            <div className="text-sm text-gray-500">Completion Rate</div>
                        </div>
                    </div>
                </div>

                {/* Hero Image Placeholder */}
                <div className="mt-16 max-w-4xl mx-auto">
                    <div className="bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl p-8 shadow-card">
                        <div className="bg-white rounded-xl shadow-card overflow-hidden">
                            <div className="relative pb-[56.25%] h-0">
                                <iframe
                                    className="absolute top-0 left-0 w-full h-full"
                                    src="https://www.youtube.com/embed/SqcY0GlETPk?rel=0&modestbranding=1"
                                    title="React in 100 Seconds"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

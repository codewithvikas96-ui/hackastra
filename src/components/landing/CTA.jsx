import { Link } from 'react-router-dom';

export default function CTA() {
    return (
        <section className="py-20 bg-primary-600">
            <div className="container-main">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Ready to start your learning journey?
                    </h2>
                    <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
                        Join thousands of learners who are already transforming their careers with our platform.
                    </p>
                    <Link
                        to="/signup"
                        className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary-600 font-medium rounded-button hover:bg-gray-50 transition-colors shadow-button"
                    >
                        Get Started Free
                    </Link>
                </div>
            </div>
        </section>
    );
}

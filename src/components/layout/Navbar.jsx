import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
            <div className="container-main">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">E</span>
                        </div>
                        <span className="font-semibold text-gray-900">EdTech</span>
                    </Link>

                    {/* Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Home</Link>
                        <Link to="/features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</Link>
                        <Link to="/pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</Link>
                        <Link to="/about" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">About</Link>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
                            Sign in
                        </Link>
                        <Link
                            to="/signup"
                            className="btn btn-primary btn-md"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

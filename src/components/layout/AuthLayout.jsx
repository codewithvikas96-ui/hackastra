import { Link } from 'react-router-dom';

export default function AuthLayout({ children, title, subtitle, isLogin = true }) {
    return (
        <div className="min-h-screen flex bg-white">
            {/* Left Side - Hero/Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-50 via-white to-purple-100 relative flex-col justify-center px-16 text-gray-900 overflow-hidden">
                {/* Background Patterns */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_-20%,_rgba(147,51,234,0.1),_transparent)] pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_120%,_rgba(124,58,237,0.1),_transparent)] pointer-events-none"></div>

                <div className="relative z-10 max-w-lg">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-8 text-primary-600 border border-purple-100">
                        <span className="text-2xl font-bold">E</span>
                    </div>

                    <h1 className="text-4xl font-bold mb-6 leading-tight text-gray-900">
                        {title}
                    </h1>
                    <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                        {subtitle}
                    </p>

                    {/* Feature Image / Interactive Element Placeholder */}
                    <div className="rounded-2xl bg-gray-900 p-2 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500 border border-gray-800">
                        <div className="rounded-xl overflow-hidden bg-gray-800 aspect-video relative">
                            <img
                                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
                                alt="Dashboard Preview"
                                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24 bg-white relative">
                {/* Mobile Logo */}
                <div className="lg:hidden absolute top-8 left-8">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
                        <span className="font-bold text-gray-900">EduLearn</span>
                    </Link>
                </div>

                <div className="mx-auto w-full max-w-sm lg:w-96">
                    {children}
                </div>
            </div>
        </div>
    );
}

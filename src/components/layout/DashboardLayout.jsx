import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function DashboardLayout({ children }) {
    const { user, signOut } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            {/* Top Navigation */}
            <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-8">
                            <Link to="/dashboard" className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">E</span>
                                </div>
                                <span className="font-semibold text-gray-900">EdTech</span>
                            </Link>

                            {/* Desktop Nav */}
                            <nav className="hidden md:flex items-center gap-1">
                                <Link
                                    to="/dashboard"
                                    className="px-3 py-2 text-sm font-medium text-gray-900 bg-gray-50 rounded-md"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    to="/courses"
                                    className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-all"
                                >
                                    My Courses
                                </Link>
                                <Link
                                    to="/analytics"
                                    className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-all"
                                >
                                    Analytics
                                </Link>
                            </nav>
                        </div>

                        {/* User Actions */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3">
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-medium text-gray-900">
                                        {user?.user_metadata?.full_name || 'Student'}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate max-w-[150px]">
                                        {user?.email}
                                    </p>
                                </div>
                                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-medium text-sm">
                                    {user?.user_metadata?.full_name?.[0]?.toUpperCase() || 'S'}
                                </div>
                            </div>

                            <div className="h-4 w-px bg-gray-200 hidden sm:block"></div>

                            <button
                                onClick={signOut}
                                className="text-sm text-gray-500 hover:text-gray-900 font-medium transition-colors"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}

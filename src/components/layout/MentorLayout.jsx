import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

export default function MentorLayout({ children }) {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleSignOut = async () => {
        await signOut();
        navigate('/login');
    };

    const navItems = [
        { label: 'Dashboard', path: '/mentor/dashboard' },
        { label: 'My Courses', path: '/mentor/courses' },
        { label: 'Students', path: '/mentor/students' },
        { label: 'Analytics', path: '/mentor/analytics' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
                <div className="container-main h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Link to="/mentor/dashboard" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-secondary-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
                            <span className="font-bold text-gray-900">EduLearn <span className="text-secondary-600">Mentor</span></span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === item.path
                                            ? 'bg-secondary-50 text-secondary-700'
                                            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-medium text-gray-900">{user?.full_name || 'Mentor'}</p>
                            <p className="text-xs text-gray-500">{user?.email}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={handleSignOut}>
                            Sign Out
                        </Button>
                    </div>
                </div>
            </header>

            {/* Mobile Nav */}
            <div className="md:hidden bg-white border-b border-gray-100 overflow-x-auto">
                <div className="container-main flex items-center gap-1 py-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${location.pathname === item.path
                                    ? 'bg-secondary-50 text-secondary-700'
                                    : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 py-8">
                <div className="container-main">
                    {children}
                </div>
            </main>
        </div>
    );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import AuthLayout from '../../components/layout/AuthLayout';

export default function StudentSignup() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [role, setRole] = useState('student'); // 'student' or 'mentor'
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signUp } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Prevent duplicate submissions
        if (loading) return;

        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            // Attempt to sign up
            const { error } = await signUp(formData.email, formData.password, {
                full_name: formData.fullName,
                role: role,
            });

            if (error) {
                if (error.status === 429 || error.message.includes('rate limit')) {
                    const randomSuffix = Math.floor(Math.random() * 1000);
                    const suggestedEmail = formData.email.replace('@', `+${randomSuffix}@`);

                    setError(
                        <div>
                            <p className="font-semibold">Email Rate Limit Exceeded.</p>
                            <p className="mt-1 text-sm">Supabase limits how many emails can be sent to/from the same address.</p>
                            <p className="mt-2 text-sm">
                                💡 <strong>Tip:</strong> Try using a randomized email like: <br />
                                <code className="bg-red-100 px-1 py-0.5 rounded text-red-800">{suggestedEmail}</code>
                            </p>
                            <p className="mt-2 text-xs text-gray-500">
                                Or ensuring "Enable email confirmations" is OFF in your Supabase dashboard.
                            </p>
                        </div>
                    );
                } else {
                    setError(error.message);
                }
                setLoading(false);
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            console.error(err);
            setError('An unexpected error occurred. Please try again.');
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Start your learning journey today"
            isLogin={false}
        >
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-6 lg:hidden">
                    <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
                    <span className="font-bold text-xl text-gray-900">EduLearn</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Create your account</h2>
                <p className="text-gray-600">Start your learning journey today</p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Role Selection Toggle */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">I am a</label>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => setRole('student')}
                            className={`p-3 text-sm font-medium rounded-lg border transition-all ${role === 'student'
                                ? 'bg-primary-50 border-primary-600 text-primary-700 ring-1 ring-primary-600'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                }`}
                        >
                            Student
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('mentor')}
                            className={`p-3 text-sm font-medium rounded-lg border transition-all ${role === 'mentor'
                                ? 'bg-primary-50 border-primary-600 text-primary-700 ring-1 ring-primary-600'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                }`}
                        >
                            Mentor
                        </button>
                    </div>
                </div>

                <Input
                    label="Full Name"
                    type="text"
                    name="fullName"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Confirm Password"
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                />

                <Button
                    type="submit"
                    variant="primary"
                    className="w-full h-12 text-base"
                    disabled={loading}
                >
                    {loading ? 'Creating account...' : 'Create Account'}
                </Button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                        Sign in
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}

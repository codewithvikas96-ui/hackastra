import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import SummaryCard from '../../components/dashboard/SummaryCard';
import CourseCard from '../../components/dashboard/CourseCard';
import Skeleton from '../../components/ui/Skeleton';

// Mock data - will be replaced with Supabase data
const mockCourses = [
    {
        id: 1,
        title: 'Introduction to Web Development',
        description: 'Learn the fundamentals of HTML, CSS, and modern JavaScript development from scratch.',
        difficulty: 'Beginner',
        progress: 65,
        lessonsCompleted: 13,
        totalLessons: 20,
    },
    {
        id: 2,
        title: 'React Fundamentals',
        description: 'Master React hooks, components, and state management for building interactive UIs.',
        difficulty: 'Intermediate',
        progress: 40,
        lessonsCompleted: 8,
        totalLessons: 20,
    },
    {
        id: 3,
        title: 'Database Design Patterns',
        description: 'Understand relational databases, SQL normalization, and efficient schema design.',
        difficulty: 'Intermediate',
        progress: 0,
        lessonsCompleted: 0,
        totalLessons: 15,
    },
];

const mockRecommendations = [
    {
        id: 4,
        title: 'Advanced JavaScript Patterns',
        description: 'Deep dive into asynchronous programming, closures, and ES6+ features.',
        difficulty: 'Advanced',
    },
    {
        id: 5,
        title: 'UI/UX Design Principles',
        description: 'Create beautiful, accessible, and user-friendly interfaces.',
        difficulty: 'Beginner',
    },
];

export default function StudentDashboard() {
    const [loading, setLoading] = useState(true);
    const [courses, setCourses] = useState([]);
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        // Simulate data loading
        setTimeout(() => {
            setCourses(mockCourses);
            setRecommendations(mockRecommendations);
            setLoading(false);
        }, 1000);
    }, []);

    const totalCourses = courses.length;
    const averageProgress = courses.length > 0
        ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
        : 0;
    const completedLessons = courses.reduce((sum, c) => sum + c.lessonsCompleted, 0);

    return (
        <DashboardLayout>
            <div className="space-y-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-500 mt-1">Welcome back! Here's your learning overview.</p>
                    </div>
                    <button className="btn btn-primary btn-md">
                        Browse Catalog
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {loading ? (
                        <>
                            <Skeleton variant="card" className="h-32" />
                            <Skeleton variant="card" className="h-32" />
                            <Skeleton variant="card" className="h-32" />
                        </>
                    ) : (
                        <>
                            <SummaryCard
                                title="Active Courses"
                                value={totalCourses}
                                subtitle="In progress"
                                icon="📚"
                            />
                            <SummaryCard
                                title="Average Progress"
                                value={`${averageProgress}%`}
                                subtitle="Across all courses"
                                icon="📈"
                            />
                            <SummaryCard
                                title="Total Lessons"
                                value={completedLessons}
                                subtitle="Completed"
                                icon="✅"
                            />
                        </>
                    )}
                </div>

                {/* Active Courses */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-900">Continue Learning</h2>
                        <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</a>
                    </div>

                    {loading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <Skeleton variant="card" className="h-64" />
                            <Skeleton variant="card" className="h-64" />
                            <Skeleton variant="card" className="h-64" />
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    )}
                </section>

                {/* Recommendations */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-900">Recommended for You</h2>
                    </div>

                    {loading ? (
                        <div className="grid md:grid-cols-2 gap-6">
                            <Skeleton variant="card" />
                            <Skeleton variant="card" />
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-6">
                            {recommendations.map((course) => (
                                <div key={course.id} className="card p-6 border border-gray-100 hover:shadow-md transition-shadow flex items-center justify-between">
                                    <div className="max-w-[70%]">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-50 text-primary-700">Recommended</span>
                                            <span className="text-xs text-gray-400">•</span>
                                            <span className="text-xs text-gray-500">{course.difficulty}</span>
                                        </div>
                                        <h3 className="font-semibold text-gray-900 mb-1">{course.title}</h3>
                                        <p className="text-sm text-gray-500 line-clamp-1">{course.description}</p>
                                    </div>
                                    <button className="btn btn-secondary btn-md text-sm whitespace-nowrap">
                                        View Details
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </DashboardLayout>
    );
}

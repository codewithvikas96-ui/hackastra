import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import VideoPlayer from '../../components/course/VideoPlayer';
import Button from '../../components/ui/Button';

// Mock data - replace with Supabase fetch
const courseData = {
    1: {
        id: 1,
        title: 'Introduction to Web Development',
        description: 'Learn the fundamentals of HTML, CSS, and modern JavaScript development from scratch.',
        lessons: [
            { id: 101, title: 'HTML Basics', videoId: 'qz0aGYrrlhU', duration: '10:05', completed: true },
            { id: 102, title: 'CSS Fundamentals', videoId: '1PnVor36_40', duration: '15:30', completed: true },
            { id: 103, title: 'JavaScript Variables', videoId: 'W6NZfCO5SIk', duration: '12:45', completed: false },
            { id: 104, title: 'DOM Manipulation', videoId: '5fb2aPlgoys', duration: '18:20', completed: false },
        ]
    },
    2: {
        id: 2,
        title: 'React Fundamentals',
        description: 'Master React hooks, components, and state management for building interactive UIs.',
        lessons: [
            { id: 201, title: 'Introduction to React', videoId: 'SqcY0GlETPk', duration: '12:00', completed: true },
            { id: 202, title: 'Components & Props', videoId: 'kVeOpcw4GWY', duration: '14:20', completed: false },
            { id: 203, title: 'State & Events', videoId: 'O6P86uwfdR0', duration: '16:45', completed: false },
        ]
    }
};

export default function CoursePage() {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [currentLesson, setCurrentLesson] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API fetch
        const data = courseData[courseId];
        if (data) {
            setCourse(data);
            // Default to first incomplete lesson or first lesson
            const nextLesson = data.lessons.find(l => !l.completed) || data.lessons[0];
            setCurrentLesson(nextLesson);
        }
        setLoading(false);
    }, [courseId]);

    if (loading) return <div className="p-8 text-center">Loading course...</div>;
    if (!course) return <div className="p-8 text-center">Course not found</div>;

    return (
        <DashboardLayout>
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content - Video Player */}
                <div className="lg:col-span-2 space-y-6">
                    <div>
                        <Link to="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 mb-4 inline-block">
                            ← Back to Dashboard
                        </Link>
                        <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                        <p className="text-gray-600 mt-2">{currentLesson?.title}</p>
                    </div>

                    <VideoPlayer
                        videoId={currentLesson?.videoId}
                        title={currentLesson?.title}
                    />

                    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                        <Button variant="secondary" size="md">Previous Lesson</Button>
                        <Button variant="primary" size="md">Mark as Complete</Button>
                    </div>

                    <div className="prose max-w-none">
                        <h3 className="text-lg font-semibold">About this lesson</h3>
                        <p className="text-gray-600">
                            In this lesson, we will cover the core concepts of {currentLesson?.title}.
                            Follow along with the code examples and complete the practice exercises at the end.
                        </p>
                    </div>
                </div>

                {/* Sidebar - Course Curriculum */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden sticky top-24">
                        <div className="p-4 border-b border-gray-100 bg-gray-50">
                            <h3 className="font-semibold text-gray-900">Course Content</h3>
                            <p className="text-xs text-gray-500 mt-1">{course.lessons.filter(l => l.completed).length} / {course.lessons.length} completed</p>
                        </div>
                        <div className="max-h-[600px] overflow-y-auto">
                            {course.lessons.map((lesson, index) => (
                                <button
                                    key={lesson.id}
                                    onClick={() => setCurrentLesson(lesson)}
                                    className={`w-full text-left p-4 hover:bg-gray-50 transition-colors flex items-start gap-3 border-b border-gray-50 last:border-0 ${currentLesson?.id === lesson.id ? 'bg-primary-50 border-l-4 border-l-primary-600' : 'border-l-4 border-l-transparent'
                                        }`}
                                >
                                    <div className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center text-xs border ${lesson.completed ? 'bg-green-100 border-green-200 text-green-700' :
                                            currentLesson?.id === lesson.id ? 'bg-primary-100 border-primary-200 text-primary-700' : 'bg-gray-100 border-gray-200 text-gray-500'
                                        }`}>
                                        {lesson.completed ? '✓' : index + 1}
                                    </div>
                                    <div>
                                        <p className={`text-sm font-medium ${currentLesson?.id === lesson.id ? 'text-primary-700' : 'text-gray-900'}`}>
                                            {lesson.title}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">Video • {lesson.duration}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

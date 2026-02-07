import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
    const difficultyColors = {
        Beginner: 'bg-green-50 text-green-700 border-green-100',
        Intermediate: 'bg-yellow-50 text-yellow-700 border-yellow-100',
        Advanced: 'bg-red-50 text-red-700 border-red-100',
    };

    return (
        <div className="card h-full flex flex-col border border-gray-100 shadow-sm hover:shadow-md transition-all group">
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                    <div className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${difficultyColors[course.difficulty] || 'bg-gray-100 text-gray-600'}`}>
                        {course.difficulty}
                    </div>
                </div>

                <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
                    {course.title}
                </h3>

                <p className="text-sm text-gray-500 mb-6 line-clamp-2 flex-1">
                    {course.description}
                </p>

                <div className="space-y-3">
                    <div className="flex justify-between text-xs font-medium text-gray-500">
                        <span>{course.progress}% Complete</span>
                        <span>{course.lessonsCompleted}/{course.totalLessons} Lessons</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                        <div
                            className="bg-primary-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${course.progress}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-gray-50 bg-gray-50/50 rounded-b-xl">
                <Link to={`/course/${course.id}`} className="block">
                    <button className="w-full btn btn-secondary btn-md text-sm group-hover:bg-white group-hover:text-primary-600 group-hover:border-primary-200 transition-all">
                        {course.progress > 0 ? 'Continue Learning' : 'Start Course'}
                    </button>
                </Link>
            </div>
        </div>
    );
}

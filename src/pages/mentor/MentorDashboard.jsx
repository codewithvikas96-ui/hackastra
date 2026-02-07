import MentorLayout from '../../components/layout/MentorLayout';
import SummaryCard from '../../components/dashboard/SummaryCard';
import Button from '../../components/ui/Button';

export default function MentorDashboard() {
    return (
        <MentorLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Mentor Dashboard</h1>
                        <p className="text-gray-500 mt-1">Track your courses and student progress.</p>
                    </div>
                    <Button variant="primary" size="md">+ Create New Course</Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <SummaryCard
                        title="Total Students"
                        value="128"
                        subtitle="+12 this week"
                        icon="👥"
                    />
                    <SummaryCard
                        title="Active Courses"
                        value="4"
                        subtitle="2 drafts"
                        icon="📚"
                    />
                    <SummaryCard
                        title="Average Rating"
                        value="4.8"
                        subtitle="from 56 reviews"
                        icon="⭐"
                    />
                </div>

                {/* Recent Activity / Course List Placeholder */}
                <div className="grid lg:grid-cols-2 gap-8">
                    <div className="card p-6 border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">Your Courses</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100 cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                            {i === 1 ? 'JS' : i === 2 ? 'RE' : 'UI'}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 text-sm">Introduction to Web Development</p>
                                            <p className="text-xs text-gray-500">24 Students • Beginner</p>
                                        </div>
                                    </div>
                                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-700">Published</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 text-center">
                            <button className="text-sm text-primary-600 font-medium hover:text-primary-700">View All Courses →</button>
                        </div>
                    </div>

                    <div className="card p-6 border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">Recent Student Activity</h3>
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-start gap-3 text-sm">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0"></div>
                                    <div>
                                        <p className="text-gray-900"><span className="font-semibold">Alex Johnson</span> completed <span className="font-medium text-primary-600">Lesson 4: React Props</span></p>
                                        <p className="text-xs text-gray-400 mt-0.5">2 hours ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MentorLayout>
    );
}

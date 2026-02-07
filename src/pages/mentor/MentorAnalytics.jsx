import MentorLayout from '../../components/layout/MentorLayout';
import SummaryCard from '../../components/dashboard/SummaryCard';

export default function MentorAnalytics() {
    return (
        <MentorLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
                <p className="text-gray-500 mt-1">Insights into your content performance.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <SummaryCard
                    title="Total Revenue"
                    value="$12,450"
                    subtitle="+15% vs last month"
                    icon="💰"
                />
                <SummaryCard
                    title="Course Views"
                    value="45.2k"
                    subtitle="+8% vs last month"
                    icon="👁️"
                />
                <SummaryCard
                    title="New Enrollments"
                    value="128"
                    subtitle="+24 this week"
                    icon="🎓"
                />
                <SummaryCard
                    title="Avg. Completion"
                    value="68%"
                    subtitle="+2% vs last month"
                    icon="📈"
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 card p-6 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-6">Revenue Overview</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                            <div key={i} className="w-full bg-primary-50 rounded-t-sm relative group">
                                <div
                                    className="absolute bottom-0 w-full bg-primary-500 rounded-t-sm transition-all duration-500 group-hover:bg-primary-600"
                                    style={{ height: `${h}%` }}
                                ></div>
                                <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap">
                                    ${h * 100}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-gray-400">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                        <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                </div>

                <div className="card p-6 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-6">Traffic Sources</h3>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600">Organic Search</span>
                                <span className="font-semibold text-gray-900">45%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600">Direct</span>
                                <span className="font-semibold text-gray-900">25%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600">Social Media</span>
                                <span className="font-semibold text-gray-900">20%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-pink-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600">Referral</span>
                                <span className="font-semibold text-gray-900">10%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MentorLayout>
    );
}

import { useState } from 'react';
import MentorLayout from '../../components/layout/MentorLayout';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function MentorCourses() {
    const [searchTerm, setSearchTerm] = useState('');

    const courses = [
        {
            id: 1,
            title: 'Introduction to Web Development',
            students: 24,
            status: 'Published',
            rating: 4.8,
            revenue: '$1,200',
            lastUpdated: '2 days ago',
            thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&q=80&w=300&h=200'
        },
        {
            id: 2,
            title: 'Advanced React Patterns',
            students: 12,
            status: 'Draft',
            rating: '-',
            revenue: '$0',
            lastUpdated: '5 hours ago',
            thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=300&h=200'
        },
        {
            id: 3,
            title: 'UI/UX Design Fundamentals',
            students: 45,
            status: 'Published',
            rating: 4.9,
            revenue: '$3,450',
            lastUpdated: '1 week ago',
            thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d48?auto=format&fit=crop&q=80&w=300&h=200'
        },
        {
            id: 4,
            title: 'Node.js Backend Architecture',
            students: 8,
            status: 'Archived',
            rating: 4.5,
            revenue: '$850',
            lastUpdated: '3 months ago',
            thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=300&h=200'
        }
    ];

    return (
        <MentorLayout>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
                    <p className="text-gray-500 mt-1">Manage your content and track performance.</p>
                </div>
                <Button variant="primary">+ Create New Course</Button>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <Input
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mb-0"
                    />
                </div>
                <div className="flex gap-2">
                    <select className="border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 text-gray-700 outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500">
                        <option>All Status</option>
                        <option>Published</option>
                        <option>Draft</option>
                        <option>Archived</option>
                    </select>
                    <select className="border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 text-gray-700 outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500">
                        <option>Newest First</option>
                        <option>Oldest First</option>
                        <option>Most Popular</option>
                    </select>
                </div>
            </div>

            {/* Course List */}
            <div className="grid gap-6">
                {courses.map((course) => (
                    <div key={course.id} className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col sm:flex-row gap-6 shadow-sm hover:shadow-md transition-shadow">
                        <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full sm:w-48 h-32 object-cover rounded-lg bg-gray-100"
                        />
                        <div className="flex-1 flex flex-col justify-between py-1">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg text-gray-900">{course.title}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${course.status === 'Published' ? 'bg-green-100 text-green-700' :
                                            course.status === 'Draft' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-gray-100 text-gray-700'
                                        }`}>
                                        {course.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                    <span>👥 {course.students} Students</span>
                                    <span>⭐ {course.rating} Rating</span>
                                    <span>Last updated {course.lastUpdated}</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <div className="text-lg font-bold text-gray-900">{course.revenue} <span className="text-xs font-normal text-gray-500">Revenue</span></div>
                                <div className="flex gap-2">
                                    <Button variant="secondary" size="md">Edit</Button>
                                    <Button variant="outline" size="md">Analytics</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </MentorLayout>
    );
}

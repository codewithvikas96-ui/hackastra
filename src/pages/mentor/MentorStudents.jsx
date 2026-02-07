import MentorLayout from '../../components/layout/MentorLayout';
import Button from '../../components/ui/Button';

export default function MentorStudents() {
    const students = [
        { id: 1, name: 'Alex Johnson', email: 'alex.j@example.com', course: 'Web Development', progress: 75, status: 'Active', joined: 'Oct 12, 2025' },
        { id: 2, name: 'Sarah Williams', email: 'sarah.w@example.com', course: 'UI/UX Design', progress: 32, status: 'Active', joined: 'Oct 15, 2025' },
        { id: 3, name: 'Michael Brown', email: 'm.brown@example.com', course: 'Web Development', progress: 100, status: 'Completed', joined: 'Sep 20, 2025' },
        { id: 4, name: 'Emily Davis', email: 'emily.d@example.com', course: 'React Patterns', progress: 12, status: 'Inactive', joined: 'Nov 01, 2025' },
        { id: 5, name: 'David Wilson', email: 'david.w@example.com', course: 'Node.js Backend', progress: 45, status: 'Active', joined: 'Oct 28, 2025' },
    ];

    return (
        <MentorLayout>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Students</h1>
                    <p className="text-gray-500 mt-1">Track student progress and engagement.</p>
                </div>
                <Button variant="outline">Export CSV</Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Student Name</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Course</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {students.map((student) => (
                                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                                                {student.name.charAt(0)}{student.name.split(' ')[1]?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900 text-sm">{student.name}</p>
                                                <p className="text-xs text-gray-500">{student.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm text-gray-700">{student.course}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-primary-500" style={{ width: `${student.progress}%` }}></div>
                                            </div>
                                            <span className="text-xs font-medium text-gray-600">{student.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${student.status === 'Active' ? 'bg-green-100 text-green-700' :
                                                student.status === 'Completed' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-gray-100 text-gray-500'
                                            }`}>
                                            {student.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-500">{student.joined}</td>
                                    <td className="p-4">
                                        <button className="text-sm text-gray-400 hover:text-primary-600 font-medium">Message</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </MentorLayout>
    );
}

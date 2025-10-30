import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Resume Management System
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Create, manage, and share multiple versions of your resume with private links
        </p>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Features</h2>
          <ul className="text-left space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Host multiple resume versions with unique private links</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Create new versions based on existing resumes</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Switch between professional, modern, and minimal themes</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Download as PDF or print directly from browser</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">✓</span>
              <span>Secure admin panel with GitHub OAuth</span>
            </li>
          </ul>
        </div>

        <Link
          href="/admin"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-md"
        >
          Go to Admin Panel
        </Link>

        <p className="mt-6 text-sm text-gray-500">
          Sign in with GitHub to manage your resumes
        </p>
      </div>
    </div>
  );
}

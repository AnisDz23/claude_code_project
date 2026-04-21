import { Link } from 'react-router-dom';
import SignupForm from '../components/SignupForm.jsx';

export default function Signup() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600 shadow-lg shadow-indigo-200 mb-6">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="mt-1.5 text-sm text-gray-500">
            Already have an account?{' '}
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
              Sign in
            </a>
          </p>
        </div>

        <div className="bg-white rounded-[1.5rem] shadow-xl shadow-gray-100 border border-gray-100 px-8 py-10">
          <SignupForm />
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Protected by industry-standard encryption
        </p>
      </div>
    </div>
  );
}

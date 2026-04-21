import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const userId = location.state?.userId;

  useEffect(() => {
    if (!userId) navigate('/', { replace: true });
  }, [userId, navigate]);

  if (!userId) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 shadow-lg shadow-green-100">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">You're in!</h1>
        <p className="text-gray-500 mb-2">
          Your account has been created successfully.
        </p>
        <p className="text-xs text-gray-400 mb-10 font-mono">
          User ID: {userId}
        </p>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-100 p-6 text-left mb-8">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Next steps</h2>
          <ul className="space-y-3">
            {[
              'Check your email to verify your account',
              'Complete your profile',
              'Explore our features',
            ].map((step, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                <span className="flex-none w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Go to homepage
        </Link>
      </div>
    </div>
  );
}

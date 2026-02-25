import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const email = searchParams.get("email");

    // 1. Handle missing email param immediately
    if (!email) {
      setError("No email address provided in the URL.");
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:3000/auth/get-user?email=${email}`);
        const data = await res.json();

        // 2. Handle API errors (404, 500, etc.)
        if (!res.ok) {
          throw new Error(data.error || "Failed to retrieve user data.");
        }

        setUser(data.user);
      } catch (err) {
        // 3. Capture network or logic errors
        setError(err.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [searchParams]);

  // --- Render: Loading State ---
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
          <p className="text-gray-500 font-medium animate-pulse">Loading profile...</p>
        </div>
      </div>
    );
  }

  // --- Render: Error State ---
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500">
          <div className="flex items-start gap-4">
            <div className="text-red-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">Error Loading Profile</h3>
              <p className="text-gray-600 mt-1">{error}</p>
              <button 
                onClick={() => navigate('/')}
                className="mt-4 text-sm text-indigo-600 hover:text-indigo-800 font-medium underline"
              >
                Go back to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Render: Success (Profile) State ---
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-indigo-600 px-6 py-8 text-center">
          <div className="mx-auto h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="text-3xl">👤</span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-white">{user.name || "Unknown User"}</h2>
          <p className="text-indigo-200 text-sm">Member Profile</p>
        </div>

        {/* Details Section */}
        <div className="px-6 py-8 space-y-6">
          
          {/* Email */}
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <div className="text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 uppercase font-semibold">Email</p>
              <p className="text-gray-800 font-medium break-all">{user.email}</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <div className="text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 uppercase font-semibold">Phone</p>
              <p className="text-gray-800 font-medium">{user.phone || "Not Provided"}</p>
            </div>
          </div>

          {/* Payment Status Badge */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-6">
            <span className="text-sm font-medium text-gray-500">Payment Status</span>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
                user.payment_verified === "Completed"
                  ? "bg-green-100 text-green-700 border-green-200"
                  : "bg-amber-100 text-amber-700 border-amber-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full mr-2 ${
                 user.payment_verified === "Completed" ? "bg-green-500" : "bg-amber-500"
              }`}></span>
              {user.payment_verified === "Completed" ? "Completed" : "Pending"}
            </span>
          </div>
          
        </div>
      </div>
    </div>
  );
}
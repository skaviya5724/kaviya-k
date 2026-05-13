"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  id: number;
  user_name: string;
  user_email: string;
  referral_code: string;
  mobile_no: string;
  role_id: number;
  user_status: number;
  photo: string;
  date_created: string;
};

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");

    if (!storedUser) {
      router.push("/");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    } catch (error) {
      console.log(error);
      sessionStorage.removeItem("user");
      router.push("/");
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    router.push("/");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-2xl font-bold text-gray-700">
          Loading Profile...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* Cover */}
          <div className="h-56 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
            
            {/* Profile Image */}
            <div className="absolute -bottom-16 left-8">
              <img
                src={user.photo}
                alt={user.user_name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />
            </div>
          </div>

          {/* Profile Content */}
          <div className="pt-20 px-8 pb-8">

            {/* Top Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  {user.user_name}
                </h1>

                <p className="text-gray-500 mt-1">
                  SBS Technologies User
                </p>

                <div className="flex flex-wrap gap-3 mt-4">
                  <span className="bg-blue-100 text-blue-700 text-sm px-4 py-1 rounded-full">
                    Next.js
                  </span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">

                <a
                  href="/settings"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
                >
                  Settings
                </a>

                <a
                  href="/edit-profile"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
                >
                  Edit Profile
                </a>

                <button
                  onClick={handleLogout}
                  className="border border-red-300 text-red-600 hover:bg-red-50 px-6 py-3 rounded-xl transition"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* About */}
            <div className="mt-10">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                About
              </h2>

              <p className="text-gray-600 leading-7">
                SBS Technologies is a software company focused on
                AI-powered applications, web platforms, mobile apps,
                ERP systems, OTT platforms, and cloud-based business
                solutions.
              </p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

              <div className="bg-gray-50 rounded-2xl p-6">
                <p className="text-gray-500 text-sm">
                  Email
                </p>

                <h3 className="text-gray-800 font-semibold mt-2 break-all">
                  {user.user_email}
                </h3>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <p className="text-gray-500 text-sm">
                  Mobile Number
                </p>

                <h3 className="text-gray-800 font-semibold mt-2">
                  {user.mobile_no}
                </h3>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <p className="text-gray-500 text-sm">
                  Referral Code
                </p>

                <h3 className="text-blue-600 font-semibold mt-2">
                  {user.referral_code}
                </h3>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">

              <div className="bg-white border rounded-2xl p-5 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-blue-600">
                  {user.id}
                </h2>

                <p className="text-gray-500 mt-1 text-sm">
                  User ID
                </p>
              </div>

              <div className="bg-white border rounded-2xl p-5 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-green-600">
                  {user.role_id}
                </h2>

                <p className="text-gray-500 mt-1 text-sm">
                  Role ID
                </p>
              </div>

              <div className="bg-white border rounded-2xl p-5 text-center shadow-sm">
                <h2 className="text-2xl font-bold text-purple-600">
                  {user.user_status}
                </h2>

                <p className="text-gray-500 mt-1 text-sm">
                  Status
                </p>
              </div>

              <div className="bg-white border rounded-2xl p-5 text-center shadow-sm">
                <h2 className="text-lg font-bold text-orange-600">
                  Active
                </h2>

                <p className="text-gray-500 mt-1 text-sm">
                  Account
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
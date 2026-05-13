"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  id: number;
  user_name: string;
  user_email: string;
  mobile_no: string;
  role_id: number;
  user_status: number;
  photo: string;
};

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");

    if (!storedUser) {
      router.push("/");
      return;
    }

    setUser(JSON.parse(storedUser));
  }, [router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        Loading Settings...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-500 mt-2">
            Manage your account preferences and security
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="bg-white rounded-3xl shadow-lg p-6 h-fit">
            <nav className="space-y-3">
              <button className="w-full text-left bg-blue-600 text-white px-5 py-3 rounded-2xl font-medium">
                Account
              </button>
              <button className="w-full text-left hover:bg-gray-100 px-5 py-3 rounded-2xl text-gray-700">
                Profile
              </button>
              <button className="w-full text-left hover:bg-gray-100 px-5 py-3 rounded-2xl text-gray-700">
                Security
              </button>
              <button className="w-full text-left hover:bg-gray-100 px-5 py-3 rounded-2xl text-gray-700">
                Notifications
              </button>
            </nav>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Account Settings
              </h2>

              <div className="space-y-6">
                <input
                  type="text"
                  defaultValue={user.user_name}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                />

                <input
                  type="email"
                  defaultValue={user.user_email}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                />

                <input
                  type="text"
                  defaultValue={user.mobile_no}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Security
              </h2>

              <div className="space-y-5">
                <div className="flex items-center justify-between border border-gray-200 rounded-2xl p-5">
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Account Status
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Current user status
                    </p>
                  </div>

                  <button className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-medium">
                    {user.user_status === 1 ? "Active" : "Inactive"}
                  </button>
                </div>

                <div className="flex items-center justify-between border border-gray-200 rounded-2xl p-5">
                  <div>
                    <h3 className="font-segit branch -M mainmibold text-gray-800">Role ID</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Your account role
                    </p>
                  </div>

                  <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-medium">
                    {user.role_id}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => router.push("/profile")}
                className="border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-2xl font-semibold"
              >
                Back
              </button>

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-semibold">
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
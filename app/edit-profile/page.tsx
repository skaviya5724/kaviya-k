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

export default function EditProfilePage() {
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

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Profile update needs update profile API");
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-10">
          <h1 className="text-3xl font-bold text-white">Edit Profile</h1>
          <p className="text-blue-100 mt-2">
            Update your personal information
          </p>
        </div>

        <div className="p-8">
          <div className="flex flex-col items-center mb-10">
            <img
              src={user.photo}
              alt={user.user_name}
              className="w-32 h-32 rounded-full border-4 border-blue-500 object-cover shadow-lg"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-5">
                Basic Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  defaultValue={user.user_name}
                  className="w-full px-4 py-3 border rounded-xl"
                />

                <input
                  type="text"
                  defaultValue={user.referral_code}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-5">
                Contact Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="email"
                  defaultValue={user.user_email}
                  className="w-full px-4 py-3 border rounded-xl"
                />

                <input
                  type="text"
                  defaultValue={user.mobile_no}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-5">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold"
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => router.push("/profile")}
                className="border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
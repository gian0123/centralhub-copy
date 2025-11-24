"use client";

import { useState } from "react";
import { Lock, Shield } from "lucide-react";

type Role = "admin" | "employee" | "it_employee" | "hr_employee";

interface SecuritySettingsProps {
  role: Role;
}

const PasswordField = ({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) => (
  <div className="mb-5">
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
      {label}
    </label>
    <div className="flex items-center bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3.5 py-3">
      <Lock className="w-5 h-5 text-gray-400 dark:text-gray-500 mr-2" />
      <input
        type="password"
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 border-none"
      />
    </div>
  </div>
);

export default function SecuritySettings(_: SecuritySettingsProps) {
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 shadow-sm rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-300">
      <div className="p-6 space-y-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Security Settings
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <PasswordField label="Current Password" placeholder="Enter current password" />
          <PasswordField label="New Password" placeholder="Enter new password" />
          <PasswordField label="Confirm Password" placeholder="Confirm new password" />
        </div>

        <div className="w-full border-t border-gray-200 dark:border-gray-700 mt-6 mb-8"></div>

        <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-4 mb-5 flex items-center justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm m-0">
                Two-Factor Authentication
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 leading-snug">
                Add an extra layer of security to your account (recommended)
              </p>
            </div>
          </div>

          <button
            onClick={() => setTwoFactor(!twoFactor)}
            className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
              twoFactor ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                twoFactor ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="flex justify-end">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-sm h-10 px-6 py-3 rounded-md shadow-sm transition">
            <Lock className="w-4 h-4" />
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
}



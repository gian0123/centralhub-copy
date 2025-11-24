"use client";

import { useState } from "react";
import { Bell, Save } from "lucide-react";

type Role = "admin" | "employee"  | "it_employee" | "hr_employee";

interface ProfileNotificationProps {
  role: Role;
}

export default function ProfileNotification(_: ProfileNotificationProps) {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  return (
    <div className="bg-white dark:bg-gray-900 shadow-sm rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-300">
      <div className="p-6 space-y-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Notification Preferences
        </h2>

        <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-4 mb-5 flex items-center justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm m-0">
                Email Notifications
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 leading-snug">
                Receive updates and alerts via email
              </p>
            </div>
          </div>
          <button
            onClick={() => setEmailNotifications(!emailNotifications)}
            className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
              emailNotifications ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                emailNotifications ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-4 mb-5 flex items-center justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm m-0">
                Push Notifications
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 leading-snug">
                Get instant notifications on your device
              </p>
            </div>
          </div>
          <button
            onClick={() => setPushNotifications(!pushNotifications)}
            className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
              pushNotifications ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                pushNotifications ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="flex justify-end">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-sm h-10 px-6 py-3 rounded-md shadow-sm transition">
            <Save className="w-4 h-4" />
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}



"use client";

import React from "react";
import { BellRing, Wrench, Calendar, ClipboardList } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

interface Notification {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  time: string;
  isUnread: boolean;
  color: string;
}

const SAMPLE_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    title: "System Update Available",
    description: "New features are ready to install",
    icon: Wrench,
    time: "5 min ago",
    isUnread: true,
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "New Announcement",
    description: "Company meeting scheduled for tomorrow",
    icon: Calendar,
    time: "2h ago",
    isUnread: true,
    color: "bg-orange-500",
  },
  {
    id: 3,
    title: "Task Assigned",
    description: "You have a new task in the project board",
    icon: ClipboardList,
    time: "1 day ago",
    isUnread: true,
    color: "bg-green-500",
  },
  {
    id: 4,
    title: "Security Alert",
    description: "New login detected from another device",
    icon: BellRing,
    time: "3 days ago",
    isUnread: false,
    color: "bg-red-500",
  },
  {
    id: 5,
    title: "Report Submitted",
    description: "Employee John Doe submitted a report",
    icon: ClipboardList,
    time: "1 week ago",
    isUnread: false,
    color: "bg-indigo-500",
  },
];

interface NotificationPanelProps {
  role: "admin" | "employee"  | "it_employee" | "hr_employee";
}

export default function NotificationPanel({ role }: NotificationPanelProps) {
  const title =
    role === "admin" ? "Admin Notifications" : "Employee Notifications";

  return (
    <Card className="w-80 shadow-2xl rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="py-3 px-4 border-b dark:border-gray-700">
        <CardTitle className="text-base font-semibold text-gray-800 dark:text-gray-100">
          {title}
        </CardTitle>
      </CardHeader>

      <ScrollArea className="h-[300px]">
        <CardContent className="p-0">
          {SAMPLE_NOTIFICATIONS.map((notification, index) => (
            <React.Fragment key={notification.id}>
              <div
                className={`flex items-start p-4 space-x-3 cursor-pointer transition-colors duration-150 
                ${
                  notification.isUnread
                    ? "bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30"
                    : "hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center 
                  ${notification.color} text-white mt-1`}
                >
                  <notification.icon className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm text-gray-900 dark:text-gray-100 ${
                      notification.isUnread ? "font-semibold" : "font-medium"
                    }`}
                  >
                    {notification.title}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate mt-0.5">
                    {notification.description}
                  </p>
                </div>

                <div className="flex flex-col items-end flex-shrink-0">
                  <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {notification.time}
                  </span>
                  {notification.isUnread && (
                    <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 animate-pulse" />
                  )}
                </div>
              </div>

              {index < SAMPLE_NOTIFICATIONS.length - 1 && (
                <Separator className="mx-4 dark:bg-gray-700" />
              )}
            </React.Fragment>
          ))}
        </CardContent>
      </ScrollArea>

      <div className="p-3 border-t dark:border-gray-700 text-center">
        <button className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
          View All Notifications
        </button>
      </div>
    </Card>
  );
}



"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Role = "admin" | "employee" | "it_employee" | "hr_employee";

interface PreferencesSettingsProps {
  role: Role;
}

export default function PreferencesSettings({ role }: PreferencesSettingsProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    alert("Preferences updated successfully!");
  };

  return (
    <div className="max-w-3xl mx-auto px-1 py-1 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-900 dark:text-gray-100 shadow-sm rounded-lg border border-gray-100 dark:border-gray-700 p-6 mb-8 space-y-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Application Preferences
        </h3>

        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-5 py-4 transition-colors">
          <div className="flex items-start space-x-3">
            <div className="text-blue-500">
              <svg
                className="w-5 h-5 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </div>
            <div>
              <Label
                htmlFor="dark-mode"
                className="text-[15px] font-semibold text-gray-900 dark:text-gray-100"
              >
                Dark Mode
              </Label>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Switch to dark theme for better viewing at night
              </p>
            </div>
          </div>
          <Switch id="dark-mode" checked={darkMode} onCheckedChange={setDarkMode} />
        </div>

        <hr className="border-gray-100 dark:border-gray-700" />

        <div className="space-y-2">
          <Label className="text-gray-700 dark:text-gray-300 font-medium">
            Language
          </Label>
          <Select defaultValue="en-us">
            <SelectTrigger className="w-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 h-12 rounded-lg text-gray-700 dark:text-gray-100">
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en-us">English (US)</SelectItem>
              <SelectItem value="fil">Filipino</SelectItem>
              <SelectItem value="es">Spanish</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-gray-700 dark:text-gray-300 font-medium">
            Timezone
          </Label>
          <Select defaultValue="asia-manila">
            <SelectTrigger className="w-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 h-12 rounded-lg text-gray-700 dark:text-gray-100">
              <SelectValue placeholder="Select Timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asia-manila">Asia/Manila (GMT+8)</SelectItem>
              <SelectItem value="utc">UTC (GMT+0)</SelectItem>
              <SelectItem value="est">Eastern Time (GMT-5)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="py-4 flex justify-end space-x-4">
          <Button variant="outline" onClick={() => router.push(`/${role}`)}>
            Cancel
          </Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleSave}
            disabled={isLoading}
          >
            <Save className="w-4 h-4 mr-2" />
            {isLoading ? "Saving..." : "Save Preferences"}
          </Button>
        </div>
      </div>
    </div>
  );
}



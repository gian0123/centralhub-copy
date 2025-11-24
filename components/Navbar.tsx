"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Bell, User, LogOut } from "lucide-react";
// Assuming these imports are correct based on your file structure
import { fuzzySearchWithScore } from "@/src/utils/fuzzySearch";
import { systemsStore } from "@/src/lib/systemsStore";
import { System } from "@/src/types/system";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NotificationPanel from "@/components/NotificationPanel";

type Role = "admin" | "employee" | "it_employee" | "hr_employee";

interface NavbarProps {
  role: Role;
}

export default function Navbar({ role }: NavbarProps) {
  const router = useRouter();
  const [systems, setSystems] = useState<System[]>([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<System[]>([]);

  // ----------------------------------------------------------------------------
  // FIX APPLIED HERE (Around Line 33 of the original error location)
  // Ensures the cleanup function explicitly returns void, resolving the 
  // "Argument of type '() => boolean' is not assignable..." error.
  // ----------------------------------------------------------------------------
  useEffect(() => {
    setSystems(systemsStore.getAll());

    const unsubscribe = systemsStore.subscribe(() => {
      setSystems(systemsStore.getAll());
      // Explicit return to be safe, though setSystems returns void.
      return; 
    });

    // The cleanup function must return void. We use a block to ensure this.
    return () => {
      unsubscribe();
    };
  }, []);
  // ----------------------------------------------------------------------------

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    const filtered = fuzzySearchWithScore(systems, value, [
      "title",
      "description",
      "category",
    ]);
    setResults(filtered);
  };

  const handleResultClick = (system: System) => {
    if (system.url) {
      window.open(system.url, "_blank");
    } else {
      router.push(`/${role}/system/${system.id}`);
    }
    setQuery("");
  };

  const handleProfile = () => {
    router.push(`/${role}/profile`);
  };

  const handleSignOut = () => {
    router.push("/");
  };


const roleToName = {
  admin: "Maria Santos",
  employee: "Ryan Gosling",
  it_employee: "Yuji Itadori",
  hr_employee: "Geoffrey Verstappen"
};

const roleToLabel = {
  admin: "Administrator",
  employee: "Employee",
  it_employee: "IT Employee",
  hr_employee: "HR Employee"
};


const displayName = roleToName[role] || "Guest User";
const displayRole = roleToLabel[role] || "Guest";

  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-gray-950 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              MGEN Central Hub
            </span>
          </div>

          <div className="flex-1 max-w-2xl mx-8 relative">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
              </div>
              <input
                type="text"
                value={query}
                onChange={handleSearch}
                placeholder="Search systems, modules, or categories..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {query && (
              <div className="absolute mt-2 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                {results.length > 0 ? (
                  results.map((system) => (
                    <button
                      key={system.id}
                      onClick={() => handleResultClick(system)}
                      className="w-full text-left px-4 py-2 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {system.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {system.description} —{" "}
                        <span className="italic">{system.category}</span>
                      </p>
                    </button>
                  ))
                ) : (
                  <p className="p-3 text-gray-500 dark:text-gray-400 text-sm">
                    No matches found.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="p-0 border-none shadow-none"
              >
                <NotificationPanel role={role} />
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="group flex items-center space-x-3 pl-4 pr-4 py-2 border-l border-gray-200 dark:border-gray-700 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md hover:bg-blue-500 transition-colors">
                  <Avatar className="w-8 h-8 bg-blue-500 group-hover:bg-white transition-colors">
                    <AvatarFallback className="bg-blue-500 text-white text-sm group-hover:bg-white group-hover:text-blue-500 transition-colors">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-white transition-colors">
                      {displayName}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-blue-100 transition-colors">
                      {displayRole}
                    </div>
                  </div>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-56 dark:bg-gray-800 dark:border-gray-700"
                align="end"
              >
                <DropdownMenuLabel className="font-normal">
                  <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {displayName}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {displayRole}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="dark:bg-gray-700" />

                <DropdownMenuItem
                  onClick={handleProfile}
                  className="hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white cursor-pointer dark:hover:bg-blue-600 dark:text-gray-200"
                >
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile & Settings</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="dark:bg-gray-700" />

                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white focus:bg-red-500 focus:text-white cursor-pointer dark:hover:bg-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}

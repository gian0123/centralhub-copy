"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import FavoriteSystems from "@/components/FavoriteSystems";
import SystemAccess from "@/components/SystemAccess";
import { systemsStore } from "@/src/lib/systemsStore";

export default function HREmployeePage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const router = useRouter();

  const handleToggleFavorite = async (id: string, isFavorite: boolean) => {
    try {
      systemsStore.toggleFavorite(id, isFavorite);
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar role="hr_employee" />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <FavoriteSystems
          role="hr_employee"
          onToggleFavorite={handleToggleFavorite}
          refreshTrigger={refreshTrigger}
        />
        <SystemAccess
          role="hr_employee"
          onToggleFavorite={handleToggleFavorite}
          refreshTrigger={refreshTrigger}
        />
      </main>
    </div>
  );
}

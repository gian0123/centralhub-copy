"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import SystemCard from "@/components/SystemCard";
import ComingSoonCard from "@/components/ComingSoonCard";
import { ICON_MAP } from "@/src/lib/icons";
import { System, Category, CATEGORIES } from "@/src/types/system";
import { systemsStore } from "@/src/lib/systemsStore";

interface SystemAccessProps {
  role: "admin" | "employee" | "it_employee" | "hr_employee";
  onEditSystem?: (system: System) => void;
  onDeleteSystem?: (id: string) => void;
  onToggleFavorite?: (id: string, isFavorite: boolean) => void;
  onOpenAddModal?: () => void;
  refreshTrigger?: number;
}

interface DynamicFilter {
  id: Category | string;
  label: string;
  color: string;
}

export default function SystemAccess({
  role,
  onEditSystem,
  onDeleteSystem,
  onToggleFavorite,
  onOpenAddModal,
  refreshTrigger,
}: SystemAccessProps) {
  const [activeFilter, setActiveFilter] = useState<Category | string>("IT");
  const [allSystems, setAllSystems] = useState<System[]>([]);

  const fetchAllSystems = () => {
    try {
      const data = systemsStore.getAll();
      setAllSystems(data);
    } catch (error) {
      console.error("Failed to fetch systems:", error);
    }
  };

  useEffect(() => {
    fetchAllSystems();
  }, [refreshTrigger]);

  const dynamicFilters = useMemo(() => {
    const staticFilters: DynamicFilter[] = Object.entries(CATEGORIES)
      .filter(([key]) => key !== "Custom")
      .map(([key, { label, color }]) => ({
        id: key as Category,
        label,
        color,
      }));

    const customCategories = allSystems
      .filter((sys) => sys.category === "Custom" && sys.customCategoryName)
      .reduce((acc, sys) => {
        if (
          sys.customCategoryName &&
          !acc.some((f) => f.id === sys.customCategoryName)
        ) {
          acc.push({
            id: sys.customCategoryName,
            label: sys.customCategoryName,
            color: CATEGORIES.Custom.color,
          });
        }
        return acc;
      }, [] as DynamicFilter[]);

    return [...staticFilters, ...customCategories].sort((a, b) =>
      a.label.localeCompare(b.label)
    );
  }, [allSystems]);

  const filteredSystems = useMemo(() => {
    if (Object.keys(CATEGORIES).includes(activeFilter)) {
      return allSystems
        .filter((sys) => sys.category === activeFilter)
        .sort(
          (a, b) =>
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
        );
    }
    return allSystems
      .filter((sys) => sys.customCategoryName === activeFilter)
      .sort(
        (a, b) =>
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
      );
  }, [allSystems, activeFilter]);

  useEffect(() => {
    if (
      !dynamicFilters.some((f) => f.id === activeFilter) &&
      dynamicFilters.length > 0
    ) {
      setActiveFilter(dynamicFilters[0].id);
    }
  }, [dynamicFilters, activeFilter]);

  const handleDelete = (id: string) => {
    setAllSystems((prev) => prev.filter((sys) => sys.id !== id));
    onDeleteSystem?.(id);
  };

  const handleToggleFavorite = (id: string, isFavorite: boolean) => {
    setAllSystems((prev) =>
      prev.map((sys) =>
        sys.id === id ? { ...sys, is_favorite: !isFavorite } : sys
      )
    );
    onToggleFavorite?.(id, isFavorite);
  };

  const availableSystems = filteredSystems.filter(
    (s) => s.availability === "now"
  );
  const comingSoonSystems = filteredSystems.filter(
    (s) => s.availability === "scheduled"
  );

  const showAdminControls = role === "admin";

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          System Access
        </h2>
        {showAdminControls && onOpenAddModal && (
          <Button
            className="bg-blue-500 hover:bg-blue-600 text-white"
            onClick={onOpenAddModal}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add System
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {dynamicFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                ${
                  activeFilter === filter.id
                    ? `${filter.color} bg-blue-500 text-white shadow-md`
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600"
                }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                activeFilter === filter.id ? "bg-white" : "bg-blue-500"
              }`}
            ></span>
            <span>{filter.label}</span>
          </button>
        ))}
      </div>

      <div className="mb-12">
        <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">
          Available Systems
        </h3>
        {availableSystems.length === 0 ? (
          <div className="text-gray-500 dark:text-gray-400">
            No available systems in this category
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {availableSystems.map((system) => (
              <SystemCard
                key={system.id}
                system={system}
                onEdit={showAdminControls ? onEditSystem : undefined}
                onDelete={showAdminControls ? handleDelete : undefined}
                onToggleFavorite={handleToggleFavorite}
                showActions={showAdminControls}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mb-12">
        <h3 className="text-xl font-semibold mb-4 dark:text-gray-100">
          Coming Soon
        </h3>
        {comingSoonSystems.length === 0 ? (
          <div className="text-gray-500 dark:text-gray-400">
            No systems scheduled yet
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {comingSoonSystems.map((system) => {
              const IconComponent =
                ICON_MAP[system.icon_name] || ICON_MAP["Headphones"];
              return (
                <ComingSoonCard
                  key={system.id}
                  icon={<IconComponent className="w-6 h-6" />}
                  iconBg={system.color}
                  title={system.title}
                  description={system.description}
                  scheduledDate={system.comingSoonDate || ""}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}


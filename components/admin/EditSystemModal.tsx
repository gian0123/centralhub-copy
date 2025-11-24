"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { System, Category, CATEGORIES, SystemType, AccessLevel } from "@/src/types/system";
import { ICON_OPTIONS, COLOR_OPTIONS, ICON_MAP } from "@/src/lib/icons";

interface EditSystemModalProps {
  isOpen: boolean;
  system: System | null;
  onClose: () => void;
  onSubmit: (system: System) => Promise<void>;
}

const getColorHex = (colorClass: string): string => {
  const colorMap: Record<string, string> = {
    'bg-blue-500': '#3b82f6',
    'bg-purple-500': '#a855f7',
    'bg-pink-500': '#ec4899',
    'bg-green-500': '#22c55e',
    'bg-yellow-500': '#eab308',
    'bg-orange-500': '#f97316',
    'bg-red-500': '#ef4444',
    'bg-indigo-500': '#6366f1',
    'bg-teal-500': '#14b8a6',
    'bg-cyan-500': '#06b6d4',
  };
  return colorMap[colorClass] || '#3b82f6';
};

export default function EditSystemModal({
  isOpen,
  system,
  onClose,
  onSubmit,
}: EditSystemModalProps) {
  const [formData, setFormData] = useState<System | null>(system);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ UPDATED: Sync modal data when the selected system changes
  useEffect(() => {
    setFormData(system);
  }, [system]);

  // ✅ UPDATED: Reusable handler for any field change
  const handleChange = (field: string, value: string | boolean) => {
    if (!formData) return;
    setFormData((prev) => (prev ? { ...prev, [field]: value } : null));
    setError("");
  };

  // ✅ UPDATED: Async handler for submitting the edited system
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData || !formData.title.trim() || !formData.description.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      await onSubmit(formData); // 🧠 calls the parent function to update data
    } catch (err) {
      setError("Failed to update system. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  // ✅ UPDATED: Prevent rendering when modal is closed or no data
  if (!isOpen || !formData) return null;

  const selectedIcon = ICON_MAP[formData.icon_name];
  const IconComponent = selectedIcon;

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700 transition-colors">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Edit System</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Preview */}
          <div className="flex justify-center mb-6">
            <div
              className={`w-20 h-20 ${formData.color} rounded-2xl flex items-center justify-center transition-all`}
            >
              {IconComponent && (
                <IconComponent className="w-10 h-10 text-white" />
              )}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="dark:text-gray-300">System Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className="border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>

          {/* ✅ URL */}
          <div className="space-y-2">
            <Label htmlFor="url" className="dark:text-gray-300">System URL / Link</Label>
            <Input
              id="url"
              type="url"
              value={formData.url || ""}
              onChange={(e) => handleChange("url", e.target.value)}
              className="border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="dark:text-gray-300">Description</Label>
            <Input
              id="description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className="border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>

          {/* 🧩 System Configuration */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-foreground dark:text-gray-300">
              • System Configuration
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* System Type */}
              <div className="space-y-2">
                <Label className="dark:text-gray-300">
                  System Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.systemType}
                  onValueChange={(v) => handleChange("systemType", v as SystemType)}
                >
                  <SelectTrigger className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100">
                    <SelectValue placeholder="Internal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">Internal</SelectItem>
                    <SelectItem value="external">External</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Access Level */}
              <div className="space-y-2">
                <Label className="dark:text-gray-300">Access Level</Label>
                <Select
                  value={formData.accessLevel}
                  onValueChange={(v) => handleChange("accessLevel", v as AccessLevel)}
                >
                  <SelectTrigger className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100">
                    <SelectValue placeholder="Private" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="public">Public</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category" className="dark:text-gray-300">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) =>
                handleChange("category", value as Category)
              }
            >
              <SelectTrigger id="category" className="border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(CATEGORIES).map(([key, { label }]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* 🧠 ADDED: Optional field when Category is "Custom" */}
          {formData.category === "Custom" && (
            <div className="space-y-2">
              <Label htmlFor="customCategoryName" className="dark:text-gray-300">Custom Category Name</Label>
              <Input
                id="customCategoryName"
                value={formData.customCategoryName || ""}
                onChange={(e) =>
                  handleChange("customCategoryName", e.target.value)
                }
                className="border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
              />
            </div>
          )}

          {/* Icon */}
          <div className="space-y-2">
            <Label htmlFor="icon" className="dark:text-gray-300">Icon</Label>
            <Select
              value={formData.icon_name}
              onValueChange={(value) => handleChange("icon_name", value)}
            >
              <SelectTrigger id="icon" className="border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ICON_OPTIONS.map((option) => (
                  <SelectItem key={option.name} value={option.name}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Color */}
          <div className="space-y-2">
            <Label htmlFor="color" className="dark:text-gray-300">Color</Label>
            <Select
              value={formData.color}
              onValueChange={(value) => handleChange("color", value)}
            >
              <SelectTrigger id="color" className="border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COLOR_OPTIONS.map((option) => (
                  <SelectItem key={option.name} value={option.name}>
                    <div className="flex items-center space-x-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getColorHex(option.name) }}
                      ></div>
                      <span>{option.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 dark:border-gray-600 dark:text-gray-300"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              disabled={isLoading}
            >
              {isLoading ? "Updating..." : "Update System"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

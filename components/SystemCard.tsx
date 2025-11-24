"use client";

import { useState } from "react";
import { Star, Edit, Trash2, AlertTriangle } from "lucide-react";
import { System } from "@/src/types/system";
import { ICON_MAP } from "@/src/lib/icons";

interface SystemCardProps {
  system: System;
  onEdit?: (system: System) => void;
  onDelete?: (id: string) => void;
  onToggleFavorite?: (id: string, isFavorite: boolean) => void;
  showActions?: boolean;
}

export default function SystemCard({
  system,
  onEdit,
  onDelete,
  onToggleFavorite,
  showActions = false,
}: SystemCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const Icon = ICON_MAP[system.icon_name];

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setShowDeleteConfirm(true);
  };

  const confirmDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onDelete?.(system.id);
    setShowDeleteConfirm(false);
  };

  const cancelDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setShowDeleteConfirm(false);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onEdit?.(system);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onToggleFavorite?.(system.id, system.is_favorite);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (!system.url) {
      e.preventDefault();
      console.warn(`System ${system.title} is missing a URL.`);
    }
  };

  const canShowActions =
    (showActions || onEdit || onDelete || onToggleFavorite) && isHovered;

  return (
    <>
    <a
      href={system.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleCardClick}
      className="relative block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all group focus:outline-none focus:ring-4 focus:ring-blue-500/50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {canShowActions && (
        <div className="absolute top-3 right-3 flex items-center space-x-2 z-10">
          {onToggleFavorite && (
            <button
              onClick={handleToggleFavorite}
              className={`p-1.5 rounded transition-colors ${
                system.is_favorite
                  ? "text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20"
                  : "text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
              title={
                system.is_favorite
                  ? "Remove from favorites"
                  : "Add to favorites"
              }
            >
              <Star
                className="h-4 w-4"
                fill={system.is_favorite ? "currentColor" : "none"}
              />
            </button>
          )}
          {onEdit && (
          <button
            onClick={handleEdit}
            className="p-1.5 text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            title="Edit system"
          >
            <Edit className="h-4 w-4" />
          </button>
          )}
          {onDelete && (
            <button
              onClick={handleDelete}
              className="p-1.5 text-gray-400 dark:text-gray-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition-colors hover:text-red-500 dark:hover:text-red-400"
              title="Delete system"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      <div className="flex flex-col items-center text-center space-y-3">
        <div
          className={`w-16 h-16 ${system.color} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}
        >
          {Icon && <Icon className="w-8 h-8 text-white" />}
        </div>

        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          {system.title}
        </h3>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          {system.description}
        </p>
      </div>
    </a>

    {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={cancelDelete}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Delete System
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {system.title}
                  </span>
                  ? This action cannot be undone.
                </p>
                <div className="flex space-x-3 justify-end">
                  <button
                    onClick={cancelDelete}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
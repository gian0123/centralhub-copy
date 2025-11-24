"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import FavoriteSystems from "@/components/FavoriteSystems";
import SystemAccess from "@/components/SystemAccess";
import AddSystemModal, {
  SystemSubmitData,
} from "@/components/admin/AddSystemModal";
import EditSystemModal from "@/components/admin/EditSystemModal";
import { System } from "@/src/types/system";
import { systemsStore } from "@/src/lib/systemsStore";

export default function Home() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSystem, setEditingSystem] = useState<System | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);


  const handleAddSystem = async (data: SystemSubmitData) => {
    try {

      systemsStore.createSystemWithCategory(data);
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Failed to create system:", error);
      throw error;
    }
  };

  const handleEditSystem = (system: System) => {
    setEditingSystem(system);
    setIsEditModalOpen(true);
  };

  const handleUpdateSystem = async (updatedSystem: System) => {
    try {
      systemsStore.update(updatedSystem.id, updatedSystem);
      setRefreshTrigger((prev) => prev + 1);
      setIsEditModalOpen(false);
      setEditingSystem(null);
    } catch (error) {
      console.error("Failed to update system:", error);
      throw error;
    }
  };

  const handleDeleteSystem = async (id: string) => {
    try {
      systemsStore.delete(id);
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Failed to delete system:", error);
    }
  };

  const handleToggleFavorite = async (id: string, isFavorite: boolean) => {
    try {
      systemsStore.toggleFavorite(id, isFavorite);
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    }
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingSystem(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 mb-20">
      <Navbar role="admin" />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <FavoriteSystems
          role="admin"
          onEdit={handleEditSystem}
          onDelete={handleDeleteSystem}
          onToggleFavorite={handleToggleFavorite}
          refreshTrigger={refreshTrigger}
        />
        <SystemAccess
          role="admin"
          onEditSystem={handleEditSystem}
          onDeleteSystem={handleDeleteSystem}
          onToggleFavorite={handleToggleFavorite}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          refreshTrigger={refreshTrigger}
        />
      </main>

      <AddSystemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddSystem}
      />

      <EditSystemModal
        isOpen={isEditModalOpen}
        system={editingSystem}
        onClose={closeEditModal}
        onSubmit={handleUpdateSystem}
      />
    </div>
  );
}

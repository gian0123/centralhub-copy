"use client";

import { useState } from "react";
import AddSystemModal, {
  SystemSubmitData,
} from "@/components/admin/AddSystemModal";
import EditSystemModal from "@/components/admin/EditSystemModal";
import { System } from "@/src/types/system";
import { systemsStore } from "@/src/lib/systemsStore";

export default function ClientPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSystem, setEditingSystem] = useState<System | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleAddSystem = async (data: SystemSubmitData) => {
    try {
      // ✅ FIX 3: Call the new store method to handle the category logic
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
    <div className="min-h-screen bg-gray-50">
      <h1>Client Page</h1>
    </div>
  );
}

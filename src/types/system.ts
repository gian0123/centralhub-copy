import { LucideIcon } from "lucide-react";

export type SystemType = "internal" | "external";
export type AccessLevel = "private" | "public";
export type Availability = "now" | "scheduled";

export interface System {
  comingSoonDate: string;
  id: string;
  title: string;
  description: string;
  category: Category;
  icon_name: string;
  color: string;
  is_favorite: boolean;
  created_at?: string;
  updated_at?: string;

  url: string;
  systemType: SystemType;
  accessLevel: AccessLevel;
  availability: Availability;
  iconUrl: string;
  isActive: boolean;

  // ✅ NEW FIELD: Stores the user-defined name for 'Custom' categories
  customCategoryName?: string;
}

export interface SystemWithIcon extends System {
  icon: LucideIcon;
}

export type Category =
  | "HR"
  | "Finance"
  | "IT"
  | "Sales"
  | "Marketing"
  | "Custom";

export const CATEGORIES: Record<Category, { label: string; color: string }> = {
  HR: { label: "HR", color: "bg-blue-500" },
  Finance: { label: "Finance", color: "bg-green-500" },
  IT: { label: "IT", color: "bg-blue-400" },
  Sales: { label: "Sales", color: "bg-orange-500" },
  Marketing: { label: "Marketing", color: "bg-pink-500" },
  // Keeping 'Custom' as a technical placeholder category
  Custom: { label: "Other Access", color: "bg-gray-500" },
};

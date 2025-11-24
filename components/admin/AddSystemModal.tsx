"use client";

import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import { useState } from "react";
import { X, Upload } from "lucide-react";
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
import { Switch } from "@/components/ui/switch";

import {
  System,
  Category,
  CATEGORIES,
  SystemType,
  AccessLevel,
  Availability,
} from "@/src/types/system";
import { ICON_OPTIONS, COLOR_OPTIONS, ICON_MAP } from "@/src/lib/icons";

export type SystemSubmitData = {
  system: Omit<System, "id" | "created_at" | "updated_at">;
  newCategoryName?: string;
};

interface AddSystemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: SystemSubmitData) => Promise<void>;
}

// Define employee roles
const EMPLOYEE_ROLES = [
  { id: "admin", label: "Administrator" },
  { id: "manager", label: "Manager" },
  { id: "team_lead", label: "Team Lead" },
  { id: "senior", label: "Senior Employee" },
  { id: "regular", label: "Regular Employee" },
  { id: "intern", label: "Intern" },
  { id: "contractor", label: "Contractor" },
] as const;

// Define departments
const DEPARTMENTS = [
  { id: "hr", label: "Human Resources" },
  { id: "it", label: "Information Technology" },
  { id: "finance", label: "Finance" },
  { id: "marketing", label: "Marketing" },
  { id: "sales", label: "Sales" },
  { id: "operations", label: "Operations" },
  { id: "engineering", label: "Engineering" },
  { id: "customer_service", label: "Customer Service" },
  { id: "legal", label: "Legal" },
  { id: "admin", label: "Administration" },
] as const;

interface FormData {
  title: string;
  url: string;
  description: string;
  category: Category;
  icon_name: string;
  color: string;
  systemType: SystemType;
  accessLevel: AccessLevel;
  placement: "existing" | "new";
  availability: Availability;
  iconUrl: string;
  isActive: boolean;
  newCategoryName: string;
  comingSoonDate: Date | null;
  accessRoles: string[];
  accessDepartments: string[];
}

const DEFAULT_CATEGORY: Category = "IT" as Category;

export default function AddSystemModal({
  isOpen,
  onClose,
  onSubmit,
}: AddSystemModalProps) {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    url: "",
    description: "",
    category: DEFAULT_CATEGORY,
    icon_name: "Headphones",
    color: "bg-blue-500",
    systemType: "internal",
    accessLevel: "private",
    placement: "existing",
    availability: "now",
    iconUrl: "",
    isActive: true,
    newCategoryName: "",
    comingSoonDate: null,
    accessRoles: [],
    accessDepartments: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    field: keyof FormData,
    value:
      | string
      | boolean
      | Category
      | SystemType
      | AccessLevel
      | Availability
      | Date
      | null
      | string[]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError("");
  };

  const handleRoleToggle = (roleId: string) => {
    setFormData((prev) => ({
      ...prev,
      accessRoles: prev.accessRoles.includes(roleId)
        ? prev.accessRoles.filter((id) => id !== roleId)
        : [...prev.accessRoles, roleId],
    }));
    setError("");
  };

  const handleSelectAllRoles = () => {
    if (formData.accessRoles.length === EMPLOYEE_ROLES.length) {
      setFormData((prev) => ({ ...prev, accessRoles: [] }));
    } else {
      setFormData((prev) => ({
        ...prev,
        accessRoles: EMPLOYEE_ROLES.map((role) => role.id),
      }));
    }
  };

  const handleDepartmentToggle = (deptId: string) => {
    setFormData((prev) => ({
      ...prev,
      accessDepartments: prev.accessDepartments.includes(deptId)
        ? prev.accessDepartments.filter((id) => id !== deptId)
        : [...prev.accessDepartments, deptId],
    }));
    setError("");
  };

  const handleSelectAllDepartments = () => {
    if (formData.accessDepartments.length === DEPARTMENTS.length) {
      setFormData((prev) => ({ ...prev, accessDepartments: [] }));
    } else {
      setFormData((prev) => ({
        ...prev,
        accessDepartments: DEPARTMENTS.map((dept) => dept.id),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please fill in System Name and Description.");
      return;
    }

    if (formData.placement === "new" && !formData.newCategoryName.trim()) {
      setError("Please provide a name for the new category.");
      return;
    }

    if (formData.availability === "scheduled" && !formData.comingSoonDate) {
      setError("Please select a date for scheduled availability.");
      return;
    }



    setIsLoading(true);

    try {
      const systemPayload: Omit<System, "id" | "created_at" | "updated_at"> = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        icon_name: formData.icon_name,
        color: formData.color,
        url: formData.url,
        systemType: formData.systemType,
        accessLevel: formData.accessLevel,
        availability: formData.availability,
        iconUrl: formData.iconUrl,
        isActive: formData.isActive,
        is_favorite: false,
        comingSoonDate:
          formData.availability === "scheduled" && formData.comingSoonDate
            ? formData.comingSoonDate.toISOString() // convert Date -> ISO string
            : "",
        // accessRoles: formData.accessRoles, // Include access roles
        ...(formData.placement === "new" && {
          newCategoryName: formData.newCategoryName,
        }),
      };

      const submitData: SystemSubmitData = { system: systemPayload };

      await onSubmit(submitData);

      // Reset form
      setFormData({
        title: "",
        url: "",
        description: "",
        category: DEFAULT_CATEGORY,
        icon_name: "Headphones",
        color: "bg-blue-500",
        systemType: "internal",
        accessLevel: "private",
        placement: "existing",
        availability: "now",
        iconUrl: "",
        isActive: true,
        newCategoryName: "",
        comingSoonDate: null,
        accessRoles: [],
        accessDepartments: [],
      });

      onClose();
    } catch (err) {
      setError("Failed to create system. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      {/* Scrollable container */}
      <div className="bg-background rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-border">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-border sticky top-0 bg-background z-10">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Add New System
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Add a new system to your MGEN Central Hub. Fill in the details
              below.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* System Name & URL */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                System Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g., HR Management"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url">System URL / Link</Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com"
                value={formData.url || ""}
                onChange={(e) => handleChange("url", e.target.value)}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              placeholder="Describe the system and its purpose..."
              className="w-full border border-input rounded-md p-2 bg-background text-foreground text-sm resize-none h-20"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* System Configuration */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-foreground">
              • System Configuration
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  System Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.systemType}
                  onValueChange={(v) =>
                    handleChange("systemType", v as SystemType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Internal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">Internal</SelectItem>
                    <SelectItem value="external">External</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Access Level</Label>
                <Select
                  value={formData.accessLevel}
                  onValueChange={(v) =>
                    handleChange("accessLevel", v as AccessLevel)
                  }
                >
                  <SelectTrigger>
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

          {/* Access Departments Section */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-foreground">
              • Department Access
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>
                  Select departments that can access this system{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSelectAllDepartments}
                  className="text-xs"
                >
                  {formData.accessDepartments.length === DEPARTMENTS.length
                    ? "Deselect All"
                    : "Select All"}
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4 bg-muted/30 rounded-lg border border-border">
                {DEPARTMENTS.map((dept) => (
                  <div key={dept.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={dept.id}
                      checked={formData.accessDepartments.includes(dept.id)}
                      onChange={() => handleDepartmentToggle(dept.id)}
                      className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary cursor-pointer"
                    />
                    <label
                      htmlFor={dept.id}
                      className="text-sm font-medium leading-none cursor-pointer select-none"
                    >
                      {dept.label}
                    </label>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Selected departments: {formData.accessDepartments.length} of {DEPARTMENTS.length}
              </p>
            </div>
          </div>

          {/* Access Roles Section */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-foreground">
              • Employee Access Roles
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>
                  Select roles that can access this system{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSelectAllRoles}
                  className="text-xs"
                >
                  {formData.accessRoles.length === EMPLOYEE_ROLES.length
                    ? "Deselect All"
                    : "Select All"}
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4 bg-muted/30 rounded-lg border border-border">
                {EMPLOYEE_ROLES.map((role) => (
                  <div key={role.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={role.id}
                      checked={formData.accessRoles.includes(role.id)}
                      onChange={() => handleRoleToggle(role.id)}
                      className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary cursor-pointer"
                    />
                    <label
                      htmlFor={role.id}
                      className="text-sm font-medium leading-none cursor-pointer select-none"
                    >
                      {role.label}
                    </label>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Selected roles: {formData.accessRoles.length} of {EMPLOYEE_ROLES.length}
              </p>
            </div>
          </div>

          {/* System Placement */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-foreground">
              • System Placement
            </h3>
            <div className="space-y-3">
              <Label>
                Where should this system appear?{" "}
                <span className="text-destructive">*</span>
              </Label>
              {/* Radio buttons with updated onChange logic */}
              <div className="flex flex-col space-y-2">
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="radio"
                    name="placement"
                    value="existing"
                    checked={formData.placement === "existing"}
                    onChange={(e) => {
                      handleChange("placement", "existing");
                      // Clear the 'new' field when switching to 'existing'
                      handleChange("newCategoryName", "");
                    }}
                  />
                  <span>Add to existing system access</span>
                </label>
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="radio"
                    name="placement"
                    value="new"
                    checked={formData.placement === "new"}
                    onChange={(e) => {
                      handleChange("placement", "new");
                      // Reset the 'existing' category field to default when creating new
                      // This ensures 'category' is a clean, valid Category value.
                      handleChange("category", DEFAULT_CATEGORY);
                    }}
                  />
                  <span>Create new system access</span>
                </label>
              </div>

              {/* ✅ Conditional rendering for the category input/select */}
              <div className="space-y-2 pt-2">
                {formData.placement === "existing" ? (
                  // Show Select Category dropdown
                  <div className="space-y-2">
                    <Label>Select Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(v) =>
                        handleChange("category", v as Category)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a category..." />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(CATEGORIES).map(([key, { label }]) => (
                          <SelectItem key={key} value={key as Category}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : (
                  // Show Input for New Category Name
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryName">
                      New System Access Name{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="newCategoryName"
                      placeholder="e.g., New Marketing Team Access"
                      value={formData.newCategoryName}
                      onChange={(e) =>
                        handleChange("newCategoryName", e.target.value)
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      This will create a new top-level system access area.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* System Availability */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-foreground">
              • System Availability
            </h3>
            <div className="space-y-3">
              <Label>
                When should this system be available?{" "}
                <span className="text-destructive">*</span>
              </Label>
              <div className="flex flex-col space-y-2">
                {/* Publish now */}
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="radio"
                    name="availability"
                    value="now"
                    checked={formData.availability === "now"}
                    onChange={() => handleChange("availability", "now")}
                  />
                  <span>Publish now (immediately available)</span>
                </label>

                {/* Schedule availability */}
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="radio"
                    name="availability"
                    value="scheduled"
                    checked={formData.availability === "scheduled"}
                    onChange={() => handleChange("availability", "scheduled")}
                  />
                  <span>Schedule availability</span>
                </label>

                {/* Date picker for scheduled systems */}
                {formData.availability === "scheduled" && (
                  <div className="pt-2">
                    <Label htmlFor="comingSoonDate">
                      Select availability date
                    </Label>
                    <DatePicker
                      id="comingSoonDate"
                      selected={formData.comingSoonDate}
                      onChange={(date: Date | null) =>
                        handleChange("comingSoonDate", date)
                      }
                      showTimeSelect
                      timeFormat="HH:mm"
                      timeIntervals={15}
                      dateFormat="MMMM d, yyyy h:mm aa"
                      className="w-full border border-input rounded-md p-2 bg-background text-foreground text-sm"
                      placeholderText="Select date and time"
                    />
                    <p className="text-xs text-muted-foreground">
                      Choose when this system should become available.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Visual & Status */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-foreground">
              • Visual & Status
            </h3>
            <div className="space-y-2">
              <Label>System Logo / Icon</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="icon"
                  placeholder="Enter image URL or upload"
                  value={formData.iconUrl || ""}
                  onChange={(e) => handleChange("iconUrl", e.target.value)}
                />
                <Button type="button" variant="outline" size="icon">
                  <Upload className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Enter an image URL or click upload to select a file
              </p>
            </div>

            <div className="flex items-center justify-between">
              <Label>System Status</Label>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) =>
                    handleChange("isActive", checked)
                  }
                />
                <span className="text-sm text-muted-foreground">
                  Set this system as active or inactive
                </span>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border sticky bottom-0 bg-background py-6 px-6 -mx-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save System"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

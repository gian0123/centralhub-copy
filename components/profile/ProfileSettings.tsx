"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Phone, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type Role = "admin" | "employee" | "it_employee" | "hr_employee";

interface ProfileSettingsProps {
  role: Role;
}

const PROFILE_DATA: Record<
  Role,
  {
    displayName: string;
    email: string;
    firstName: string;
    lastName: string;
    roleLabel: string;
    phone: string;
    address: string;
    avatarSrc: string;
    initials: string;
  }
> = {
  admin: {
    displayName: "Maria Santos",
    email: "maria.santos@mgen.com",
    firstName: "Maria",
    lastName: "Santos",
    roleLabel: "Administrator",
    phone: "+63 912 345 6789",
    address: "123 Makati Ave",
    avatarSrc: "/avatars/01.png",
    initials: "MS",
  },
  employee: {
    displayName: "Ryan Gosling",
    email: "ryan.gosling@mgen.com",
    firstName: "Ryan",
    lastName: "Gosling",
    roleLabel: "Employee",
    phone: "+63 912 345 6789",
    address: "123 Makati Ave",
    avatarSrc: "/avatars/02.png",
    initials: "RG",
  },
  it_employee: {
    displayName: "Yuji Itadori",
    email: "ryuji.itadori@mgen.com",
    firstName: "Yuji",
    lastName: "Itadori",
    roleLabel: "IT",
    phone: "+63 912 345 6789",
    address: "123 Makati Ave",
    avatarSrc: "/avatars/02.png",
    initials: "RG",
  },
  hr_employee: {
    displayName: "Geoffrey Verstappen",
    email: "geoverstappen@mgen.com",
    firstName: "Geoffrey",
    lastName: "Verstappen",
    roleLabel: "HR",
    phone: "+63 912 345 6789",
    address: "123 Imishu Ave",
    avatarSrc: "/avatars/02.png",
    initials: "RG",
  },
};

export default function ProfileSettings({ role }: ProfileSettingsProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const profile = PROFILE_DATA[role];

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="bg-white dark:bg-gray-900 shadow-sm rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-300">
      <div className="p-6 space-y-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Personal Information
        </h3>

        <div className="flex items-center space-x-4 mb-30">
          <div className="relative">
            <Avatar className="w-20 h-20 border-2 border-blue-500">
              <AvatarImage src={profile.avatarSrc} alt={profile.displayName} />
              <AvatarFallback className="bg-blue-500 text-white text-2xl">
                {profile.initials}
              </AvatarFallback>
            </Avatar>
            <button className="absolute bottom-0 right-0 p-1 bg-blue-500 rounded-full text-white shadow-md hover:bg-blue-600 transition-colors">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div>
            <div className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {profile.displayName}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {profile.email}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="dark:text-gray-300">
              First Name
            </Label>
            <Input
              id="firstName"
              defaultValue={profile.firstName}
              className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="dark:text-gray-300">
              Last Name
            </Label>
            <Input
              id="lastName"
              defaultValue={profile.lastName}
              className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="dark:text-gray-300">
              Email Address
            </Label>
            <Input
              id="email"
              defaultValue={profile.email}
              className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phoneNumber" className="dark:text-gray-300">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 dark:text-gray-500" />
              <Input
                id="phoneNumber"
                defaultValue={profile.phone}
                className="pl-9 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address" className="dark:text-gray-300">
              Address
            </Label>
            <Input
              id="address"
              defaultValue={profile.address}
              className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role" className="dark:text-gray-300">
              Role
            </Label>
            <Input
              id="role"
              value={profile.roleLabel}
              disabled
              className="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
            />
          </div>
        </div>

        <div className="py-4 flex justify-end space-x-4 transition-colors">
          <Button
            variant="outline"
            onClick={() => router.push(`/${role}`)}
            className="dark:border-gray-600 dark:text-gray-300"
          >
            Cancel
          </Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleSave}
            disabled={isLoading}
          >
            <Save className="w-4 h-4 mr-2" />
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}



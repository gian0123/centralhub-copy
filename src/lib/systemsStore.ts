export type SystemSubmitData = {
  system: Omit<System, "id" | "created_at" | "updated_at">;
  newCategoryName?: string;
};

import { System, Category } from "@/src/types/system";

const generateId = () => Math.random().toString(36).substring(2, 15);

const defaultSystems: System[] = [
  {
    id: generateId(),
    title: "HR Management",
    description: "Employee records & hiring",
    category: "HR" as Category,
    icon_name: "Users",
    color: "bg-blue-500",
    is_favorite: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    url: "https://hr.example.com",
    systemType: "internal",
    accessLevel: "private",
    availability: "now",
    iconUrl: "",
    isActive: true,
    comingSoonDate: "",
  },
  {
    id: generateId(),
    title: "Payroll System",
    description: "Salary & benefits management",
    category: "Finance" as Category,
    icon_name: "DollarSign",
    color: "bg-green-500",
    is_favorite: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    url: "https://payroll.example.com",
    systemType: "internal",
    accessLevel: "private",
    availability: "now",
    iconUrl: "",
    isActive: true,
    comingSoonDate: "",
  },
  {
    id: generateId(),
    title: "Network Infrastructure",
    description: "Server & network management",
    category: "IT" as Category,
    icon_name: "Server",
    color: "bg-blue-400",
    is_favorite: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    url: "https://network.example.com",
    systemType: "internal",
    accessLevel: "public",
    availability: "now",
    iconUrl: "",
    isActive: true,
    comingSoonDate: "",
  },
  {
    id: generateId(),
    title: "Sales CRM",
    description: "Customer relationship management",
    category: "Sales" as Category,
    icon_name: "TrendingUp",
    color: "bg-orange-500",
    is_favorite: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    url: "https://crm.example.com",
    systemType: "external",
    accessLevel: "private",
    availability: "now",
    iconUrl: "",
    isActive: true,
    comingSoonDate: "",
  },
  {
    id: generateId(),
    title: "Email Campaign",
    description: "Marketing email automation",
    category: "Marketing" as Category,
    icon_name: "Mail",
    color: "bg-pink-500",
    is_favorite: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    url: "https://campaign.example.com",
    systemType: "external",
    accessLevel: "public",
    availability: "now",
    iconUrl: "",
    isActive: true,
    comingSoonDate: "",
  },
];

class SystemsStore {
  private systems: System[] = [];
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.loadSystems();
  }

  private loadSystems() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("systems");
      this.systems = stored ? JSON.parse(stored) : defaultSystems;
    } else {
      this.systems = defaultSystems;
    }
  }

  private saveSystems() {
    if (typeof window !== "undefined") {
      localStorage.setItem("systems", JSON.stringify(this.systems));
    }
    this.notifyListeners();
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getAll(): System[] {
    return [...this.systems];
  }

  // NOTE: getByCategory will now correctly filter for systems with 'Custom' category
  getByCategory(category: string): System[] {
    return this.systems
      .filter((sys) => sys.category === category)
      .sort((a, b) => {
        const aDate = new Date(a.created_at || 0).getTime();
        const bDate = new Date(b.created_at || 0).getTime();
        return bDate - aDate;
      });
  }

  getFavorites(): System[] {
    return this.systems
      .filter((sys) => sys.is_favorite)
      .sort((a, b) => {
        const aDate = new Date(a.created_at || 0).getTime();
        const bDate = new Date(b.created_at || 0).getTime();
        return bDate - aDate;
      });
  }

  create(system: Omit<System, "id" | "created_at" | "updated_at">): System {
    const now = new Date().toISOString();
    const newSystem: System = {
      ...system,
      id: generateId(),
      created_at: now,
      updated_at: now,
    };
    this.systems.unshift(newSystem);
    this.saveSystems();
    return newSystem;
  }

  createSystemWithCategory(data: SystemSubmitData): System {
    let systemToCreate = data.system;

    if (data.newCategoryName) {
      // 🔧 CHANGE: Force category to 'Custom' AND store the user's name
      systemToCreate = {
        ...systemToCreate,
        category: "Custom" as Category,
        customCategoryName: data.newCategoryName, // <-- Storing the user input
      };
    }

    // Call the original, internal create method
    return this.create(systemToCreate);
  }

  update(id: string, updates: Partial<System>): System {
    const index = this.systems.findIndex((sys) => sys.id === id);
    if (index === -1) throw new Error("System not found");

    const now = new Date().toISOString();
    this.systems[index] = {
      ...this.systems[index],
      ...updates,
      id: this.systems[index].id,
      created_at: this.systems[index].created_at,
      updated_at: now,
    };
    this.saveSystems();
    return this.systems[index];
  }

  delete(id: string): void {
    this.systems = this.systems.filter((sys) => sys.id !== id);
    this.saveSystems();
  }

  toggleFavorite(id: string, isFavorite: boolean): System {
    return this.update(id, { is_favorite: !isFavorite });
  }
}

export const systemsStore = new SystemsStore();

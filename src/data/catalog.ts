import type { CategorySection, SidebarLink } from "../types/catalog";

export const sidebarLinks: SidebarLink[] = [
  { label: "3D Printer Parts" },
  { label: "PC & Server Components" },
  { label: "Tools & Supplies" },
];

export const categorySections: CategorySection[] = [
  {
    title: "3D Printer Parts",
    items: [
      { icon: "🔥", name: "Hotend & Extruder" },
      { icon: "📋", name: "Build Surfaces" },
      { icon: "⚙️", name: "Motion Components" },
      { icon: "💨", name: "Cooling & Electronics" },
    ],
  },
  {
    title: "PC & Server Components",
    items: [
      { icon: "💾", name: "Storage" },
      { icon: "🧠", name: "Memory" },
      { icon: "🔋", name: "Power" },
      { icon: "❄️", name: "Cooling" },
      { icon: "🎮", name: "Graphics" },
    ],
  },
  {
    title: "Tools & Supplies",
    items: [
      { icon: "🧼", name: "Maintenance" },
      { icon: "🔩", name: "Hardware" },
      { icon: "🔌", name: "Cables & Connectors" },
    ],
  },
];

export interface CategoryItem {
  icon: string;
  name: string;
}

export interface CategorySection {
  title: string;
  items: CategoryItem[];
}

export interface SidebarLink {
  label: string;
  href?: string;
}
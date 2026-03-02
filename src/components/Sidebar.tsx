import type { SidebarLink } from "../types/catalog";

interface SidebarProps {
  links: SidebarLink[];
  onSelect?: (label: string) => void;
}

export default function Sidebar({ links, onSelect }: SidebarProps) {
  return (
    <aside className="sidebar">
      <h3>Choose a Category</h3>
      <ul>
        {links.map((link) => (
          <li key={link.label} onClick={() => onSelect?.(link.label)}>
            {link.label}
          </li>
        ))}
      </ul>
    </aside>
  );
}

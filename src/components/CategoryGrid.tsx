import type { CategorySection } from "../types/catalog";

interface CategoryGridProps {
  section: CategorySection;
  onItemClick?: (categoryName: string) => void;
}

export default function CategoryGrid({ section, onItemClick }: CategoryGridProps) {
  return (
    <section>
      <h2 className="section-title">{section.title}</h2>
      <div className="category-grid">
        {section.items.map((item) => (
          <div
            key={item.name}
            className="category-item"
            onClick={() => onItemClick?.(item.name)}
          >
            <div className="category-icon">{item.icon}</div>
            <div className="category-name">{item.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

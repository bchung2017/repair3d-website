import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import CategoryGrid from "./components/CategoryGrid";
import Footer from "./components/Footer";
import { sidebarLinks, categorySections } from "./data/catalog";

export default function App() {
  const handleSidebarSelect = (label: string) => {
    // TODO: scroll to section or filter by category
    console.log("Selected category:", label);
  };

  const handleItemClick = (name: string) => {
    // TODO: navigate to category detail page
    console.log("Clicked item:", name);
  };

  return (
    <>
      <Header />
      <div className="container">
        <Sidebar links={sidebarLinks} onSelect={handleSidebarSelect} />
        <main className="content">
          <div className="breadcrumb">
            <a href="#">Home</a> &gt; All Categories
          </div>
          {categorySections.map((section) => (
            <CategoryGrid
              key={section.title}
              section={section}
              onItemClick={handleItemClick}
            />
          ))}
        </main>
      </div>
      <Footer />
    </>
  );
}

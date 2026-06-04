import { ChevronDown, ChevronRight, Recycle, Sun, Leaf, Sprout, Bike, Home } from "lucide-react";
import { useState } from "react";

export interface SubCategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  subcategories: SubCategory[];
}

interface SidebarProps {
  onSubcategoryClick: (categoryId: string, subcategoryId: string) => void;
  selectedSubcategoryId: string | null;
  isOrangeMode: boolean;
}

export const categories: Category[] = [
  {
    id: "home",
    name: "Accueil",
    icon: Home,
    subcategories: [
      { id: "home", name: "Tous les Projets" }
    ]
  },
  {
    id: "recyclage",
    name: "Recyclage",
    icon: Recycle,
    subcategories: [
      { id: "plastic-recycling", name: "Recyclage Plastique" },
      { id: "home-composting", name: "Compostage Domestique" }
    ]
  },
  {
    id: "renewable-energy",
    name: "Énergies Renouvelables",
    icon: Sun,
    subcategories: [
      { id: "solar-energy", name: "Énergie Solaire" },
      { id: "wind-energy", name: "Énergie Éolienne" }
    ]
  },
  {
    id: "biodiversity",
    name: "Biodiversité",
    icon: Leaf,
    subcategories: [
      { id: "pollinators", name: "Protection des Pollinisateurs" },
      { id: "ecological-corridors", name: "Corridors Écologiques" }
    ]
  },
  {
    id: "urban-agriculture",
    name: "Agriculture Urbaine",
    icon: Sprout,
    subcategories: [
      { id: "shared-gardens", name: "Jardins Partagés" },
      { id: "permaculture", name: "Permaculture" }
    ]
  },
  {
    id: "soft-mobility",
    name: "Mobilité Douce",
    icon: Bike,
    subcategories: [
      { id: "cycling-infrastructure", name: "Infrastructures Cyclables" },
      { id: "electric-transport", name: "Transports Électriques" }
    ]
  }
];

export function Sidebar({ onSubcategoryClick, selectedSubcategoryId, isOrangeMode }: SidebarProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["home"]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <aside className={`w-full lg:w-72 bg-white/80 backdrop-blur-sm overflow-y-auto h-[calc(100vh-73px)] sticky top-[73px] transition-colors duration-500 ${isOrangeMode ? 'border-r border-orange-100' : 'border-r border-emerald-100'}`}>
      <div className={`p-4 transition-colors duration-500 ${isOrangeMode ? 'border-b border-orange-100' : 'border-b border-emerald-100'}`}>
        <h2 className={`font-semibold transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>Navigation</h2>
        <p className={`text-xs mt-1 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`}>Projets et ressources</p>
      </div>
      
      <nav className="p-3 space-y-2">
        {categories.map(category => {
          const Icon = category.icon;
          const isExpanded = expandedCategories.includes(category.id);
          
          return (
            <div key={category.id} className="space-y-1">
              <button
                onClick={() => toggleCategory(category.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors text-left group ${isOrangeMode ? 'hover:bg-orange-50' : 'hover:bg-emerald-50'}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
                  <span className={`text-sm font-medium transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>{category.name}</span>
                </div>
                {isExpanded ? (
                  <ChevronDown className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-500' : 'text-emerald-500'}`} />
                ) : (
                  <ChevronRight className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-500' : 'text-emerald-500'}`} />
                )}
              </button>
              
              {isExpanded && (
                <div className={`ml-6 space-y-1 border-l-2 pl-3 transition-colors duration-500 ${isOrangeMode ? 'border-orange-100' : 'border-emerald-100'}`}>
                  {category.subcategories.map(subcategory => {
                    const isSelected = selectedSubcategoryId === subcategory.id;
                    
                    return (
                      <button
                        key={subcategory.id}
                        onClick={() => onSubcategoryClick(category.id, subcategory.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-500 ${
                          isSelected
                            ? isOrangeMode 
                              ? "bg-orange-100 text-orange-900 font-medium"
                              : "bg-emerald-100 text-emerald-900 font-medium"
                            : isOrangeMode
                              ? "text-orange-700 hover:bg-orange-50"
                              : "text-emerald-700 hover:bg-emerald-50"
                        }`}
                      >
                        {subcategory.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
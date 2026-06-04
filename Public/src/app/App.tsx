import { useState } from "react";
import { Leaf } from "lucide-react";
import { Project } from "@/app/components/ProjectCard";
import { Sidebar } from "@/app/components/Sidebar";
import { ResourceContent } from "@/app/components/ResourceContent";
import { HomePage } from "@/app/components/HomePage";

// Mock data for environmental projects across France
const mockProjects: Project[] = [
  {
    id: "1",
    title: "Jardins Partagés de Belleville",
    description: "Création de jardins communautaires biologiques dans le quartier de Belleville pour favoriser la biodiversité urbaine et renforcer les liens sociaux. Plus de 50 parcelles cultivées par les résidents.",
    city: "Paris",
    region: "Île-de-France",
    category: "Agriculture urbaine",
    participants: 127,
    startDate: "2023-03-15",
    status: "active",
    image: "https://images.unsplash.com/photo-1598512752423-099d75d4865c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdhcmRlbiUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2ODgzMDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "2",
    title: "Transition Solaire Lyon Métropole",
    description: "Installation de panneaux solaires sur les toits des bâtiments publics et privés de la métropole lyonnaise. Objectif: 1000 installations d'ici 2026.",
    city: "Lyon",
    region: "Auvergne-Rhône-Alpes",
    category: "Énergies renouvelables",
    participants: 245,
    startDate: "2022-09-01",
    status: "active",
    image: "https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHJlbmV3YWJsZSUyMGVuZXJneXxlbnwxfHx8fDE3Njg4MTcwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "3",
    title: "Zéro Déchet Bordeaux",
    description: "Programme ambitieux de réduction des déchets et de valorisation des matières recyclables. Distribution de composteurs et ateliers de sensibilisation dans tous les quartiers.",
    city: "Bordeaux",
    region: "Nouvelle-Aquitaine",
    category: "Recyclage",
    participants: 1834,
    startDate: "2021-01-10",
    status: "active",
    image: "https://images.unsplash.com/photo-1637681262973-a516e647e826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjB3YXN0ZSUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzY4NzY3MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "4",
    title: "Forêt Urbaine de Toulouse",
    description: "Plantation de 50 000 arbres dans la métropole toulousaine pour créer des corridors écologiques et améliorer la qualité de l'air. Participation citoyenne active.",
    city: "Toulouse",
    region: "Occitanie",
    category: "Biodiversité",
    participants: 892,
    startDate: "2023-11-20",
    status: "active",
    image: "https://images.unsplash.com/photo-1616147102843-6f5f44fa9329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBiaW9kaXZlcnNpdHklMjBuYXR1cmV8ZW58MXx8fHwxNzY4ODMwNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "5",
    title: "Vélo Pour Tous - Marseille",
    description: "Développement d'un réseau de pistes cyclables sécurisées et création d'un service de vélos en libre-service accessible à tous les quartiers de la ville.",
    city: "Marseille",
    region: "Provence-Alpes-Côte d'Azur",
    category: "Mobilité douce",
    participants: 3421,
    startDate: "2022-05-15",
    status: "active",
    image: "https://images.unsplash.com/photo-1762829136528-ca892b27a76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwY2l0eSUyMHN1c3RhaW5hYmxlfGVufDF8fHx8MTc2ODgzMDU0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "6",
    title: "Énergie Éolienne Côtes-d'Armor",
    description: "Parc éolien citoyen dans les Côtes-d'Armor permettant à la population locale de participer financièrement et de bénéficier de l'énergie produite.",
    city: "Saint-Brieuc",
    region: "Bretagne",
    category: "Énergies renouvelables",
    participants: 567,
    startDate: "2021-08-01",
    status: "completed",
    image: "https://images.unsplash.com/photo-1656444159297-ffe2dcb2c030?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kJTIwdHVyYmluZSUyMGdyZWVuJTIwZW5lcmd5fGVufDF8fHx8MTc2ODgzMDU0OHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "7",
    title: "École Verte Strasbourg",
    description: "Programme d'éducation environnementale dans 30 écoles primaires de Strasbourg, incluant des ateliers sur le climat, la biodiversité et les éco-gestes.",
    city: "Strasbourg",
    region: "Grand Est",
    category: "Éducation",
    participants: 2156,
    startDate: "2024-09-01",
    status: "planned",
    image: "https://images.unsplash.com/photo-1598512752423-099d75d4865c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdhcmRlbiUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2ODgzMDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "8",
    title: "Sauvegarde des Abeilles - Lille",
    description: "Installation de ruches urbaines et création de zones florales dans les parcs et jardins publics pour protéger les pollinisateurs et sensibiliser les citoyens.",
    city: "Lille",
    region: "Hauts-de-France",
    category: "Biodiversité",
    participants: 423,
    startDate: "2023-04-22",
    status: "active",
    image: "https://images.unsplash.com/photo-1616147102843-6f5f44fa9329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBiaW9kaXZlcnNpdHklMjBuYXR1cmV8ZW58MXx8fHwxNzY4ODMwNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "9",
    title: "Compost Collectif Nantes",
    description: "Réseau de composteurs collectifs dans tous les quartiers de Nantes avec formations gratuites et suivi par des maîtres-composteurs bénévoles.",
    city: "Nantes",
    region: "Pays de la Loire",
    category: "Recyclage",
    participants: 1245,
    startDate: "2022-03-01",
    status: "active",
    image: "https://images.unsplash.com/photo-1637681262973-a516e647e826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjB3YXN0ZSUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzY4NzY3MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "10",
    title: "Ferme Solaire Nice",
    description: "Construction d'une grande ferme solaire communautaire permettant d'alimenter 5000 foyers en électricité verte. Projet participatif et innovant.",
    city: "Nice",
    region: "Provence-Alpes-Côte d'Azur",
    category: "Énergies renouvelables",
    participants: 689,
    startDate: "2024-06-01",
    status: "planned",
    image: "https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHJlbmV3YWJsZSUyMGVuZXJneXxlbnwxfHx8fDE3Njg4MTcwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "11",
    title: "Potagers Urbains Rennes",
    description: "Transformation de friches urbaines en potagers collectifs biologiques. Ateliers de permaculture et partage des récoltes entre les participants.",
    city: "Rennes",
    region: "Bretagne",
    category: "Agriculture urbaine",
    participants: 378,
    startDate: "2023-05-10",
    status: "active",
    image: "https://images.unsplash.com/photo-1598512752423-099d75d4865c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdhcmRlbiUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2ODgzMDU0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "12",
    title: "Mobilité Douce Grenoble",
    description: "Extension du réseau de transports doux avec nouvelles voies piétonnes, pistes cyclables et trottinettes électriques partagées pour réduire l'empreinte carbone.",
    city: "Grenoble",
    region: "Auvergne-Rhône-Alpes",
    category: "Mobilité douce",
    participants: 2847,
    startDate: "2023-01-15",
    status: "active",
    image: "https://images.unsplash.com/photo-1762829136528-ca892b27a76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwY2l0eSUyMHN1c3RhaW5hYmxlfGVufDF8fHx8MTc2ODgzMDU0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

// Map project categories to subcategory IDs
const categoryToSubcategoryMap: Record<string, string> = {
  "Recyclage": "plastic-recycling",
  "Énergies renouvelables": "solar-energy",
  "Biodiversité": "pollinators",
  "Agriculture urbaine": "shared-gardens",
  "Mobilité douce": "cycling-infrastructure",
  "Éducation": "shared-gardens" // Default mapping
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState<{ categoryId: string; subcategoryId: string } | null>(null);
  const [isOrangeMode, setIsOrangeMode] = useState(false);

  const handleClearFilters = () => {
    setSelectedCategory("all");
    setSelectedRegion("all");
    setSelectedStatus("all");
  };

  const handleSubcategoryClick = (categoryId: string, subcategoryId: string) => {
    setSelectedSubcategory({ categoryId, subcategoryId });
  };

  const handleProjectClick = (project: Project) => {
    // Map project to a relevant subcategory
    const subcategoryId = categoryToSubcategoryMap[project.category] || "shared-gardens";
    const categoryId = subcategoryId.includes("recycling") || subcategoryId.includes("composting") ? "recyclage" :
                       subcategoryId.includes("solar") || subcategoryId.includes("wind") ? "renewable-energy" :
                       subcategoryId.includes("pollinator") || subcategoryId.includes("corridor") ? "biodiversity" :
                       subcategoryId.includes("garden") || subcategoryId.includes("permaculture") ? "urban-agriculture" :
                       "soft-mobility";
    
    setSelectedSubcategory({ categoryId, subcategoryId });
  };

  // Determine if we're showing home or resource content
  const isHome = !selectedSubcategory || selectedSubcategory.subcategoryId === "home";

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isOrangeMode ? 'bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50' : 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50'}`}>
      {/* Header */}
      <header className={`bg-white/80 backdrop-blur-sm sticky top-0 z-40 transition-colors duration-500 ${isOrangeMode ? 'border-b border-orange-100' : 'border-b border-emerald-100'}`}>
        <div className="max-w-full mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-colors duration-500 ${isOrangeMode ? 'bg-gradient-to-br from-orange-500 to-amber-600' : 'bg-gradient-to-br from-emerald-500 to-teal-600'}`}>
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className={`transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>ÉcoBibliothèque</h1>
              <p className={`text-sm transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`}>Projets environnementaux en France</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-full">
        {/* Sidebar */}
        <Sidebar
          onSubcategoryClick={handleSubcategoryClick}
          selectedSubcategoryId={selectedSubcategory?.subcategoryId || null}
          isOrangeMode={isOrangeMode}
        />

        {/* Main Content Area */}
        <main className="flex-1 px-4 py-6">
          {isHome ? (
            <HomePage
              projects={mockProjects}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedRegion={selectedRegion}
              onRegionChange={setSelectedRegion}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              showFilters={showFilters}
              onToggleFilters={() => setShowFilters(!showFilters)}
              onClearFilters={handleClearFilters}
              onProjectClick={handleProjectClick}
              isOrangeMode={isOrangeMode}
            />
          ) : (
            <ResourceContent
              categoryId={selectedSubcategory.categoryId}
              subcategoryId={selectedSubcategory.subcategoryId}
              onClose={() => setSelectedSubcategory(null)}
              onOrangeModeChange={setIsOrangeMode}
            />
          )}
        </main>
      </div>
    </div>
  );
}
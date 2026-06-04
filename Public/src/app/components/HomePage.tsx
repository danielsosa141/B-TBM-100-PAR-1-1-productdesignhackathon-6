import { useMemo } from "react";
import { Leaf, TrendingUp, MapPin, Sparkles } from "lucide-react";
import { ProjectCard, Project } from "@/app/components/ProjectCard";
import { SearchFilter } from "@/app/components/SearchFilter";
import { Card } from "@/app/components/ui/card";

interface HomePageProps {
  projects: Project[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedRegion: string;
  onRegionChange: (region: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  showFilters: boolean;
  onToggleFilters: () => void;
  onClearFilters: () => void;
  onProjectClick: (project: Project) => void;
  isOrangeMode: boolean;
}

export function HomePage({
  projects,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedRegion,
  onRegionChange,
  selectedStatus,
  onStatusChange,
  showFilters,
  onToggleFilters,
  onClearFilters,
  onProjectClick,
  isOrangeMode
}: HomePageProps) {
  // Filter projects based on search and filters
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.city.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
      const matchesRegion = selectedRegion === "all" || project.region === selectedRegion;
      const matchesStatus = selectedStatus === "all" || project.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesRegion && matchesStatus;
    });
  }, [projects, searchTerm, selectedCategory, selectedRegion, selectedStatus]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalProjects = projects.length;
    const activeProjects = projects.filter(p => p.status === "active").length;
    const totalParticipants = projects.reduce((sum, p) => sum + p.participants, 0);
    const uniqueRegions = new Set(projects.map(p => p.region)).size;

    return { totalProjects, activeProjects, totalParticipants, uniqueRegions };
  }, [projects]);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className={`p-4 bg-white/60 backdrop-blur-sm transition-colors duration-500 ${isOrangeMode ? 'border-orange-100' : 'border-emerald-100'}`}>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
            <p className={`text-sm transition-colors duration-500 ${isOrangeMode ? 'text-orange-700' : 'text-emerald-700'}`}>Projets</p>
          </div>
          <p className={`text-2xl transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>{stats.totalProjects}</p>
        </Card>

        <Card className={`p-4 bg-white/60 backdrop-blur-sm transition-colors duration-500 ${isOrangeMode ? 'border-orange-100' : 'border-emerald-100'}`}>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
            <p className={`text-sm transition-colors duration-500 ${isOrangeMode ? 'text-orange-700' : 'text-emerald-700'}`}>Actifs</p>
          </div>
          <p className={`text-2xl transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>{stats.activeProjects}</p>
        </Card>

        <Card className={`p-4 bg-white/60 backdrop-blur-sm transition-colors duration-500 ${isOrangeMode ? 'border-orange-100' : 'border-emerald-100'}`}>
          <div className="flex items-center gap-2 mb-1">
            <Leaf className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
            <p className={`text-sm transition-colors duration-500 ${isOrangeMode ? 'text-orange-700' : 'text-emerald-700'}`}>Participants</p>
          </div>
          <p className={`text-2xl transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>{stats.totalParticipants.toLocaleString()}</p>
        </Card>

        <Card className={`p-4 bg-white/60 backdrop-blur-sm transition-colors duration-500 ${isOrangeMode ? 'border-orange-100' : 'border-emerald-100'}`}>
          <div className="flex items-center gap-2 mb-1">
            <MapPin className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
            <p className={`text-sm transition-colors duration-500 ${isOrangeMode ? 'text-orange-700' : 'text-emerald-700'}`}>Régions</p>
          </div>
          <p className={`text-2xl transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>{stats.uniqueRegions}</p>
        </Card>
      </div>

      {/* Search and Filters */}
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        selectedRegion={selectedRegion}
        onRegionChange={onRegionChange}
        selectedStatus={selectedStatus}
        onStatusChange={onStatusChange}
        showFilters={showFilters}
        onToggleFilters={onToggleFilters}
        onClearFilters={onClearFilters}
        isOrangeMode={isOrangeMode}
      />

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className={`text-sm transition-colors duration-500 ${isOrangeMode ? 'text-orange-700' : 'text-emerald-700'}`}>
          {filteredProjects.length} projet{filteredProjects.length !== 1 ? 's' : ''} trouvé{filteredProjects.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => onProjectClick(project)}
              isOrangeMode={isOrangeMode}
            />
          ))}
        </div>
      ) : (
        <Card className={`p-12 text-center bg-white/60 backdrop-blur-sm transition-colors duration-500 ${isOrangeMode ? 'border-orange-100' : 'border-emerald-100'}`}>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-500 ${isOrangeMode ? 'bg-orange-100' : 'bg-emerald-100'}`}>
            <Leaf className={`w-8 h-8 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
          </div>
          <h3 className={`mb-2 transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>Aucun projet trouvé</h3>
          <p className={`mb-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`}>Essayez de modifier vos critères de recherche</p>
        </Card>
      )}
    </div>
  );
}
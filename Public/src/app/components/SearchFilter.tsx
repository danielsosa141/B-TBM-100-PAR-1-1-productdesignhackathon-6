import { Search, Filter, X } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

interface SearchFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedRegion: string;
  onRegionChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  showFilters: boolean;
  onToggleFilters: () => void;
  onClearFilters: () => void;
  isOrangeMode: boolean;
}

export function SearchFilter({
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
  isOrangeMode
}: SearchFilterProps) {
  const hasActiveFilters = selectedCategory !== "all" || selectedRegion !== "all" || selectedStatus !== "all";

  return (
    <div className="space-y-3">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
          <Input
            type="text"
            placeholder="Rechercher un projet..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className={`pl-10 transition-colors duration-500 ${isOrangeMode ? 'border-orange-200 focus:border-orange-400 focus:ring-orange-400' : 'border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400'}`}
          />
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={onToggleFilters}
          className={`transition-colors duration-500 ${isOrangeMode ? `border-orange-200 ${showFilters ? 'bg-orange-50 text-orange-700' : 'text-orange-600'} hover:bg-orange-50` : `border-emerald-200 ${showFilters ? 'bg-emerald-50 text-emerald-700' : 'text-emerald-600'} hover:bg-emerald-50`}`}
        >
          <Filter className="w-5 h-5" />
        </Button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className={`space-y-3 p-4 rounded-xl animate-in slide-in-from-top-2 transition-colors duration-500 ${isOrangeMode ? 'bg-orange-50' : 'bg-green-50'}`}>
          <div className="flex items-center justify-between mb-2">
            <h4 className={`transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>Filtres</h4>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className={`transition-colors duration-500 ${isOrangeMode ? 'text-orange-700 hover:text-orange-800 hover:bg-orange-100' : 'text-emerald-700 hover:text-emerald-800 hover:bg-emerald-100'}`}
              >
                <X className="w-4 h-4 mr-1" />
                Effacer
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className={`text-sm mb-1.5 block transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>Catégorie</label>
              <Select value={selectedCategory} onValueChange={onCategoryChange}>
                <SelectTrigger className={`transition-colors duration-500 ${isOrangeMode ? 'border-orange-200 focus:ring-orange-400' : 'border-emerald-200 focus:ring-emerald-400'}`}>
                  <SelectValue placeholder="Toutes les catégories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les catégories</SelectItem>
                  <SelectItem value="Biodiversité">Biodiversité</SelectItem>
                  <SelectItem value="Énergies renouvelables">Énergies renouvelables</SelectItem>
                  <SelectItem value="Recyclage">Recyclage</SelectItem>
                  <SelectItem value="Agriculture urbaine">Agriculture urbaine</SelectItem>
                  <SelectItem value="Mobilité douce">Mobilité douce</SelectItem>
                  <SelectItem value="Éducation">Éducation environnementale</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className={`text-sm mb-1.5 block transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>Région</label>
              <Select value={selectedRegion} onValueChange={onRegionChange}>
                <SelectTrigger className={`transition-colors duration-500 ${isOrangeMode ? 'border-orange-200 focus:ring-orange-400' : 'border-emerald-200 focus:ring-emerald-400'}`}>
                  <SelectValue placeholder="Toutes les régions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les régions</SelectItem>
                  <SelectItem value="Île-de-France">Île-de-France</SelectItem>
                  <SelectItem value="Auvergne-Rhône-Alpes">Auvergne-Rhône-Alpes</SelectItem>
                  <SelectItem value="Nouvelle-Aquitaine">Nouvelle-Aquitaine</SelectItem>
                  <SelectItem value="Occitanie">Occitanie</SelectItem>
                  <SelectItem value="Provence-Alpes-Côte d'Azur">Provence-Alpes-Côte d'Azur</SelectItem>
                  <SelectItem value="Bretagne">Bretagne</SelectItem>
                  <SelectItem value="Grand Est">Grand Est</SelectItem>
                  <SelectItem value="Hauts-de-France">Hauts-de-France</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className={`text-sm mb-1.5 block transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>Statut</label>
              <Select value={selectedStatus} onValueChange={onStatusChange}>
                <SelectTrigger className={`transition-colors duration-500 ${isOrangeMode ? 'border-orange-200 focus:ring-orange-400' : 'border-emerald-200 focus:ring-emerald-400'}`}>
                  <SelectValue placeholder="Tous les statuts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="active">Actif</SelectItem>
                  <SelectItem value="completed">Terminé</SelectItem>
                  <SelectItem value="planned">Planifié</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}

      {/* Active Filter Badges */}
      {hasActiveFilters && !showFilters && (
        <div className="flex flex-wrap gap-2">
          {selectedCategory !== "all" && (
            <Badge className={`transition-colors duration-500 ${isOrangeMode ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-emerald-100 text-emerald-700 border-emerald-200'}`}>
              {selectedCategory}
              <button
                onClick={() => onCategoryChange("all")}
                className={`ml-1.5 rounded-full transition-colors duration-500 ${isOrangeMode ? 'hover:bg-orange-200' : 'hover:bg-emerald-200'}`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          {selectedRegion !== "all" && (
            <Badge className={`transition-colors duration-500 ${isOrangeMode ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-emerald-100 text-emerald-700 border-emerald-200'}`}>
              {selectedRegion}
              <button
                onClick={() => onRegionChange("all")}
                className={`ml-1.5 rounded-full transition-colors duration-500 ${isOrangeMode ? 'hover:bg-orange-200' : 'hover:bg-emerald-200'}`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          {selectedStatus !== "all" && (
            <Badge className={`transition-colors duration-500 ${isOrangeMode ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-emerald-100 text-emerald-700 border-emerald-200'}`}>
              {selectedStatus === "active" ? "Actif" : selectedStatus === "completed" ? "Terminé" : "Planifié"}
              <button
                onClick={() => onStatusChange("all")}
                className={`ml-1.5 rounded-full transition-colors duration-500 ${isOrangeMode ? 'hover:bg-orange-200' : 'hover:bg-emerald-200'}`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
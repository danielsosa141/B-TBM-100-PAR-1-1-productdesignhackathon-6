import { MapPin, Users, Calendar } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";

export interface Project {
  id: string;
  title: string;
  description: string;
  city: string;
  region: string;
  category: string;
  participants: number;
  startDate: string;
  status: "active" | "completed" | "planned";
  image: string;
}

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  isOrangeMode: boolean;
}

export function ProjectCard({ project, onClick, isOrangeMode }: ProjectCardProps) {
  const statusColors = {
    active: isOrangeMode ? "bg-orange-100 text-orange-700 border-orange-200" : "bg-emerald-100 text-emerald-700 border-emerald-200",
    completed: isOrangeMode ? "bg-amber-100 text-amber-700 border-amber-200" : "bg-teal-100 text-teal-700 border-teal-200",
    planned: isOrangeMode ? "bg-yellow-100 text-yellow-700 border-yellow-200" : "bg-green-100 text-green-700 border-green-200"
  };

  const statusLabels = {
    active: "Actif",
    completed: "Terminé",
    planned: "Planifié"
  };

  return (
    <Card 
      className="overflow-hidden cursor-pointer transition-all hover:shadow-lg active:scale-[0.98]"
      onClick={onClick}
    >
      <div className={`relative h-40 overflow-hidden transition-colors duration-500 ${isOrangeMode ? 'bg-gradient-to-br from-orange-50 to-amber-50' : 'bg-gradient-to-br from-green-50 to-emerald-50'}`}>
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <Badge 
          className={`absolute top-3 right-3 transition-colors duration-500 ${statusColors[project.status]}`}
          variant="outline"
        >
          {statusLabels[project.status]}
        </Badge>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className={`mb-1 transition-colors duration-500 ${isOrangeMode ? 'text-orange-900' : 'text-emerald-900'}`}>{project.title}</h3>
          <p className="text-sm text-slate-600 line-clamp-2">
            {project.description}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <MapPin className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
            <span>{project.city}, {project.region}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <Users className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
              <span>{project.participants} participants</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className={`w-4 h-4 transition-colors duration-500 ${isOrangeMode ? 'text-orange-600' : 'text-emerald-600'}`} />
              <span>{new Date(project.startDate).getFullYear()}</span>
            </div>
          </div>
        </div>

        <Badge className={`transition-colors duration-500 ${isOrangeMode ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`} variant="outline">
          {project.category}
        </Badge>
      </div>
    </Card>
  );
}
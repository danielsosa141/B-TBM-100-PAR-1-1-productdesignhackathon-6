import { X, MapPin, Users, Calendar, Leaf, ExternalLink } from "lucide-react";
import { Project } from "./ProjectCard";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { ScrollArea } from "@/app/components/ui/scroll-area";

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const statusColors = {
    active: "bg-emerald-100 text-emerald-700 border-emerald-200",
    completed: "bg-teal-100 text-teal-700 border-teal-200",
    planned: "bg-green-100 text-green-700 border-green-200"
  };

  const statusLabels = {
    active: "Actif",
    completed: "Terminé",
    planned: "Planifié"
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-4 duration-300">
        {/* Header Image */}
        <div className="relative h-56 overflow-hidden sm:rounded-t-2xl rounded-t-2xl bg-gradient-to-br from-green-50 to-emerald-50">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
          <Badge 
            className={`absolute bottom-4 left-4 ${statusColors[project.status]}`}
            variant="outline"
          >
            {statusLabels[project.status]}
          </Badge>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            <div>
              <h2 className="mb-2 text-emerald-900">{project.title}</h2>
              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200" variant="outline">
                {project.category}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                <MapPin className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-emerald-900">Localisation</p>
                  <p className="text-emerald-700">{project.city}, {project.region}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                <Users className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-emerald-900">Participants</p>
                  <p className="text-emerald-700">{project.participants} personnes impliquées</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                <Calendar className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-emerald-900">Date de début</p>
                  <p className="text-emerald-700">{new Date(project.startDate).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Leaf className="w-5 h-5 text-emerald-600" />
                <h3 className="text-emerald-900">Description du projet</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="pt-4 space-y-3">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                <ExternalLink className="w-4 h-4 mr-2" />
                En savoir plus
              </Button>
              <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                Participer au projet
              </Button>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

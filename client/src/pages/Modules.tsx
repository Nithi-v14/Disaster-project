import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ModuleCard from "@/components/ModuleCard";
import { Mountain, Flame, Waves, BookOpen, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { translations } from "@/data/translations";

type Language = 'english' | 'tamil' | 'hindi';

const Modules = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('english');
  const t = translations[currentLanguage];

  const handleLanguageChange = (language: Language) => {
    setCurrentLanguage(language);
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const allModules = useMemo(() => [
    {
      id: "earthquake",
      title: t.earthquakeTitle,
      description: t.earthquakeDescription,
      icon: <Mountain className="h-6 w-6" />,
      difficulty: "Beginner" as const,
      duration: "25 min",
      participants: 15420,
      progress: 0,
      variant: "earthquake" as const,
      isCompleted: false,
      category: "natural"
    },
    {
      id: "fire",
      title: t.fireTitle, 
      description: t.fireDescription,
      icon: <Flame className="h-6 w-6" />,
      difficulty: "Intermediate" as const,
      duration: "30 min",
      participants: 12680,
      progress: 0,
      variant: "fire" as const,
      isCompleted: false,
      category: "human-made"
    },
    {
      id: "flood",
      title: t.floodTitle,
      description: t.floodDescription,
      icon: <Waves className="h-6 w-6" />,
      difficulty: "Beginner" as const,
      duration: "20 min", 
      participants: 18230,
      progress: 0,
      variant: "flood" as const,
      isCompleted: false,
      category: "natural"
    }
  ], [t]);

  const [modules, setModules] = useState(allModules);

  useEffect(() => {
    setModules(allModules);
  }, [allModules]);

  useEffect(() => {
    const completedModules = JSON.parse(localStorage.getItem('completedModules') || '{}');
    
    setModules(prevModules => 
      prevModules.map(module => {
        const completedData = completedModules[module.id];
        if (completedData) {
          return {
            ...module,
            isCompleted: completedData.completed,
            progress: completedData.score,
          };
        }
        return module;
      })
    );
  }, [currentLanguage, allModules]);

  const categories = [
    { id: "all", label: t.allModulesCategory, count: modules.length },
    { id: "natural", label: t.naturalDisastersCategory, count: modules.filter(m => m.category === "natural").length },
    { id: "human-made", label: t.humanMadeCategory, count: modules.filter(m => m.category === "human-made").length }
  ];

  const filteredModules = modules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || module.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-hero py-16 relative">
        <div className="absolute top-4 right-4">
          <Select onValueChange={(value: Language) => handleLanguageChange(value)} defaultValue={currentLanguage}>
            <SelectTrigger className="w-[180px] bg-white/20 text-white border-white/30">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="hindi">हिंदी</SelectItem>
              <SelectItem value="tamil">தமிழ்</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <BookOpen className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {t.modulesTitle}
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              {t.modulesSubtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
              >
                <span>{category.label}</span>
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module, index) => (
            <div
              key={module.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ModuleCard {...module} />
            </div>
          ))}
        </div>

        {filteredModules.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">
              {t.noModulesFound}
            </h3>
            <p className="text-muted-foreground">
              {t.noModulesSuggestion}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modules;
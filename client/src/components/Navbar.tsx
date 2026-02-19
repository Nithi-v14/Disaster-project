import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, BookOpen, Play, AlertTriangle, BarChart3, Menu, LogOut, User } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Get current user
  const getCurrentUser = () => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  };

  const currentUser = getCurrentUser();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isAuthenticated');
    toast({
      title: "Logged out successfully",
      description: "See you soon! Stay prepared! 👋",
    });
    navigate('/login');
  };

  const navItems = [
    { name: "Home", path: "/Index", icon: Shield },
    { name: "Modules", path: "/modules", icon: BookOpen },
    { name: "Simulation", path: "/simulation", icon: Play },
    // { name: "Emergency", path: "/emergency", icon: AlertTriangle },
    { name: "Dashboard", path: "/dashboard", icon: BarChart3 },
  ];

  return (
    <nav className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/Index" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-hero rounded-xl shadow-soft group-hover:shadow-medium transition-all duration-300">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-foreground">DisasterEd</h1>
              <p className="text-xs text-muted-foreground">Preparedness Platform</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.name} to={item.path}>
                  <Button
                    variant="ghost"
                    className="flex items-center space-x-2 hover:bg-accent/50 transition-all duration-300"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* User Info & Navigation */}
          <div className="flex items-center space-x-4">
            {/* User Info */}
            {currentUser && (
              <div className="hidden sm:flex items-center space-x-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Welcome, <span className="font-medium text-foreground">{currentUser.name}</span>
                </span>
                {currentUser.type && (
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full capitalize">
                    {currentUser.type}
                  </span>
                )}
              </div>
            )}

            {/* Emergency Button */}
            <Link to="/emergency" className="hidden sm:block">
              <Button variant="emergency" size="sm">
                <AlertTriangle className="h-4 w-4" />
                <span className="hidden lg:inline">Emergency</span>
              </Button>
            </Link>

            {/* Logout Button */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="flex items-center space-x-1 hidden sm:flex"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden lg:inline">Logout</span>
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {/* User info on mobile */}
              {currentUser && (
                <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg mb-2">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{currentUser.name}</span>
                    {currentUser.type && (
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full capitalize">
                        {currentUser.type}
                      </span>
                    )}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleLogout}
                    className="flex items-center space-x-1"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                </div>
              )}
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button
                      variant="ghost"
                      className="w-full justify-start space-x-2"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const showNavbar = location.pathname !== "/login" && location.pathname !== "/"&& location.pathname !== "/register";

  return (
    <div className="min-h-screen bg-background">
      {showNavbar && <Navbar />}
      {children}
    </div>
  );
};

export default Layout;

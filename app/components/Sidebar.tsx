'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { 
  Home, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Users, 
  MessageCircle, 
  User, 
  Bell, 
  CreditCard,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLayout } from "@/app/(dashboard)/layout";
import primeradLog from "@/assets/primerad-log.png";
import primeradLogoS from "@/assets/primrad-small-logo.jpeg";

const Sidebar = () => {
  const { sidebarCollapsed, setSidebarCollapsed, mobileOpen, setMobileOpen } = useLayout();
  const pathname = usePathname();

  const navigationItems = [
    { icon: Home, label: "Dashboard", path: "/dashboard", badge: null },
    { icon: BookOpen, label: "Enrolled Programs", path: "/enrolled-programs", badge: "3" },
    { icon: GraduationCap, label: "Fellowship Programs", path: "/fellowship", badge: null },
    { icon: FileText, label: "Open Access", path: "/resources", badge: "New" },
  ];

  const communityItems = [
    { icon: Users, label: "The Hub", path: "/hub", badge: null },
    { icon: MessageCircle, label: "Forum", path: "/forum", badge: "12" },
  ];

  const profileItems = [
    { icon: User, label: "My Profile", path: "/profile", badge: null },
    { icon: Bell, label: "Notifications", path: "/notifications", badge: "5" },
    { icon: CreditCard, label: "Payments", path: "/subscription", badge: null },
  ];

  const NavItem = ({ icon: Icon, label, path, badge }: {
    icon: any;
    label: string;
    path: string;
    badge: string | null;
  }) => {
    const isActive = pathname === path || pathname.startsWith(path + '/');
    
    return (
      <Link
        href={path}
        onClick={() => setMobileOpen(false)}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl transition-all duration-300 group relative",
          "hover:bg-primary/10 hover:shadow-soft",
          isActive && "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-medium",
          sidebarCollapsed && "justify-center px-2 sm:px-3 lg:px-2"
        )}
      >
        <Icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
        {(!sidebarCollapsed || mobileOpen) && (
          <>
            <span className="font-medium text-sm sm:text-base whitespace-nowrap">{label}</span>
            {badge && (
              <span className="ml-auto bg-accent text-accent-foreground text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full font-medium">
                {badge}
              </span>
            )}
          </>
        )}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-card/80 backdrop-blur-sm"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-30" 
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-screen bg-card/95 overflow-y-scroll backdrop-blur-xl border-r border-border/50 transition-all duration-300 flex flex-col shadow-lg z-40",
        // Desktop styles with dynamic width
        "hidden lg:flex",
        sidebarCollapsed ? "lg:w-20" : "lg:w-72",
        // Mobile styles
        "lg:block",
        mobileOpen ? "flex w-80 h-full" : "hidden"
      )}>
        <div className="p-4 sm:p-6 border-b border-border/50 flex-shrink-0">
          <div className={`items-center ${sidebarCollapsed ? "grid justify-between items-center" : "flex justify-center items-center"}`}>
            {(!sidebarCollapsed || mobileOpen) && (
              <div className="flex items-center gap-2 sm:gap-3 justify-center">
                <div>
                  <h1 className="text-base sm:text-lg font-bold text-foreground whitespace-nowrap">
                    <Image 
                      src={primeradLog} 
                      alt="PrimeRad Logo" 
                      width={160}
                      height={40}
                      className="h-8 w-auto"
                    />
                  </h1>
                </div>
              </div>
            )}

            {sidebarCollapsed && (
              <Image 
                src={primeradLogoS} 
                alt="PrimeRad Small Logo" 
                width={32}
                height={32}
                className="h-8 w-8"
              />
            )}
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hover:bg-primary rounded-lg sm:rounded-xl hidden lg:flex flex-shrink-0"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-6 sm:space-y-8 overflow-y-auto">
          <div>
            {(!sidebarCollapsed || mobileOpen) && (
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 sm:mb-4 px-1">
                Navigation
              </h3>
            )}
            <div className="space-y-1 sm:space-y-2">
              {navigationItems.map((item) => (
                <NavItem key={item.path} {...item} />
              ))}
            </div>
          </div>

          <div>
            {(!sidebarCollapsed || mobileOpen) && (
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 sm:mb-4 px-1">
                Community
              </h3>
            )}
            <div className="space-y-1 sm:space-y-2">
              {communityItems.map((item) => (
                <NavItem key={item.path} {...item} />
              ))}
            </div>
          </div>

          <div>
            {(!sidebarCollapsed || mobileOpen) && (
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 sm:mb-4 px-1">
                Account
              </h3>
            )}
            <div className="space-y-1 sm:space-y-2">
              {profileItems.map((item) => (
                <NavItem key={item.path} {...item} />
              ))}
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;

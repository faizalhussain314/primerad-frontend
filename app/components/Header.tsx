'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, MessageSquare, Search, User, Settings, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from "@/lib/utils";
import { useLayout } from "@/app/(dashboard)/layout";
import { useAuthStore } from '../store/auth.store';

const Header = () => {
  const { sidebarCollapsed } = useLayout();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  // Mock notifications - replace with real data
  const notifications = [
    { id: 1, message: 'New assignment available', time: '5 min ago', read: false },
    { id: 2, message: 'Course progress updated', time: '1 hour ago', read: true },
    { id: 3, message: 'Forum reply received', time: '2 hours ago', read: false },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleTicketNavigation = () => {
    router.push('/support/raise-ticket');
  };

  const { logout } = useAuthStore();

  const handleLogout = async () => {
    // Add your logout logic here
    console.log('Logging out...');
     await logout();  
    router.push('/auth/login');
  };

  return (
    <header className={cn(
      "fixed top-0 right-0 h-16 sm:h-20 bg-card/95 backdrop-blur-xl border-b border-border/50 px-4 sm:px-6 lg:px-8 flex items-center justify-between shadow-soft z-20 transition-all duration-300",
      // Dynamic left positioning based on sidebar state
      "left-0 lg:left-20", // Default collapsed
      !sidebarCollapsed && "lg:left-72" // Expanded
    )}>
      <div className="flex items-center gap-4 sm:gap-6 flex-1">
        {/* Logo for mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">P</span>
          </div>
        </div>

        <div className="relative flex-1 max-w-md lg:max-w-lg">
          <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 sm:h-5 sm:w-5" />
          <Input 
            placeholder="Search for a topic" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 sm:pl-12 w-full h-10 sm:h-12 bg-background/60 border-border/50 focus:border-primary rounded-lg sm:rounded-xl text-sm sm:text-base"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Support Ticket Button */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-lg sm:rounded-xl h-9 w-9 sm:h-11 sm:w-11"
          onClick={handleTicketNavigation}
        >
          <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
        </Button>
        
        {/* Notifications Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-lg sm:rounded-xl h-9 w-9 sm:h-11 sm:w-11 relative"
            >
              <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
              {unreadCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-3 w-3 sm:h-4 sm:w-4 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-3">
              <h3 className="font-semibold text-sm mb-3">Notifications</h3>
              <div className="space-y-2">
                {notifications.slice(0, 3).map((notification) => (
                  <div 
                    key={notification.id}
                    className={`p-2 rounded-md text-sm ${
                      !notification.read ? 'bg-blue-50 border-l-2 border-blue-500' : 'bg-gray-50'
                    }`}
                  >
                    <p className="text-gray-900">{notification.message}</p>
                    <p className="text-gray-500 text-xs mt-1">{notification.time}</p>
                  </div>
                ))}
              </div>
              <Button asChild variant="ghost" size="sm" className="w-full mt-3">
                <Link href="/notifications">View All Notifications</Link>
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Settings Button */}
        <Button 
          asChild
          variant="ghost" 
          size="icon" 
          className="text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-lg sm:rounded-xl h-9 w-9 sm:h-11 sm:w-11 hidden sm:flex"
        >
          <Link href="/settings">
            <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
        </Button>
        
        {/* User Profile Dropdown */}
        <div className="flex items-center gap-2 sm:gap-4 ml-2 sm:ml-4 pl-2 sm:pl-4 border-l border-border/50">
          <div className="text-right hidden sm:block">
            <p className="text-sm sm:text-base font-semibold text-foreground">Dr. Bhagyasri</p>
            <p className="text-xs sm:text-sm text-muted-foreground">Radiology Fellow</p>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="p-0 h-auto">
                <Avatar className="border-2 border-primary/20 h-9 w-9 sm:h-12 sm:w-12 cursor-pointer">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-sm sm:text-lg font-semibold">
                    DB
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="p-2">
                <p className="text-sm font-medium">Dr. Bhagyasri</p>
                <p className="text-xs text-gray-500">bhagyasri@example.com</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={handleLogout}
                className="text-red-600 focus:text-red-600"
              >
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;

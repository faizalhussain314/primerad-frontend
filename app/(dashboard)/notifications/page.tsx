'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Bell, 
  BookOpen, 
  Award, 
  MessageSquare,
  Users,
  Settings,
  Check,
  X,
  Filter,
  Search,
  MoreVertical,
  Archive,
  Trash2,
  Eye,
  EyeOff
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";

export default function NotificationsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "course",
      title: "New module available",
      message: "Advanced Knee Pathology module is now available in your MSK MRI course",
      time: "2 hours ago",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: false,
      icon: BookOpen,
      actionUrl: "/courses/1/module/5"
    },
    {
      id: 2,
      type: "achievement",
      title: "Certificate earned!",
      message: "Congratulations! You've earned a certificate for Cardiac MRI Interpretation",
      time: "1 day ago",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      read: false,
      icon: Award,
      actionUrl: "/certificates"
    },
    {
      id: 3,
      type: "forum",
      title: "Your question was answered",
      message: "Dr. Thompson replied to your question about meniscal tear diagnosis",
      time: "2 days ago",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      read: true,
      icon: MessageSquare,
      actionUrl: "/forum/discussion/123"
    },
    {
      id: 4,
      type: "system",
      title: "Course enrollment confirmation",
      message: "You've successfully enrolled in Spine Imaging Fellowship | Batch 1",
      time: "1 week ago",
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      read: true,
      icon: Users,
      actionUrl: "/enrolled-programs"
    },
    {
      id: 5,
      type: "course",
      title: "Assignment deadline reminder",
      message: "Your MSK MRI case study assignment is due in 2 days",
      time: "3 hours ago",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      read: false,
      icon: BookOpen,
      actionUrl: "/courses/1/assignments"
    },
    {
      id: 6,
      type: "forum",
      title: "New discussion in your topic",
      message: "3 new replies in 'Shoulder Impingement Cases' discussion",
      time: "5 hours ago",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      read: false,
      icon: MessageSquare,
      actionUrl: "/forum/discussion/456"
    },
    {
      id: 7,
      type: "system",
      title: "Profile completion bonus",
      message: "You've earned 500 points for completing your profile!",
      time: "3 days ago",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      read: true,
      icon: Award,
      actionUrl: "/profile"
    }
  ]);

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || 
                       (filterType === 'unread' && !notification.read) ||
                       (filterType === 'read' && notification.read) ||
                       notification.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
    toast({
      title: "All notifications marked as read",
      description: "You're all caught up!",
    });
  };

  const handleMarkAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const handleMarkAsUnread = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: false } : notification
      )
    );
  };

  const handleDeleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
    toast({
      title: "Notification deleted",
      description: "The notification has been removed.",
    });
  };

  const handleNotificationClick = (notification: typeof notifications[0]) => {
    if (!notification.read) {
      handleMarkAsRead(notification.id);
    }
    if (notification.actionUrl) {
      router.push(notification.actionUrl);
    }
  };

  const handleSettings = () => {
    router.push('/settings#notifications');
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'course': return 'text-blue-600';
      case 'achievement': return 'text-green-600';
      case 'forum': return 'text-purple-600';
      case 'system': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'course': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'achievement': return 'bg-green-50 text-green-700 border-green-200';
      case 'forum': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'system': return 'bg-orange-50 text-orange-700 border-orange-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const achievementCount = notifications.filter(n => n.type === "achievement").length;
  const forumCount = notifications.filter(n => n.type === "forum").length;

  return (
    <div className="space-y-6 sm:space-y-8 mt-5">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Notifications</h1>
          <p className="text-lg text-muted-foreground mt-2">
            Stay updated with your learning progress and activities
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleMarkAllRead} disabled={unreadCount === 0}>
            <Check className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
          <Button variant="outline" onClick={handleSettings}>
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>
      </div>

      {/* Notification Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bell className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{unreadCount}</p>
                <p className="text-sm text-muted-foreground">Unread</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 rounded-lg">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{achievementCount}</p>
                <p className="text-sm text-muted-foreground">Achievements</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 rounded-lg">
                <MessageSquare className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{forumCount}</p>
                <p className="text-sm text-muted-foreground">Forum Updates</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search notifications..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Notifications</SelectItem>
                <SelectItem value="unread">Unread Only</SelectItem>
                <SelectItem value="read">Read Only</SelectItem>
                <SelectItem value="course">Course Updates</SelectItem>
                <SelectItem value="achievement">Achievements</SelectItem>
                <SelectItem value="forum">Forum Activity</SelectItem>
                <SelectItem value="system">System Notifications</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Filter Results Info */}
          {(searchQuery || filterType !== 'all') && (
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredNotifications.length} of {notifications.length} notifications
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">No notifications found</h3>
              <p className="text-muted-foreground">
                {searchQuery || filterType !== 'all' 
                  ? "Try adjusting your search criteria or filters."
                  : "You're all caught up! No new notifications."
                }
              </p>
              {(searchQuery || filterType !== 'all') && (
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery('');
                    setFilterType('all');
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <Card 
                key={notification.id} 
                className={`transition-all duration-200 cursor-pointer hover:shadow-md ${
                  notification.read ? 'opacity-75' : 'border-primary/20 bg-primary/5'
                }`}
                onClick={() => handleNotificationClick(notification)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg ${
                      notification.read ? 'bg-muted' : 'bg-primary/10'
                    }`}>
                      <Icon className={`h-5 w-5 ${
                        notification.read ? 'text-muted-foreground' : getTypeColor(notification.type)
                      }`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-foreground truncate">
                              {notification.title}
                            </h3>
                            <Badge 
                              variant="outline" 
                              className={`text-xs capitalize ${getTypeBadgeColor(notification.type)}`}
                            >
                              {notification.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {notification.time}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2 shrink-0">
                          {!notification.read && (
                            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                              New
                            </Badge>
                          )}
                          
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {notification.read ? (
                                <DropdownMenuItem onClick={(e) => {
                                  e.stopPropagation();
                                  handleMarkAsUnread(notification.id);
                                }}>
                                  <EyeOff className="h-4 w-4 mr-2" />
                                  Mark as Unread
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem onClick={(e) => {
                                  e.stopPropagation();
                                  handleMarkAsRead(notification.id);
                                }}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  Mark as Read
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteNotification(notification.id);
                                }}
                                className="text-red-600 focus:text-red-600"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Load More Button (if you have pagination) */}
      {filteredNotifications.length > 0 && filteredNotifications.length >= 10 && (
        <div className="text-center">
          <Button variant="outline">
            Load More Notifications
          </Button>
        </div>
      )}
    </div>
  );
}

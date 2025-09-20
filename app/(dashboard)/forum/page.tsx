'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  MessageSquare, 
  Heart, 
  Reply, 
  Search,
  Filter,
  Plus,
  TrendingUp,
  Clock,
  Eye,
  Users,
  Award,
  CheckCircle,
  Pin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ForumPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const forumPosts = [
    {
      id: 1,
      title: "Challenging case: T2 hyperintense lesion in posterior horn of medial meniscus",
      author: "Dr. Sarah Chen",
      authorType: "Student" as const,
      replies: 12,
      likes: 24,
      timeAgo: "3 hours ago",
      lastActivity: "2024-03-15T14:00:00Z",
      hasAnswerFromFaculty: true,
      category: "MSK MRI",
      views: 156,
      isPinned: false,
      isHot: true,
      lastReplyBy: "Prof. Martinez"
    },
    {
      id: 2,
      title: "Best approach for evaluating rotator cuff tears in elderly patients?",
      author: "Dr. Michael Rodriguez",
      authorType: "Student" as const,
      replies: 8,
      likes: 15,
      timeAgo: "6 hours ago",
      lastActivity: "2024-03-15T11:00:00Z",
      hasAnswerFromFaculty: true,
      category: "Shoulder Imaging",
      views: 89,
      isPinned: false,
      isHot: false,
      lastReplyBy: "Dr. Chen"
    },
    {
      id: 3,
      title: "Protocol optimization for 3T MRI shoulder arthrography",
      author: "Prof. David Thompson",
      authorType: "Faculty" as const,
      replies: 15,
      likes: 45,
      timeAgo: "1 day ago",
      lastActivity: "2024-03-14T17:00:00Z",
      hasAnswerFromFaculty: false,
      category: "Technical",
      views: 234,
      isPinned: true,
      isHot: true,
      lastReplyBy: "Dr. Liu"
    },
    {
      id: 4,
      title: "Differential diagnosis for bone marrow edema patterns",
      author: "Dr. Lisa Wang",
      authorType: "Student" as const,
      replies: 6,
      likes: 18,
      timeAgo: "2 days ago",
      lastActivity: "2024-03-13T10:00:00Z",
      hasAnswerFromFaculty: true,
      category: "Pathology",
      views: 145,
      isPinned: false,
      isHot: false,
      lastReplyBy: "Prof. Thompson"
    },
    {
      id: 5,
      title: "How to differentiate between ACL partial vs complete tears on MRI?",
      author: "Dr. James Wilson",
      authorType: "Student" as const,
      replies: 22,
      likes: 38,
      timeAgo: "3 days ago",
      lastActivity: "2024-03-12T15:30:00Z",
      hasAnswerFromFaculty: true,
      category: "MSK MRI",
      views: 312,
      isPinned: false,
      isHot: true,
      lastReplyBy: "Dr. Martinez"
    },
    {
      id: 6,
      title: "Spine MRI artifact troubleshooting guide",
      author: "Prof. Emily Davis",
      authorType: "Faculty" as const,
      replies: 9,
      likes: 31,
      timeAgo: "5 days ago",
      lastActivity: "2024-03-10T09:15:00Z",
      hasAnswerFromFaculty: false,
      category: "Technical",
      views: 198,
      isPinned: false,
      isHot: false,
      lastReplyBy: "Dr. Rodriguez"
    }
  ];

  // Filter and sort posts
  const filteredPosts = forumPosts
    .filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'all' || 
                             post.category.toLowerCase().includes(filterCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      // Always show pinned posts first
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      
      switch (sortBy) {
        case 'recent':
          return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
        case 'popular':
          return (b.likes + b.views) - (a.likes + a.views);
        case 'replies':
          return b.replies - a.replies;
        case 'unanswered':
          return Number(!b.hasAnswerFromFaculty) - Number(!a.hasAnswerFromFaculty);
        default:
          return 0;
      }
    });

  const handleDiscussionClick = (postId: number) => {
    router.push(`/forum/discussion/${postId}`);
  };

  const handleNewPost = () => {
    router.push('/forum/new');
  };

  // Calculate statistics
  const totalPosts = forumPosts.length;
  const activePosts = forumPosts.filter(p => 
    new Date(p.lastActivity).getTime() > Date.now() - (24 * 60 * 60 * 1000)
  ).length;
  const answerRate = Math.round((forumPosts.filter(p => p.hasAnswerFromFaculty).length / totalPosts) * 100);

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6 mt-3 sm:mt-5">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
            Forum Discussions
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mt-1 sm:mt-2">
            Connect with fellow radiologists, ask questions, and share knowledge
          </p>
        </div>
        <Button className="self-start lg:self-auto shrink-0" onClick={handleNewPost}>
          <Plus className="mr-2 h-4 w-4" />
          <span className="hidden sm:inline">New Discussion</span>
          <span className="sm:hidden">New Post</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <MessageSquare className="h-5 w-5 sm:h-8 sm:w-8 text-primary shrink-0" />
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-bold">{totalPosts}</p>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Total Posts
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <TrendingUp className="h-5 w-5 sm:h-8 sm:w-8 text-success shrink-0" />
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-bold">{activePosts}</p>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Active Today
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <CheckCircle className="h-5 w-5 sm:h-8 sm:w-8 text-accent shrink-0" />
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-bold">{answerRate}%</p>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Answer Rate
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search discussions..." 
                className="pl-10 text-sm sm:text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3 sm:gap-4">
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-full sm:w-[180px] text-sm sm:text-base">
                  <Filter className="h-4 w-4 mr-2 shrink-0" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="msk">MSK MRI</SelectItem>
                  <SelectItem value="spine">Spine Imaging</SelectItem>
                  <SelectItem value="shoulder">Shoulder Imaging</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="pathology">Pathology</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[180px] text-sm sm:text-base">
                  <Clock className="h-4 w-4 mr-2 shrink-0" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="replies">Most Replies</SelectItem>
                  <SelectItem value="unanswered">Unanswered</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Filter Results Info */}
          {(searchQuery || filterCategory !== 'all') && (
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredPosts.length} of {forumPosts.length} discussions
            </div>
          )}
        </CardContent>
      </Card>

      {/* Forum Posts */}
      <div className="space-y-3 sm:space-y-4">
        {filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">No discussions found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery || filterCategory !== 'all' 
                  ? "Try adjusting your search criteria or browse all discussions."
                  : "Be the first to start a discussion!"
                }
              </p>
              <div className="flex gap-2 justify-center">
                {(searchQuery || filterCategory !== 'all') && (
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setFilterCategory('all');
                    }}
                  >
                    Clear Filters
                  </Button>
                )}
                <Button onClick={handleNewPost}>
                  <Plus className="mr-2 h-4 w-4" />
                  Start Discussion
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          filteredPosts.map((post) => (
            <Card 
              key={post.id} 
              className="hover:shadow-lg transition-all duration-300 cursor-pointer group relative"
              onClick={() => handleDiscussionClick(post.id)}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex gap-3 sm:gap-4">
                  {/* Avatar - Hidden on very small screens */}
                  <Avatar className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 hidden xs:flex">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs sm:text-sm">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0 space-y-2 sm:space-y-3">
                    {/* Title and Categories */}
                    <div className="space-y-2">
                      <div className="flex flex-col xs:flex-row xs:items-start xs:justify-between gap-2">
                        <div className="flex items-start gap-2 flex-1 min-w-0">
                          {post.isPinned && (
                            <Pin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          )}
                          <h3 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                            {post.title}
                          </h3>
                        </div>
                        <div className="flex gap-1 sm:gap-2 shrink-0 self-start">
                          {post.isHot && (
                            <Badge variant="destructive" className="text-xs px-2 py-1 whitespace-nowrap">
                              🔥 Hot
                            </Badge>
                          )}
                          <Badge 
                            variant={post.category === "Technical" ? "secondary" : "outline"} 
                            className="text-xs px-2 py-1 whitespace-nowrap"
                          >
                            {post.category}
                          </Badge>
                          {post.hasAnswerFromFaculty && (
                            <>
                              <Badge className="bg-success/10 text-success border-success/20 text-xs px-2 py-1 whitespace-nowrap hidden sm:inline-flex">
                                Faculty Answered
                              </Badge>
                              <Badge className="bg-success/10 text-success border-success/20 text-xs px-2 py-1 sm:hidden">
                                ✓ Faculty
                              </Badge>
                            </>
                          )}
                        </div>
                      </div>
                      
                      {/* Author Info */}
                      <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                        <span className="font-medium text-foreground truncate max-w-[120px] sm:max-w-none">
                          {post.author}
                        </span>
                        <Badge 
                          variant={post.authorType === "Faculty" ? "default" : "secondary"} 
                          className="text-xs px-1.5 py-0.5 sm:px-2 sm:py-1"
                        >
                          {post.authorType}
                        </Badge>
                        <span className="text-muted-foreground hidden sm:inline">•</span>
                        <span className="text-muted-foreground text-xs">{post.timeAgo}</span>
                      </div>
                    </div>
                    
                    {/* Stats and Last Reply */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Reply className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>{post.replies}</span>
                          <span className="hidden sm:inline">replies</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>{post.likes}</span>
                          <span className="hidden sm:inline">likes</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>{post.views}</span>
                          <span className="hidden sm:inline">views</span>
                        </div>
                      </div>
                      
                      {/* Last Reply Info */}
                      {post.replies > 0 && (
                        <div className="hidden sm:block text-xs text-muted-foreground">
                          Last reply by <span className="font-medium">{post.lastReplyBy}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Popular Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Popular Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "MSK MRI", icon: Award, count: forumPosts.filter(p => p.category.includes("MSK")).length },
              { name: "Technical", icon: TrendingUp, count: forumPosts.filter(p => p.category === "Technical").length },
              { name: "Pathology", icon: Eye, count: forumPosts.filter(p => p.category === "Pathology").length },
              { name: "General", icon: MessageSquare, count: forumPosts.filter(p => !["MSK MRI", "Technical", "Pathology"].includes(p.category)).length }
            ].map((category, index) => (
              <div 
                key={index} 
                className="text-center p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted/70 transition-colors"
                onClick={() => setFilterCategory(category.name.toLowerCase())}
              >
                <category.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-medium">{category.name}</div>
                <div className="text-sm text-muted-foreground">
                  {category.count} discussions
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Community Guidelines */}
      <Card className="bg-muted/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Users className="h-6 w-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-foreground mb-2">Community Guidelines</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Be respectful and professional in all interactions</li>
                <li>• Share knowledge freely and cite sources when appropriate</li>
                <li>• Keep discussions focused on radiology and medical imaging</li>
                <li>• Search existing discussions before posting new questions</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

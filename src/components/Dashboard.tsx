import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Heart, MessageSquare, Calendar, Filter, TrendingUp, AlertCircle, Clock, CheckCircle, MapPin } from "lucide-react";
import IssueCard from "./IssueCard";
import CreateIssueDialog from "./CreateIssueDialog";
import { Issue, issueCategories } from "@/data/mockData";
import { indianStates } from "@/data/indianStates";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useAuthRedux } from "@/hooks/useAuthRedux";
import { useWebSocketRealtime } from "@/hooks/useWebSocketRealtime";
import { User } from "@/store/slices/authSlice";
import {
  fetchIssues,
  addIssue,
  upvoteIssue,
  deleteIssue,
  setSearchTerm,
  setCategoryFilter,
  setStatusFilter,
  setStateFilter,
} from "@/store/slices/issuesSlice";

interface DashboardProps {
  user: User;
}

const Dashboard = ({ user }: DashboardProps) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuthRedux();
  const { issues, filteredIssues, loading, filters } = useAppSelector(state => state.issues);
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  // WebSocket for real-time updates
  const { isConnected } = useWebSocketRealtime(`ws://${window.location.hostname}:5001`);

  // Fetch issues when component mounts
  useEffect(() => {
    // Only fetch if no issues are loaded (from localStorage or otherwise)
    if (issues.length === 0) {
      dispatch(fetchIssues());
    }
  }, [dispatch, issues.length]);

  const handleUpvote = (issueId: string) => {
    dispatch(upvoteIssue(issueId));
  };

  const handleDelete = (issueId: string) => {
    dispatch(deleteIssue(issueId));
  };

  const handleCreateIssue = (newIssue: Omit<Issue, 'id' | 'upvotes' | 'hasUpvoted' | 'reportedBy' | 'reportedAt'>) => {
    const issue: Issue = {
      ...newIssue,
      id: `issue_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      upvotes: 0,
      hasUpvoted: false,
      reportedBy: user.name,
      reportedAt: new Date().toISOString(),
    };
    
    dispatch(addIssue(issue));
    setShowCreateDialog(false);
  };

  // Handlers for filter changes
  const handleSearchChange = (value: string) => {
    dispatch(setSearchTerm(value));
  };

  const handleCategoryChange = (value: string) => {
    dispatch(setCategoryFilter(value));
  };

  const handleStatusChange = (value: string) => {
    dispatch(setStatusFilter(value));
  };

  const handleStateChange = (value: string) => {
    dispatch(setStateFilter(value));
  };

  // Calculate statistics
  const stats = {
    total: issues.length,
    open: issues.filter(issue => issue.status === 'open').length,
    inProgress: issues.filter(issue => issue.status === 'in-progress').length,
    resolved: issues.filter(issue => issue.status === 'resolved').length,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading community issues...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user.name}! <Badge variant="secondary">{user.role}</Badge>
            <Badge variant={isConnected ? "default" : "destructive"} className="ml-2">
              {isConnected ? "Live" : "Offline"}
            </Badge>
          </h1>
          <p className="text-muted-foreground">
            Stay updated on community issues and help drive positive change.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Issues</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">Community reports</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
              <Clock className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{stats.open}</div>
              <p className="text-xs text-muted-foreground">Awaiting attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{stats.inProgress}</div>
              <p className="text-xs text-muted-foreground">Being addressed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.resolved}</div>
              <p className="text-xs text-muted-foreground">Successfully fixed</p>
            </CardContent>
          </Card>
        </div>

        {/* Actions and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search issues..."
                value={filters.searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Select value={filters.category} onValueChange={handleCategoryChange}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-background border z-50">
                <SelectItem value="all">All Categories</SelectItem>
                {issueCategories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={filters.status} onValueChange={handleStatusChange}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-background border z-50">
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.state} onValueChange={handleStateChange}>
              <SelectTrigger className="w-[180px]">
                <MapPin className="h-4 w-4 mr-2" />
                <SelectValue placeholder="State" />
              </SelectTrigger>
              <SelectContent className="bg-background border z-50">
                <SelectItem value="all">All States</SelectItem>
                {indianStates.map(state => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {isAuthenticated && (
              <Button 
                onClick={() => setShowCreateDialog(true)}
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Report Issue
              </Button>
            )}
          </div>
        </div>

        {/* Issues List */}
        <div className="space-y-6">
          {filteredIssues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              onUpvote={handleUpvote}
              onDelete={handleDelete}
              user={user}
              canUpvote={isAuthenticated}
            />
          ))}
        </div>

        {filteredIssues.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No issues found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or be the first to report an issue.
            </p>
            <Button onClick={() => setShowCreateDialog(true)}>
              Report Your First Issue
            </Button>
          </div>
        )}
      </div>

      <CreateIssueDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onCreateIssue={handleCreateIssue}
      />
    </div>
  );
};

export default Dashboard;
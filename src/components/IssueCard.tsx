import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Calendar, User as UserIcon, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

import { Issue } from "@/data/mockData";
import { User } from "@/store/slices/authSlice";

interface IssueCardProps {
  issue: Issue;
  onUpvote: (issueId: string) => void;
  onDelete?: (issueId: string) => void;
  user?: User;
  canUpvote?: boolean;
}

const IssueCard = ({ issue, onUpvote, onDelete, user, canUpvote = true }: IssueCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "in-progress":
        return "bg-civic-orange/10 text-civic-orange border-civic-orange/20";
      case "resolved":
        return "bg-secondary/10 text-secondary border-secondary/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Infrastructure":
        return "bg-primary/10 text-primary border-primary/20";
      case "Roads":
        return "bg-civic-blue/10 text-civic-blue border-civic-blue/20";
      case "Parks":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "Traffic":
        return "bg-civic-orange/10 text-civic-orange border-civic-orange/20";
      case "Sanitation":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "Public Safety":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "Utilities":
        return "bg-primary/10 text-primary border-primary/20";
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const formatStatus = (status: string) => {
    if (!status) return 'Unknown';
    return status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 group cursor-pointer">
      {issue.images && issue.images.length > 0 && (
        <div className="relative overflow-hidden rounded-t-lg">
          <img 
            src={issue.images[0]} 
            alt={issue.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge className={cn("border", getStatusColor(issue.status))}>
              {formatStatus(issue.status)}
            </Badge>
          </div>
        </div>
      )}
      
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
              {issue.title}
            </CardTitle>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className={cn("text-xs", getCategoryColor(issue.category))}>
                {issue.category}
              </Badge>
              {(!issue.images || issue.images.length === 0) && (
                <Badge className={cn("border text-xs", getStatusColor(issue.status))}>
                  {formatStatus(issue.status)}
                </Badge>
              )}
            </div>
          </div>
          {user?.role === 'admin' && onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('Are you sure you want to delete this issue?')) {
                  onDelete(issue.id);
                }
              }}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {issue.description}
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{issue.location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{new Date(issue.reportedAt).toLocaleDateString()}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <UserIcon className="h-4 w-4" />
            <span>by {issue.reportedBy}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <Button
            variant={issue.hasUpvoted ? "default" : "outline"}
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              if (canUpvote) {
                onUpvote(issue.id);
              }
            }}
            disabled={!canUpvote}
            className={cn(
              "flex items-center gap-2 transition-all duration-200",
              issue.hasUpvoted 
                ? "bg-secondary hover:bg-secondary/90 text-secondary-foreground" 
                : "hover:bg-secondary/10 hover:text-secondary hover:border-secondary",
              !canUpvote && "opacity-50 cursor-not-allowed"
            )}
          >
            <Heart 
              className={cn(
                "h-4 w-4 transition-all duration-200",
                issue.hasUpvoted ? "fill-current" : ""
              )} 
            />
            <span className="font-medium">{issue.upvotes}</span>
          </Button>
          
          <div className="text-sm text-muted-foreground">
            {!canUpvote && (
              <span className="text-xs">Login to upvote • </span>
            )}
            {issue.upvotes === 1 ? "1 supporter" : `${issue.upvotes} supporters`}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default IssueCard;
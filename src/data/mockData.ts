export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  location: string;
  state: string;
  upvotes: number;
  hasUpvoted: boolean;
  reportedBy: string;
  reportedAt: string;
  images?: string[];
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  joinedAt: string;
}

// Initial mock data for issues
export const mockIssues: Issue[] = [
  {
    id: "issue_1",
    title: "Broken streetlight on MG Road",
    description: "The streetlight near MG Road metro station has been out for 3 weeks, creating unsafe conditions for pedestrians.",
    category: "Infrastructure",
    status: "open",
    priority: "high",
    location: "MG Road Metro Station",
    state: "Karnataka",
    upvotes: 24,
    hasUpvoted: false,
    reportedBy: "Priya Sharma",
    reportedAt: "2024-01-15T10:30:00Z",
    images: []
  },
  {
    id: "issue_2", 
    title: "Pothole causing vehicle damage on SG Highway",
    description: "Large pothole on SG Highway near Gota is causing damage to vehicles. Multiple cars have already been affected.",
    category: "Roads",
    status: "in-progress",
    priority: "high",
    location: "SG Highway, Gota",
    state: "Gujarat",
    upvotes: 18,
    hasUpvoted: true,
    reportedBy: "Raj Patel",
    reportedAt: "2024-01-12T14:20:00Z",
    images: []
  },
  {
    id: "issue_3",
    title: "Park benches need repair in Shivaji Park",
    description: "Several benches in Shivaji Park are broken and unsafe to use. Families with children are particularly affected.",
    category: "Parks",
    status: "open",
    priority: "medium",
    location: "Shivaji Park, Dadar",
    state: "Maharashtra",
    upvotes: 12,
    hasUpvoted: false,
    reportedBy: "Anil Mehta",
    reportedAt: "2024-01-10T09:15:00Z",
    images: []
  },
  {
    id: "issue_4",
    title: "Traffic light timing issues at Connaught Place",
    description: "The traffic light at Connaught Place has very short green phases, causing traffic backups during rush hour.",
    category: "Traffic",
    status: "resolved",
    priority: "medium",
    location: "Connaught Place",
    state: "Delhi",
    upvotes: 31,
    hasUpvoted: true,
    reportedBy: "Vikram Singh",
    reportedAt: "2024-01-05T16:45:00Z",
    images: []
  },
  {
    id: "issue_5",
    title: "Overflowing garbage bins in T. Nagar",
    description: "Public garbage bins on Ranganathan Street are consistently overflowing, creating sanitation concerns.",
    category: "Sanitation",
    status: "open",
    priority: "medium",
    location: "Ranganathan Street, T. Nagar",
    state: "Tamil Nadu",
    upvotes: 8,
    hasUpvoted: false,
    reportedBy: "Lakshmi Iyer",
    reportedAt: "2024-01-18T11:00:00Z",
    images: []
  },
  {
    id: "issue_6",
    title: "Playground equipment safety concerns in Eden Gardens",
    description: "Some playground equipment at Eden Gardens shows signs of wear and may pose safety risks to children.",
    category: "Parks",
    status: "in-progress",
    priority: "high",
    location: "Eden Gardens area",
    state: "West Bengal",
    upvotes: 22,
    hasUpvoted: false,
    reportedBy: "Sumit Ghosh",
    reportedAt: "2024-01-14T13:30:00Z",
    images: []
  },
  {
    id: "issue_7",
    title: "Water logging during monsoon in Sector 18",
    description: "Severe water logging occurs in Sector 18 during monsoon season, affecting daily commute and business.",
    category: "Infrastructure",
    status: "open",
    priority: "high",
    location: "Sector 18, Noida",
    state: "Uttar Pradesh",
    upvotes: 35,
    hasUpvoted: false,
    reportedBy: "Neha Gupta",
    reportedAt: "2024-01-20T08:15:00Z",
    images: []
  },
  {
    id: "issue_8",
    title: "Broken traffic signals in Banjara Hills",
    description: "Traffic signals at Road No. 12 junction have been malfunctioning for a week, causing traffic chaos.",
    category: "Traffic",
    status: "open",
    priority: "high",
    location: "Road No. 12, Banjara Hills",
    state: "Telangana",
    upvotes: 19,
    hasUpvoted: true,
    reportedBy: "Kiran Reddy",
    reportedAt: "2024-01-17T12:00:00Z",
    images: []
  }
];

// Mock users data
export const mockUsers: MockUser[] = [
  {
    id: "user_1",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    joinedAt: "2023-12-01T00:00:00Z"
  },
  {
    id: "user_2", 
    name: "Mike Chen",
    email: "mike.chen@email.com",
    joinedAt: "2023-11-15T00:00:00Z"
  },
  {
    id: "user_3",
    name: "Emily Rodriguez", 
    email: "emily.rodriguez@email.com",
    phone: "+1 (555) 987-6543",
    joinedAt: "2023-12-10T00:00:00Z"
  }
];

// Categories for issues
export const issueCategories = [
  "Infrastructure",
  "Roads", 
  "Parks",
  "Traffic",
  "Sanitation",
  "Public Safety",
  "Utilities",
  "Other"
];

// This structure makes it easy to replace with API calls later:
export const fetchIssues = async (): Promise<Issue[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...mockIssues];
};

export const fetchUsers = async (): Promise<MockUser[]> => {
  // Simulate API delay  
  await new Promise(resolve => setTimeout(resolve, 300));
  return [...mockUsers];
};
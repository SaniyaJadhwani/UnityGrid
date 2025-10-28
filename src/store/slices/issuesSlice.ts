// issuesSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Issue } from '@/data/mockData';

// NOTE: Uses your existing feedback endpoint, no API change needed
const API_BASE = (import.meta as any)?.env?.VITE_API_BASE || 'http://localhost:5001';

// LocalStorage utilities
const ISSUES_STORAGE_KEY = 'unity-grid-issues';

const saveIssuesToStorage = (issues: Issue[]) => {
  try {
    localStorage.setItem(ISSUES_STORAGE_KEY, JSON.stringify(issues));
  } catch (error) {
    console.error('Failed to save issues to localStorage:', error);
  }
};

const loadIssuesFromStorage = (): Issue[] => {
  try {
    const saved = localStorage.getItem(ISSUES_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Failed to load issues from localStorage:', error);
    return [];
  }
};

interface Announcement {
  id: string;
  message: string;
  timestamp: string;
  admin: string;
}

interface IssuesState {
  issues: Issue[];
  filteredIssues: Issue[];
  loading: boolean;
  error: string | null;
  filters: {
    searchTerm: string;
    category: string;
    status: string;
    state: string;
  };
  announcements: Announcement[];
}

const initialState: IssuesState = {
  issues: loadIssuesFromStorage(),
  filteredIssues: [],
  loading: false,
  error: null,
  filters: {
    searchTerm: '',
    category: 'all',
    status: 'all',
    state: 'all',
  },
  announcements: [],
};

// Preload filteredIssues
const loadedIssues = loadIssuesFromStorage();

// Dummy issues if none in localStorage
const dummyIssues: Issue[] = [
  {
    id: '1',
    title: 'Pothole on Main Street',
    description: 'Large pothole causing traffic hazards and potential vehicle damage.',
    category: 'Infrastructure',
    location: 'Mumbai, Maharashtra',
    state: 'Maharashtra',
    images: [],
    status: 'open',
    priority: 'high',
    upvotes: 15,
    hasUpvoted: false,
    reportedBy: 'Rajesh Kumar',
    reportedAt: '2023-10-01T10:00:00Z'
  },
  {
    id: '2',
    title: 'Broken Street Light',
    description: 'Street light has been out for weeks, increasing safety concerns at night.',
    category: 'Infrastructure',
    location: 'Delhi, Delhi',
    state: 'Delhi',
    images: [],
    status: 'in-progress',
    priority: 'medium',
    upvotes: 8,
    hasUpvoted: false,
    reportedBy: 'Priya Sharma',
    reportedAt: '2023-10-02T11:00:00Z'
  },
  {
    id: '3',
    title: 'Park Maintenance Needed',
    description: 'Park benches are broken and grass needs cutting.',
    category: 'Parks',
    location: 'Bangalore, Karnataka',
    state: 'Karnataka',
    images: [],
    status: 'open',
    priority: 'low',
    upvotes: 5,
    hasUpvoted: false,
    reportedBy: 'Amit Patel',
    reportedAt: '2023-10-03T12:00:00Z'
  },
  {
    id: '4',
    title: 'Traffic Signal Malfunction',
    description: 'Traffic signal at busy intersection is not working properly.',
    category: 'Traffic',
    location: 'Chennai, Tamil Nadu',
    state: 'Tamil Nadu',
    images: [],
    status: 'resolved',
    priority: 'high',
    upvotes: 22,
    hasUpvoted: false,
    reportedBy: 'Suresh Nair',
    reportedAt: '2023-10-04T13:00:00Z'
  },
  {
    id: '5',
    title: 'Garbage Collection Delay',
    description: 'Garbage has not been collected for 3 days in residential area.',
    category: 'Sanitation',
    location: 'Kolkata, West Bengal',
    state: 'West Bengal',
    images: [],
    status: 'open',
    priority: 'medium',
    upvotes: 12,
    hasUpvoted: false,
    reportedBy: 'Meera Das',
    reportedAt: '2023-10-05T14:00:00Z'
  },
  {
    id: '6',
    title: 'Police Response Time',
    description: 'Slow police response to emergency calls in the area.',
    category: 'Public Safety',
    location: 'Hyderabad, Telangana',
    state: 'Telangana',
    images: [],
    status: 'in-progress',
    priority: 'high',
    upvotes: 18,
    hasUpvoted: false,
    reportedBy: 'Vikram Reddy',
    reportedAt: '2023-10-06T15:00:00Z'
  },
  {
    id: '7',
    title: 'Water Supply Interruption',
    description: 'No water supply for 24 hours in multiple neighborhoods.',
    category: 'Utilities',
    location: 'Pune, Maharashtra',
    state: 'Maharashtra',
    images: [],
    status: 'open',
    priority: 'high',
    upvotes: 25,
    hasUpvoted: false,
    reportedBy: 'Anjali Joshi',
    reportedAt: '2023-10-07T16:00:00Z'
  },
  {
    id: '8',
    title: 'Illegal Parking Issue',
    description: 'Vehicles parked illegally blocking emergency access.',
    category: 'Traffic',
    location: 'Ahmedabad, Gujarat',
    state: 'Gujarat',
    images: [],
    status: 'open',
    priority: 'medium',
    upvotes: 7,
    hasUpvoted: false,
    reportedBy: 'Ravi Shah',
    reportedAt: '2023-10-08T17:00:00Z'
  },
  {
    id: '9',
    title: 'Power Outage',
    description: 'Frequent power outages affecting daily life.',
    category: 'Utilities',
    location: 'Jaipur, Rajasthan',
    state: 'Rajasthan',
    images: [],
    status: 'in-progress',
    priority: 'high',
    upvotes: 30,
    hasUpvoted: false,
    reportedBy: 'Sunita Singh',
    reportedAt: '2023-10-09T18:00:00Z'
  },
  {
    id: '10',
    title: 'Road Construction Delay',
    description: 'Road construction has been ongoing for months with no progress.',
    category: 'Infrastructure',
    location: 'Lucknow, Uttar Pradesh',
    state: 'Uttar Pradesh',
    images: [],
    status: 'open',
    priority: 'medium',
    upvotes: 14,
    hasUpvoted: false,
    reportedBy: 'Mohammad Ali',
    reportedAt: '2023-10-10T19:00:00Z'
  },
  {
    id: '11',
    title: 'Sewage Overflow',
    description: 'Sewage is overflowing into the streets causing health hazards.',
    category: 'Sanitation',
    location: 'Surat, Gujarat',
    state: 'Gujarat',
    images: [],
    status: 'open',
    priority: 'high',
    upvotes: 20,
    hasUpvoted: false,
    reportedBy: 'Kiran Patel',
    reportedAt: '2023-10-11T20:00:00Z'
  },
  {
    id: '12',
    title: 'Flooding in Low Areas',
    description: 'Heavy rains cause flooding in low-lying areas.',
    category: 'Infrastructure',
    location: 'Kochi, Kerala',
    state: 'Kerala',
    images: [],
    status: 'in-progress',
    priority: 'medium',
    upvotes: 9,
    hasUpvoted: false,
    reportedBy: 'Arun Nair',
    reportedAt: '2023-10-12T21:00:00Z'
  },
  {
    id: '13',
    title: 'School Bus Route Issue',
    description: 'School buses are not following designated routes.',
    category: 'Education',
    location: 'Indore, Madhya Pradesh',
    state: 'Madhya Pradesh',
    images: [],
    status: 'open',
    priority: 'low',
    upvotes: 6,
    hasUpvoted: false,
    reportedBy: 'Rekha Sharma',
    reportedAt: '2023-10-13T22:00:00Z'
  },
  {
    id: '14',
    title: 'Hospital Equipment Failure',
    description: 'Critical equipment in the local hospital is malfunctioning.',
    category: 'Healthcare',
    location: 'Bhopal, Madhya Pradesh',
    state: 'Madhya Pradesh',
    images: [],
    status: 'resolved',
    priority: 'high',
    upvotes: 28,
    hasUpvoted: false,
    reportedBy: 'Dr. Raj Gupta',
    reportedAt: '2023-10-14T23:00:00Z'
  },
  {
    id: '15',
    title: 'Market Noise Pollution',
    description: 'Excessive noise from the local market disturbing residents.',
    category: 'Environment',
    location: 'Varanasi, Uttar Pradesh',
    state: 'Uttar Pradesh',
    images: [],
    status: 'open',
    priority: 'medium',
    upvotes: 11,
    hasUpvoted: false,
    reportedBy: 'Sanjay Mishra',
    reportedAt: '2023-10-15T00:00:00Z'
  },
  {
    id: '16',
    title: 'Internet Connectivity Issues',
    description: 'Poor internet connectivity in the area affecting work and education.',
    category: 'Utilities',
    location: 'Guwahati, Assam',
    state: 'Assam',
    images: [],
    status: 'in-progress',
    priority: 'high',
    upvotes: 17,
    hasUpvoted: false,
    reportedBy: 'Priyanka Das',
    reportedAt: '2023-10-16T01:00:00Z'
  },
  {
    id: '17',
    title: 'Public Transport Delays',
    description: 'Frequent delays in public transport services.',
    category: 'Transportation',
    location: 'Patna, Bihar',
    state: 'Bihar',
    images: [],
    status: 'open',
    priority: 'medium',
    upvotes: 13,
    hasUpvoted: false,
    reportedBy: 'Aman Kumar',
    reportedAt: '2023-10-17T02:00:00Z'
  }
];

initialState.issues = [...loadedIssues, ...dummyIssues];
initialState.filteredIssues = initialState.issues;

/**
 * fetchIssues
 * Note: calls your /api/feedback endpoint (keeps backend untouched).
 * Be tolerant: server may return either an array or a single object.
 */
export const fetchIssues = createAsyncThunk('issues/fetchIssues', async (_, thunkAPI) => {
  try {
    const res = await fetch(`${API_BASE}/api/feedback`);
    if (!res.ok) throw new Error('Failed to fetch issues from server');
    const json = await res.json();

    const rawData = json?.data;
    const items = Array.isArray(rawData) ? rawData : rawData ? [rawData] : [];

    const serverIssues: Issue[] = items.map((it: any) => ({
      id: (it._id && String(it._id)) || it.id || String(Date.now()),
      title: it.title || it.name || '',
      description: it.description || it.message || '',
      category: it.category || 'Other',
      location: it.location || it.email || '',
      state: it.state || '',
      images: it.images || (it.image ? [it.image] : []),
      status: it.status || 'open',
      priority: it.priority || 'medium',
      upvotes: it.upvotes ?? 0,
      hasUpvoted: it.hasUpvoted ?? false,
      reportedBy: it.reportedBy || it.user?.name || 'Anonymous',
      reportedAt: it.reportedAt || it.createdAt || new Date().toISOString(),
    }));

    return serverIssues;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.message || 'Failed to fetch issues');
  }
});

export const deleteIssue = createAsyncThunk('issues/deleteIssue', async (issueId: string, thunkAPI) => {
  try {
    const state = thunkAPI.getState() as any;
    const token = state.auth?.user ? localStorage.getItem('unity-grid-token') : null;

    const res = await fetch(`${API_BASE}/api/feedback/${issueId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': token ? `Bearer ${token}` : '',
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || 'Failed to delete issue');
    }

    return issueId;
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.message || 'Failed to delete issue');
  }
});

const issuesSlice = createSlice({
  name: 'issues',
  initialState,
  reducers: {
    addIssue: (state, action: PayloadAction<Issue>) => {
      state.issues.unshift(action.payload);
      saveIssuesToStorage(state.issues);
      applyFilters(state);
    },
    removeIssue: (state, action: PayloadAction<string>) => {
      state.issues = state.issues.filter(issue => issue.id !== action.payload);
      saveIssuesToStorage(state.issues);
      applyFilters(state);
    },
    updateIssue: (state, action: PayloadAction<Issue>) => {
      const index = state.issues.findIndex((issue) => issue.id === action.payload.id);
      if (index !== -1) {
        state.issues[index] = action.payload;
        saveIssuesToStorage(state.issues);
        applyFilters(state);
      }
    },
    upvoteIssue: (state, action: PayloadAction<string>) => {
      const issue = state.issues.find((issue) => issue.id === action.payload);
      if (issue) {
        issue.hasUpvoted = !issue.hasUpvoted;
        // ensure upvotes stays >= 0
        issue.upvotes = Math.max(0, issue.upvotes + (issue.hasUpvoted ? 1 : -1));
        saveIssuesToStorage(state.issues);
        applyFilters(state);
      }
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.filters.searchTerm = action.payload;
      applyFilters(state);
    },
    setCategoryFilter: (state, action: PayloadAction<string>) => {
      state.filters.category = action.payload;
      applyFilters(state);
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.filters.status = action.payload;
      applyFilters(state);
    },
    setStateFilter: (state, action: PayloadAction<string>) => {
      state.filters.state = action.payload;
      applyFilters(state);
    },
    clearFilters: (state) => {
      state.filters = {
        searchTerm: '',
        category: 'all',
        status: 'all',
        state: 'all',
      };
      applyFilters(state);
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    addIssueRealtime: (state, action: PayloadAction<Issue>) => {
      // Check if issue already exists to avoid duplicates
      const existingIndex = state.issues.findIndex(issue => issue.id === action.payload.id);
      if (existingIndex === -1) {
        state.issues.unshift(action.payload);
        saveIssuesToStorage(state.issues);
        applyFilters(state);
      }
    },
    removeIssueRealtime: (state, action: PayloadAction<string>) => {
      state.issues = state.issues.filter(issue => issue.id !== action.payload);
      saveIssuesToStorage(state.issues);
      applyFilters(state);
    },
    addAnnouncement: (state, action: PayloadAction<Announcement>) => {
      state.announcements.unshift(action.payload);
      // Keep only last 10 announcements
      if (state.announcements.length > 10) {
        state.announcements = state.announcements.slice(0, 10);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIssues.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchIssues.fulfilled, (state, action) => {
        state.loading = false;
        if (state.issues.length === 0 && action.payload?.length) {
          state.issues = action.payload;
          saveIssuesToStorage(state.issues);
        }
        applyFilters(state);
      })
      .addCase(fetchIssues.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || action.error.message || 'Failed to fetch issues';
      })
      .addCase(deleteIssue.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteIssue.fulfilled, (state, action) => {
        state.issues = state.issues.filter(issue => issue.id !== action.payload);
        saveIssuesToStorage(state.issues);
        applyFilters(state);
      })
      .addCase(deleteIssue.rejected, (state, action) => {
        state.error = (action.payload as string) || action.error.message || 'Failed to delete issue';
      });
  },
});

// Filtering function
function applyFilters(state: IssuesState) {
  const { searchTerm, category, status, state: stateFilter } = state.filters;
  state.filteredIssues = state.issues.filter((issue) => {
    const matchesSearch =
      !searchTerm ||
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || issue.category === category;
    const matchesStatus = status === 'all' || issue.status === status;
    const matchesState = stateFilter === 'all' || issue.state === stateFilter;
    return matchesSearch && matchesCategory && matchesStatus && matchesState;
  });
}

export const {
  addIssue,
  removeIssue,
  updateIssue,
  upvoteIssue,
  setSearchTerm,
  setCategoryFilter,
  setStatusFilter,
  setStateFilter,
  clearFilters,
  setError,
  addIssueRealtime,
  removeIssueRealtime,
  addAnnouncement,
} = issuesSlice.actions;

export default issuesSlice.reducer;

/**
 * createIssueAndSync
 * - builds a partial issue object locally, saves to local state,
 * - then posts a minimal mapped payload to your existing /api/feedback endpoint (so backend unchanged)
 */
export const createIssueAndSync = (issue: Partial<Issue>) => {
  return async (dispatch: any) => {
    // build as Partial<Issue> to avoid strict-checking on required fields we don't know
    const partial: Partial<Issue> = {
      id:
        (issue as any).id ||
        (typeof crypto !== 'undefined' && (crypto as any).randomUUID
          ? (crypto as any).randomUUID()
          : String(Date.now())),
      title: issue.title || '',
      description: issue.description || '',
      category: issue.category || '',
      location: issue.location || '',
      state: issue.state || '',
      images: (issue as any).images
        ? (issue as any).images
        : (issue as any).image
        ? [(issue as any).image]
        : [],
      status: (issue as any).status || 'open',
      priority: (issue as any).priority || 'medium',
      upvotes: (issue as any).upvotes ?? 0,
      hasUpvoted: (issue as any).hasUpvoted ?? false,
      reportedBy: (issue as any).reportedBy || 'Anonymous',
      reportedAt: (issue as any).reportedAt || new Date().toISOString(),
    };

    // cast to Issue to satisfy reducer typing (we intentionally allow missing extra fields)
    const completeIssue = partial as unknown as Issue;

    // Save locally (optimistic)
    dispatch(addIssue(completeIssue));

    // Save to Mongo via feedback API (keeps backend unchanged)
    try {
      const res = await fetch(`${API_BASE}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // map to feedback shape that your server accepts
        body: JSON.stringify({
          name: completeIssue.title,
          email: completeIssue.location,
          message: completeIssue.description,
          category: completeIssue.category,
          status: completeIssue.status,
          state: completeIssue.state,
          priority: completeIssue.priority,
          upvotes: completeIssue.upvotes,
          reportedBy: completeIssue.reportedBy,
        }),
      });

      if (!res.ok) {
        const txt = await res.text();
        console.error('Server returned non-OK:', txt);
        dispatch(setError('Failed to save issue to server'));
        return;
      }

      const json = await res.json();
      const serverData = json?.data;
      if (serverData) {
        const serverObj = Array.isArray(serverData) ? serverData[0] : serverData;
        const normalized = {
          ...completeIssue,
          // server may return _id
          id: serverObj._id || serverObj.id || completeIssue.id,
        } as Issue;
        dispatch(updateIssue(normalized));
      }
    } catch (err) {
      console.error('Failed to save issue to server:', err);
      dispatch(setError('Failed to save issue to server (network)'));
    }
  };
};

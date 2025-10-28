// Using built-in fetch (Node 18+)

const API_BASE = 'http://localhost:5000';

const dummyIssues = [
  {
    name: 'Pothole on Main Street',
    email: 'Mumbai, Maharashtra',
    message: 'Large pothole causing traffic hazards and potential vehicle damage.',
    category: 'Infrastructure',
    status: 'open',
    state: 'Maharashtra',
    priority: 'high',
    upvotes: 15,
    reportedBy: 'Rajesh Kumar'
  },
  {
    name: 'Broken Street Light',
    email: 'Delhi, Delhi',
    message: 'Street light has been out for weeks, increasing safety concerns at night.',
    category: 'Infrastructure',
    status: 'in-progress',
    state: 'Delhi',
    priority: 'medium',
    upvotes: 8,
    reportedBy: 'Priya Sharma'
  },
  {
    name: 'Park Maintenance Needed',
    email: 'Bangalore, Karnataka',
    message: 'Park benches are broken and grass needs cutting.',
    category: 'Parks',
    status: 'open',
    state: 'Karnataka',
    priority: 'low',
    upvotes: 5,
    reportedBy: 'Amit Patel'
  },
  {
    name: 'Traffic Signal Malfunction',
    email: 'Chennai, Tamil Nadu',
    message: 'Traffic signal at busy intersection is not working properly.',
    category: 'Traffic',
    status: 'resolved',
    state: 'Tamil Nadu',
    priority: 'high',
    upvotes: 22,
    reportedBy: 'Suresh Nair'
  },
  {
    name: 'Garbage Collection Delay',
    email: 'Kolkata, West Bengal',
    message: 'Garbage has not been collected for 3 days in residential area.',
    category: 'Sanitation',
    status: 'open',
    state: 'West Bengal',
    priority: 'medium',
    upvotes: 12,
    reportedBy: 'Meera Das'
  },
  {
    name: 'Police Response Time',
    email: 'Hyderabad, Telangana',
    message: 'Slow police response to emergency calls in the area.',
    category: 'Public Safety',
    status: 'in-progress',
    state: 'Telangana',
    priority: 'high',
    upvotes: 18,
    reportedBy: 'Vikram Reddy'
  },
  {
    name: 'Water Supply Interruption',
    email: 'Pune, Maharashtra',
    message: 'No water supply for 24 hours in multiple neighborhoods.',
    category: 'Utilities',
    status: 'open',
    state: 'Maharashtra',
    priority: 'high',
    upvotes: 25,
    reportedBy: 'Anjali Joshi'
  },
  {
    name: 'Illegal Parking Issue',
    email: 'Ahmedabad, Gujarat',
    message: 'Vehicles parked illegally blocking emergency access.',
    category: 'Traffic',
    status: 'open',
    state: 'Gujarat',
    priority: 'medium',
    upvotes: 7,
    reportedBy: 'Ravi Shah'
  },
  {
    name: 'Power Outage',
    email: 'Jaipur, Rajasthan',
    message: 'Frequent power outages affecting daily life.',
    category: 'Utilities',
    status: 'in-progress',
    state: 'Rajasthan',
    priority: 'high',
    upvotes: 30,
    reportedBy: 'Sunita Singh'
  },
  {
    name: 'Road Construction Delay',
    email: 'Lucknow, Uttar Pradesh',
    message: 'Road construction has been ongoing for months with no progress.',
    category: 'Infrastructure',
    status: 'open',
    state: 'Uttar Pradesh',
    priority: 'medium',
    upvotes: 14,
    reportedBy: 'Mohammad Ali'
  }
];

async function addDummyIssues() {
  for (const issue of dummyIssues) {
    try {
      const response = await fetch(`${API_BASE}/api/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(issue)
      });

      if (response.ok) {
        console.log(`✅ Added issue: ${issue.name}`);
      } else {
        console.log(`❌ Failed to add issue: ${issue.name}`);
      }
    } catch (error) {
      console.error(`Error adding issue ${issue.name}:`, error.message);
    }
  }
}

addDummyIssues();

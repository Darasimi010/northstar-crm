export type LeadStatus = "New" | "Contacted" | "Qualified" | "Proposal" | "Won" | "Lost";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  source: string;
  status: LeadStatus;
  value: number;
  lastActivity: string;
  createdAt: string;
  assignedAgent: string;
  notes?: string;
}

export const statusOrder: LeadStatus[] = ["New", "Contacted", "Qualified", "Proposal", "Won", "Lost"];

export const agents = ["Sarah Jenkins", "Mike Ross", "Jessica Pearson", "Harvey Specter"];

export const data: Lead[] = [
  { id: "ld-1001", name: "Marcus Thorne", email: "marcus.thorne@example.com", phone: "+1 (415) 555-0138", company: "Thorne Ventures", source: "Website", status: "Qualified", value: 850000, lastActivity: "2026-11-30T14:25:00Z", createdAt: "2026-11-04T09:15:00Z", assignedAgent: "Sarah Jenkins", notes: "Looking for a premium three-bedroom property in the Marina district." },
  { id: "ld-1002", name: "Elena Rodriguez", email: "elena.rodriguez@example.com", phone: "+1 (415) 555-0192", company: "ER Design Studio", source: "Referral", status: "Proposal", value: 1250000, lastActivity: "2026-11-30T11:10:00Z", createdAt: "2026-10-28T10:00:00Z", assignedAgent: "Mike Ross", notes: "Proposal shared. Follow up on financing options." },
  { id: "ld-1003", name: "David Kim", email: "david.kim@example.com", phone: "+1 (628) 555-0184", company: "Kim Capital", source: "LinkedIn", status: "Contacted", value: 620000, lastActivity: "2026-11-29T16:40:00Z", createdAt: "2026-11-16T08:20:00Z", assignedAgent: "Sarah Jenkins" },
  { id: "ld-1004", name: "Olivia Spencer", email: "olivia.spencer@example.com", phone: "+1 (510) 555-0108", company: "Spencer & Co.", source: "Property portal", status: "Lost", value: 430000, lastActivity: "2026-11-18T12:05:00Z", createdAt: "2026-10-19T12:35:00Z", assignedAgent: "Jessica Pearson", notes: "Chose a property outside the service area." },
  { id: "ld-1005", name: "Arthur Pendleton", email: "arthur.p@example.com", phone: "+1 (415) 555-0176", company: "Pendleton Group", source: "Website", status: "New", value: 1200000, lastActivity: "2026-11-30T08:00:00Z", createdAt: "2026-11-29T08:00:00Z", assignedAgent: "Harvey Specter" },
  { id: "ld-1006", name: "Grace Lee", email: "grace.lee@example.com", phone: "+1 (650) 555-0154", company: "Northstar Labs", source: "Referral", status: "Qualified", value: 550000, lastActivity: "2026-11-28T13:20:00Z", createdAt: "2026-11-10T11:20:00Z", assignedAgent: "Mike Ross" },
  { id: "ld-1007", name: "Samuel Jackson", email: "sam.jackson@example.com", phone: "+1 (408) 555-0162", company: "SJ Holdings", source: "Open house", status: "Contacted", value: 900000, lastActivity: "2026-11-27T10:00:00Z", createdAt: "2026-11-12T13:00:00Z", assignedAgent: "Jessica Pearson" },
  { id: "ld-1008", name: "Priya Patel", email: "priya.patel@example.com", phone: "+1 (415) 555-0121", company: "Patel Living", source: "Instagram", status: "New", value: 480000, lastActivity: "2026-11-29T15:10:00Z", createdAt: "2026-11-27T15:10:00Z", assignedAgent: "Sarah Jenkins" },
  { id: "ld-1009", name: "Tom Hardy", email: "tom.hardy@example.com", phone: "+1 (510) 555-0171", company: "Hardy Investments", source: "Property portal", status: "Lost", value: 250000, lastActivity: "2026-11-14T09:00:00Z", createdAt: "2026-10-25T09:00:00Z", assignedAgent: "Harvey Specter" },
  { id: "ld-1010", name: "Isabella Martinez", email: "isabella.m@example.com", phone: "+1 (415) 555-0166", company: "Mosaic Partners", source: "Referral", status: "Qualified", value: 750000, lastActivity: "2026-11-29T17:00:00Z", createdAt: "2026-11-03T17:00:00Z", assignedAgent: "Mike Ross" },
  { id: "ld-1011", name: "Chen Wei", email: "chen.wei@example.com", phone: "+1 (628) 555-0110", company: "Wei Architecture", source: "Website", status: "New", value: 500000, lastActivity: "2026-11-30T10:30:00Z", createdAt: "2026-11-30T10:30:00Z", assignedAgent: "Sarah Jenkins" },
  { id: "ld-1012", name: "Rachel Zane", email: "rachel.zane@example.com", phone: "+1 (415) 555-0149", company: "Zane Advisory", source: "LinkedIn", status: "Contacted", value: 600000, lastActivity: "2026-11-25T12:45:00Z", createdAt: "2026-11-07T12:45:00Z", assignedAgent: "Mike Ross" },
  { id: "ld-1013", name: "Louis Litt", email: "louis.litt@example.com", phone: "+1 (650) 555-0199", company: "Litt Legal", source: "Open house", status: "Lost", value: 1500000, lastActivity: "2026-11-09T14:15:00Z", createdAt: "2026-10-12T14:15:00Z", assignedAgent: "Jessica Pearson" },
  { id: "ld-1014", name: "Donna Paulsen", email: "donna.paulsen@example.com", phone: "+1 (415) 555-0188", company: "Paulsen Creative", source: "Referral", status: "Won", value: 950000, lastActivity: "2026-11-28T09:30:00Z", createdAt: "2026-10-21T09:30:00Z", assignedAgent: "Harvey Specter" },
  { id: "ld-1015", name: "Oscar Isaac", email: "oscar.isaac@example.com", phone: "+1 (510) 555-0127", company: "Isaac Ventures", source: "Website", status: "New", value: 350000, lastActivity: "2026-11-26T11:00:00Z", createdAt: "2026-11-26T11:00:00Z", assignedAgent: "Sarah Jenkins" },
  { id: "ld-1016", name: "Viola Davis", email: "viola.davis@example.com", phone: "+1 (415) 555-0196", company: "Davis Group", source: "LinkedIn", status: "Contacted", value: 800000, lastActivity: "2026-11-24T16:20:00Z", createdAt: "2026-11-05T16:20:00Z", assignedAgent: "Jessica Pearson" },
  { id: "ld-1017", name: "Benedict Cumberbatch", email: "ben.c@example.com", phone: "+1 (650) 555-0103", company: "Cumberbatch Capital", source: "Referral", status: "Qualified", value: 1100000, lastActivity: "2026-11-27T10:45:00Z", createdAt: "2026-11-02T10:45:00Z", assignedAgent: "Harvey Specter" },
  { id: "ld-1018", name: "Natalie Portman", email: "natalie.p@example.com", phone: "+1 (415) 555-0129", company: "Portman Studio", source: "Instagram", status: "New", value: 420000, lastActivity: "2026-11-27T13:15:00Z", createdAt: "2026-11-27T13:15:00Z", assignedAgent: "Mike Ross" },
  { id: "ld-1019", name: "Idris Elba", email: "idris.elba@example.com", phone: "+1 (628) 555-0181", company: "Elba Properties", source: "Property portal", status: "Lost", value: 550000, lastActivity: "2026-11-12T15:30:00Z", createdAt: "2026-10-15T15:30:00Z", assignedAgent: "Sarah Jenkins" },
  { id: "ld-1020", name: "Emma Stone", email: "emma.stone@example.com", phone: "+1 (510) 555-0134", company: "Stone & Partners", source: "Website", status: "Contacted", value: 670000, lastActivity: "2026-11-26T09:45:00Z", createdAt: "2026-11-09T09:45:00Z", assignedAgent: "Jessica Pearson" },
  { id: "ld-1021", name: "Ryan Gosling", email: "ryan.g@example.com", phone: "+1 (415) 555-0140", company: "Gosling Estates", source: "Referral", status: "Won", value: 720000, lastActivity: "2026-11-22T14:50:00Z", createdAt: "2026-10-29T14:50:00Z", assignedAgent: "Harvey Specter" },
  { id: "ld-1022", name: "Jennifer Lawrence", email: "j.lawrence@example.com", phone: "+1 (650) 555-0157", company: "Lawrence Living", source: "Open house", status: "New", value: 480000, lastActivity: "2026-11-25T08:30:00Z", createdAt: "2026-11-25T08:30:00Z", assignedAgent: "Mike Ross" },
  { id: "ld-1023", name: "Chris Evans", email: "chris.evans@example.com", phone: "+1 (415) 555-0160", company: "Evans Ventures", source: "LinkedIn", status: "Contacted", value: 590000, lastActivity: "2026-11-27T11:10:00Z", createdAt: "2026-11-08T11:10:00Z", assignedAgent: "Sarah Jenkins" },
  { id: "ld-1024", name: "Scarlett Johansson", email: "scarlett.j@example.com", phone: "+1 (510) 555-0180", company: "SJ Investments", source: "Property portal", status: "Proposal", value: 880000, lastActivity: "2026-11-29T16:00:00Z", createdAt: "2026-10-31T16:00:00Z", assignedAgent: "Jessica Pearson" },
  { id: "ld-1025", name: "Robert Downey", email: "robert.d@example.com", phone: "+1 (415) 555-0117", company: "Downey Holdings", source: "Referral", status: "Qualified", value: 2500000, lastActivity: "2026-11-28T10:15:00Z", createdAt: "2026-10-26T10:15:00Z", assignedAgent: "Harvey Specter" },
];

export interface TaskItem {
  id: string;
  title: string;
  due: string;
  lead: string;
  priority: "High" | "Medium" | "Low";
  done: boolean;
}

export const initialTasks: TaskItem[] = [
  { id: "ts-01", title: "Send updated proposal and floor plan", due: "2026-12-01", lead: "Elena Rodriguez", priority: "High", done: false },
  { id: "ts-02", title: "Confirm viewing availability", due: "2026-12-01", lead: "Marcus Thorne", priority: "High", done: false },
  { id: "ts-03", title: "Share neighbourhood market report", due: "2026-12-02", lead: "Grace Lee", priority: "Medium", done: false },
  { id: "ts-04", title: "Follow up after open house", due: "2026-12-03", lead: "Samuel Jackson", priority: "Low", done: false },
  { id: "ts-05", title: "Prepare closing documents", due: "2026-12-04", lead: "Donna Paulsen", priority: "Medium", done: true },
];

export const revenueTrend = [
  { month: "Jun", closed: 520000, pipeline: 10200000 },
  { month: "Jul", closed: 680000, pipeline: 10800000 },
  { month: "Aug", closed: 610000, pipeline: 11600000 },
  { month: "Sep", closed: 840000, pipeline: 12800000 },
  { month: "Oct", closed: 790000, pipeline: 13900000 },
  { month: "Nov", closed: 1120000, pipeline: 15490000 },
];

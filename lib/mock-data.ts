// MyAfrica Farm - Mock Data Schema

export interface Farm {
  id: string;
  name: string;
  location: string;
  country: string;
  cropType: string;
  images: string[];
  targetAmount: number;
  raisedAmount: number;
  expectedROI: number;
  duration: number; // in months
  riskLevel: "low" | "medium" | "high";
  description: string;
  farmerName: string;
  farmerImage: string;
  fundingProgress: number;
  investors: number;
  startDate: string;
  status: "funding" | "active" | "completed";
}

export interface Investment {
  id: string;
  farmId: string;
  farmName: string;
  amount: number;
  date: string;
  roi: number;
  status: "active" | "matured" | "pending";
  returns: number;
}

export interface Transaction {
  id: string;
  type: "investment" | "withdrawal" | "deposit" | "return";
  amount: number;
  date: string;
  description: string;
  status: "completed" | "pending" | "failed";
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  totalInvested: number;
  activeInvestments: number;
  totalReturns: number;
  portfolioValue: number;
  walletBalance: number;
}

// Mock Farms Data
export const farms: Farm[] = [
  {
    id: "farm-001",
    name: "Serengeti Coffee Estate",
    location: "Arusha",
    country: "Tanzania",
    cropType: "Coffee",
    images: ["/assets/img/photo-f182999167-960.jpg", "/assets/img/photo-f84501930-960.jpg"],
    targetAmount: 250000,
    raisedAmount: 187500,
    expectedROI: 24,
    duration: 18,
    riskLevel: "low",
    description:
      "Arabica coffee on the lower slopes of Mount Meru, picked by hand and sold to specialty roasters in East Africa and Europe.",
    farmerName: "Joseph Mwangi",
    farmerImage: "",
    fundingProgress: 75,
    investors: 142,
    startDate: "2024-03-15",
    status: "funding",
  },
  {
    id: "farm-002",
    name: "Nile Valley Citrus Grove",
    location: "Luxor",
    country: "Egypt",
    cropType: "Citrus",
    images: ["/assets/img/photo-f3334050-960.jpg"],
    targetAmount: 180000,
    raisedAmount: 162000,
    expectedROI: 18,
    duration: 12,
    riskLevel: "low",
    description:
      "Orange and lemon trees on drip irrigation beside the Nile. Two harvests a year, sold to packers in Luxor and Cairo.",
    farmerName: "Ahmed Hassan",
    farmerImage: "",
    fundingProgress: 90,
    investors: 89,
    startDate: "2024-02-01",
    status: "funding",
  },
  {
    id: "farm-003",
    name: "Cape Winelands Vineyard",
    location: "Stellenbosch",
    country: "South Africa",
    cropType: "Grapes",
    images: ["/assets/img/photo-f115092228-960.jpg", "/assets/img/photo-f4286864-960.jpg"],
    targetAmount: 500000,
    raisedAmount: 325000,
    expectedROI: 32,
    duration: 24,
    riskLevel: "medium",
    description:
      "Pinotage and Chenin Blanc vines in Stellenbosch. The grapes go to a local cellar under a fixed contract.",
    farmerName: "Pieter van der Berg",
    farmerImage: "",
    fundingProgress: 65,
    investors: 234,
    startDate: "2024-01-20",
    status: "funding",
  },
  {
    id: "farm-004",
    name: "Kenyan Highland Tea Plantation",
    location: "Kericho",
    country: "Kenya",
    cropType: "Tea",
    images: ["/assets/img/photo-f92556748-960.jpg", "/assets/img/photo-f3486873-960.jpg"],
    targetAmount: 320000,
    raisedAmount: 288000,
    expectedROI: 21,
    duration: 15,
    riskLevel: "low",
    description:
      "Black tea grown at 2,000 metres in Kericho, processed at the estate factory and sold at the Mombasa auction.",
    farmerName: "Grace Wanjiku",
    farmerImage: "",
    fundingProgress: 90,
    investors: 178,
    startDate: "2024-04-01",
    status: "funding",
  },
  {
    id: "farm-005",
    name: "Ghana Cocoa Cooperative",
    location: "Ashanti Region",
    country: "Ghana",
    cropType: "Cocoa",
    images: ["/assets/img/photo-f52927115-960.jpg", "/assets/img/photo-f134355994-960.jpg"],
    targetAmount: 420000,
    raisedAmount: 252000,
    expectedROI: 28,
    duration: 20,
    riskLevel: "medium",
    description:
      "Cocoa from a cooperative of smallholder farms in the Ashanti Region, fermented and dried on site before sale.",
    farmerName: "Kwame Asante",
    farmerImage: "",
    fundingProgress: 60,
    investors: 312,
    startDate: "2024-05-10",
    status: "funding",
  },
  {
    id: "farm-006",
    name: "Ethiopian Avocado Estate",
    location: "Sidama",
    country: "Ethiopia",
    cropType: "Avocado",
    images: ["/assets/img/photo-f164306366-960.jpg"],
    targetAmount: 280000,
    raisedAmount: 224000,
    expectedROI: 35,
    duration: 18,
    riskLevel: "medium",
    description:
      "Hass avocados in Sidama, packed and cooled on the farm before export to buyers in Europe.",
    farmerName: "Tadesse Bekele",
    farmerImage: "",
    fundingProgress: 80,
    investors: 156,
    startDate: "2024-03-01",
    status: "funding",
  },
];

// Mock Investments
export const investments: Investment[] = [
  {
    id: "inv-001",
    farmId: "farm-001",
    farmName: "Serengeti Coffee Estate",
    amount: 15000,
    date: "2024-03-20",
    roi: 24,
    status: "active",
    returns: 1800,
  },
  {
    id: "inv-002",
    farmId: "farm-002",
    farmName: "Nile Valley Citrus Grove",
    amount: 8000,
    date: "2024-02-15",
    roi: 18,
    status: "active",
    returns: 720,
  },
  {
    id: "inv-003",
    farmId: "farm-004",
    farmName: "Kenyan Highland Tea Plantation",
    amount: 12000,
    date: "2024-04-10",
    roi: 21,
    status: "active",
    returns: 1260,
  },
  {
    id: "inv-004",
    farmId: "farm-003",
    farmName: "Cape Winelands Vineyard",
    amount: 25000,
    date: "2024-01-25",
    roi: 32,
    status: "matured",
    returns: 8000,
  },
  {
    id: "inv-005",
    farmId: "farm-006",
    farmName: "Ethiopian Avocado Estate",
    amount: 10000,
    date: "2024-03-05",
    roi: 35,
    status: "active",
    returns: 1750,
  },
];

// Mock Transactions
export const transactions: Transaction[] = [
  {
    id: "txn-001",
    type: "deposit",
    amount: 50000,
    date: "2024-01-10",
    description: "Initial wallet funding",
    status: "completed",
  },
  {
    id: "txn-002",
    type: "investment",
    amount: 25000,
    date: "2024-01-25",
    description: "Investment in Cape Winelands Vineyard",
    status: "completed",
  },
  {
    id: "txn-003",
    type: "investment",
    amount: 15000,
    date: "2024-03-20",
    description: "Investment in Serengeti Coffee Estate",
    status: "completed",
  },
  {
    id: "txn-004",
    type: "return",
    amount: 8000,
    date: "2024-06-15",
    description: "Returns from Cape Winelands Vineyard",
    status: "completed",
  },
  {
    id: "txn-005",
    type: "deposit",
    amount: 20000,
    date: "2024-07-01",
    description: "Additional funding",
    status: "completed",
  },
  {
    id: "txn-006",
    type: "investment",
    amount: 12000,
    date: "2024-04-10",
    description: "Investment in Kenyan Highland Tea",
    status: "completed",
  },
  {
    id: "txn-007",
    type: "withdrawal",
    amount: 5000,
    date: "2024-08-20",
    description: "Partial withdrawal",
    status: "completed",
  },
  {
    id: "txn-008",
    type: "return",
    amount: 1800,
    date: "2024-09-15",
    description: "Quarterly return from Serengeti Coffee Estate",
    status: "completed",
  },
];

// Mock User
export const currentUser: User = {
  id: "user-001",
  name: "Alexandra Chen",
  email: "alex.chen@email.com",
  avatar: "",
  totalInvested: 70000,
  activeInvestments: 5,
  totalReturns: 13530,
  portfolioValue: 83530,
  walletBalance: 27470,
};

// Portfolio Growth Data (for charts)
export const portfolioGrowthData = [
  { month: "Jan", value: 50000, returns: 0 },
  { month: "Feb", value: 52000, returns: 2000 },
  { month: "Mar", value: 67000, returns: 3500 },
  { month: "Apr", value: 71000, returns: 5200 },
  { month: "May", value: 74500, returns: 7800 },
  { month: "Jun", value: 78000, returns: 10500 },
  { month: "Jul", value: 80200, returns: 11800 },
  { month: "Aug", value: 81500, returns: 12500 },
  { month: "Sep", value: 83530, returns: 13530 },
];

// Monthly Returns Data
export const monthlyReturnsData = [
  { month: "Jan", returns: 0 },
  { month: "Feb", returns: 2000 },
  { month: "Mar", returns: 1500 },
  { month: "Apr", returns: 1700 },
  { month: "May", returns: 2600 },
  { month: "Jun", returns: 2700 },
  { month: "Jul", returns: 1300 },
  { month: "Aug", returns: 700 },
  { month: "Sep", returns: 1030 },
];

// Asset Allocation Data
export const assetAllocationData = [
  { name: "Coffee", value: 21.4, amount: 15000 },
  { name: "Citrus", value: 11.4, amount: 8000 },
  { name: "Tea", value: 17.1, amount: 12000 },
  { name: "Grapes", value: 35.7, amount: 25000 },
  { name: "Avocado", value: 14.3, amount: 10000 },
];

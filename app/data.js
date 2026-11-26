// The Carter household's ledger, as first set up in Hearth & Ledger.
// Three months of real-shaped figures: pay, category budgets, every expense,
// the bills that recur, and the savings goals the spare money goes to.
// Category spending is never stored — it is always added up from the
// transactions, so every page of the site agrees with every other page.

export const categories = [
  { id: 'housing', name: 'Housing' },
  { id: 'groceries', name: 'Groceries' },
  { id: 'utilities', name: 'Utilities & bills' },
  { id: 'transport', name: 'Transport' },
  { id: 'dining', name: 'Dining out' },
  { id: 'health', name: 'Health' },
  { id: 'kids', name: 'Kids & school' },
  { id: 'home', name: 'Home & garden' },
  { id: 'fun', name: 'Fun & streaming' },
  { id: 'clothing', name: 'Clothing' },
  { id: 'personal', name: 'Personal care' },
  { id: 'gifts', name: 'Gifts & giving' },
];

export const months = [
  {
    key: '2026-09',
    income: [
      { label: 'Daniel — salary, Brightpath Studio', amount: 4850, date: '2026-09-01' },
      { label: 'Maya — salary, Northgate Clinic', amount: 2150, date: '2026-09-01' },
    ],
    budgets: { housing: 1900, groceries: 760, utilities: 280, transport: 340, dining: 240, health: 180, kids: 230, home: 150, fun: 120, clothing: 160, personal: 90, gifts: 120 },
    contributions: [
      { goalId: 'emergency', amount: 1200, date: '2026-09-01' },
      { goalId: 'vacation', amount: 300, date: '2026-09-15' },
    ],
    transactions: [
      { id: 's1', date: '2026-09-01', desc: 'Rent — 14 Maple Row', note: 'Monthly, auto-pay', cat: 'housing', amount: 1795 },
      { id: 's2', date: '2026-09-03', desc: "Renter's insurance", note: 'Shield Mutual, monthly', cat: 'housing', amount: 55 },
      { id: 's3', date: '2026-09-04', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 132.2 },
      { id: 's4', date: '2026-09-05', desc: 'HomeFiber broadband', note: 'Monthly', cat: 'utilities', amount: 79 },
      { id: 's5', date: '2026-09-08', desc: 'City Power', note: 'Electric, a hot month', cat: 'utilities', amount: 121.6 },
      { id: 's6', date: '2026-09-11', desc: 'FreshMart', note: 'Weekly shop', cat: 'groceries', amount: 118.45 },
      { id: 's7', date: '2026-09-12', desc: 'City Water', note: 'Billed monthly', cat: 'utilities', amount: 61.3 },
      { id: 's8', date: '2026-09-13', desc: 'Tram & bus passes', note: 'Two monthly passes', cat: 'transport', amount: 96 },
      { id: 's9', date: '2026-09-16', desc: 'School supplies', note: 'Start of term, both kids', cat: 'kids', amount: 86.4 },
      { id: 's10', date: '2026-09-18', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 141.3 },
      { id: 's11', date: '2026-09-19', desc: 'Noodle Bar', note: 'Friday treat', cat: 'dining', amount: 39.8 },
      { id: 's12', date: '2026-09-20', desc: 'School lunch accounts', note: 'Topped up for the term', cat: 'kids', amount: 75 },
      { id: 's13', date: '2026-09-22', desc: 'FreshMart', note: 'Weekly shop', cat: 'groceries', amount: 109.6 },
      { id: 's14', date: '2026-09-24', desc: 'Petrol — Route 9 station', note: 'Filled the hatchback', cat: 'transport', amount: 64.3 },
      { id: 's15', date: '2026-09-25', desc: 'Streamly bundle', note: 'Music, films, sport', cat: 'fun', amount: 27.99 },
      { id: 's16', date: '2026-09-26', desc: 'Trattoria Luna', note: 'Anniversary dinner', cat: 'dining', amount: 71.2 },
      { id: 's17', date: '2026-09-27', desc: 'Harbor Hardware', note: 'Garden hose and fittings', cat: 'home', amount: 34.99 },
      { id: 's18', date: '2026-09-28', desc: 'Northgate Pharmacy', note: 'Prescriptions', cat: 'health', amount: 22.15 },
      { id: 's19', date: '2026-09-29', desc: 'Petal & Post', note: 'Flowers for Mum', cat: 'gifts', amount: 38 },
      { id: 's20', date: '2026-09-30', desc: 'Everyday Essentials', note: 'Toiletries restock', cat: 'personal', amount: 31.8 },
    ],
  },
  {
    key: '2026-10',
    income: [
      { label: 'Daniel — salary, Brightpath Studio', amount: 4850, date: '2026-10-01' },
      { label: 'Maya — salary, Northgate Clinic', amount: 2150, date: '2026-10-01' },
      { label: 'Maya — weekend cover shifts', amount: 180, date: '2026-10-18' },
    ],
    budgets: { housing: 1900, groceries: 760, utilities: 280, transport: 340, dining: 240, health: 180, kids: 230, home: 150, fun: 120, clothing: 160, personal: 90, gifts: 120 },
    contributions: [
      { goalId: 'emergency', amount: 1400, date: '2026-10-01' },
      { goalId: 'vacation', amount: 350, date: '2026-10-15' },
    ],
    transactions: [
      { id: 'o1', date: '2026-10-01', desc: 'Rent — 14 Maple Row', note: 'Monthly, auto-pay', cat: 'housing', amount: 1795 },
      { id: 'o2', date: '2026-10-03', desc: "Renter's insurance", note: 'Shield Mutual, monthly', cat: 'housing', amount: 55 },
      { id: 'o3', date: '2026-10-03', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 148.6 },
      { id: 'o4', date: '2026-10-05', desc: 'HomeFiber broadband', note: 'Monthly', cat: 'utilities', amount: 79 },
      { id: 'o5', date: '2026-10-07', desc: 'School lunch accounts', note: 'Half-term top-up', cat: 'kids', amount: 75 },
      { id: 'o6', date: '2026-10-09', desc: 'City Power', note: 'Electric', cat: 'utilities', amount: 104.85 },
      { id: 'o7', date: '2026-10-10', desc: 'FreshMart', note: 'Weekly shop', cat: 'groceries', amount: 122.35 },
      { id: 'o8', date: '2026-10-12', desc: 'City Water', note: 'Billed monthly', cat: 'utilities', amount: 55.2 },
      { id: 'o9', date: '2026-10-14', desc: 'Tram & bus passes', note: 'Two monthly passes', cat: 'transport', amount: 96 },
      { id: 'o10', date: '2026-10-16', desc: 'Burger & Fern', note: 'Family Friday', cat: 'dining', amount: 58.9 },
      { id: 'o11', date: '2026-10-17', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 139.9 },
      { id: 'o12', date: '2026-10-19', desc: 'Petrol — Route 9 station', note: 'Filled the hatchback', cat: 'transport', amount: 60.2 },
      { id: 'o13', date: '2026-10-21', desc: 'Northgate Pharmacy', note: 'Prescriptions and vitamins', cat: 'health', amount: 28.4 },
      { id: 'o14', date: '2026-10-22', desc: 'Field trip contribution', note: 'Science museum, Year 5', cat: 'kids', amount: 18 },
      { id: 'o15', date: '2026-10-24', desc: 'FreshMart', note: 'Weekly shop', cat: 'groceries', amount: 96.4 },
      { id: 'o16', date: '2026-10-25', desc: 'Streamly bundle', note: 'Music, films, sport', cat: 'fun', amount: 27.99 },
      { id: 'o17', date: '2026-10-26', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 121.75 },
      { id: 'o18', date: '2026-10-27', desc: 'Harbor Hardware', note: 'A kettle that finally boils', cat: 'home', amount: 39.99 },
      { id: 'o19', date: '2026-10-28', desc: 'Petrol — City Center garage', note: 'Top-up', cat: 'transport', amount: 57.85 },
      { id: 'o20', date: '2026-10-29', desc: 'Sushi Go', note: 'Date night', cat: 'dining', amount: 44.25 },
      { id: 'o21', date: '2026-10-30', desc: 'Stride Shoes', note: 'School shoes for Tom', cat: 'clothing', amount: 84.5 },
      { id: 'o22', date: '2026-10-30', desc: 'The Riverside Hall', note: 'Two concert tickets', cat: 'fun', amount: 72 },
      { id: 'o23', date: '2026-10-31', desc: 'Cuts & Co.', note: "Daniel's haircut", cat: 'personal', amount: 42 },
    ],
  },
  {
    key: '2026-11',
    income: [
      { label: 'Daniel — salary, Brightpath Studio', amount: 4850, date: '2026-11-01' },
      { label: 'Maya — salary, Northgate Clinic', amount: 2150, date: '2026-11-01' },
      { label: 'Maya — weekend cover shifts', amount: 240, date: '2026-11-15' },
    ],
    budgets: { housing: 1900, groceries: 780, utilities: 280, transport: 340, dining: 240, health: 180, kids: 230, home: 150, fun: 120, clothing: 160, personal: 90, gifts: 120 },
    contributions: [
      { goalId: 'emergency', amount: 1200, date: '2026-11-01' },
      { goalId: 'vacation', amount: 400, date: '2026-11-15' },
    ],
    transactions: [
      { id: 'n1', date: '2026-11-01', desc: 'Rent — 14 Maple Row', note: 'Monthly, auto-pay', cat: 'housing', amount: 1795 },
      { id: 'n2', date: '2026-11-02', desc: 'Tram & bus passes', note: 'Two monthly passes', cat: 'transport', amount: 96 },
      { id: 'n3', date: '2026-11-02', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 132.4 },
      { id: 'n4', date: '2026-11-03', desc: "Renter's insurance", note: 'Shield Mutual, monthly', cat: 'housing', amount: 55 },
      { id: 'n5', date: '2026-11-03', desc: 'School lunch accounts', note: 'Topped up for November', cat: 'kids', amount: 75 },
      { id: 'n6', date: '2026-11-04', desc: 'Petrol — Route 9 station', note: 'Filled the hatchback', cat: 'transport', amount: 62.1 },
      { id: 'n7', date: '2026-11-05', desc: 'HomeFiber broadband', note: 'Monthly', cat: 'utilities', amount: 79 },
      { id: 'n8', date: '2026-11-05', desc: 'Everyday Essentials', note: 'Toiletries restock', cat: 'personal', amount: 26.35 },
      { id: 'n9', date: '2026-11-06', desc: 'FreshMart', note: 'Weekly shop', cat: 'groceries', amount: 96.75 },
      { id: 'n10', date: '2026-11-06', desc: 'Streamly bundle', note: 'Music, films, sport', cat: 'fun', amount: 27.99 },
      { id: 'n11', date: '2026-11-07', desc: 'Trattoria Luna', note: 'Dinner with the Patels', cat: 'dining', amount: 86.4 },
      { id: 'n12', date: '2026-11-08', desc: 'City Water', note: 'Billed monthly', cat: 'utilities', amount: 58.4 },
      { id: 'n13', date: '2026-11-09', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 148.2 },
      { id: 'n14', date: '2026-11-09', desc: 'Harbor Hardware', note: 'Tap washers and sealant', cat: 'home', amount: 46.8 },
      { id: 'n15', date: '2026-11-10', desc: 'Northgate Pharmacy', note: 'Prescriptions', cat: 'health', amount: 34.2 },
      { id: 'n16', date: '2026-11-11', desc: 'Stride Shoes', note: 'Soccer cleats for Ana', cat: 'kids', amount: 54.99 },
      { id: 'n17', date: '2026-11-12', desc: 'City Power', note: 'Electric', cat: 'utilities', amount: 112.3 },
      { id: 'n18', date: '2026-11-13', desc: 'FreshMart', note: 'Weekly shop', cat: 'groceries', amount: 87.6 },
      { id: 'n19', date: '2026-11-13', desc: 'Northgate Outfitters', note: 'Winter coats, both kids', cat: 'clothing', amount: 118 },
      { id: 'n20', date: '2026-11-14', desc: 'Slice Society', note: 'Pizza night', cat: 'dining', amount: 42.75 },
      { id: 'n21', date: '2026-11-15', desc: 'Starlight Cinema', note: 'Four tickets, Saturday', cat: 'fun', amount: 38 },
      { id: 'n22', date: '2026-11-16', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 121.35 },
      { id: 'n23', date: '2026-11-16', desc: 'Everyday Essentials', note: 'Cleaning supplies', cat: 'home', amount: 31.25 },
      { id: 'n24', date: '2026-11-17', desc: 'Brightpath Dental', note: "Copay, Maya's check-up", cat: 'health', amount: 60 },
      { id: 'n25', date: '2026-11-18', desc: 'Petrol — Route 9 station', note: 'Filled the hatchback', cat: 'transport', amount: 58.4 },
      { id: 'n26', date: '2026-11-18', desc: 'Cuts & Co.', note: "Maya's haircut", cat: 'personal', amount: 42 },
      { id: 'n27', date: '2026-11-19', desc: 'Maple Row Books', note: 'School book fair', cat: 'kids', amount: 23.5 },
      { id: 'n28', date: '2026-11-19', desc: 'The Daily Grind', note: 'Work lunch', cat: 'dining', amount: 28.6 },
      { id: 'n29', date: '2026-11-20', desc: 'Greenway Market', note: 'Weekly shop', cat: 'groceries', amount: 104.9 },
      { id: 'n30', date: '2026-11-20', desc: 'Kindred Gifts', note: "Birthday gift for Priya", cat: 'gifts', amount: 45 },
      { id: 'n31', date: '2026-11-21', desc: 'City Center parking', note: 'Saturday in town', cat: 'transport', amount: 18.5 },
      { id: 'n32', date: '2026-11-21', desc: 'Tabletop Tavern', note: 'A board game for the shelf', cat: 'fun', amount: 24.5 },
      { id: 'n33', date: '2026-11-22', desc: 'Sunny Side Café', note: 'Sunday brunch', cat: 'dining', amount: 64.3 },
      { id: 'n34', date: '2026-11-23', desc: 'FreshMart', note: 'Weekly shop', cat: 'groceries', amount: 58.25 },
      { id: 'n35', date: '2026-11-25', desc: 'Golden Wok', note: 'Takeaway, late shift', cat: 'dining', amount: 51.2 },
    ],
  },
];

// Bills falling due in the next few weeks, from 26 November 2026.
// Marking one paid on the Bills page lowers the "still to pay" total at once.
export const bills = [
  { id: 'b1', name: 'HomeFiber broadband', detail: 'Internet, monthly', amount: 79, due: '2026-11-27', method: 'Manual', paid: false },
  { id: 'b2', name: 'City Power', detail: 'Electric, estimated bill', amount: 118, due: '2026-11-28', method: 'Auto-pay', paid: false },
  { id: 'b3', name: 'Streamly bundle', detail: 'Music, films, sport', amount: 27.99, due: '2026-11-30', method: 'Auto-pay', paid: false },
  { id: 'b4', name: 'Rent — 14 Maple Row', detail: 'Monthly rent', amount: 1795, due: '2026-12-01', method: 'Auto-pay', paid: false },
  { id: 'b5', name: 'FitTrack gym', detail: 'Two memberships', amount: 45, due: '2026-12-02', method: 'Auto-pay', paid: false },
  { id: 'b6', name: 'City Water', detail: 'Water and sewer', amount: 58, due: '2026-12-03', method: 'Manual', paid: false },
  { id: 'b7', name: "Renter's insurance", detail: 'Shield Mutual', amount: 55, due: '2026-12-03', method: 'Auto-pay', paid: false },
  { id: 'b8', name: 'Mobile phones', detail: 'Two lines, family plan', amount: 92, due: '2026-12-05', method: 'Auto-pay', paid: false },
  { id: 'b9', name: 'Car insurance', detail: 'Hatchback, monthly premium', amount: 146, due: '2026-12-09', method: 'Auto-pay', paid: false },
];

// Bills already settled in November, for the record on the Bills page.
export const billsPaidInNovember = [
  { name: 'Rent — 14 Maple Row', amount: 1795, date: '2026-11-01' },
  { name: 'FitTrack gym', amount: 45, date: '2026-11-02' },
  { name: "Renter's insurance", amount: 55, date: '2026-11-03' },
  { name: 'HomeFiber broadband', amount: 79, date: '2026-11-05' },
  { name: 'Mobile phones', amount: 92, date: '2026-11-05' },
];

// Savings goals. `saved` is the balance today; what each month moved into a
// goal is in that month's contributions, so the two always tell one story.
export const goals = [
  { id: 'emergency', name: 'Emergency fund', target: 10000, saved: 6420, note: 'Six months of essentials, untouched unless the roof leaks or a job does.' },
  { id: 'vacation', name: 'Lisbon in June', target: 3600, saved: 1875, note: 'Flights and a week in Lisbon for the four of us, June 2027.' },
  { id: 'car', name: 'Next car fund', target: 8000, saved: 2340, note: 'The hatchback is at 148,000 miles. Saving beats borrowing.' },
  { id: 'christmas', name: 'Christmas 2026', target: 900, saved: 610, note: 'Gifts, the train to Maya\u2019s parents, and a tree that fits the corner.' },
];

// Six months of the household's shape, for the Insights page. September,
// October and November are the ledger months above, to the nearest dollar.
export const trend = [
  { month: 'June', income: 7050, spent: 3980, saved: 1500 },
  { month: 'July', income: 7120, spent: 4215, saved: 1450 },
  { month: 'August', income: 7180, spent: 4470, saved: 1300 },
  { month: 'September', income: 7000, spent: 3201, saved: 1500 },
  { month: 'October', income: 7180, spent: 3423, saved: 1750 },
  { month: 'November', income: 7240, spent: 4005, saved: 1600 },
];

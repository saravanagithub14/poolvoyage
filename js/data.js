// =====================================================
//  DEMAND-POOL TRAVEL MARKETPLACE — Mock Data Layer
// =====================================================

const destinations = [
  { id: 'd1', name: 'Rajasthan', emoji: '🏜️', country: 'India', color: '#ff6b35', pools: 12, trending: true },
  { id: 'd2', name: 'Kerala Backwaters', emoji: '🌴', country: 'India', color: '#00c9a7', pools: 8, trending: true },
  { id: 'd3', name: 'Manali & Spiti', emoji: '🏔️', country: 'India', color: '#0097d6', pools: 15, trending: false },
  { id: 'd4', name: 'Bali, Indonesia', emoji: '🌺', country: 'Indonesia', color: '#f7c948', pools: 6, trending: true },
  { id: 'd5', name: 'Ladakh Circuit', emoji: '❄️', country: 'India', color: '#7c3aed', pools: 20, trending: false },
  { id: 'd6', name: 'Coorg & Wayanad', emoji: '☕', country: 'India', color: '#22c55e', pools: 5, trending: false },
  { id: 'd7', name: 'Rann of Kutch', emoji: '🌊', country: 'India', color: '#e879f9', pools: 9, trending: true },
  { id: 'd8', name: 'Andaman Islands', emoji: '🐠', country: 'India', color: '#06b6d4', pools: 11, trending: false },
];

const operators = [
  {
    id: 'o1', name: 'Himalayan Trails Co.', avatar: 'HT', color: '#00c9a7',
    verified: true, tier: 'premium', rating: 4.9, trips: 234,
    response: '< 2 hrs', regions: ['Ladakh', 'Manali', 'Spiti'],
    description: 'Award-winning mountain expedition specialists since 2008.',
    badge: '🏆 Trusted'
  },
  {
    id: 'o2', name: 'Royal Rajasthan Tours', avatar: 'RR', color: '#f7c948',
    verified: true, tier: 'verified', rating: 4.7, trips: 189,
    response: '< 4 hrs', regions: ['Rajasthan'],
    description: 'Heritage tours, desert safaris and Royal train experiences.',
    badge: '🔵 Verified'
  },
  {
    id: 'o3', name: 'Kerala Boats & Beyond', avatar: 'KB', color: '#22c55e',
    verified: true, tier: 'verified', rating: 4.8, trips: 312,
    response: '< 1 hr', regions: ['Kerala', 'Coorg'],
    description: 'Houseboat specialists. Authentic backwater experiences.',
    badge: '🔵 Verified'
  },
  {
    id: 'o4', name: 'Bali Spirit Tours', avatar: 'BS', color: '#ff6b35',
    verified: true, tier: 'basic', rating: 4.5, trips: 78,
    response: '< 6 hrs', regions: ['Bali'],
    description: 'Handcrafted Bali itineraries with local family guides.',
    badge: '⚪ Listed'
  },
  {
    id: 'o5', name: 'Andaman Explorers', avatar: 'AE', color: '#06b6d4',
    verified: true, tier: 'premium', rating: 4.9, trips: 156,
    response: '< 2 hrs', regions: ['Andaman'],
    description: 'Scuba, snorkeling, island camping and hidden beaches.',
    badge: '🏆 Trusted'
  },
];

const demandPools = [
  {
    id: 'p1', destination: 'Ladakh Circuit', emoji: '❄️',
    dateStart: '2026-06-10', dateEnd: '2026-06-22', tripType: 'Adventure',
    current: 7, min: 6, max: 12, budgetMin: 28000, budgetMax: 45000,
    status: 'proposal_open', flexDays: 3,
    tags: ['High Altitude', 'Camping', 'Photography'],
    proposals: 3, daysLeft: 8,
    members: [
      { initials: 'SR', color: '#00c9a7' }, { initials: 'PK', color: '#f7c948' },
      { initials: 'AM', color: '#ff6b35' }, { initials: 'VR', color: '#7c3aed' },
      { initials: 'NK', color: '#06b6d4' }
    ]
  },
  {
    id: 'p2', destination: 'Kerala Backwaters', emoji: '🌴',
    dateStart: '2026-04-01', dateEnd: '2026-04-07', tripType: 'Leisure',
    current: 4, min: 6, max: 10, budgetMin: 15000, budgetMax: 25000,
    status: 'forming', flexDays: 2,
    tags: ['Houseboat', 'Ayurveda', 'Beaches'],
    proposals: 0, daysLeft: 14,
    members: [
      { initials: 'DK', color: '#22c55e' }, { initials: 'TR', color: '#e879f9' },
      { initials: 'MW', color: '#0097d6' }
    ]
  },
  {
    id: 'p3', destination: 'Rajasthan Heritage', emoji: '🏜️',
    dateStart: '2026-03-15', dateEnd: '2026-03-22', tripType: 'Cultural',
    current: 9, min: 8, max: 15, budgetMin: 18000, budgetMax: 32000,
    status: 'locked', flexDays: 0,
    tags: ['Palaces', 'Desert Safari', 'Folk Music'],
    proposals: 2, daysLeft: 2,
    members: [
      { initials: 'AR', color: '#ff6b35' }, { initials: 'PG', color: '#f7c948' },
      { initials: 'SK', color: '#00c9a7' }, { initials: 'NT', color: '#7c3aed' },
      { initials: 'RL', color: '#22c55e' }
    ]
  },
  {
    id: 'p4', destination: 'Bali, Indonesia', emoji: '🌺',
    dateStart: '2026-05-20', dateEnd: '2026-05-28', tripType: 'Leisure',
    current: 3, min: 6, max: 10, budgetMin: 35000, budgetMax: 60000,
    status: 'forming', flexDays: 5,
    tags: ['Temples', 'Surfing', 'Nightlife'],
    proposals: 0, daysLeft: 21,
    members: [
      { initials: 'SM', color: '#e879f9' }, { initials: 'JD', color: '#ff6b35' }
    ]
  },
  {
    id: 'p5', destination: 'Andaman Islands', emoji: '🐠',
    dateStart: '2026-04-18', dateEnd: '2026-04-26', tripType: 'Adventure',
    current: 11, min: 8, max: 14, budgetMin: 22000, budgetMax: 38000,
    status: 'locked', flexDays: 0,
    tags: ['Scuba', 'Snorkeling', 'Island Camping'],
    proposals: 1, daysLeft: 1,
    members: [
      { initials: 'PV', color: '#06b6d4' }, { initials: 'KM', color: '#00c9a7' },
      { initials: 'RS', color: '#f7c948' }, { initials: 'AS', color: '#7c3aed' },
      { initials: 'GN', color: '#22c55e' }
    ]
  },
  {
    id: 'p6', destination: 'Manali & Spiti', emoji: '🏔️',
    dateStart: '2026-07-05', dateEnd: '2026-07-15', tripType: 'Adventure',
    current: 5, min: 6, max: 12, budgetMin: 20000, budgetMax: 35000,
    status: 'forming', flexDays: 3,
    tags: ['Snow', 'Biking', 'Camping'],
    proposals: 1, daysLeft: 18,
    members: [
      { initials: 'VK', color: '#0097d6' }, { initials: 'SJ', color: '#ff6b35' },
      { initials: 'GA', color: '#e879f9' }, { initials: 'RM', color: '#f7c948' }
    ]
  },
];

const proposals = [
  {
    id: 'pr1', poolId: 'p1', operatorId: 'o1',
    title: 'Ultimate Ladakh Expedition — 12 Days',
    pricePerSeat: 38500, seatsOffered: 12,
    inclusions: ['Hotels & Camping', 'All Meals', 'Jeep Safari', 'Permits & Guides', 'First Aid Kit'],
    departureDates: ['2026-06-10', '2026-06-12'],
    highlights: ['Pangong Lake sunrise', 'Khardung La Pass', 'Nubra Valley camel ride'],
    itinerary: 'Day 1: Leh Arrival → Acclimatization | Day 2–3: Leh Local Sightseeing | Day 4–5: Nubra Valley | Day 6–8: Pangong | Day 9–11: Spiti via Hanle | Day 12: Departure',
    status: 'active', votes: 6
  },
  {
    id: 'pr2', poolId: 'p3', operatorId: 'o2',
    title: 'Royal Rajasthan — Golden Triangle Plus',
    pricePerSeat: 24000, seatsOffered: 15,
    inclusions: ['3-Star Heritage Hotels', 'Breakfast & Dinner', 'AC Coach Transport', 'Camel Safari', 'Cultural Show'],
    departureDates: ['2026-03-15'],
    highlights: ['Amber Fort night show', 'Desert camp experience', 'Jaisalmer haveli tour'],
    itinerary: 'Day 1: Jaipur | Day 2: Jodhpur | Day 3–4: Jaisalmer Desert | Day 5: Udaipur | Day 6: Pushkar | Day 7: Departure',
    status: 'active', votes: 8
  },
];

const myDemandCards = [
  {
    id: 'mc1', destination: 'Ladakh Circuit', emoji: '❄️',
    dateStart: '2026-06-10', dateEnd: '2026-06-22', tripType: 'Adventure',
    budgetMin: 30000, budgetMax: 45000, flexDays: 3,
    poolId: 'p1', status: 'proposal_open', joinedAt: '2026-01-15'
  }
];

const myBookings = [
  {
    id: 'b1', tripTitle: 'Ultimate Ladakh Expedition', destination: 'Ladakh', emoji: '❄️',
    operator: 'Himalayan Trails Co.', departureDate: '2026-06-10',
    amount: 38500, holdPaid: 5775, status: 'confirmed',
    paymentStatus: 'hold_paid'
  }
];

// Operator analytics mock data
const operatorStats = {
  totalLeads: 47, activeProposals: 5, wonPools: 23, revenue: 485000,
  conversionRate: 48.9, avgGroupSize: 9.2, topDestination: 'Ladakh'
};

const operatorPools = [
  { ...demandPools[0], matchScore: 96, distance: 'Your Region', status: 'proposal_open' },
  { ...demandPools[2], matchScore: 88, distance: 'Your Region', status: 'locked' },
  { ...demandPools[5], matchScore: 73, distance: 'Nearby', status: 'forming' },
];

// Countries list for form
const countries = ['India', 'Indonesia', 'Thailand', 'Nepal', 'Sri Lanka', 'Maldives', 'Vietnam', 'Japan'];
const tripTypes = ['Adventure', 'Leisure', 'Cultural', 'Pilgrimage', 'Wildlife', 'Honeymoon', 'Family'];

// Utility helpers
const formatINR = (n) => '₹' + n.toLocaleString('en-IN');
const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
const formatDateShort = (d) => new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short' });
const getFillPercent = (current, min) => Math.min(100, Math.round((current / min) * 100));
const getStatusColor = (s) => ({ forming:'warning', proposal_open:'primary', locked:'success', completed:'success', failed:'danger' }[s] || 'neutral');
const getStatusLabel = (s) => ({ forming:'Forming', proposal_open:'Proposals Open', locked:'Pool Locked 🔒', completed:'Completed ✓', failed:'Failed' }[s] || s);

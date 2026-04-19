// ============================================================
// Real-time Simulation Engine
// Generates simulated users and group formations for demo
// ============================================================

import { SimulatedUser, GroupFormation, Activity, MapCluster } from './types';

const FIRST_NAMES = [
  'Alex', 'Jordan', 'Sam', 'Casey', 'Morgan', 'Riley', 'Taylor',
  'Quinn', 'Avery', 'Blake', 'Charlie', 'Dana', 'Ellis', 'Frankie',
  'Harper', 'Jamie', 'Kai', 'Logan', 'Nico', 'Parker',
];

const LONDON_LOCATIONS = [
  { lat: 51.5074, lng: -0.1278, area: 'Central London' },
  { lat: 51.5155, lng: -0.1205, area: 'King\'s Cross' },
  { lat: 51.5098, lng: -0.1185, area: 'Bloomsbury' },
  { lat: 51.5014, lng: -0.1418, area: 'Southbank' },
  { lat: 51.5107, lng: -0.1305, area: 'Covent Garden' },
  { lat: 51.5033, lng: -0.1195, area: 'Waterloo' },
  { lat: 51.5055, lng: -0.0905, area: 'Borough' },
  { lat: 51.5205, lng: -0.1105, area: 'Clerkenwell' },
  { lat: 51.4955, lng: -0.1355, area: 'Westminster' },
  { lat: 51.5255, lng: -0.1055, area: 'Angel' },
];

const AVATARS = [
  '🧑', '👩', '👨', '🧑‍🦰', '👩‍🦱', '👨‍🦳', '🧑‍🎓', '👩‍💼', '👨‍🎨', '🧑‍🔧',
];

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generate a set of simulated users around London.
 */
export function generateSimulatedUsers(count: number): SimulatedUser[] {
  const users: SimulatedUser[] = [];

  for (let i = 0; i < count; i++) {
    const loc = randomChoice(LONDON_LOCATIONS);
    const score = randomBetween(20, 85);
    const riskLevel =
      score >= 75 ? 'critical' : score >= 55 ? 'high' : score >= 35 ? 'moderate' : 'low';

    users.push({
      id: `sim_${i}`,
      name: randomChoice(FIRST_NAMES),
      avatar: randomChoice(AVATARS),
      lonelinessScore: score,
      riskLevel,
      lifeStage: randomChoice([
        'student', 'young_professional', 'new_parent', 'mid_career',
        'retired', 'between_jobs', 'recently_moved',
      ]),
      location: {
        lat: loc.lat + (Math.random() - 0.5) * 0.01,
        lng: loc.lng + (Math.random() - 0.5) * 0.01,
      },
      status: randomChoice(['browsing', 'browsing', 'joining', 'confirmed', 'active']),
    });
  }

  return users;
}

/**
 * Generate map clusters from simulated users.
 */
export function generateMapClusters(users: SimulatedUser[]): MapCluster[] {
  const clusters: MapCluster[] = [];

  // Group by area proximity
  const areaGroups = new Map<string, SimulatedUser[]>();

  for (const user of users) {
    // Find closest London location
    let closestArea = LONDON_LOCATIONS[0];
    let minDist = Infinity;

    for (const loc of LONDON_LOCATIONS) {
      const dist = Math.sqrt(
        Math.pow(user.location.lat - loc.lat, 2) +
        Math.pow(user.location.lng - loc.lng, 2)
      );
      if (dist < minDist) {
        minDist = dist;
        closestArea = loc;
      }
    }

    const key = closestArea.area;
    if (!areaGroups.has(key)) areaGroups.set(key, []);
    areaGroups.get(key)!.push(user);
  }

  for (const [area, areaUsers] of areaGroups) {
    if (areaUsers.length === 0) continue;

    const loc = LONDON_LOCATIONS.find((l) => l.area === area)!;
    const avgScore = Math.round(
      areaUsers.reduce((sum, u) => sum + u.lonelinessScore, 0) / areaUsers.length
    );
    const riskLevel =
      avgScore >= 75 ? 'critical' : avgScore >= 55 ? 'high' : avgScore >= 35 ? 'moderate' : 'low';

    const messages = [
      `${areaUsers.length} people near you feel similarly this week`,
      `People like you in ${area} are looking for connection right now`,
      `${areaUsers.length} others in your area want to connect`,
    ];

    clusters.push({
      id: `cluster_${area.replace(/\s+/g, '_')}`,
      center: { lat: loc.lat, lng: loc.lng },
      radius: 300 + areaUsers.length * 50,
      userCount: areaUsers.length,
      avgScore,
      riskLevel,
      lifeStages: [...new Set(areaUsers.map((u) => u.lifeStage))],
      message: randomChoice(messages),
    });
  }

  return clusters;
}

/**
 * Simulate group formations happening in real-time.
 */
export function simulateGroupFormations(
  users: SimulatedUser[],
  activities: Activity[]
): GroupFormation[] {
  const formations: GroupFormation[] = [];
  const availableActivities = activities.slice(0, 5);

  for (let i = 0; i < availableActivities.length; i++) {
    const activity = availableActivities[i];
    const joiningUsers = users
      .filter((u) => u.status === 'joining' || u.status === 'confirmed')
      .slice(0, randomBetween(2, 5));

    if (joiningUsers.length >= 2) {
      formations.push({
        id: `group_${i}`,
        activity,
        members: joiningUsers,
        status: randomChoice(['forming', 'confirmed']),
        createdAt: new Date(Date.now() - randomBetween(0, 3600000)).toISOString(),
      });
    }
  }

  return formations;
}

/**
 * Generate a timeline of simulated events for the demo.
 */
export function generateSimulationTimeline(): {
  time: number;
  event: string;
  type: 'join' | 'form' | 'complete' | 'message';
}[] {
  return [
    { time: 0, event: '3 new users joined near King\'s Cross', type: 'join' },
    { time: 3000, event: 'Coffee & Chat group forming in Bloomsbury', type: 'form' },
    { time: 6000, event: 'Morning Walk group confirmed (4 people)', type: 'complete' },
    { time: 9000, event: '2 people near Borough are browsing activities', type: 'join' },
    { time: 12000, event: 'New message: "Anyone up for a walk tomorrow?"', type: 'message' },
    { time: 15000, event: 'Community Garden group forming (3 spots left)', type: 'form' },
    { time: 18000, event: 'Board Game Evening confirmed (7 attendees)', type: 'complete' },
    { time: 21000, event: '5 new users joined near Westminster', type: 'join' },
    { time: 24000, event: 'Gentle Yoga & Tea: 1 spot remaining', type: 'form' },
    { time: 27000, event: 'Lunchtime Sketch Club completed successfully', type: 'complete' },
  ];
}

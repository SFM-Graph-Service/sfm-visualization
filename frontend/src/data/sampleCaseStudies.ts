import { CaseStudy, NetworkMetrics } from '@/types/analysis';

// Sample case studies based on Hayden's institutional analysis work
export const sampleCaseStudies: CaseStudy[] = [
  {
    id: 'clean-air-act',
    name: 'Clean Air Act Implementation',
    description:
      'Institutional analysis of the Clean Air Act implementation, examining the ceremonial and instrumental relationships between EPA, state agencies, and industrial actors.',
    network: {
      nodes: [
        { id: 'epa', name: 'EPA', type: 'institution', centralityScore: 0.85 },
        { id: 'state-agency', name: 'State Environmental Agency', type: 'institution', centralityScore: 0.72 },
        { id: 'industry', name: 'Industrial Sector', type: 'actor', centralityScore: 0.68 },
        { id: 'citizens', name: 'Citizen Groups', type: 'actor', centralityScore: 0.45 },
        { id: 'courts', name: 'Federal Courts', type: 'institution', centralityScore: 0.58 },
        { id: 'congress', name: 'Congress', type: 'institution', centralityScore: 0.63 },
        { id: 'permits', name: 'Permit System', type: 'rule', centralityScore: 0.55 },
        { id: 'standards', name: 'Emission Standards', type: 'rule', centralityScore: 0.77 },
      ],
      edges: [
        { id: 'e1', source: 'epa', target: 'state-agency', weight: 0.9, deliveryType: 'instrumental', description: 'Regulatory oversight' },
        { id: 'e2', source: 'epa', target: 'standards', weight: 0.85, deliveryType: 'instrumental', description: 'Standard setting' },
        { id: 'e3', source: 'state-agency', target: 'industry', weight: 0.75, deliveryType: 'both', description: 'Permit enforcement' },
        { id: 'e4', source: 'state-agency', target: 'permits', weight: 0.8, deliveryType: 'instrumental', description: 'Permit administration' },
        { id: 'e5', source: 'industry', target: 'citizens', weight: 0.4, deliveryType: 'ceremonial', description: 'Public relations' },
        { id: 'e6', source: 'citizens', target: 'courts', weight: 0.6, deliveryType: 'instrumental', description: 'Legal challenges' },
        { id: 'e7', source: 'courts', target: 'epa', weight: 0.7, deliveryType: 'instrumental', description: 'Judicial review' },
        { id: 'e8', source: 'congress', target: 'epa', weight: 0.65, deliveryType: 'both', description: 'Budget and oversight' },
        { id: 'e9', source: 'standards', target: 'industry', weight: 0.82, deliveryType: 'instrumental', description: 'Compliance requirements' },
        { id: 'e10', source: 'permits', target: 'industry', weight: 0.78, deliveryType: 'instrumental', description: 'Operating permissions' },
      ],
    },
    metrics: {
      ceremonialRatio: 0.25,
      instrumentalRatio: 0.65,
      averageCentrality: 0.65,
      clusteringCoefficient: 0.42,
      circularCausationCycles: [
        {
          path: ['epa', 'state-agency', 'industry', 'citizens', 'courts'],
          strength: 0.72,
          type: 'balancing',
        },
      ],
      conflicts: [
        {
          institutions: ['industry', 'citizens', 'epa'],
          type: 'delivery',
          severity: 0.65,
          description: 'Competing interests in emission standards stringency',
        },
      ],
    },
  },
  {
    id: 'nebraska-k12',
    name: 'Nebraska K-12 Education System',
    description:
      'Institutional analysis of the Nebraska K-12 education system, examining governance structures, funding mechanisms, and ceremonial vs instrumental education practices.',
    network: {
      nodes: [
        { id: 'state-board', name: 'State Board of Education', type: 'institution', centralityScore: 0.78 },
        { id: 'legislature', name: 'State Legislature', type: 'institution', centralityScore: 0.71 },
        { id: 'local-districts', name: 'Local School Districts', type: 'institution', centralityScore: 0.82 },
        { id: 'teachers', name: 'Teachers Union', type: 'actor', centralityScore: 0.68 },
        { id: 'parents', name: 'Parent Organizations', type: 'actor', centralityScore: 0.52 },
        { id: 'students', name: 'Students', type: 'actor', centralityScore: 0.35 },
        { id: 'curriculum', name: 'Curriculum Standards', type: 'rule', centralityScore: 0.65 },
        { id: 'funding', name: 'Funding Formula', type: 'rule', centralityScore: 0.73 },
        { id: 'testing', name: 'Standardized Testing', type: 'rule', centralityScore: 0.58 },
      ],
      edges: [
        { id: 'e1', source: 'state-board', target: 'curriculum', weight: 0.88, deliveryType: 'instrumental', description: 'Set curriculum standards' },
        { id: 'e2', source: 'legislature', target: 'funding', weight: 0.85, deliveryType: 'instrumental', description: 'Allocate education budget' },
        { id: 'e3', source: 'state-board', target: 'local-districts', weight: 0.72, deliveryType: 'both', description: 'Oversight and guidance' },
        { id: 'e4', source: 'funding', target: 'local-districts', weight: 0.92, deliveryType: 'instrumental', description: 'District funding' },
        { id: 'e5', source: 'local-districts', target: 'teachers', weight: 0.8, deliveryType: 'instrumental', description: 'Employment and resources' },
        { id: 'e6', source: 'curriculum', target: 'teachers', weight: 0.75, deliveryType: 'instrumental', description: 'Teaching requirements' },
        { id: 'e7', source: 'teachers', target: 'students', weight: 0.85, deliveryType: 'instrumental', description: 'Instruction delivery' },
        { id: 'e8', source: 'testing', target: 'students', weight: 0.68, deliveryType: 'both', description: 'Performance assessment' },
        { id: 'e9', source: 'parents', target: 'local-districts', weight: 0.55, deliveryType: 'ceremonial', description: 'Parent involvement' },
        { id: 'e10', source: 'parents', target: 'students', weight: 0.78, deliveryType: 'instrumental', description: 'Home support' },
        { id: 'e11', source: 'testing', target: 'state-board', weight: 0.7, deliveryType: 'instrumental', description: 'Accountability data' },
      ],
      },
    metrics: {
      ceremonialRatio: 0.32,
      instrumentalRatio: 0.58,
      averageCentrality: 0.66,
      clusteringCoefficient: 0.48,
      circularCausationCycles: [
        {
          path: ['state-board', 'curriculum', 'teachers', 'students', 'testing'],
          strength: 0.78,
          type: 'reinforcing',
        },
        {
          path: ['legislature', 'funding', 'local-districts', 'teachers'],
          strength: 0.82,
          type: 'reinforcing',
        },
      ],
      conflicts: [
        {
          institutions: ['testing', 'teachers', 'students'],
          type: 'ceremonial',
          severity: 0.58,
          description: 'Tension between test-based accountability and educational quality',
        },
        {
          institutions: ['funding', 'local-districts', 'parents'],
          type: 'delivery',
          severity: 0.45,
          description: 'Inequitable funding distribution across districts',
        },
      ],
    },
  },
  {
    id: 'synthetic-large',
    name: 'Synthetic Large Network',
    description:
      'A synthetically generated large institutional network for testing visualization performance and complex analysis algorithms.',
    network: generateSyntheticNetwork(50, 120),
    metrics: {
      ceremonialRatio: 0.38,
      instrumentalRatio: 0.52,
      averageCentrality: 0.42,
      clusteringCoefficient: 0.35,
      circularCausationCycles: generateSyntheticCycles(8),
      conflicts: generateSyntheticConflicts(12),
    },
  },
];

// Helper function to generate synthetic network data
function generateSyntheticNetwork(numNodes: number, numEdges: number) {
  const types: ('actor' | 'institution' | 'rule')[] = ['actor', 'institution', 'rule'];
  const deliveryTypes: ('ceremonial' | 'instrumental' | 'both')[] = ['ceremonial', 'instrumental', 'both'];

  const nodes = Array.from({ length: numNodes }, (_, i) => ({
    id: `node-${i}`,
    name: `Institution ${i + 1}`,
    type: types[Math.floor(Math.random() * types.length)],
    centralityScore: Math.random(),
  }));

  const edges = Array.from({ length: numEdges }, (_, i) => {
    const source = nodes[Math.floor(Math.random() * numNodes)].id;
    let target = nodes[Math.floor(Math.random() * numNodes)].id;
    while (target === source) {
      target = nodes[Math.floor(Math.random() * numNodes)].id;
    }

    return {
      id: `edge-${i}`,
      source,
      target,
      weight: Math.random(),
      deliveryType: deliveryTypes[Math.floor(Math.random() * deliveryTypes.length)],
      description: `Synthetic delivery ${i + 1}`,
    };
  });

  return { nodes, edges };
}

function generateSyntheticCycles(count: number) {
  const types: ('reinforcing' | 'balancing')[] = ['reinforcing', 'balancing'];

  return Array.from({ length: count }, (_, i) => {
    const pathLength = 3 + Math.floor(Math.random() * 4);
    const path = Array.from({ length: pathLength }, (_, j) => `node-${i * 5 + j}`);

    return {
      path,
      strength: Math.random(),
      type: types[Math.floor(Math.random() * types.length)],
    };
  });
}

function generateSyntheticConflicts(count: number) {
  const types: ('delivery' | 'ceremonial' | 'power')[] = ['delivery', 'ceremonial', 'power'];

  return Array.from({ length: count }, (_, i) => {
    const numInstitutions = 2 + Math.floor(Math.random() * 3);
    const institutions = Array.from(
      { length: numInstitutions },
      (_, j) => `node-${i * 3 + j}`
    );

    return {
      institutions,
      type: types[Math.floor(Math.random() * types.length)],
      severity: Math.random(),
      description: `Synthetic conflict ${i + 1}: competing institutional objectives`,
    };
  });
}

export default sampleCaseStudies;

export interface CaseStudy {
  id: string;
  name: string;
  category: string;
  status: 'In Progress' | 'Completed' | 'Discovery';
  visibilityNote: string;
  visualType: 'conceptual-illustration' | 'product-screenshot';
  problem: string;
  built: string;
  workflowImprovement: string;
  workflowNodes: {
    stage: string;
    detail: string;
    state: 'automated' | 'human-review' | 'synced';
  }[];
  screenshotSrc?: string;
}

/**
 * Future-ready portfolio store.
 * Add new project entries here without altering section layout or components.
 */
export const PROJECTS: CaseStudy[] = [
  {
    id: 'client-project-01',
    name: 'Client Project — In Progress',
    category: 'Small Business Operations & Order Fulfillment',
    status: 'In Progress',
    visibilityNote:
      'Private client application. Details and client identity are withheld to protect operational confidentiality.',
    visualType: 'conceptual-illustration',
    problem:
      'Incoming customer orders, status updates, and internal handoffs were tracked manually across disconnected spreadsheets and chat threads, creating delays and frequent follow-up checks.',
    built:
      'A unified operational workflow connecting enquiry capture, order intake validation, automated status routing, and an internal workspace tailored to the client’s exact daily routine.',
    workflowImprovement:
      'Replaces manual copy-paste coordination with a single structured flow where staff see current order stages immediately and repetitive customer updates are prepared automatically.',
    workflowNodes: [
      {
        stage: 'Structured Intake',
        detail: 'Customer enquiries and order requests validated at entry',
        state: 'automated',
      },
      {
        stage: 'Operational Routing',
        detail: 'Tasks assigned to the right queue without manual sorting',
        state: 'synced',
      },
      {
        stage: 'Client Visibility',
        detail: 'Clear status updates prepared for team review and dispatch',
        state: 'human-review',
      },
    ],
  },
];

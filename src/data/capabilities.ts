export type CapabilityDiagramType =
  | 'pipeline'
  | 'ai-triage'
  | 'communication'
  | 'operations'
  | 'software-assembly'
  | 'integrations'
  | 'cybersecurity';

export interface CapabilityItem {
  id: string;
  title: string;
  summary: string;
  practicalImpact: string;
  previewTitle: string;
  diagramType: CapabilityDiagramType;
  previewRows: {
    label: string;
    detail: string;
    tag: string;
  }[];
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'process-automation',
    title: 'Business process automation',
    summary:
      'Replace repetitive manual data entry, spreadsheet reconciliation, and routine handoffs with reliable automated steps.',
    practicalImpact:
      'Your team spends less time moving information between tools and more time serving customers.',
    previewTitle: 'Connected Step Pipeline — Intake to Ledger',
    diagramType: 'pipeline',
    previewRows: [
      { label: '01 · Trigger', detail: 'New invoice or form submission received', tag: 'Captured' },
      { label: '02 · Validation', detail: 'Required customer fields and totals checked', tag: 'Verified' },
      { label: '03 · Ledger Entry', detail: 'Record synced to internal tracking sheet', tag: 'Automated' },
    ],
  },
  {
    id: 'ai-workflows',
    title: 'AI-powered business workflows',
    summary:
      'Apply practical AI where it genuinely saves time — summarizing long enquiries, classifying requests, and drafting structured responses for staff review.',
    practicalImpact:
      'Staff stay in control while routine reading, sorting, and first drafts happen in seconds.',
    previewTitle: 'Task Triage Flow — Unstructured Request to Staff Draft',
    diagramType: 'ai-triage',
    previewRows: [
      { label: 'Incoming Note', detail: 'Long customer message requesting quote & timeline', tag: 'Classified' },
      { label: 'Extracted Scope', detail: 'Service type, quantity, and preferred delivery window', tag: 'Structured' },
      { label: 'Staff Review', detail: 'Clear reply draft queued for team approval', tag: 'Ready' },
    ],
  },
  {
    id: 'customer-communication',
    title: 'Customer communication automation',
    summary:
      'Keep customers informed at every milestone with timely confirmations, follow-ups, and structured enquiry routing that never feels robotic.',
    practicalImpact:
      'Fewer missed messages and faster, more consistent responses without adding headcount.',
    previewTitle: 'Milestone Queue — Customer Update Progression',
    diagramType: 'communication',
    previewRows: [
      { label: 'Enquiry Received', detail: 'Plain-language acknowledgment with next steps', tag: 'Sent' },
      { label: 'Stage Update', detail: 'Customer notified when order enters preparation', tag: 'Queued' },
      { label: 'Follow-up Check', detail: 'Reminder flagged for account owner if idle', tag: 'Scheduled' },
    ],
  },
  {
    id: 'order-operations',
    title: 'Order and operational management systems',
    summary:
      'Centralize orders, approvals, inventory checks, and internal task statuses into one clear workspace built around how your business actually operates.',
    practicalImpact:
      'Everyone on the team sees the exact state of work without digging through chat history.',
    previewTitle: 'Operational Workspace — Live Stage Tracking',
    diagramType: 'operations',
    previewRows: [
      { label: 'Order Intake', detail: 'Validated order logged with assigned owner', tag: 'Active' },
      { label: 'Fulfillment Step', detail: 'Checklist progress visible across operations', tag: 'In Progress' },
      { label: 'Dispatch Ready', detail: 'Final sign-off and customer notice prepared', tag: 'Staged' },
    ],
  },
  {
    id: 'custom-apps',
    title: 'Custom business applications',
    summary:
      'When off-the-shelf software forces awkward workarounds, we build focused internal portals, client dashboards, and booking tools tailored to your workflow.',
    practicalImpact:
      'Clean software designed specifically for your staff and customers — nothing bloated or unused.',
    previewTitle: 'System Architecture — Modular Software Assembly',
    diagramType: 'software-assembly',
    previewRows: [
      { label: 'Data Layer', detail: 'Structured customer, order, and inventory records', tag: 'Foundation' },
      { label: 'Workflow Logic', detail: 'Role permissions and automated status rules', tag: 'Connected' },
      { label: 'Team Workspace', detail: 'Focused screen built for daily staff actions', tag: 'Delivered' },
    ],
  },
  {
    id: 'tool-integrations',
    title: 'Intelligent integrations between business tools',
    summary:
      'Connect your existing forms, email, billing, spreadsheets, and messaging tools so updates flow cleanly from one system to the next.',
    practicalImpact:
      'Keep the tools your team already knows while eliminating duplicate entry between them.',
    previewTitle: 'Tool Bridge — Synchronized System Channels',
    diagramType: 'integrations',
    previewRows: [
      { label: 'Web Enquiry', detail: 'Website submission captured with validation', tag: 'Source' },
      { label: 'CRM & Tracker', detail: 'Contact & project record created automatically', tag: 'Synced' },
      { label: 'Team Alert', detail: 'Concise summary posted to internal channel', tag: 'Delivered' },
    ],
  },
  {
    id: 'security-protection',
    title: 'Cybersecurity & reliable system protection',
    summary:
      'Protect business data, client portals, and automated workflows with clear access controls, encrypted data transit, and continuous activity visibility.',
    practicalImpact:
      'Practical safeguards built into every workflow so sensitive business information stays protected.',
    previewTitle: 'Protection Monitor — Active System Safeguards',
    diagramType: 'cybersecurity',
    previewRows: [
      { label: 'Access Control', detail: 'Role-scoped permissions across team & portals', tag: 'Protected' },
      { label: 'Data Transit', detail: 'Encrypted connections between integrated tools', tag: 'Verified' },
      { label: 'Activity Trail', detail: 'Clear audit log of workflow actions & changes', tag: 'Monitored' },
    ],
  },
];

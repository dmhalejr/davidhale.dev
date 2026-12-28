export type ProjectItem = {
  name: string;
  description: string;
  // Both optional; each shows on the card only when filled in.
  problem?: string;
  result?: string;
  tags: string[];
  // Omit for work that has no public link yet.
  href?: string;
  // Shown as a highlighted label, e.g. for unreleased work.
  status?: string;
  img?: { src: string; alt: string };
};

export const projects: ProjectItem[] = [
  {
    name: 'Timberclove',
    problem:
      'Homeschool co-ops need fair registration: families in order, seats held while they pay, and teachers paid on time.',
    description:
      'Registration software for homeschool co-ops. Families get a fair turn in line, seats are held while they pay, and waitlists, monthly payment plans and direct teacher payouts through Stripe run in one place.',
    href: 'https://timberclove.com',
    status: 'Live',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Prisma'],
  },
  {
    name: 'More Than Words',
    description:
      'An AI-powered AAC board generator for printable and digital communication boards. Communication is a human right, not a premium feature.',
    status: 'In development',
    tags: ['AI', 'AAC', 'Accessibility'],
  },
  {
    name: 'health-types',
    description:
      'TypeScript types for HL7 FHIR (STU3, R4, R4B, R5), generated from HL7’s official definitions.',
    href: 'https://github.com/dmhalejr/health-types',
    tags: ['TypeScript', 'FHIR', 'Healthcare', 'Open source'],
  },
];

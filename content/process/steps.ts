export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  deliverable: string;
  checkpoint: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We look at how the business runs today — the people, the workarounds and the parts that cost time.",
    deliverable: "Discovery notes & scope outline",
    checkpoint: "You confirm the problem, users and constraints before anything is scoped.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Scope, timeline, milestones and ownership are written down so both sides know what is being built.",
    deliverable: "Written scope & timeline",
    checkpoint: "You approve scope, milestones and payment points in writing.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Wireframes turn the scope into screens: structure first, then visual direction and component detail.",
    deliverable: "Approved wireframes & visual direction",
    checkpoint: "You review the designs and sign off before development starts.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Features are built in reviewable slices with clean, typed, documented code and a preview link.",
    deliverable: "Working software on a preview link",
    checkpoint: "You watch features land and can raise feedback sprint by sprint.",
  },
  {
    number: "05",
    title: "Testing",
    description:
      "Functional, responsive and performance checks run against the release candidate before launch.",
    deliverable: "Tested release candidate",
    checkpoint: "We walk the release candidate together and log anything outstanding.",
  },
  {
    number: "06",
    title: "Launch & Support",
    description:
      "We deploy, hand over the code and stay reachable under a care plan you choose.",
    deliverable: "Live product & code handover",
    checkpoint: "Handover is complete on final payment, then support begins.",
  },
];

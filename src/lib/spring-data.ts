import {
  BarChart3,
  Boxes,
  ShoppingCart,
  Factory,
  Code2,
  Server,
  ShieldCheck,
  Warehouse,
  Wrench,
  Layers3,
  Headset,
  GitPullRequest,
  Compass,
  Activity,
} from "lucide-react";
export const modules = [
  {
    name: "SAP FICO",
    label: "Finance & controlling",
    description:
      "Connect financial accounting and controlling for clearer reporting, reliable closing and informed business decisions.",
    icon: BarChart3,
  },
  {
    name: "SAP MM/WM",
    label: "Materials & warehouse",
    description:
      "Bring purchasing, inventory and warehouse processes together to keep your operations moving efficiently.",
    icon: Boxes,
  },
  {
    name: "SAP SD",
    label: "Sales & distribution",
    description:
      "Streamline the order-to-cash journey, from customer orders and pricing to delivery and billing.",
    icon: ShoppingCart,
  },
  {
    name: "SAP PP",
    label: "Production planning",
    description:
      "Align production plans, materials and capacity to deliver a more connected manufacturing operation.",
    icon: Factory,
  },
  {
    name: "SAP ABAP",
    label: "Custom development",
    description:
      "Extend your SAP environment with thoughtfully designed reports, integrations and business-specific enhancements.",
    icon: Code2,
  },
  {
    name: "SAP Basis",
    label: "System administration",
    description:
      "Keep your SAP landscape stable with technical administration, system monitoring and performance tuning.",
    icon: Server,
  },
  {
    name: "SAP Security",
    label: "Access & protection",
    description:
      "Design appropriate roles and authorizations to protect your systems and support secure business operations.",
    icon: ShieldCheck,
  },
  {
    name: "SAP EWM",
    label: "Extended warehouse management",
    description:
      "Optimize complex warehouse workflows with better visibility across inbound, storage and outbound processes.",
    icon: Warehouse,
  },
  {
    name: "SAP PM",
    label: "Plant maintenance",
    description:
      "Support dependable equipment and assets through planned maintenance, work orders and maintenance insights.",
    icon: Wrench,
  },
];
export const services = [
  {
    title: "SAP Implementation",
    description:
      "A strong foundation. A smoother transformation. SAP built around the way your business works.",
    details: ["End-to-end implementation", "Business process alignment", "System configuration"],
    icon: Layers3,
  },
  {
    title: "SAP Application Support",
    description:
      "Keep your business moving with dependable support that goes beyond resolving tickets.",
    details: ["Ongoing technical support", "Issue resolution", "System monitoring"],
    icon: Headset,
  },
  {
    title: "SAP Change Requests",
    description:
      "Your business evolves. Your SAP system should too. Turn new requirements into practical improvements.",
    details: ["Functional enhancements", "Custom business requirements", "Process improvements"],
    icon: GitPullRequest,
  },
  {
    title: "SAP Consulting",
    description:
      "Clarity for complex challenges. Expert guidance to unlock more value from your SAP investment.",
    details: ["Business process consulting", "Technical guidance", "SAP optimization"],
    icon: Compass,
  },
  {
    title: "SAP ABAP Development",
    description:
      "Purpose-built extensions, reports and integrations that make SAP work harder for your business.",
    details: ["Custom development", "Enhancements", "Technical solutions"],
    icon: Code2,
  },
  {
    title: "SAP System Maintenance",
    description: "A healthy system, today and tomorrow. Proactive care for consistent performance.",
    details: ["System health checks", "Performance optimization", "Continuous improvements"],
    icon: Activity,
  },
];
export const articles = [
  {
    slug: "beyond-go-live",
    category: "SAP SUPPORT",
    title: "Go-live is a milestone. Not the finish line.",
    intro: "Why a thoughtful application support approach matters long after implementation.",
    paragraphs: [
      "A successful go-live starts a new chapter for your SAP environment. As teams begin working in the system, everyday questions, new requirements and opportunities for improvement become clearer.",
      "A useful support model connects technical issue resolution with business context. Document recurring issues, agree escalation paths and regularly review the processes behind each request.",
      "Consider monitoring, user guidance and a prioritized improvement backlog alongside incident support. These practices help your organization make more consistent use of its SAP investment.",
    ],
    art: "orbit",
  },
  {
    slug: "change-requests",
    category: "BUSINESS TRANSFORMATION",
    title: "Making every SAP change request count.",
    intro: "A practical approach to prioritizing enhancements around business value.",
    paragraphs: [
      "Start with the business problem, rather than a proposed technical change. Define who is affected, what happens today and what a better outcome looks like.",
      "Assess dependencies and test across connected processes. A change in one module may affect reporting, procurement or downstream customer workflows.",
      "Agree acceptance criteria before development, include the right business users in testing and maintain clear documentation for future support.",
    ],
    art: "blocks",
  },
  {
    slug: "connected-processes",
    category: "SAP INSIGHTS",
    title: "Connected systems. Better business decisions.",
    intro: "How alignment across SAP modules supports a clearer view of your operations.",
    paragraphs: [
      "SAP modules support different business functions, but their value grows when the processes connecting them are well understood.",
      "Map the handoffs between sales, procurement, inventory and finance. Shared definitions and accurate master data are essential to reliable reporting.",
      "When evaluating an improvement, look beyond a single screen or department. Consider the complete business journey and the people who rely on it.",
    ],
    art: "lines",
  },
];
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} | SPRING Consultancy` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | SPRING Consultancy` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}

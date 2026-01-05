
import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Jen-Chuan (JC) Cheng",
  email: "chengjenchuan@gmail.com",
  phone: "(+886) 905007757",
  location: "Taoyuan, Taiwan",
  profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop", // Placeholder for personal picture
  summary: "IT Project Manager with hands-on ownership of CRM, analytics, and digital platform initiatives in enterprise environments. Experienced in leading end-to-end system rollouts, API integrations, reporting platform migrations, and cross-functional delivery across IT, operations, vendors, and business teams. Proven ability to translate business requirements into executable technical plans, govern delivery through SIT/UAT and release cycles, and improve service reliability through process and SOP optimization. Background spans FMCG, SaaS, and data-driven platforms.",
  professionalExperience: [
    {
      company: "L'Oréal Taiwan",
      location: "Taipei",
      title: "Assistant IT Project Manager",
      period: "Aug. 2024 – Sept. 2025",
      points: [
        "Led end-to-end rollout of VIP membership platform migration from batch file sync to real-time API integration with the CRM system, improving data accuracy for 100,000+ users.",
        "Acted as Business Process Owner for CRM and digital service incidents (80+ tickets/month), owning prioritization and resolution across IT and vendors.",
        "Defined and implemented updated SOPs and escalation workflows, reducing average incident resolution time by 25%.",
        "Coordinated system delivery activities including requirement intake, functional specification alignment, SIT/UAT planning, and release readiness.",
        "Co-managed the migration of legacy reporting to Power BI self-service platform, consolidating 16+ reports and reducing manual effort by 60%."
      ],
      assets: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop', label: 'CRM System Architecture' },
        { type: 'slide', url: '#', label: 'VIP Platform Migration Case Study' }
      ]
    },
    {
      company: "L'Oréal Taiwan",
      location: "Taipei",
      title: "IT Intern - Power BI & Data Analytics Specialist",
      period: "June 2023 – Apr. 2024",
      points: [
        "Built and automated self-service Power BI dashboards using SQL, Python ETL pipelines, and cloud migration.",
        "Reduced maintenance effort by 35% and improved expected project delivery speed by 75%."
      ],
      assets: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1551288049-bbbda5366391?q=80&w=800&auto=format&fit=crop', label: 'Power BI Dashboard Preview' }
      ]
    }
  ],
  earlyCareerExperience: [
    {
      company: "Tomofun Inc.",
      location: "Taipei",
      title: "Product Management Intern",
      period: "March 2023 – June 2023",
      points: [
        "Conducted user research across 15+ global markets, driving a 20% increase in customer follow-ups.",
        "Optimized growth strategies through UI/UX testing, boosting subscription and retention rates by 5%."
      ]
    },
    {
      company: "MoBagel Inc.",
      location: "Taipei",
      title: "AI Data Analyst Intern",
      period: "June 2022 – Jan. 2023",
      points: [
        "Produced a global data science consulting report using Gartner’s IT research, increasing industry-academia collaboration by 20%.",
        "Ranked in the top 10% globally in a Kaggle challenge using EDA, model development, and hyper-parameter tuning."
      ]
    }
  ],
  projects: [
    {
      name: "Data Station Enterprise Data Competition",
      award: "1st Place",
      period: "Aug. 2022 – Oct. 2022",
      points: [
        "Built chatbot to optimize customer segmentation; increased foot traffic by 20% and reduced call center costs by 25%."
      ],
      assets: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop', label: 'Award Winning Chatbot UI' },
        { type: 'slide', url: '#', label: 'Project Presentation Slides' }
      ]
    },
    {
      name: "NYCU Global Digital Service & Innovation Competition",
      award: "Spring Foundation Innovation Award",
      period: "July 2021",
      points: [
        "Led a 5-member team to design hospital patient allocation chatbot across 30+ sites, improving efficiency by 50%."
      ],
      assets: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop', label: 'Healthcare Solution Blueprint' }
      ]
    }
  ],
  education: [
    {
      school: "National Tsing Hua University",
      degree: "International MBA, IT, Innovation & Entrepreneurship",
      period: "Sep. 2022 – June 2024",
      location: "Hsinchu, Taiwan"
    },
    {
      school: "National Tsing Hua University",
      degree: "B.Sc., Double Specialty Program of Management and Technology",
      period: "Sep. 2017 - June 2021",
      location: "Hsinchu, Taiwan"
    }
  ],
  skills: {
    core: ["IT Project Management", "Technical Program Delivery", "Business Process Ownership", "CRM", "API", "Data Flow Design"],
    tools: ["Power BI", "SQL", "Python", "ServiceNow", "Jira", "Confluence", "Postman", "Azure", "GCP", "HTML/CSS/JS", "Figma"],
    languages: ["English (Native)", "Mandarin Chinese (Native)", "Tagalog (Native)", "French (Beginner)"],
    certifications: ["Microsoft Azure AI Fundamentals (AI-900)"]
  },
  interests: ["Open-source software", "Web design", "Dance", "Photography", "Guitar", "Volunteering", "Travel"]
};

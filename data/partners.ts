import { 
  Zap, 
  Database, 
  Workflow, 
  BarChart3, 
  Code, 
  MessageSquare, 
  Cloud,
  Shield,
  TrendingUp,
  Users,
  CheckCircle2
} from 'lucide-react';

export interface Partner {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  icon: any;
  color: string;
  website: string;
  useCases: {
    title: string;
    description: string;
    benefits: string[];
  }[];
  howWeHelp: {
    title: string;
    description: string;
  }[];
  fitAssessment: {
    question: string;
    idealAnswer: string;
  }[];
  benefits: string[];
  industries: string[];
}

export const partners: Partner[] = [
  {
    id: 'make',
    name: 'Make',
    slug: 'make',
    tagline: 'Visual automation platform for connecting apps and workflows',
    description: 'Make (formerly Integromat) is a powerful visual automation platform that allows you to connect apps and automate workflows without coding. It enables businesses to streamline operations, reduce manual work, and increase productivity through intelligent automation.',
    category: 'Automation & Integration',
    icon: Zap,
    color: 'from-purple-500 to-pink-500',
    website: 'https://www.make.com',
    useCases: [
      {
        title: 'Multi-System Data Synchronization',
        description: 'Automatically sync data between CRM, ERP, and marketing platforms in real-time, ensuring all systems stay updated without manual intervention.',
        benefits: [
          'Eliminates manual data entry',
          'Reduces data inconsistencies',
          'Saves 20+ hours per week',
          'Improves data accuracy by 95%'
        ]
      },
      {
        title: 'Automated Lead Management',
        description: 'Capture leads from multiple sources, enrich them with data, and automatically route to the right sales team members based on criteria.',
        benefits: [
          'Faster lead response times',
          'Improved lead qualification',
          'Better sales team efficiency',
          'Higher conversion rates'
        ]
      },
      {
        title: 'E-commerce Order Processing',
        description: 'Automate order fulfillment workflows from multiple sales channels, update inventory, send notifications, and generate shipping labels.',
        benefits: [
          'Reduced order processing time',
          'Fewer fulfillment errors',
          'Better customer experience',
          'Scalable operations'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Strategic Planning & Architecture',
        description: 'We analyze your business processes and design optimal automation workflows that align with your goals and integrate seamlessly with your existing systems.'
      },
      {
        title: 'Implementation & Development',
        description: 'Our certified Make experts build, test, and deploy your automation solutions, ensuring reliability, scalability, and maintainability.'
      },
      {
        title: 'Training & Support',
        description: 'We provide comprehensive training to your team and ongoing support to ensure you maximize the value from your Make automations.'
      },
      {
        title: 'Optimization & Maintenance',
        description: 'We continuously monitor and optimize your automations, making improvements to enhance performance and adapt to changing business needs.'
      }
    ],
    fitAssessment: [
      {
        question: 'Do you manually transfer data between multiple systems?',
        idealAnswer: 'Yes - If you spend significant time copying data between systems, Make can automate this.'
      },
      {
        question: 'Do you process more than 50 transactions/orders per day?',
        idealAnswer: 'Yes - High-volume operations benefit greatly from Make automation.'
      },
      {
        question: 'Do you use 3 or more business applications?',
        idealAnswer: 'Yes - Multiple systems create integration opportunities for Make.'
      },
      {
        question: 'Do you have repetitive tasks that take 5+ hours per week?',
        idealAnswer: 'Yes - Automating repetitive tasks provides immediate ROI.'
      }
    ],
    benefits: [
      'No-code automation platform',
      'Visual workflow builder',
      '1000+ app integrations',
      'Real-time data processing',
      'Scalable architecture',
      'Cost-effective solution'
    ],
    industries: ['E-commerce', 'SaaS', 'Marketing Agencies', 'Real Estate', 'Healthcare', 'Finance']
  },
  {
    id: 'workato',
    name: 'Workato',
    slug: 'workato',
    tagline: 'Enterprise automation platform for intelligent integrations',
    description: 'Workato is an enterprise-grade automation platform that enables organizations to connect applications, automate business processes, and orchestrate workflows at scale. It combines the power of integration, automation, and API management in a single platform.',
    category: 'Enterprise Automation',
    icon: Workflow,
    color: 'from-blue-500 to-cyan-500',
    website: 'https://www.workato.com',
    useCases: [
      {
        title: 'Enterprise Application Integration',
        description: 'Connect legacy systems with modern cloud applications, creating a unified data layer across your entire technology stack.',
        benefits: [
          'Unified data architecture',
          'Reduced integration complexity',
          'Better data governance',
          'Improved system reliability'
        ]
      },
      {
        title: 'Business Process Automation',
        description: 'Automate complex multi-step business processes like employee onboarding, invoice processing, and customer lifecycle management.',
        benefits: [
          'Faster process execution',
          'Reduced errors',
          'Better compliance',
          'Improved employee satisfaction'
        ]
      },
      {
        title: 'Real-Time Data Synchronization',
        description: 'Keep critical business data synchronized across all systems in real-time, ensuring decision-makers always have accurate information.',
        benefits: [
          'Real-time visibility',
          'Better decision making',
          'Reduced data latency',
          'Improved operational efficiency'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Enterprise Architecture Design',
        description: 'We design scalable integration architectures that support your current needs and future growth, following enterprise best practices.'
      },
      {
        title: 'Complex Integration Development',
        description: 'Our Workato-certified team builds sophisticated integrations and automations that handle complex business logic and data transformations.'
      },
      {
        title: 'Governance & Security',
        description: 'We implement robust security, governance, and compliance frameworks to ensure your integrations meet enterprise standards.'
      },
      {
        title: 'Managed Services',
        description: 'We provide ongoing management, monitoring, and optimization of your Workato platform to ensure peak performance.'
      }
    ],
    fitAssessment: [
      {
        question: 'Do you have 500+ employees or $50M+ revenue?',
        idealAnswer: 'Yes - Workato is designed for enterprise-scale organizations.'
      },
      {
        question: 'Do you need to integrate 10+ business applications?',
        idealAnswer: 'Yes - Workato excels at complex, multi-system integrations.'
      },
      {
        question: 'Do you require enterprise-grade security and compliance?',
        idealAnswer: 'Yes - Workato provides enterprise security features and compliance certifications.'
      },
      {
        question: 'Do you need to automate complex, multi-step business processes?',
        idealAnswer: 'Yes - Workato handles sophisticated business logic and workflows.'
      }
    ],
    benefits: [
      'Enterprise-grade platform',
      'Advanced security & compliance',
      'AI-powered automation',
      'Recipe marketplace',
      'Scalable architecture',
      'Dedicated support'
    ],
    industries: ['Enterprise', 'Financial Services', 'Healthcare', 'Manufacturing', 'Retail', 'Technology']
  },
  {
    id: 'denodo',
    name: 'Denodo',
    slug: 'denodo',
    tagline: 'Data virtualization and integration platform',
    description: 'Denodo is a leading data virtualization platform that provides real-time access to data across multiple sources without data replication. It creates a unified data layer that enables faster analytics, better data governance, and reduced infrastructure costs.',
    category: 'Data Integration',
    icon: Database,
    color: 'from-green-500 to-emerald-500',
    website: 'https://www.denodo.com',
    useCases: [
      {
        title: 'Logical Data Warehouse',
        description: 'Create a virtual data warehouse that provides unified access to data across on-premises and cloud sources without data movement.',
        benefits: [
          'Faster time to insights',
          'Reduced data storage costs',
          'Real-time data access',
          'Simplified data architecture'
        ]
      },
      {
        title: 'Data Lake Integration',
        description: 'Integrate data lakes with traditional data sources, providing a unified view for analytics and business intelligence.',
        benefits: [
          'Unified data access',
          'Better data governance',
          'Reduced complexity',
          'Faster analytics'
        ]
      },
      {
        title: 'API Data Services',
        description: 'Expose enterprise data as APIs, enabling modern applications and microservices to access data without direct database connections.',
        benefits: [
          'Modern API architecture',
          'Improved security',
          'Better performance',
          'Easier application development'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Data Architecture Strategy',
        description: 'We design data virtualization architectures that align with your business goals and technical requirements.'
      },
      {
        title: 'Platform Implementation',
        description: 'Our Denodo-certified experts implement and configure the platform, creating virtual data models and integration layers.'
      },
      {
        title: 'Performance Optimization',
        description: 'We optimize query performance, caching strategies, and data access patterns to ensure optimal system performance.'
      },
      {
        title: 'Training & Enablement',
        description: 'We train your team on Denodo best practices and provide ongoing support for platform management.'
      }
    ],
    fitAssessment: [
      {
        question: 'Do you have data spread across 5+ different systems?',
        idealAnswer: 'Yes - Data virtualization helps unify access to multiple sources.'
      },
      {
        question: 'Do you need real-time access to data without replication?',
        idealAnswer: 'Yes - Denodo provides real-time access without data movement.'
      },
      {
        question: 'Are you spending significant resources on data storage and ETL?',
        idealAnswer: 'Yes - Data virtualization can reduce storage and ETL costs.'
      },
      {
        question: 'Do you need faster time-to-insight for analytics?',
        idealAnswer: 'Yes - Denodo accelerates analytics by providing unified data access.'
      }
    ],
    benefits: [
      'Real-time data access',
      'No data replication',
      'Reduced infrastructure costs',
      'Faster analytics',
      'Better data governance',
      'Cloud and on-premises support'
    ],
    industries: ['Financial Services', 'Healthcare', 'Retail', 'Manufacturing', 'Telecommunications', 'Government']
  },
  {
    id: 'dbt',
    name: 'dbt',
    slug: 'dbt',
    tagline: 'Transform data in your warehouse with SQL',
    description: 'dbt (data build tool) is a transformation workflow that lets teams quickly and collaboratively deploy analytics code following software engineering best practices. It enables data analysts and engineers to transform data in their warehouse using SQL.',
    category: 'Data Transformation',
    icon: BarChart3,
    color: 'from-orange-500 to-red-500',
    website: 'https://www.getdbt.com',
    useCases: [
      {
        title: 'Analytics Engineering',
        description: 'Build and maintain a modern data stack with version-controlled, tested, and documented data transformations.',
        benefits: [
          'Version-controlled transformations',
          'Automated testing',
          'Better documentation',
          'Collaborative development'
        ]
      },
      {
        title: 'Data Modeling & Warehousing',
        description: 'Create clean, consistent data models that power your BI tools and analytics, following dimensional modeling best practices.',
        benefits: [
          'Consistent data models',
          'Reusable transformations',
          'Better data quality',
          'Faster analytics development'
        ]
      },
      {
        title: 'Data Quality & Testing',
        description: 'Implement automated data quality checks and tests to ensure data reliability and catch issues early.',
        benefits: [
          'Automated quality checks',
          'Early error detection',
          'Data reliability',
          'Reduced manual testing'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'dbt Project Setup',
        description: 'We set up your dbt project structure, configure connections, and establish development workflows and best practices.'
      },
      {
        title: 'Data Model Development',
        description: 'Our dbt experts build comprehensive data models, transformations, and documentation tailored to your business needs.'
      },
      {
        title: 'CI/CD Pipeline Setup',
        description: 'We implement continuous integration and deployment pipelines for your dbt projects, ensuring quality and reliability.'
      },
      {
        title: 'Team Training',
        description: 'We train your analytics team on dbt best practices, enabling them to build and maintain transformations independently.'
      }
    ],
    fitAssessment: [
      {
        question: 'Do you use a modern data warehouse (Snowflake, BigQuery, Redshift)?',
        idealAnswer: 'Yes - dbt works best with modern cloud data warehouses.'
      },
      {
        question: 'Do you write SQL for data transformations?',
        idealAnswer: 'Yes - dbt is designed for SQL-based transformations.'
      },
      {
        question: 'Do you need version control for your data transformations?',
        idealAnswer: 'Yes - dbt provides Git-based version control for analytics code.'
      },
      {
        question: 'Do you want to improve collaboration between data analysts and engineers?',
        idealAnswer: 'Yes - dbt enables better collaboration with shared code and documentation.'
      }
    ],
    benefits: [
      'SQL-based transformations',
      'Version control with Git',
      'Automated testing',
      'Documentation generation',
      'Modular and reusable code',
      'Active community'
    ],
    industries: ['Technology', 'E-commerce', 'SaaS', 'Financial Services', 'Healthcare', 'Media']
  },
  {
    id: 'solace',
    name: 'Solace',
    slug: 'solace',
    tagline: 'Event-driven architecture and real-time data movement',
    description: 'Solace provides event-driven architecture solutions that enable real-time data movement and event streaming across distributed systems. It helps organizations build responsive, scalable applications that react to events as they happen.',
    category: 'Event Streaming',
    icon: Cloud,
    color: 'from-indigo-500 to-purple-500',
    website: 'https://solace.com',
    useCases: [
      {
        title: 'Real-Time Event Streaming',
        description: 'Stream events in real-time across microservices, enabling responsive, event-driven applications that react instantly to business events.',
        benefits: [
          'Real-time responsiveness',
          'Loose coupling between services',
          'Better scalability',
          'Improved user experience'
        ]
      },
      {
        title: 'IoT Data Ingestion',
        description: 'Ingest and route massive volumes of IoT device data in real-time, enabling immediate processing and analytics.',
        benefits: [
          'High throughput',
          'Low latency',
          'Scalable architecture',
          'Real-time insights'
        ]
      },
      {
        title: 'Microservices Communication',
        description: 'Enable asynchronous communication between microservices using event-driven patterns, improving system resilience.',
        benefits: [
          'Better system resilience',
          'Reduced coupling',
          'Improved scalability',
          'Easier maintenance'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Event Architecture Design',
        description: 'We design event-driven architectures that align with your business requirements and technical constraints.'
      },
      {
        title: 'Platform Implementation',
        description: 'Our Solace-certified team implements and configures the platform, setting up event routing and messaging patterns.'
      },
      {
        title: 'Performance Tuning',
        description: 'We optimize throughput, latency, and reliability to ensure your event-driven systems perform at scale.'
      },
      {
        title: 'Integration & Migration',
        description: 'We help integrate Solace with your existing systems and migrate from legacy messaging solutions.'
      }
    ],
    fitAssessment: [
      {
        question: 'Do you need real-time data processing and event streaming?',
        idealAnswer: 'Yes - Solace excels at real-time event streaming and messaging.'
      },
      {
        question: 'Do you have microservices or distributed systems?',
        idealAnswer: 'Yes - Event-driven architecture benefits microservices architectures.'
      },
      {
        question: 'Do you process high volumes of events (millions per day)?',
        idealAnswer: 'Yes - Solace handles high-throughput event processing.'
      },
      {
        question: 'Do you need low-latency message delivery?',
        idealAnswer: 'Yes - Solace provides sub-millisecond latency for critical applications.'
      }
    ],
    benefits: [
      'Real-time event streaming',
      'High throughput',
      'Low latency',
      'Cloud and on-premises',
      'Multiple protocols',
      'Enterprise-grade reliability'
    ],
    industries: ['Financial Services', 'IoT', 'E-commerce', 'Telecommunications', 'Gaming', 'Transportation']
  },
  {
    id: 'exalate',
    name: 'Exalate',
    slug: 'exalate',
    tagline: 'Bi-directional synchronization between issue trackers',
    description: 'Exalate enables bi-directional synchronization between Jira, ServiceNow, Azure DevOps, and other issue tracking systems. It allows teams to work in their preferred tools while keeping data synchronized across platforms.',
    category: 'DevOps & ITSM',
    icon: MessageSquare,
    color: 'from-teal-500 to-cyan-500',
    website: 'https://exalate.com',
    useCases: [
      {
        title: 'Multi-Tool Collaboration',
        description: 'Enable development and IT teams to work in their preferred tools (Jira, ServiceNow, etc.) while keeping tickets synchronized.',
        benefits: [
          'Tool flexibility',
          'Reduced tool switching',
          'Better team productivity',
          'Unified visibility'
        ]
      },
      {
        title: 'Cross-Organization Sync',
        description: 'Synchronize issues and tickets between different organizations, vendors, and partners using different tools.',
        benefits: [
          'Better collaboration',
          'Reduced manual updates',
          'Improved transparency',
          'Faster issue resolution'
        ]
      },
      {
        title: 'DevOps Toolchain Integration',
        description: 'Connect development, operations, and service management tools into a unified workflow.',
        benefits: [
          'End-to-end visibility',
          'Faster deployments',
          'Better incident management',
          'Improved DevOps practices'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Integration Strategy',
        description: 'We design synchronization strategies that align with your tool ecosystem and workflow requirements.'
      },
      {
        title: 'Configuration & Setup',
        description: 'Our Exalate experts configure bi-directional sync rules, field mappings, and conflict resolution strategies.'
      },
      {
        title: 'Custom Scripting',
        description: 'We develop custom sync scripts for complex scenarios and unique business requirements.'
      },
      {
        title: 'Training & Support',
        description: 'We train your teams and provide ongoing support to ensure smooth synchronization operations.'
      }
    ],
    fitAssessment: [
      {
        question: 'Do you use multiple issue tracking or ITSM tools?',
        idealAnswer: 'Yes - Exalate syncs between different tools like Jira, ServiceNow, Azure DevOps.'
      },
      {
        question: 'Do different teams prefer different tools?',
        idealAnswer: 'Yes - Exalate allows teams to work in their preferred tools while staying synchronized.'
      },
      {
        question: 'Do you need bi-directional sync between tools?',
        idealAnswer: 'Yes - Exalate provides true bi-directional synchronization.'
      },
      {
        question: 'Do you work with external vendors or partners using different tools?',
        idealAnswer: 'Yes - Exalate enables cross-organization synchronization.'
      }
    ],
    benefits: [
      'Bi-directional sync',
      'Multiple tool support',
      'Flexible field mapping',
      'Conflict resolution',
      'Real-time synchronization',
      'Self-hosted option'
    ],
    industries: ['Technology', 'Financial Services', 'Healthcare', 'Government', 'Manufacturing', 'Telecommunications']
  },
  {
    id: 'kissflow',
    name: 'Kissflow',
    slug: 'kissflow',
    tagline: 'Low-code workflow automation and process management',
    description: 'Kissflow is a low-code platform that enables businesses to build custom workflows, automate business processes, and manage projects without extensive coding. It combines process management, workflow automation, and collaboration in one platform.',
    category: 'BPM & Workflow',
    icon: CheckCircle2,
    color: 'from-pink-500 to-rose-500',
    website: 'https://kissflow.com',
    useCases: [
      {
        title: 'Business Process Automation',
        description: 'Automate approval workflows, document routing, and business processes like employee onboarding, purchase requests, and leave management.',
        benefits: [
          'Faster process execution',
          'Reduced manual work',
          'Better compliance',
          'Improved visibility'
        ]
      },
      {
        title: 'Custom Application Building',
        description: 'Build custom business applications for specific needs without extensive development resources.',
        benefits: [
          'Rapid application development',
          'Lower development costs',
          'Business user friendly',
          'Quick iterations'
        ]
      },
      {
        title: 'Project & Case Management',
        description: 'Manage projects, cases, and work items with customizable workflows and collaboration features.',
        benefits: [
          'Better project visibility',
          'Improved collaboration',
          'Streamlined workflows',
          'Enhanced productivity'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Process Analysis & Design',
        description: 'We analyze your business processes and design optimal workflows that improve efficiency and user experience.'
      },
      {
        title: 'Platform Implementation',
        description: 'Our Kissflow-certified team builds and configures your workflows, forms, and applications according to best practices.'
      },
      {
        title: 'Custom Development',
        description: 'We develop custom solutions using Kissflow\'s low-code capabilities for unique business requirements.'
      },
      {
        title: 'Change Management',
        description: 'We help with user adoption, training, and change management to ensure successful platform rollout.'
      }
    ],
    fitAssessment: [
      {
        question: 'Do you have manual approval processes or workflows?',
        idealAnswer: 'Yes - Kissflow excels at automating approval workflows and business processes.'
      },
      {
        question: 'Do you need to build custom applications but lack development resources?',
        idealAnswer: 'Yes - Kissflow\'s low-code platform enables rapid application development.'
      },
      {
        question: 'Do you manage multiple business processes with forms and approvals?',
        idealAnswer: 'Yes - Kissflow provides comprehensive process and workflow management.'
      },
      {
        question: 'Do you want business users to build solutions without IT?',
        idealAnswer: 'Yes - Kissflow empowers business users with low-code capabilities.'
      }
    ],
    benefits: [
      'Low-code platform',
      'Visual workflow builder',
      'Form builder',
      'Mobile-friendly',
      'Integration capabilities',
      'Affordable pricing'
    ],
    industries: ['SMB', 'Mid-Market', 'HR', 'Finance', 'Operations', 'IT Services']
  }
];

export function getPartnerBySlug(slug: string): Partner | undefined {
  return partners.find(p => p.slug === slug);
}

export function getPartnersByCategory(category: string): Partner[] {
  return partners.filter(p => p.category === category);
}


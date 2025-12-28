import {
  Zap,
  Database,
  Workflow,
  BarChart3,
  Briefcase,
  Code,
  Smartphone,
  CheckCircle2,
  Target,
  Users,
  TrendingUp,
  Shield,
  Rocket,
  Settings,
  Globe,
  Cloud,
} from 'lucide-react';

export interface Service {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  iconName: string;
  color: string;
  idealClient: {
    title: string;
    description: string;
    characteristics: string[];
  };
  useCases: {
    title: string;
    description: string;
    benefits: string[];
  }[];
  howWeHelp: {
    title: string;
    description: string;
    iconName: string;
  }[];
  benefits: string[];
  industries: string[];
  technologies: string[];
  deliverables: string[];
  roi: string;
  timeline: string;
}

const iconMap: Record<string, any> = {
  Zap,
  Database,
  Workflow,
  BarChart3,
  Briefcase,
  Code,
  Smartphone,
  CheckCircle2,
  Target,
  Users,
  TrendingUp,
  Shield,
  Rocket,
  Settings,
  Globe,
  Cloud,
};

export const services: Service[] = [
  {
    id: 'hyperautomation',
    name: 'Hyperautomation',
    slug: 'hyperautomation',
    tagline: 'Intelligent automation combining AI, RPA, and integration for maximum efficiency',
    description: 'Hyperautomation goes beyond traditional automation by combining AI, machine learning, robotic process automation (RPA), and intelligent business process management. We help organizations automate complex, end-to-end business processes that require human-like decision-making and adaptability. This advanced approach enables businesses to automate not just simple tasks, but entire workflows that require intelligence, decision-making, and learning capabilities.',
    iconName: 'Zap',
    color: 'from-blue-500 to-cyan-500',
    idealClient: {
      title: 'Ideal Client Profile',
      description: 'Hyperautomation is perfect for organizations that process high volumes of repetitive tasks, handle complex multi-step workflows, and need intelligent decision-making capabilities. Ideal clients typically have:',
      characteristics: [
        'High-volume repetitive processes (1000+ transactions per day)',
        'Multiple systems requiring integration and data synchronization',
        'Complex approval workflows with multiple decision points',
        'Document-heavy operations requiring extraction and classification',
        'Customer service operations needing 24/7 support',
        'Compliance requirements demanding consistent, auditable processes',
        'Desire to free up employees for higher-value strategic work',
        'Budget for automation initiatives with clear ROI expectations'
      ]
    },
    roi: 'Most organizations see ROI within 6-12 months, with typical cost savings of 30-60% on automated processes and productivity increases of 40-80%.',
    timeline: 'Initial automation projects typically take 4-8 weeks for implementation, with full hyperautomation programs spanning 3-6 months for comprehensive transformation.',
    useCases: [
      {
        title: 'Intelligent Document Processing',
        description: 'Automate document extraction, classification, and data entry using AI-powered OCR and natural language processing, reducing manual processing time by up to 90%.',
        benefits: [
          '90% reduction in manual data entry',
          'Improved accuracy and compliance',
          'Faster processing times',
          'Cost savings on labor'
        ]
      },
      {
        title: 'End-to-End Process Automation',
        description: 'Automate complex multi-system workflows that span across departments, integrating CRM, ERP, and other business systems seamlessly.',
        benefits: [
          'Eliminated manual handoffs',
          'Reduced process cycle time',
          'Better visibility and tracking',
          'Improved customer experience'
        ]
      },
      {
        title: 'Intelligent Decision Automation',
        description: 'Implement AI-driven decision engines that can handle exceptions, route cases intelligently, and make recommendations based on business rules and machine learning.',
        benefits: [
          'Faster decision making',
          'Consistent application of rules',
          'Reduced errors and exceptions',
          'Scalable operations'
        ]
      },
      {
        title: 'Customer Service Automation',
        description: 'Automate customer interactions, ticket routing, and resolution workflows using chatbots, AI assistants, and automated case management.',
        benefits: [
          '24/7 customer support',
          'Faster response times',
          'Improved customer satisfaction',
          'Reduced support costs'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Automation Strategy & Assessment',
        description: 'We analyze your business processes to identify automation opportunities, prioritize initiatives, and develop a comprehensive automation roadmap aligned with your business goals.',
        iconName: 'Target'
      },
      {
        title: 'Platform Selection & Architecture',
        description: 'We help you select the right automation platforms (RPA, AI/ML, integration tools) and design scalable architectures that support your automation initiatives.',
        iconName: 'Settings'
      },
      {
        title: 'Implementation & Development',
        description: 'Our certified automation experts build, test, and deploy automation solutions using leading platforms like UiPath, Automation Anywhere, and Make.',
        iconName: 'Rocket'
      },
      {
        title: 'AI & Machine Learning Integration',
        description: 'We integrate AI and ML capabilities into your automation workflows, enabling intelligent decision-making, predictive analytics, and adaptive processes.',
        iconName: 'TrendingUp'
      },
      {
        title: 'Change Management & Training',
        description: 'We provide comprehensive training and change management support to ensure your team successfully adopts and maximizes the value from automation.',
        iconName: 'Users'
      },
      {
        title: 'Ongoing Optimization',
        description: 'We continuously monitor, optimize, and enhance your automation solutions to improve performance, reduce costs, and adapt to changing business needs.',
        iconName: 'CheckCircle2'
      }
    ],
    benefits: [
      'Up to 90% reduction in manual work',
      'Improved accuracy and compliance',
      'Faster process execution',
      'Better employee satisfaction',
      'Scalable operations',
      'ROI typically within 6-12 months'
    ],
    industries: ['Financial Services', 'Healthcare', 'Manufacturing', 'Retail', 'Insurance', 'Government'],
    technologies: ['UiPath', 'Automation Anywhere', 'Make', 'Workato', 'Microsoft Power Automate', 'Python', 'AI/ML'],
    deliverables: [
      'Automation strategy and roadmap',
      'Process documentation and analysis',
      'Automated workflows and bots',
      'Integration architecture',
      'Training materials and documentation',
      'Performance metrics and dashboards'
    ]
  },
  {
    id: 'data-integration-automation',
    name: 'Data Integration & Automation',
    slug: 'data-integration-automation',
    tagline: 'Seamless data connectivity across all your systems and platforms',
    description: 'We help organizations break down data silos by integrating disparate systems, applications, and data sources. Our data integration solutions enable real-time data synchronization, automated data flows, and unified data access across your entire technology ecosystem.',
    iconName: 'Database',
    color: 'from-purple-500 to-pink-500',
    idealClient: {
      title: 'Ideal Client Profile',
      description: 'Data Integration & Automation is ideal for organizations that operate multiple systems, struggle with data silos, and need real-time data access. Perfect clients typically have:',
      characteristics: [
        '3+ business applications that need to share data',
        'Manual data entry or data synchronization challenges',
        'Need for real-time or near-real-time data access',
        'Legacy systems that need to integrate with modern cloud applications',
        'Growing data volumes requiring scalable integration solutions',
        'Multiple departments using different systems',
        'Need for unified customer or business data views',
        'Compliance requirements for data consistency and accuracy'
      ]
    },
    roi: 'Organizations typically see ROI within 3-6 months through reduced manual work, improved data accuracy, and faster decision-making. Cost savings of 25-50% on data management activities are common.',
    timeline: 'Simple integrations can be completed in 2-4 weeks, while comprehensive integration projects typically take 6-12 weeks. Enterprise-wide integration programs may span 3-6 months.',
    useCases: [
      {
        title: 'Multi-System Data Synchronization',
        description: 'Keep data synchronized across CRM, ERP, marketing platforms, and other business systems in real-time, ensuring all systems have the latest information.',
        benefits: [
          'Real-time data consistency',
          'Eliminated data silos',
          'Reduced manual data entry',
          'Improved data accuracy'
        ]
      },
      {
        title: 'Cloud-to-Cloud Integration',
        description: 'Connect SaaS applications like Salesforce, HubSpot, NetSuite, and others, enabling seamless data flow and process automation across your cloud ecosystem.',
        benefits: [
          'Unified cloud ecosystem',
          'Automated data flows',
          'Better visibility',
          'Reduced integration complexity'
        ]
      },
      {
        title: 'Legacy System Modernization',
        description: 'Integrate legacy on-premises systems with modern cloud applications, enabling digital transformation while preserving existing investments.',
        benefits: [
          'Extended system lifespan',
          'Modern capabilities',
          'Reduced migration risk',
          'Cost-effective modernization'
        ]
      },
      {
        title: 'API Development & Management',
        description: 'Design, develop, and manage APIs that enable secure, scalable data access and integration across internal and external systems.',
        benefits: [
          'Standardized integration patterns',
          'Improved security',
          'Better scalability',
          'Easier maintenance'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Integration Architecture Design',
        description: 'We design scalable integration architectures that align with your business requirements, technical constraints, and future growth plans.',
        iconName: 'Settings'
      },
      {
        title: 'Platform Implementation',
        description: 'We implement integration platforms like Denodo, Workato, Make, and custom solutions, building robust data pipelines and workflows.',
        iconName: 'Rocket'
      },
      {
        title: 'Data Mapping & Transformation',
        description: 'We map data structures across systems, implement data transformations, and ensure data quality and consistency throughout the integration.',
        iconName: 'Database'
      },
      {
        title: 'Real-Time & Batch Integration',
        description: 'We implement both real-time and batch integration patterns based on your business needs, ensuring optimal performance and data freshness.',
        iconName: 'Zap'
      },
      {
        title: 'Testing & Quality Assurance',
        description: 'We conduct comprehensive testing to ensure integrations are reliable, performant, and handle edge cases and errors gracefully.',
        iconName: 'CheckCircle2'
      },
      {
        title: 'Monitoring & Support',
        description: 'We provide ongoing monitoring, maintenance, and support to ensure your integrations continue to perform optimally as your business evolves.',
        iconName: 'Shield'
      }
    ],
    benefits: [
      'Unified data access',
      'Real-time synchronization',
      'Reduced manual work',
      'Better data quality',
      'Improved decision-making',
      'Scalable architecture'
    ],
    industries: ['E-commerce', 'SaaS', 'Financial Services', 'Healthcare', 'Retail', 'Manufacturing'],
    technologies: ['Denodo', 'Workato', 'Make', 'MuleSoft', 'Talend', 'Apache Kafka', 'REST APIs', 'GraphQL'],
    deliverables: [
      'Integration architecture design',
      'Data mapping documentation',
      'Integration workflows and pipelines',
      'API documentation',
      'Testing reports',
      'Monitoring dashboards'
    ]
  },
  {
    id: 'bpm-dpa',
    name: 'BPM & DPA',
    slug: 'bpm-dpa',
    tagline: 'Streamline operations with intelligent business process and document management',
    description: 'Business Process Management (BPM) and Digital Process Automation (DPA) help organizations design, execute, monitor, and optimize business processes. We help you digitize workflows, automate approvals, manage documents, and gain visibility into your operations.',
    iconName: 'Workflow',
    color: 'from-green-500 to-emerald-500',
    idealClient: {
      title: 'Ideal Client Profile',
      description: 'BPM & DPA is perfect for organizations with manual approval processes, document-heavy workflows, and need for process visibility. Ideal clients typically have:',
      characteristics: [
        'Manual approval processes (purchase orders, expenses, leave requests)',
        'Paper-based or email-based workflows',
        'Lack of visibility into process status and bottlenecks',
        'Compliance requirements for process documentation and audit trails',
        'Employee onboarding or offboarding processes',
        'Case management needs (customer support, compliance cases)',
        'Multiple departments with different process requirements',
        'Desire to improve process efficiency and reduce cycle times'
      ]
    },
    roi: 'Most organizations see ROI within 4-8 months through faster process execution, reduced manual work, and improved compliance. Typical improvements include 50-70% reduction in process cycle time and 30-50% reduction in administrative overhead.',
    timeline: 'Simple workflow automation projects take 3-6 weeks, while comprehensive BPM implementations typically require 8-16 weeks. Full digital transformation programs may span 4-8 months.',
    useCases: [
      {
        title: 'Approval Workflow Automation',
        description: 'Digitize and automate approval processes for purchase orders, expense reports, leave requests, and other business approvals, reducing processing time and improving visibility.',
        benefits: [
          'Faster approval cycles',
          'Better visibility and tracking',
          'Reduced bottlenecks',
          'Improved compliance'
        ]
      },
      {
        title: 'Employee Onboarding Automation',
        description: 'Automate the entire employee onboarding process from offer acceptance to first day, including document collection, system access provisioning, and task assignments.',
        benefits: [
          'Consistent onboarding experience',
          'Reduced administrative burden',
          'Faster time-to-productivity',
          'Better employee satisfaction'
        ]
      },
      {
        title: 'Document Management & Workflow',
        description: 'Implement digital document management systems with automated workflows for document creation, review, approval, and archival.',
        benefits: [
          'Reduced paper-based processes',
          'Better document security',
          'Faster document processing',
          'Improved compliance'
        ]
      },
      {
        title: 'Case Management',
        description: 'Build case management systems for handling customer inquiries, support tickets, compliance cases, and other structured workflows that require tracking and resolution.',
        benefits: [
          'Better case visibility',
          'Faster resolution times',
          'Improved SLA compliance',
          'Enhanced customer experience'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Process Analysis & Design',
        description: 'We analyze your current processes, identify inefficiencies, and design optimized digital workflows that improve efficiency and user experience.',
        iconName: 'Target'
      },
      {
        title: 'Platform Selection & Implementation',
        description: 'We help you select and implement the right BPM/DPA platform (Kissflow, ServiceNow, etc.) and configure it to match your business requirements.',
        iconName: 'Settings'
      },
      {
        title: 'Workflow Development',
        description: 'We build custom workflows, forms, and automation rules that streamline your business processes and reduce manual work.',
        iconName: 'Workflow'
      },
      {
        title: 'Integration & Connectivity',
        description: 'We integrate your BPM/DPA platform with existing systems, ensuring seamless data flow and process execution across your technology stack.',
        iconName: 'Database'
      },
      {
        title: 'User Training & Adoption',
        description: 'We provide comprehensive training and change management support to ensure your team successfully adopts the new processes and platforms.',
        iconName: 'Users'
      },
      {
        title: 'Process Optimization',
        description: 'We continuously monitor process performance, identify bottlenecks, and optimize workflows to improve efficiency and reduce costs.',
        iconName: 'TrendingUp'
      }
    ],
    benefits: [
      'Faster process execution',
      'Better visibility and control',
      'Improved compliance',
      'Reduced manual work',
      'Better user experience',
      'Data-driven process insights'
    ],
    industries: ['HR', 'Finance', 'Operations', 'Legal', 'Compliance', 'Government'],
    technologies: ['Kissflow', 'ServiceNow', 'Appian', 'Pega', 'Microsoft Power Platform', 'Camunda'],
    deliverables: [
      'Process documentation',
      'Workflow designs',
      'Configured BPM platform',
      'Integration connections',
      'Training materials',
      'Process analytics dashboards'
    ]
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    slug: 'data-engineering',
    tagline: 'Transform raw data into actionable insights and analytics',
    description: 'We help organizations build robust data pipelines, data warehouses, and data lakes that enable advanced analytics, business intelligence, and data-driven decision-making. Our data engineering services cover everything from data ingestion to transformation and analytics.',
    iconName: 'BarChart3',
    color: 'from-orange-500 to-red-500',
    idealClient: {
      title: 'Ideal Client Profile',
      description: 'Data Engineering is ideal for organizations that generate significant data, need advanced analytics capabilities, and want to make data-driven decisions. Perfect clients typically have:',
      characteristics: [
        'Multiple data sources (databases, APIs, files, streams)',
        'Need for unified analytics and reporting across systems',
        'Growing data volumes requiring scalable infrastructure',
        'Data quality and consistency challenges',
        'Need for real-time or near-real-time analytics',
        'Business intelligence and reporting requirements',
        'Data science and machine learning initiatives',
        'Compliance requirements for data governance and lineage'
      ]
    },
    roi: 'Organizations typically see ROI within 6-12 months through faster time-to-insights, improved decision-making, and reduced data management costs. Typical improvements include 60-80% reduction in time to generate reports and 30-50% reduction in data infrastructure costs.',
    timeline: 'Data warehouse or data lake setup typically takes 8-16 weeks. Comprehensive data engineering programs with multiple pipelines and analytics capabilities may span 3-6 months.',
    useCases: [
      {
        title: 'Data Warehouse & Lakehouse Design',
        description: 'Design and build modern data warehouses and lakehouses that consolidate data from multiple sources, enabling unified analytics and reporting.',
        benefits: [
          'Unified data repository',
          'Faster analytics',
          'Better data governance',
          'Scalable architecture'
        ]
      },
      {
        title: 'ETL/ELT Pipeline Development',
        description: 'Build robust data pipelines that extract data from source systems, transform it according to business rules, and load it into target systems using tools like dbt, Airflow, and Fivetran.',
        benefits: [
          'Automated data processing',
          'Data quality assurance',
          'Scalable data flows',
          'Reduced manual work'
        ]
      },
      {
        title: 'Real-Time Data Streaming',
        description: 'Implement real-time data streaming solutions using platforms like Kafka, enabling real-time analytics, event processing, and data synchronization.',
        benefits: [
          'Real-time insights',
          'Faster decision-making',
          'Event-driven architecture',
          'Better customer experience'
        ]
      },
      {
        title: 'Data Quality & Governance',
        description: 'Implement data quality frameworks, data governance policies, and data lineage tracking to ensure data accuracy, consistency, and compliance.',
        benefits: [
          'Improved data quality',
          'Better compliance',
          'Data lineage visibility',
          'Reduced data errors'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Data Architecture Design',
        description: 'We design scalable data architectures (data warehouses, lakes, lakehouses) that align with your analytics needs and business requirements.',
        iconName: 'Settings'
      },
      {
        title: 'Pipeline Development',
        description: 'We build ETL/ELT pipelines using modern tools like dbt, Airflow, and cloud-native services, ensuring reliable and scalable data processing.',
        iconName: 'Database'
      },
      {
        title: 'Data Modeling',
        description: 'We design dimensional models, data schemas, and data structures that optimize for analytics performance and business user accessibility.',
        iconName: 'BarChart3'
      },
      {
        title: 'Cloud Data Platform Setup',
        description: 'We help you set up and configure cloud data platforms (Snowflake, BigQuery, Redshift, Databricks) for optimal performance and cost efficiency.',
        iconName: 'Cloud'
      },
      {
        title: 'Data Quality Implementation',
        description: 'We implement data quality checks, validation rules, and monitoring to ensure data accuracy and reliability throughout your data pipelines.',
        iconName: 'CheckCircle2'
      },
      {
        title: 'Analytics Enablement',
        description: 'We enable your analytics teams with clean, transformed data and BI tools, ensuring they can derive insights and make data-driven decisions.',
        iconName: 'TrendingUp'
      }
    ],
    benefits: [
      'Faster time to insights',
      'Better data quality',
      'Scalable data infrastructure',
      'Cost-effective data processing',
      'Improved analytics capabilities',
      'Data-driven decision making'
    ],
    industries: ['Technology', 'E-commerce', 'SaaS', 'Financial Services', 'Healthcare', 'Retail'],
    technologies: ['dbt', 'Snowflake', 'BigQuery', 'Redshift', 'Databricks', 'Apache Airflow', 'Fivetran', 'Python', 'SQL'],
    deliverables: [
      'Data architecture design',
      'ETL/ELT pipelines',
      'Data models and schemas',
      'Data quality framework',
      'Documentation',
      'Analytics dashboards'
    ]
  },
  {
    id: 'business-consulting',
    name: 'Business Consulting',
    slug: 'business-consulting',
    tagline: 'Strategic guidance to navigate complexity and drive growth',
    description: 'Our business consulting services help organizations navigate technological complexity, make informed decisions, and achieve strategic objectives. We provide expert guidance on technology strategy, digital transformation, process optimization, and organizational change.',
    iconName: 'Briefcase',
    color: 'from-indigo-500 to-purple-500',
    idealClient: {
      title: 'Ideal Client Profile',
      description: 'Business Consulting is perfect for organizations undergoing digital transformation, facing technology decisions, or seeking strategic IT guidance. Ideal clients typically have:',
      characteristics: [
        'Undergoing or planning digital transformation initiatives',
        'Need for technology strategy and roadmap development',
        'Facing complex technology selection decisions',
        'Lack of in-house IT strategy expertise',
        'Need for process optimization and efficiency improvements',
        'Organizational change management requirements',
        'Desire to align technology with business objectives',
        'Budget for strategic consulting and advisory services'
      ]
    },
    roi: 'Consulting engagements typically deliver ROI through better technology decisions, reduced implementation risk, and optimized technology investments. Organizations often see 20-40% improvement in technology ROI and 30-50% reduction in failed projects.',
    timeline: 'Strategic assessments and roadmaps typically take 4-8 weeks. Comprehensive consulting engagements may span 2-6 months depending on scope and complexity.',
    useCases: [
      {
        title: 'Digital Transformation Strategy',
        description: 'Develop comprehensive digital transformation roadmaps that align technology initiatives with business goals, ensuring successful transformation outcomes.',
        benefits: [
          'Clear transformation roadmap',
          'Aligned technology and business goals',
          'Reduced transformation risk',
          'Better ROI on technology investments'
        ]
      },
      {
        title: 'Technology Assessment & Selection',
        description: 'Evaluate and select the right technologies, platforms, and vendors for your business needs, ensuring optimal fit and long-term value.',
        benefits: [
          'Informed technology decisions',
          'Better vendor fit',
          'Reduced implementation risk',
          'Optimized technology investments'
        ]
      },
      {
        title: 'Process Optimization',
        description: 'Analyze and optimize business processes to improve efficiency, reduce costs, and enhance customer experience through technology and automation.',
        benefits: [
          'Improved process efficiency',
          'Cost reduction',
          'Better customer experience',
          'Increased productivity'
        ]
      },
      {
        title: 'Organizational Change Management',
        description: 'Help organizations successfully adopt new technologies and processes through change management strategies, training, and support.',
        benefits: [
          'Faster adoption',
          'Reduced resistance',
          'Better user engagement',
          'Higher success rates'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Strategic Planning',
        description: 'We work with leadership to develop technology strategies, roadmaps, and initiatives that align with business objectives and drive growth.',
        iconName: 'Target'
      },
      {
        title: 'Technology Assessment',
        description: 'We assess your current technology landscape, identify gaps and opportunities, and recommend solutions that deliver maximum value.',
        iconName: 'Settings'
      },
      {
        title: 'Vendor Evaluation',
        description: 'We help you evaluate and select vendors, platforms, and technologies through structured evaluation processes and proof-of-concepts.',
        iconName: 'CheckCircle2'
      },
      {
        title: 'Process Analysis',
        description: 'We analyze your business processes, identify inefficiencies, and recommend improvements that leverage technology and automation.',
        iconName: 'Workflow'
      },
      {
        title: 'Change Management',
        description: 'We develop and execute change management strategies to ensure successful adoption of new technologies and processes.',
        iconName: 'Users'
      },
      {
        title: 'Ongoing Advisory',
        description: 'We provide ongoing strategic advisory services, helping you navigate technology decisions and optimize your technology investments.',
        iconName: 'TrendingUp'
      }
    ],
    benefits: [
      'Expert strategic guidance',
      'Informed decision-making',
      'Reduced implementation risk',
      'Better ROI',
      'Faster time to value',
      'Long-term partnership'
    ],
    industries: ['All Industries', 'Enterprise', 'Mid-Market', 'Startups', 'Government'],
    technologies: ['Strategy Frameworks', 'Assessment Tools', 'ROI Models', 'Change Management'],
    deliverables: [
      'Strategic roadmaps',
      'Technology assessments',
      'Vendor evaluations',
      'Process documentation',
      'Change management plans',
      'Advisory reports'
    ]
  },
  {
    id: 'fullstack-development',
    name: 'Fullstack Development',
    slug: 'fullstack-development',
    tagline: 'End-to-end application development from concept to deployment',
    description: 'We build custom web applications, APIs, and software solutions that are scalable, secure, and user-friendly. Our fullstack development services cover everything from front-end user interfaces to back-end infrastructure, databases, and integrations.',
    iconName: 'Code',
    color: 'from-teal-500 to-blue-500',
    idealClient: {
      title: 'Ideal Client Profile',
      description: 'Fullstack Development is ideal for organizations that need custom software solutions tailored to their unique business requirements. Perfect clients typically have:',
      characteristics: [
        'Unique business processes not addressed by off-the-shelf software',
        'Need for custom features and functionality',
        'Integration requirements with existing systems',
        'Scalability and performance requirements',
        'Brand-specific user experience needs',
        'Data security and compliance requirements',
        'Budget for custom development (typically $50K-$500K+)',
        'Timeline flexibility for quality development (3-12 months)'
      ]
    },
    roi: 'Custom applications typically deliver ROI within 6-18 months through improved efficiency, competitive advantage, and reduced licensing costs. Organizations often see 40-70% improvement in operational efficiency with custom solutions.',
    timeline: 'Simple web applications take 2-4 months, while complex enterprise applications typically require 6-12 months. MVP development can be completed in 4-8 weeks for rapid iteration.',
    useCases: [
      {
        title: 'Custom Web Applications',
        description: 'Build custom web applications tailored to your business needs, from simple business tools to complex enterprise applications with advanced features.',
        benefits: [
          'Tailored to your needs',
          'Scalable architecture',
          'Modern user experience',
          'Integration capabilities'
        ]
      },
      {
        title: 'API Development',
        description: 'Design and develop RESTful APIs, GraphQL APIs, and microservices that enable integration, data access, and service-oriented architectures.',
        benefits: [
          'Standardized integration',
          'Reusable services',
          'Better scalability',
          'Easier maintenance'
        ]
      },
      {
        title: 'E-commerce Platforms',
        description: 'Build custom e-commerce platforms with shopping carts, payment processing, inventory management, and order fulfillment capabilities.',
        benefits: [
          'Custom features',
          'Better performance',
          'Full control',
          'Scalable growth'
        ]
      },
      {
        title: 'Dashboard & Analytics Applications',
        description: 'Develop custom dashboards and analytics applications that provide real-time insights, visualizations, and data exploration capabilities.',
        benefits: [
          'Custom visualizations',
          'Real-time data',
          'User-friendly interfaces',
          'Actionable insights'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'Requirements & Design',
        description: 'We work with you to understand requirements, design user experiences, and create technical specifications for your application.',
        iconName: 'Target'
      },
      {
        title: 'Front-End Development',
        description: 'We build modern, responsive user interfaces using React, Next.js, Vue, and other modern frameworks, ensuring excellent user experience.',
        iconName: 'Globe'
      },
      {
        title: 'Back-End Development',
        description: 'We develop robust back-end systems, APIs, and databases using Node.js, Python, Java, and cloud-native technologies.',
        iconName: 'Database'
      },
      {
        title: 'Integration & APIs',
        description: 'We integrate your applications with third-party services, databases, and systems, building APIs and data connections as needed.',
        iconName: 'Settings'
      },
      {
        title: 'Testing & Quality Assurance',
        description: 'We conduct comprehensive testing including unit tests, integration tests, and user acceptance testing to ensure quality and reliability.',
        iconName: 'CheckCircle2'
      },
      {
        title: 'Deployment & DevOps',
        description: 'We deploy your applications to cloud platforms, set up CI/CD pipelines, and implement monitoring and maintenance procedures.',
        iconName: 'Rocket'
      }
    ],
    benefits: [
      'Custom solutions',
      'Modern technology stack',
      'Scalable architecture',
      'Secure and reliable',
      'Fast development cycles',
      'Ongoing support'
    ],
    industries: ['SaaS', 'E-commerce', 'Technology', 'Healthcare', 'Finance', 'Education'],
    technologies: ['React', 'Next.js', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS', 'Azure', 'Docker'],
    deliverables: [
      'Custom web applications',
      'APIs and microservices',
      'Database schemas',
      'Integration connections',
      'Documentation',
      'Deployed applications'
    ]
  },
  {
    id: 'mobile-app-development',
    name: 'Mobile App Development',
    slug: 'mobile-app-development',
    tagline: 'Native and cross-platform mobile applications for iOS and Android',
    description: 'We develop mobile applications that deliver exceptional user experiences on iOS and Android devices. Whether you need native apps or cross-platform solutions, we build mobile apps that are performant, user-friendly, and aligned with your business goals.',
    iconName: 'Smartphone',
    color: 'from-pink-500 to-rose-500',
    idealClient: {
      title: 'Ideal Client Profile',
      description: 'Mobile App Development is perfect for organizations that need to engage customers or employees through mobile devices. Ideal clients typically have:',
      characteristics: [
        'Customer-facing business requiring mobile presence',
        'Field operations or remote workforce needing mobile tools',
        'E-commerce or retail business wanting mobile shopping experience',
        'Internal tools for employee productivity and engagement',
        'Need for push notifications and real-time updates',
        'Offline functionality requirements',
        'Integration with existing backend systems',
        'Budget for mobile app development (typically $30K-$300K+)'
      ]
    },
    roi: 'Mobile apps typically deliver ROI within 6-12 months through increased customer engagement, improved employee productivity, and new revenue streams. Organizations often see 30-60% increase in customer engagement and 20-40% improvement in operational efficiency.',
    timeline: 'MVP mobile apps can be developed in 6-12 weeks, while full-featured applications typically take 3-6 months. Native apps may require 4-8 months for both iOS and Android platforms.',
    useCases: [
      {
        title: 'Native iOS & Android Apps',
        description: 'Build native mobile applications using Swift/Kotlin for optimal performance, platform-specific features, and best-in-class user experiences.',
        benefits: [
          'Optimal performance',
          'Platform-specific features',
          'Best user experience',
          'Full device access'
        ]
      },
      {
        title: 'Cross-Platform Apps',
        description: 'Develop cross-platform mobile apps using React Native or Flutter, enabling code reuse and faster development while maintaining native-like performance.',
        benefits: [
          'Faster development',
          'Code reuse',
          'Cost-effective',
          'Consistent experience'
        ]
      },
      {
        title: 'Enterprise Mobile Apps',
        description: 'Build enterprise mobile applications for internal use, field operations, or customer-facing services with security, integration, and scalability in mind.',
        benefits: [
          'Enterprise security',
          'System integration',
          'Offline capabilities',
          'Scalable architecture'
        ]
      },
      {
        title: 'E-commerce Mobile Apps',
        description: 'Develop mobile shopping applications with product catalogs, shopping carts, payment processing, and order tracking capabilities.',
        benefits: [
          'Better mobile shopping',
          'Push notifications',
          'Faster checkout',
          'Improved engagement'
        ]
      }
    ],
    howWeHelp: [
      {
        title: 'App Design & UX',
        description: 'We design intuitive mobile user experiences, create wireframes and prototypes, and ensure your app follows platform design guidelines.',
        iconName: 'Target'
      },
      {
        title: 'Native Development',
        description: 'We develop native iOS apps using Swift and Android apps using Kotlin, ensuring optimal performance and platform integration.',
        iconName: 'Code'
      },
      {
        title: 'Cross-Platform Development',
        description: 'We build cross-platform apps using React Native or Flutter, enabling faster development and code reuse across platforms.',
        iconName: 'Globe'
      },
      {
        title: 'Backend Integration',
        description: 'We integrate mobile apps with APIs, databases, and backend services, ensuring secure and reliable data access.',
        iconName: 'Database'
      },
      {
        title: 'Testing & QA',
        description: 'We conduct comprehensive testing on multiple devices and platforms, ensuring your app works flawlessly across different screen sizes and OS versions.',
        iconName: 'CheckCircle2'
      },
      {
        title: 'App Store Deployment',
        description: 'We help you deploy your apps to the App Store and Google Play, handling submission, compliance, and ongoing updates.',
        iconName: 'Rocket'
      }
    ],
    benefits: [
      'Native performance',
      'Great user experience',
      'Platform optimization',
      'Secure and reliable',
      'App store ready',
      'Ongoing maintenance'
    ],
    industries: ['E-commerce', 'Healthcare', 'Finance', 'Retail', 'SaaS', 'Entertainment'],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'iOS', 'Android', 'Firebase', 'REST APIs'],
    deliverables: [
      'Mobile applications',
      'App design and UX',
      'Backend integration',
      'App store listings',
      'Documentation',
      'Maintenance and updates'
    ]
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug);
}

export function getServiceIcon(iconName: string) {
  return iconMap[iconName] || Zap;
}

export function getServicesByIndustry(industry: string): Service[] {
  return services.filter(s => s.industries.includes(industry));
}


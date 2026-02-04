import { Course, Mode, ContactInfo } from './types';

export const CONTACT_INFO: ContactInfo = {
  phone: "01551083334",
  email: "tds.mtc@te.eg",
  address: "New Minya Exchange Building, Building No. 2, In front of the New Minya City Authority",
  telegram: "https://t.me/+EUbjgT8FG6E5Nzlk"
};

export const COURSES: Course[] = [
  {
    id: "1",
    title: "Optical Fiber & Mobile Communication",
    category: "Telecommunication",
    iconName: "RadioTower",
    posterUrl: "https://images.unsplash.com/photo-1544197150-b99a580bbcbf?auto=format&fit=crop&w=800&q=80",
    keywords: ["ألياف ضوئية", "فايبر", "اتصالات", "موبايل", "شبكات", "Optical Fiber"],
    syllabus: [
      "Fiber Optic Fundamentals",
      "Fiber Optic Cables Preparing",
      "Fiber Optic Cables Splicing",
      "Fiber Optic Cables Measurements",
      "Mobile Communication Overview",
      "2G 'GSM' & 2.5G 'GPRS'",
      "3G 'UMTS' & HSPA",
      "4G Long Term Evolution 'LTE' & LTE-Advanced",
      "5G New Radio 'NR'",
      "Practical Visit to Real Mobile Site",
      "Introduction to NGN",
      "IMS Architecture",
      "IMS Call Scenario",
      "IMS Network Troubleshooting",
      "Practical Network Incidents and Solutions"
    ],
    maxTrainees: 20,
    options: [
      {
        mode: Mode.Offline,
        hours: 75,
        days: 15,
        priceStudent: 2800,
        priceGrad: 3000
      }
    ]
  },
  {
    id: "2",
    title: "Programming Fundamentals",
    category: "Programming",
    iconName: "Code",
    posterUrl: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=800&q=80",
    keywords: ["برمجة", "ويب", "تصميم مواقع", "بايثون", "جافا سكريبت", "قواعد بيانات", "Programming", "Python", "Web"],
    syllabus: [
      "Operating System Fundamentals",
      "Network Fundamentals",
      "Algorithms and Data Structures",
      "Html",
      "Css",
      "Project with Html and Css",
      "Javascript and Local Storage",
      "Project Frontend and Backend with Local Storage",
      "Database Fundamentals",
      "SQL Server",
      "Project Management System",
      "Python Fundamentals",
      "OOP Fundamentals using Python",
      "Project using OOP"
    ],
    maxTrainees: 15,
    options: [
      {
        mode: Mode.Offline,
        hours: 40,
        days: 8,
        priceStudent: 2200,
        priceGrad: 2400
      },
      {
        mode: Mode.Online,
        hours: 40,
        days: 8,
        priceStudent: 1500,
        priceGrad: 2000
      }
    ]
  },
  {
    id: "3",
    title: "Cyber Security SOC Analyst Diploma",
    category: "Security",
    iconName: "ShieldCheck",
    posterUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    keywords: ["أمن سيبراني", "حماية", "هاكينج", "شبكات", "لينكس", "Cyber Security", "SOC"],
    syllabus: [
      "CCNA 200-301 (Fast Track)",
      "Network Security Associate (IDS - IPS - Firewall)",
      "CyberOps Associate (SIEM Solution, Sore)",
      "Batch Scripting (For Windows)",
      "Linux Basics",
      "Python For Security"
    ],
    maxTrainees: 20,
    options: [
      {
        mode: Mode.Offline,
        hours: 270,
        days: 54,
        priceStudent: 11000,
        priceGrad: 12000
      },
      {
        mode: Mode.Online,
        hours: 200,
        days: 40,
        priceStudent: 9000,
        priceGrad: 11000
      }
    ]
  },
  {
    id: "4",
    title: "Data Analysis Diploma",
    category: "Data",
    iconName: "BarChart",
    posterUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    keywords: ["تحليل بيانات", "اكسيل", "بيانات", "Data Analysis", "Excel", "SQL"],
    syllabus: [
      "EXCEL",
      "Power Query",
      "SQL Server",
      "Python",
      "Power BI"
    ],
    maxTrainees: 15,
    options: [
      {
        mode: Mode.Online,
        hours: 145,
        days: 29,
        priceStudent: 4000,
        priceGrad: 5000
      }
    ]
  },
  {
    id: "5",
    title: "AI – Machine Learning Associate Level",
    category: "AI",
    iconName: "BrainCircuit",
    posterUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
    keywords: ["ذكاء اصطناعي", "تعلم الالة", "AI", "Machine Learning"],
    syllabus: [
      "What is AI?",
      "Python Programming",
      "Data Preprocessing",
      "Machine Learning",
      "Regression Techniques",
      "Classification Techniques",
      "Ensemble Methods",
      "Model Evaluation and Hyperparameter Tuning"
    ],
    maxTrainees: 15,
    options: [
      {
        mode: Mode.Offline,
        hours: 60,
        days: 12,
        priceStudent: 2500,
        priceGrad: 3000
      },
      {
        mode: Mode.Online,
        hours: 60,
        days: 12,
        priceStudent: 2300,
        priceGrad: 2800
      }
    ]
  },
  {
    id: "6",
    title: "AWS Cloud Computing Associate Level",
    category: "Cloud",
    iconName: "Cloud",
    posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    keywords: ["حوسبة سحابية", "كلاود", "Cloud", "AWS"],
    syllabus: [
      "IT Architecture and Infrastructure",
      "Computation Methods",
      "Introduction to Compute Virtualization",
      "Cloud Computing",
      "Containers",
      "Network Basics For Cloud Computing",
      "Storage Basics For Cloud Computing",
      "Mini Projects"
    ],
    maxTrainees: 15,
    options: [
      {
        mode: Mode.Online,
        hours: 30,
        days: 6,
        priceStudent: 2000,
        priceGrad: 2500
      }
    ]
  },
  {
    id: "7",
    title: "Mobile Communication",
    category: "Telecommunication",
    iconName: "Smartphone",
    posterUrl: "https://images.unsplash.com/photo-1512428559087-560fa0db7901?auto=format&fit=crop&w=800&q=80",
    keywords: ["موبايل", "شبكات محمول", "اتصالات", "Mobile", "4G", "5G"],
    syllabus: [
      "Mobile Communication Overview",
      "2G 'GSM' & 2.5G 'GPRS'",
      "3G 'UMTS' & HSPA",
      "4G Long Term Evolution 'LTE' & LTE-Advanced",
      "5G New Radio 'NR'",
      "Practical Visit to Real Mobile Site",
      "Introduction to NGN",
      "IMS Architecture",
      "IMS Call Scenario",
      "IMS Network Troubleshooting",
      "Practical Network Incidents and Solutions"
    ],
    maxTrainees: 15,
    options: [
      {
        mode: Mode.Offline,
        hours: 50,
        days: 10,
        priceStudent: 1700,
        priceGrad: 2000
      },
      {
        mode: Mode.Online,
        hours: 50,
        days: 10,
        priceStudent: 1500,
        priceGrad: 1700
      }
    ]
  },
  {
    id: "8",
    title: "Optical Fiber Transmission Media",
    category: "Telecommunication",
    iconName: "Cable",
    posterUrl: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80",
    keywords: ["الياف", "نقل بيانات", "اتصالات", "Fiber"],
    syllabus: [
      "Fiber Optic Fundamentals",
      "Fiber Optic Cables Preparing",
      "Fiber Optic Cables Splicing",
      "Fiber Optic Cables Measurements"
    ],
    maxTrainees: 15,
    options: [
      {
        mode: Mode.Offline,
        hours: 25,
        days: 5,
        priceStudent: 1500,
        priceGrad: 2000
      }
    ]
  }
];
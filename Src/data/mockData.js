export const users = [
  {
    id: 1,
    name: "Riya User",
    email: "user@nexi.com",
    password: "123456",
    role: "user",
  },
  {
    id: 2,
    name: "Neha HR",
    email: "hr@nexi.com",
    password: "123456",
    role: "hr",
  },
  {
    id: 3,
    name: "Amit Manager",
    email: "manager@nexi.com",
    password: "123456",
    role: "manager",
  },
];

export const companyInfo = {
  name: "NEXI Tech",
  location: "Kathmandu, Nepal",
  about:
    "NEXI Tech is a technology company in Kathmandu providing software development, AI solutions, web and mobile application development, and digital transformation services.",
  openingHours: {
    mondayToFriday: "9:00 AM - 6:00 PM",
    saturday: "10:00 AM - 2:00 PM",
    sunday: "Closed",
  },
  address: "NEXI Tech Office, Kathmandu, Nepal",
  phone: "+977 98XXXXXXXX",
  email: "hr@nexitech.com",
  website: "https://www.nexitech.com",
  services: [
    "Software Development",
    "Web Development",
    "Mobile App Development",
    "AI Solutions",
    "Digital Marketing",
    "Business Automation",
  ],
  departments: [
    "Human Resources",
    "Development",
    "Design",
    "Marketing",
    "Sales",
    "Support",
  ],
  jobRequirements: [
    "Relevant educational qualification",
    "Good communication skills",
    "Basic computer knowledge",
    "Willingness to learn new technologies",
    "For developer roles: HTML, CSS, JavaScript and React knowledge",
  ],
  interviewProcess: [
    "Submit your interview booking request",
    "HR reviews your request",
    "HR shares the interview date and time",
    "Attend the online or office interview",
    "Selected candidates receive further updates",
  ],
  appointmentTimings: [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
    "4:00 PM - 5:00 PM",
  ],
};

export const initialAppointments = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "9876543210",
    type: "Interview",
    department: "Development",
    date: "2026-12-05",
    time: "10:00 AM - 11:00 AM",
    message: "I want to apply for the React Developer position.",
    status: "pending",
    createdBy: "Riya User",
    createdAt: "2026-12-01",
    handledBy: "",
  },
];

export const initialEmployees = [
  {
    id: 1,
    name: "Neha HR",
    role: "HR Executive",
    department: "Human Resources",
    email: "hr@nexi.com",
    status: "Active",
  },
  {
    id: 2,
    name: "Amit Manager",
    role: "Manager",
    department: "Management",
    email: "manager@nexi.com",
    status: "Active",
  },
  {
    id: 3,
    name: "Rohit Developer",
    role: "React Developer",
    department: "Development",
    email: "rohit@nexi.com",
    status: "Active",
  },
];

export const initialLeaves = [
  {
    id: 1,
    employeeName: "Rohit Developer",
    department: "Development",
    leaveType: "Casual Leave",
    fromDate: "2026-12-10",
    toDate: "2026-12-11",
    reason: "Personal work",
    status: "pending",
  },
];

export const initialActivity = [
  {
    id: 1,
    user: "System",
    action: "Aria AI Receptionist system started",
    time: "Just now",
  },
];

export const initialNotifications = [
  {
    id: 1,
    title: "Welcome to NEXI Tech",
    message: "Aria AI Receptionist system is ready.",
    type: "info",
    time: "Just now",
    read: false,
  },
];
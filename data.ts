import { DepartmentData, StudentResult, FacultyMember, Notice, User, TimetableEntry, Assignment, AttendanceRecord } from './types';

export const NOTICES: Notice[] = [
  { id: '1', date: '12 May 2025', title: 'BCECE Admission Notice 2025-26', link: '#', isNew: true },
  { id: '2', date: '10 May 2025', title: 'B.Tech 4th Sem Exam Schedule Released', link: '#', isNew: true },
  { id: '3', date: '05 May 2025', title: 'Registration for Hackathon 2025', link: '#', isNew: false },
  { id: '4', date: '01 May 2025', title: 'Fee Structure for B.Tech 1st Year', link: '#', isNew: false },
  { id: '5', date: '28 Apr 2025', title: 'Holiday Notice: Buddha Purnima', link: '#', isNew: false },
  { id: '6', date: '25 Apr 2025', title: 'Placement Drive: TCS Ninja Hiring', link: '#', isNew: false },
  { id: '7', date: '20 Apr 2025', title: 'Important Instruction for BCECE Candidates', link: '#', isNew: false },
  { id: '8', date: '15 Apr 2025', title: 'Hostel Allotment List for 1st Year Students', link: '#', isNew: false },
  { id: '9', date: '10 Apr 2025', title: 'Scholarship Application Deadline Extended', link: '#', isNew: false },
  { id: '10', date: '05 Apr 2025', title: 'Workshop on IoT & Embedded Systems', link: '#', isNew: false },
];

export const DEPARTMENTS: Record<string, DepartmentData> = {
  cse: {
    id: 'cse',
    name: 'Computer Science & Engg.',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hod: 'Prof. Anjali Kumari',
    description: 'The Computer Science & Engineering department is the flagship branch of GEC Sheikhpura. We offer state-of-the-art computing facilities, focusing on Artificial Intelligence, Machine Learning, Web Technologies, and Cloud Computing. Our curriculum is designed to meet current industry standards.',
    labs: ['High Performance Computing Lab', 'Software Engineering Lab', 'AI & ML Research Lab', 'Network Security Lab'],
    faculty: [
      { id: 'cs1', name: 'Prof. Anjali Kumari', designation: 'HOD', department: 'CSE', image: 'https://randomuser.me/api/portraits/women/44.jpg', email: 'anjali.cse@gecsheikhpura.org.in' },
      { id: 'cs2', name: 'Dr. R. Verma', designation: 'Assistant Professor', department: 'CSE', image: 'https://randomuser.me/api/portraits/men/32.jpg', email: 'rahul.cse@gecsheikhpura.org.in' }
    ],
    projects: [
      {
        id: 'p1',
        title: 'Smart Campus Attendance',
        description: 'An automated attendance system using facial recognition deployed at classroom entrances.',
        students: ['Rahul Kumar', 'Sneha Gupta', 'Amit Raj'],
        tags: ['AI/ML', 'Python', 'OpenCV'],
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'p2',
        title: 'GEC Student Portal App',
        description: 'A mobile application for students to check results, notices, and routine in real-time.',
        students: ['Vikram Singh', 'Pooja Kumari'],
        tags: ['Flutter', 'Firebase', 'Mobile App'],
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'p3',
        title: 'Crop Disease Detection',
        description: 'Machine learning model to detect diseases in Bihar local crops using leaf images. This helps farmers identify issues early.',
        students: ['Ankit Kumar', 'Neha Roy'],
        tags: ['Deep Learning', 'Agriculture', 'TensorFlow']
      }
    ]
  },
  civil: {
    id: 'civil',
    name: 'Civil Engineering',
    image: 'https://images.unsplash.com/photo-1535190726432-77f5513efd7d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hod: 'Prof. Amit Kumar',
    description: 'The Civil Engineering department provides a platform for students to learn about structural design, construction management, and environmental engineering. Our labs are equipped with the latest testing machines.',
    labs: ['Concrete Technology Lab', 'Soil Mechanics Lab', 'Surveying Lab', 'Fluid Mechanics Lab'],
    faculty: [
      { id: 'c1', name: 'Prof. Amit Kumar', designation: 'HOD', department: 'Civil', image: 'https://picsum.photos/seed/f1/100/100', email: 'amit.ce@gecsheikhpura.org.in' },
      { id: 'c2', name: 'Dr. S. Gupta', designation: 'Assistant Professor', department: 'Civil', image: 'https://picsum.photos/seed/f2/100/100', email: 'sgupta@gecsheikhpura.org.in' }
    ],
    projects: [
      {
        id: 'cp1',
        title: 'Earthquake Resistant Building Model',
        description: 'Design and analysis of a multi-story building capable of withstanding Zone-V seismic activity.',
        students: ['Rohan Das', 'Kunal Singh'],
        tags: ['AutoCAD', 'StaadPro', 'Structural Engg'],
        image: 'https://images.unsplash.com/photo-1590053367525-57756644ee95?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'cp2',
        title: 'Low Cost Water Purification',
        description: 'Developing a sustainable water filter using locally available materials for rural Sheikhpura.',
        students: ['Sita Kumari', 'Rajiv Ranjan'],
        tags: ['Environmental', 'Sustainability']
      }
    ]
  },
  mechanical: {
    id: 'mechanical',
    name: 'Mechanical Engineering',
    image: 'https://images.unsplash.com/photo-1537462713117-1a0eb04233f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hod: 'Prof. R.K. Sinha',
    description: 'Focusing on thermal engineering, design, and manufacturing. We encourage students to participate in robotics and automobile competitions.',
    labs: ['Thermodynamics Lab', 'Manufacturing Workshop', 'CAD/CAM Lab', 'Heat Transfer Lab'],
    faculty: [
      { id: 'm1', name: 'Prof. R.K. Sinha', designation: 'HOD', department: 'Mechanical', image: 'https://picsum.photos/seed/f3/100/100', email: 'rk.mech@gecsheikhpura.org.in' }
    ],
    projects: [
      {
        id: 'mp1',
        title: 'Solar Powered Electric Vehicle',
        description: 'Design and fabrication of a single-seater solar electric car.',
        students: ['Team Phoenix'],
        tags: ['Automobile', 'Renewable Energy'],
        image: 'https://images.unsplash.com/photo-1558597971-1a6d344b4c29?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'mp2',
        title: 'Automatic Seed Sowing Machine',
        description: 'Robotic arm mechanism for precision agriculture.',
        students: ['Aman Verma', 'Deepak Kumar'],
        tags: ['Robotics', 'Automation']
      }
    ]
  },
  electrical: {
    id: 'electrical',
    name: 'Electrical Engineering',
    image: 'https://images.unsplash.com/photo-1498084393753-b411b2d26b34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hod: 'Dr. Neha Sharma',
    description: 'Covering power systems, control systems, and electrical machines. We have a strong focus on renewable energy sources.',
    labs: ['Electrical Machines Lab', 'Power Systems Lab', 'Control Systems Lab', 'Simulation Lab'],
    faculty: [
      { id: 'e1', name: 'Dr. Neha Sharma', designation: 'HOD', department: 'Electrical', image: 'https://picsum.photos/seed/f4/100/100', email: 'neha.ee@gecsheikhpura.org.in' }
    ],
    projects: [
       {
        id: 'ep1',
        title: 'Smart Grid Prototype',
        description: 'Simulation and hardware prototype of a smart grid for efficient energy distribution.',
        students: ['Varun Kumar', 'Sonal Mishra'],
        tags: ['IoT', 'Power Systems'],
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  electronics: {
    id: 'electronics',
    name: 'Electronics & Comm. Engineering',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hod: 'Prof. V.K. Verma',
    description: 'Specializing in VLSI, communication systems, and signal processing. Our IoT lab is open 24/7 for student projects.',
    labs: ['Analog Electronics Lab', 'Digital Signal Processing Lab', 'Microwave Engg Lab', 'IoT & Embedded Systems Lab'],
    faculty: [
      { id: 'ec1', name: 'Prof. V.K. Verma', designation: 'HOD', department: 'ECE', image: 'https://picsum.photos/seed/f5/100/100', email: 'vk.ece@gecsheikhpura.org.in' }
    ],
    projects: [
        {
            id: 'ecp1',
            title: 'Health Monitoring Wearable',
            description: 'IoT based patient health monitoring system transmitting vital signs to cloud.',
            students: ['Divya Bharati', 'Alok Nath'],
            tags: ['IoT', 'Embedded C'],
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        }
    ]
  }
};

export const MOCK_RESULTS: Record<string, StudentResult> = {
  "2101": { roll: "2101", name: "Rahul Kumar", sem: "4th", sgpa: "8.5", cgpa: "8.2", remarks: "PASS" },
  "2102": { roll: "2102", name: "Priya Singh", sem: "4th", sgpa: "9.1", cgpa: "8.9", remarks: "PASS (Distinction)" },
  "2103": { roll: "2103", name: "Amit Raj", sem: "4th", sgpa: "7.2", cgpa: "7.5", remarks: "PASS" },
  "admin": { roll: "admin", name: "Demo Student", sem: "8th", sgpa: "9.8", cgpa: "9.5", remarks: "Topper" }
};

export const MOCK_USER: User = {
  id: '2101054321',
  name: 'Rahul Kumar',
  email: 'rahul.2101@gecsheikhpura.org.in',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  department: 'Computer Science & Engg.',
  semester: '4th Semester'
};

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { subject: 'Operating Systems', total: 24, attended: 22, percentage: 91 },
  { subject: 'Computer Networks', total: 22, attended: 18, percentage: 81 },
  { subject: 'DBMS', total: 24, attended: 20, percentage: 83 },
  { subject: 'Mathematics IV', total: 20, attended: 14, percentage: 70 },
  { subject: 'Software Engg.', total: 18, attended: 17, percentage: 94 }
];

export const MOCK_TIMETABLE: Record<string, TimetableEntry[]> = {
  'Monday': [
    { time: '09:30 - 10:20', subject: 'Operating Systems', code: 'CS401', room: 'LH-12', faculty: 'Prof. A. Kumari', type: 'Lecture' },
    { time: '10:30 - 11:20', subject: 'Mathematics IV', code: 'HS402', room: 'LH-12', faculty: 'Dr. S. Singh', type: 'Lecture' },
    { time: '11:30 - 13:10', subject: 'OS Lab', code: 'CS401P', room: 'Lab-2', faculty: 'Prof. A. Kumari', type: 'Lab' },
  ],
  'Tuesday': [
    { time: '09:30 - 10:20', subject: 'Computer Networks', code: 'CS403', room: 'LH-12', faculty: 'Prof. R. Verma', type: 'Lecture' },
    { time: '10:30 - 11:20', subject: 'Software Engg', code: 'CS404', room: 'LH-12', faculty: 'Prof. K. Das', type: 'Lecture' },
    { time: '11:30 - 12:20', subject: 'DBMS', code: 'CS402', room: 'LH-12', faculty: 'Prof. P. Sharma', type: 'Lecture' },
  ],
  'Wednesday': [
    { time: '09:30 - 11:10', subject: 'DBMS Lab', code: 'CS402P', room: 'Lab-1', faculty: 'Prof. P. Sharma', type: 'Lab' },
    { time: '11:30 - 12:20', subject: 'Mathematics IV', code: 'HS402', room: 'LH-12', faculty: 'Dr. S. Singh', type: 'Lecture' },
  ],
  'Thursday': [
    { time: '09:30 - 10:20', subject: 'Operating Systems', code: 'CS401', room: 'LH-12', faculty: 'Prof. A. Kumari', type: 'Lecture' },
    { time: '10:30 - 12:10', subject: 'Python Workshop', code: 'WS401', room: 'Sem Hall', faculty: 'Guest Faculty', type: 'Tutorial' },
  ],
  'Friday': [
    { time: '09:30 - 10:20', subject: 'Computer Networks', code: 'CS403', room: 'LH-12', faculty: 'Prof. R. Verma', type: 'Lecture' },
    { time: '10:30 - 11:20', subject: 'Library / Sports', code: 'EX401', room: 'Campus', faculty: '-', type: 'Tutorial' },
  ]
};

export const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: '1', subject: 'Operating Systems', title: 'Process Scheduling Algorithms Impl.', dueDate: '2025-05-25', status: 'Pending' },
  { id: '2', subject: 'DBMS', title: 'ER Diagram for College System', dueDate: '2025-05-28', status: 'Pending' },
  { id: '3', subject: 'Software Engg', title: 'SRS Documentation', dueDate: '2025-05-15', status: 'Overdue' },
  { id: '4', subject: 'Computer Networks', title: 'Packet Tracer Simulation', dueDate: '2025-05-20', status: 'Submitted' },
];
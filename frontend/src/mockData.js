// Rich Seed and Mock Data for LMS Project Presentation

export const mockCourses = [
  {
    id: 'cs101',
    title: 'Full-Stack Web Development (MERN Stack)',
    instructor: 'Dr. Sarah Jenkins',
    category: 'Computer Science',
    difficulty: 'Intermediate',
    duration: '10 weeks',
    progress: 75,
    image: '/course_banner_webdev.png',
    description: 'Master MongoDB, Express.js, React.js, and Node.js to build highly responsive, production-ready web applications from scratch.',
    lectures: [
      {
        id: 'lec1',
        title: 'Introduction to MongoDB & Document Databases',
        duration: '45 mins',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', // Open source sample video
        notes: 'Document-oriented databases store data as JSON-like documents. In MongoDB, documents are stored in BSON format, which allows rich data types. Unlike SQL databases, MongoDB does not enforce fixed schemas, giving developers unparalleled flexibility to scale applications horizontally.',
        assignmentFile: 'Assignment_1_Mongo_Queries.pdf',
        codeSnippet: `// Example MongoDB Schema inside Node.js using Mongoose
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);`
      },
      {
        id: 'lec2',
        title: 'Express Routing & Middleware Architecture',
        duration: '50 mins',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        notes: 'Middleware functions are functions that have access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle. They perform operations such as executing code, modifying request/response objects, and ending the request-response cycle.',
        assignmentFile: 'Assignment_2_Express_Middleware.pdf',
        codeSnippet: `// Custom middleware logging requests
const logger = (req, res, next) => {
  console.log(\`\${req.method} \${req.url} - \${new Date().toISOString()}\`);
  next(); // Pass control to next handler
};

app.use(logger);`
      },
      {
        id: 'lec3',
        title: 'React State Management & AppContext Hooks',
        duration: '55 mins',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        notes: 'React Context provides a way to pass data through the component tree without having to pass props down manually at every level. Combined with the useContext hook and useReducer, we can build custom state wrappers that act like mini-Redux architectures without overhead.',
        assignmentFile: 'Assignment_3_Context_API.pdf',
        codeSnippet: `// React Context Setup
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};`
      },
      {
        id: 'lec4',
        title: 'Advanced REST APIs & JSON Web Token (JWT) Security',
        duration: '60 mins',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        notes: 'JSON Web Token (JWT) is an open standard (RFC 7519) that defines a compact and self-contained way for securely transmitting information between parties as a JSON object. Tokens are cryptographically signed, preventing tampering and allowing stateless authentication.',
        assignmentFile: 'Assignment_4_JWT_Authentication.pdf',
        codeSnippet: `// JWT Authentication verification helper
const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, 'jwtSecretKey');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(400).json({ msg: 'Token is invalid' });
  }
}`
      }
    ]
  },
  {
    id: 'cs102',
    title: 'Data Structures and Algorithms in JS',
    instructor: 'Prof. Alan Turing',
    category: 'Computer Science',
    difficulty: 'Advanced',
    duration: '8 weeks',
    progress: 40,
    image: '/course_banner_dsa.png',
    description: 'Dive deep into stacks, queues, linked lists, trees, graphs, sorting, searching, and algorithmic time complexity analysis (Big O) using JavaScript.',
    lectures: [
      {
        id: 'lec2-1',
        title: 'Asymptotic Analysis & Big O Notation',
        duration: '40 mins',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        notes: 'Big O notation describes the execution time or space complexity of an algorithm in the worst-case scenario. It focuses on the growth rate relative to input size N, ignoring constant coefficients and lower-order terms.',
        assignmentFile: 'Assignment_1_BigO.pdf',
        codeSnippet: `// Binary Search O(log N) Time Complexity
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`
      },
      {
        id: 'lec2-2',
        title: 'Binary Trees, BSTs & Traversal Operations',
        duration: '52 mins',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        notes: 'A Binary Search Tree (BST) is a node-based binary tree data structure where each node has at most two children. The left subtree contains only nodes with values less than the parent, and the right contains values greater. In-order traversal of a BST yields sorted elements.',
        assignmentFile: 'Assignment_2_BSTs.pdf',
        codeSnippet: `// BST Node Representation
class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}`
      }
    ]
  },
  {
    id: 'cs103',
    title: 'UI/UX Design Systems & Micro-Animations',
    instructor: 'Elena Rostova',
    category: 'Design',
    difficulty: 'Beginner',
    duration: '6 weeks',
    progress: 100, // Fully completed course for certificate testing!
    image: '/course_banner_design.png',
    description: 'Learn to design unified, modern design tokens, interactive micro-interactions, responsive grid systems, and animations that engage users.',
    lectures: [
      {
        id: 'lec3-1',
        title: 'Design Systems, Colors & Typography hierarchy',
        duration: '35 mins',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        notes: 'A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications. Core tokens include color sets (HSL, RGB), spacing units, typography scales, and shadows.',
        assignmentFile: 'Assignment_1_Color_Theory.pdf',
        codeSnippet: `/* CSS Variables implementation */
:root {
  --primary-glow: radial-gradient(circle, #5b21b6 0%, #1e1b4b 100%);
  --accent-color: #f59e0b; /* Amber gold */
  --transition-speed: 0.3s ease;
}`
      },
      {
        id: 'lec3-2',
        title: 'Micro-Animations using Keyframes & Transitions',
        duration: '45 mins',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        notes: 'Micro-animations are small, subtle animations that occur when a user interacts with a UI. They provide visual feedback, verify user actions, and guide the focus of attention to make interfaces feel alive and responsive.',
        assignmentFile: 'Assignment_2_Keyframes.pdf',
        codeSnippet: `@keyframes floatEffect {
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-8px) rotate(2deg); }
  100% { transform: translateY(0px) rotate(0deg); }
}`
      }
    ]
  }
];

export const mockSchedule = [
  { day: 'Mon', time: '10:00 AM', title: 'MongoDB Live Lecture', type: 'lecture', courseId: 'cs101' },
  { day: 'Tue', time: '02:00 PM', title: 'Express Routing Assignment Due', type: 'deadline', courseId: 'cs101' },
  { day: 'Wed', time: '11:00 AM', title: 'BST Trees Interactive Quiz', type: 'quiz', courseId: 'cs102' },
  { day: 'Thu', time: '09:30 AM', title: 'DSA Live Lab Sessions', type: 'lecture', courseId: 'cs102' },
  { day: 'Fri', time: '04:00 PM', title: 'UI Systems Certificate Award', type: 'deadline', courseId: 'cs103' }
];

export const mockNotifications = [
  { id: 1, text: 'New assignment uploaded in MERN course: "Create Express REST endpoints"', time: '1 hour ago', read: false },
  { id: 2, text: 'Live Q&A session with Dr. Sarah Jenkins starting in 15 minutes!', time: '15 mins ago', read: false },
  { id: 3, text: 'Congratulations! You earned 50 coins for complete login streak!', time: 'Yesterday', read: true },
  { id: 4, text: 'Dr. Alan Turing graded your Binary Tree homework: A (Excellent work!)', time: '2 days ago', read: true }
];

export const mockShopItems = [
  { id: 'item1', name: 'MERN Prodigy Gold Badge', cost: 150, icon: '🏆', desc: 'Proudly displays a glowing gold badge on your student profile page.' },
  { id: 'item2', name: 'Algorithm Wizard Hat', cost: 300, icon: '🧙‍♂️', desc: 'Unlock the exclusive Wizard title for comments and chat lobbies.' },
  { id: 'item3', name: 'UI Guru Neon Aura', cost: 500, icon: '✨', desc: 'Adds an animated glowing border around your profile avatar widget.' },
  { id: 'item4', name: 'Express Server Shield Badge', cost: 200, icon: '🛡️', desc: 'Unlock backend server developer status in the student registry.' }
];

export const mockQuizQuestions = {
  cs101: [
    {
      question: 'Which MERN stack component handles document storage schema-less layouts?',
      options: ['React.js', 'Express.js', 'MongoDB', 'Node.js'],
      answer: 2
    },
    {
      question: 'What is the primary function of Express Middleware in Node server routes?',
      options: [
        'To style HTML rendering components',
        'To process, validate, or filter request logs before reaching handlers',
        'To establish binary socket streaming protocols',
        'To compile Javascript codes to bytecode machines'
      ],
      answer: 1
    },
    {
      question: 'Which React hook yields cross-component global variables without prop drilling?',
      options: ['useRef', 'useEffect', 'useMemo', 'useContext'],
      answer: 3
    }
  ],
  cs102: [
    {
      question: 'What is the worst-case time complexity of finding an element in a binary search tree (BST) of size N?',
      options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
      answer: 2
    },
    {
      question: 'Which traversal prints values of a Binary Search Tree in sorted ascending order?',
      options: ['Pre-order', 'In-order', 'Post-order', 'Breadth-First Search'],
      answer: 1
    }
  ],
  cs103: [
    {
      question: 'Which color mode unit enables smooth saturation/lightness tailoring by degrees?',
      options: ['HEX strings', 'RGB arrays', 'HSL percentages', 'CMYK printing'],
      answer: 2
    },
    {
      question: 'What CSS property allows animations to execute in infinite repeat loops?',
      options: ['animation-fill-mode', 'animation-iteration-count', 'animation-duration', 'transition-delay'],
      answer: 1
    }
  ]
};

export const mockAIPredeterminedAnswers = [
  {
    keywords: ['react', 'state', 'usecontext'],
    reply: `### React State & Context API
React **state** represents local variable memory. When state updates, the component re-renders.
**Context API** bypasses prop-drilling:
\`\`\`jsx
const MyContext = React.createContext();
// Wrap providers around child containers
<MyContext.Provider value={{ data }}>
  <ChildComponent />
</MyContext.Provider>
\`\`\`
Use \`useContext(MyContext)\` inside ChildComponent to pull the global values immediately.`
  },
  {
    keywords: ['mongodb', 'sql', 'nosql'],
    reply: `### MongoDB vs SQL Databases
1. **Schema**: MongoDB uses schema-less BSON documents; SQL uses rigid tables and rows.
2. **Relationships**: MongoDB handles links via embedded subdocuments; SQL relies on foreign keys and JOINS.
3. **Scalability**: MongoDB scales horizontally (sharding across clusters); SQL scales vertically (upgrading server hardware).`
  },
  {
    keywords: ['express', 'middleware'],
    reply: `### Express Middleware Architecture
Middleware intercepts incoming requests before they trigger final route controllers:
\`\`\`javascript
app.use((req, res, next) => {
  // 1. Process req (e.g. check auth token)
  // 2. Modify properties or trigger next()
  next();
});
\`\`\`
If you do not invoke \`next()\`, the request hangs and times out.`
  },
  {
    keywords: ['git', 'github'],
    reply: `### Git version controls
- \`git init\`: Setup a local repository folder.
- \`git commit -m "msg"\`: Take local workspace snapshot.
- \`git push origin branch\`: Synchronize commits to remote GitHub servers.`
  },
  {
    keywords: ['attendance', 'biometric', 'face'],
    reply: `### Facial Recognition Attendance
Our LMS uses a virtualized facial coordinate biometric analyzer.
1. It opens user's webcam feed using standard HTML \`navigator.mediaDevices.getUserMedia\`.
2. A grid scanner overlays facial boundary anchors on canvas nodes.
3. It performs vector matches against registered profiles, marking attendance logs and awarding **15 coins** daily!`
  }
];

export const mockDefaultAIReply = `### Hello there! I am your AI Study Assistant.
I can help explain coding concepts, help you study lectures, or guide you through tasks.
Try asking me questions about:
- **React State** and Hook variables
- **MongoDB** structure vs standard SQL
- **Express Middleware** architecture
- **Face Attendance** scan mechanism`;

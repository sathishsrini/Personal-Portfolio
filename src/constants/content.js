import project1 from '../../public/assets/drone.jpg';
import project2 from '../../public/assets/dashboard.png';
import project3 from '../../public/assets/agri.png';
import project4 from '../../public/assets/portfolio.jpg';
import intern from '../../public/assets/intern.jpg';
import powerbi from '../../public/assets/power.jpg';
import python from '../../public/assets/python.webp';
import pass from '../../public/assets/passport.jpg';
import jfs from '../../public/assets/Java-Full-Stack.png';
import ec from '../../public/assets/ec1.jpg';

export const HERO_CONTENT = `I'm a Full Stack Developer at GGSH & Co LLP building enterprise-grade solutions. I architect data pipeline tools with Kivy GUIs that securely transmit local data to cloud servers, then package them as secure executables using Nuitka and Inno Setup. My cross-platform toolkit spans Next.js, Node.js, Python (Kivy/Django), and advanced build systems for production-ready deployment.`;

export const ABOUT_TEXT = `At GGSH & Co LLP, I've developed a proprietary data pipeline system featuring:
• Secure Kivy-based GUI for local data collection and transmission
• Cloud integration
• EXE conversion pipeline with code obfuscation
• Installer packaging via Inno Setup with digital signing

Technical Stack:
⎔ Core: Python (Kivy, Django), TypeScript (Next.js, Node.js)
⎔ Cloud: REST API integrations
⎔ DevOps: GitHub Actions, Docker, Nuitka compilation profiles

My custom tools development process:
1. Kivy GUI development for cross-platform data collection
2. Secure transmission layer with encryption
3. Nuitka compilation with anti-reverse engineering measures
4. Inno Setup packaging with custom install workflows
5. Web dashboard (Next.js/Tailwind) for monitoring pipelines

I combine these specialized skills with full-stack web development to create end-to-end solutions that bridge desktop applications with cloud infrastructure.`;

export const EXPERIENCES = [
	{
		year: '2023',
		role: 'Data Analytics Intern',
		company: 'Shiash Info Solutions Private Limited',
		description: `Completed a Data Analytics internship, working on real-time data visualization, dashboard creation, and analysis using Power BI and SQL.`,
		technologies: ['Power BI', 'SQL', 'Data Visualization'],
	},
];

export const PROJECTS = [
	{
		title: 'E-Commerce Platform',
		image: '/assets/ec1.jpg', // Full path from public folder
		description:
			'Developed a dynamic, full-stack e-commerce platform designed to manage product listings, user authentication, and order processing with seamless performance and scalability. Implemented a responsive UI with Bootstrap, Spring Boot services for CRUD operations, and MySQL for efficient data handling.',
		technologies: ['Spring Boot', 'Bootstrap', 'MySQL', 'Thymeleaf'],
	},
	{
		title: 'Journalist Website',
		image: '/assets/drone.jpg',
		description: `Developed an Inventory Management System for retailer and wholesaler processes, managing stored items and transactions efficiently.`,
		technologies: ['PHP', 'MySQL'],
	},
	{
		title: 'AI Based Virtual Clinic for Rural India',
		image: '/assets/dashboard.png',
		description: `Developed an AI-assisted telemedicine kiosk for rural India, providing access to doctors via biometric ID and the e-Sanjeevani App for timely medication delivery.`,
		technologies: ['HTML', 'CSS', 'Django', 'Gen AI'],
	},
	{
		title: 'AI Enabled Car Parking Using OpenCV',
		image: '/assets/agri.png',
		description:
			'Developed an Agriculture Management System using Angular and Python, which included a website with voice search functionality for agriculture queries. NLTK (Natural Language Toolkit) was utilized to build the voice search feature.',
		technologies: ['Angular', 'Firebase', 'Mysql'],
	},
	{
		title: 'Personal Portfolio Webpage',
		image: '/assets/portfolio.jpg',
		description:
			"A showcase of my skills and experiences, built with React and Vite. This portfolio webpage features a responsive design, interactive components, and a clean user interface. It's a demonstration of my ability to design and develop a modern web application using cutting-edge technologies.",
		technologies: ['React', 'Vite'],
	},
];

export const CONTACT = {
	name: 'Sathish S',
	image: '/assets/passport.jpg',
	address: '5/317, Gandiji Street, Nagathamman Nagar, Thiruninravur - 602024',
	phoneNo: '+91 9962242351 ',
	email: 'sathishsrini499@gmail.com',
};

export const COURSES = [
	{
		title: 'Java Full Stack Development Course',
		description:
			'Completed a comprehensive Java Full Stack Development course, gaining expertise in Java, Spring Boot, React.js, and MySQL for building scalable and responsive web applications.',
		image: 'assets/Java-Full-Stack.png', // You can add an image URL here if needed
		issuedBy: 'Oranium Tech Institute',
		date: 'Oct 2024 - Dec 2024',
	},
	{
		title: 'Data Analytics Internship',
		description:
			'Successfully completed the Internship Data Analytics platform from December 2023 to March 2024. Exposed to different processes and found to be Punctual, Hard Working and Inquisitive.',
		image: 'assets/intern.jpg', // You can add an image URL here if needed
		issuedBy: 'Shiash Info Solutions Private Limited',
		date: '2023-12-01 - 2024-03-01',
	},
	{
		title: 'Data Analytics Certificate',
		description:
			'Built multiple dashboards with Power BI. Learned how to work with large datasets. Built and visualized data using Power BI.',
		image: 'assets/power.jpg',
		issuedBy: 'Atos Prayas Foundation',
		date: '2023-08-16 - 2023-09-08',
	},
	{
		title: 'Python Certificate',
		description:
			'Learned Python programming language Built several mini projects to demonstrate proficiency',
		image: 'assets/python.webp',
		issuedBy: 'SkillVertex',
		date: '2023-08-16 - 2023-09-08',
	},
];

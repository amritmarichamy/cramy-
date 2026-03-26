const DEFAULT_COURSES = [
    {
        id: 1, name: "Artificial Intelligence", price: 9499, duration: "4 Months", level: "Advanced", category: "AI & ML", enrolled: 124,
        image: "/assets/ai.png",
        desc: "A comprehensive course covering the fundamentals of artificial intelligence, from Python programming basics to advanced machine learning, neural networks, and generative AI. This hands-on program equips you with essential skills in data analysis, statistical modeling, supervised and unsupervised learning, NLP, and modern generative AI technologies through practical implementations and real-world projects.",
        curriculum: [
            "Python (Internals, Do’s and Don’ts), Architecture, Data Structure",
            "Installation of Anaconda",
            "Prompt Jupyter Notebook – An Overview",
            "Shortcut keys in Jupyter Notebook",
            "Data Types in Python",
            "Reading & Writing files in Python",
            "Rules for Naming Variables",
            "Loops and Conditionals in Python",
            "Data Analysis, Manipulation with NumPy",
            "Pandas (Python Data Science Package)",
            "Exploratory Data Visualization in Python",
            "Statistical Thinking in Python (Part 1)",
            "Supervised & Unsupervised Learning",
            "Pre-processing for Machine Learning in Python",
            "Tree-Based Models (Classification and Regression Trees)",
            "Fundamentals of Neural Networks & Projects Discussion",
            "Basics of NLP (Natural Language Processing)",
            "Basics of Generative AI"
        ],
        benefits: ["Master Python programming and libraries", "Build machine learning models effectively", "Analyze data with statistical techniques", "Understand neural networks and deeplearning", "Explore generative AI and NLP"],
        faqs: [
            { q: "Is any prior programming experience required?", a: "No, we start from the absolute basics of Python before moving to complex AI concepts." },
            { q: "Will I get to work on real projects?", a: "Yes, you will work on multiple hands-on projects including predictive modeling and NLP applications." },
            { q: "What tools will I learn?", a: "You'll master Python, Jupyter Notebooks, NumPy, Pandas, Scikit-learn, and more." }
        ],
        brochureUrl: "/brochures/ai_brochure.pdf"
    },
    {
        id: 2, name: "AutoCAD", price: 7999, duration: "6 Weeks", level: "Beginner", category: "Design", enrolled: 108,
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop&auto=format",
        desc: "Create precise technical design drawings. Master architectural and mechanical blueprints. Learn industry standard drafting tools.",
        curriculum: ["AutoCAD Interface & Navigation", "2D Drawing Tools & Geometry", "Layers, Colors & Linetypes", "Annotation & Dimensioning", "Blocks & XRefs", "Introduction to 3D Modeling"],
        benefits: ["Master technical drafting", "Industry-recognized skills", "Design complex blueprints", "Enhance design precision"],
        faqs: [
            { q: "Do I need a high-end computer?", a: "A mid-range laptop with a dedicated graphics card is recommended for smooth AutoCAD performance." },
            { q: "Is this course suitable for architects?", a: "Absolutely, this course covers all the fundamental drafting skills required for architecture." }
        ]
    },
    {
        id: 3, name: "Cloud Computing", price: 8499, duration: "2 Months", level: "Beginner", category: "Cloud", enrolled: 156,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&auto=format",
        desc: "Deploy scalable applications on cloud. Master Docker and Kubernetes containers. Design secure automated cloud infrastructure.",
        curriculum: ["Introduction to Cloud Architecture", "AWS & Azure Fundamentals", "Virtual Machines & Networking", "Containerization with Docker", "Kubernetes Orchestration", "Cloud Security Best Practices"],
        benefits: ["Build scalable infrastructure", "Work with top cloud providers", "Master modern DevOps tools", "High-growth career path"],
        faqs: [
            { q: "Which cloud provider will be covered?", a: "We cover core concepts across AWS, Azure, and GCP, focusing on agnostic architectural patterns." },
            { q: "Is prior coding experience required?", a: "A basic understanding of Linux and networking is helpful, but we cover the essentials." }
        ]
    },
    {
        id: 4, name: "Cyber Security", price: 8999, duration: "2 Months", level: "Intermediate", category: "Security", enrolled: 87,
        image: "/assets/cyber.png",
        desc: "Protect networks from cyber threats. Master ethical hacking penetration testing. Implement security protocols and encryption.",
        curriculum: ["Network Security Fundamentals", "Threat Intelligence & Analysis", "Ethical Hacking & Pentesting", "Cryptography & Data Privacy", "Incident Response & Recovery", "Compliance & Cyber Law"],
        benefits: ["Secure digital enterprise", "Prevent cyber attacks", "Understand hacker mindset", "Highly valued security expertise"],
        faqs: [
            { q: "Is this course for ethical hackers?", a: "Yes, we focus heavily on ethical hacking and penetration testing techniques." },
            { q: "What's the career scope?", a: "Cybersecurity is one of the fastest-growing fields with high demand for security analysts." }
        ]
    },
    {
        id: 5, name: "Data Science", price: 8999, duration: "3 Months", level: "Intermediate", category: "Data", enrolled: 211,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format",
        desc: "Analyze datasets using Python R. Build predictive models with statistics. Create interactive dashboards and visualizations.",
        curriculum: ["Data Analysis with Pandas", "Statistical Modeling Techniques", "Machine Learning Algorithms", "Data Visualization with Seaborn", "Big Data Processing", "Real-world Data Projects"],
        benefits: ["Extract insights from data", "Make data-driven decisions", "Master Python for data", "Expertise in predictive modeling"],
        faqs: [
            { q: "Do I need to be a math genius?", a: "Not at all. We teach the necessary statistics in a practical, easy-to-understand way." },
            { q: "Which tools will I learn?", a: "You'll master Python, Pandas, Matplotlib, and Scikit-learn." }
        ]
    },
    {
        id: 6, name: "Digital Marketing", price: 7499, duration: "6 Weeks", level: "Beginner", category: "Marketing", enrolled: 267,
        image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=600&h=400&fit=crop&auto=format",
        desc: "Master SEO and social media. Create compelling content marketing campaigns. Analyze metrics and optimize ROI.",
        curriculum: ["SEO Strategy & Optimization", "Social Media Management", "Email Marketing Campaigns", "Google Analytics & Insights", "PPC & Paid Advertising", "Content Creation Guide"],
        benefits: ["Grow online presence", "Drive targeted traffic", "Analyze campaign performance", "Master digital ads"],
        faqs: [
            { q: "Are social media ads covered?", a: "Yes, we cover Facebook, Instagram, and LinkedIn ad strategies in detail." },
            { q: "Is this for business owners?", a: "Yes, it's perfect for both aspiring marketers and entrepreneurs looking to grow." }
        ]
    },
    {
        id: 7, name: "Embedded System", price: 8999, duration: "3 Months", level: "Intermediate", category: "Hardware", enrolled: 72,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop&auto=format",
        desc: "Design microcontroller based real systems. Program Arduino and Raspberry Pi. Master hardware software system integration.",
        curriculum: ["Microcontroller Architecture", "Embedded C Programming", "Peripheral Interfacing", "Real-Time OS (RTOS)", "PCB Design Fundamentals", "IoT Enabled Systems"],
        benefits: ["Design smart hardware", "Master low-level programming", "Build real-world gadgets", "Hands-on electronics skills"],
        faqs: [
            { q: "Is hardware provided?", a: "We provide a list of recommended components for hands-on practice at home." },
            { q: "Do I need to know C?", a: "We teach Embedded C from scratch, so no prior knowledge is required." }
        ]
    },
    {
        id: 8, name: "Finance", price: 6999, duration: "6 Weeks", level: "Beginner", category: "Business", enrolled: 192,
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop&auto=format",
        desc: "Master financial analysis and valuation. Learn investment and portfolio management. Understand markets and risk management.",
        curriculum: ["Financial Statement Analysis", "Equity Valuation Methods", "Portfolio Management", "Risk Assessment & Mitigation", "Corporate Finance Basics", "Investment Banking Overview"],
        benefits: ["Expert financial planning", "Manage personal wealth", "Understand global markets", "Sharp analytical skills"],
        faqs: [
            { q: "Is this course for non-finance people?", a: "Yes, we explain complex financial terms in simple, everyday language." },
            { q: "Will I learn about stock markets?", a: "We cover the basics, but for advanced trading, consider our Stock Marketing course." }
        ]
    },
    {
        id: 9, name: "Full Stack Web Development", price: 9999, duration: "5 Months", level: "Advanced", category: "Web", enrolled: 176,
        image: "/assets/web_dev.png",
        desc: "Build applications using React Node. Master frontend and backend development. Deploy full featured web applications.",
        curriculum: ["Modern Javascript (ES6+)", "Frontend with React & Redux", "Backend with Node & Express", "Database (MongoDB/SQL)", "RESTful API Design", "CI/CD & Deployment"],
        benefits: ["Build end-to-end apps", "Master popular frameworks", "Become a versatile coder", "High demand in startups"],
        faqs: [
            { q: "Do I need to know HTML/CSS?", a: "Yes, basic HTML and CSS knowledge is recommended, though we do a quick refresher." },
            { q: "Which database will we learn?", a: "We primarily focus on MongoDB, but also cover SQL fundamentals." }
        ]
    },
    {
        id: 10, name: "Human Resource Management", price: 7499, duration: "6 Weeks", level: "Beginner", category: "Business", enrolled: 134,
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop&auto=format",
        desc: "Master talent acquisition retention strategies. Learn performance and organizational development. Develop leadership and communication skills.",
        curriculum: ["Talent Acquisition & Sourcing", "Employee Relations & Law", "Performance Management", "Compensation & Benefits", "Training & Development", "HR Analytics"],
        benefits: ["Manage organizational talent", "Expert in workplace laws", "Improve employee morale", "Lead people strategies"],
        faqs: [
            { q: "Is this for aspiring HR managers?", a: "Absolutely. This course covers everything from hiring to organizational psychology." },
            { q: "Will I learn about payroll?", a: "Yes, we have a dedicated module on compensation and benefits structure." }
        ]
    },
    {
        id: 11, name: "Hybrid Electric Vehicle", price: 8499, duration: "2 Months", level: "Intermediate", category: "Engineering", enrolled: 63,
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop&auto=format",
        desc: "Understand hybrid powertrain motor technologies. Master battery management energy systems. Learn sustainable transportation system design.",
        curriculum: ["EV/HEV Architecture", "Battery Tech & BMS", "Electric Motors & Drives", "Power Electronics", "Vehicle Dynamics & Control", "Energy Management"],
        benefits: ["Future of automotive tech", "Sustainable energy expert", "Modern engineering skills", "Contribute to green tech"],
        faqs: [
            { q: "Is this for mechanical engineers?", a: "Yes, it's highly relevant for mechanical and electrical engineers looking to pivot to EVs." },
            { q: "Do we study Tesla technology?", a: "We study general HEV/EV standards and common architectural patterns used by industry leaders." }
        ]
    },
    {
        id: 12, name: "Internet of Things", price: 8999, duration: "3 Months", level: "Intermediate", category: "Hardware", enrolled: 91,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format",
        desc: "Connect smart devices using sensors. Build IoT solutions cloud integration. Design automated smart home systems.",
        curriculum: ["IoT Protocols (MQTT/CoAP)", "Sensor Networks & Nodes", "Edge Computing Basics", "IoT Cloud Connectivity", "Mobile App for IoT", "Security in IoT"],
        benefits: ["Create smart systems", "Interconnect devices", "Master future connectivity", "Automate complex tasks"],
        faqs: [
            { q: "Which boards will we use?", a: "We focus on ESP32 and Raspberry Pi for most implementations." },
            { q: "Is cloud integration covered?", a: "Yes, we use AWS IoT Core and Firebase for data storage and management." }
        ]
    },
    {
        id: 13, name: "Java Programming", price: 7499, duration: "2 Months", level: "Beginner", category: "Programming", enrolled: 143,
        image: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?w=600&h=400&fit=crop&auto=format",
        desc: "Master object oriented design patterns. Build enterprise applications using frameworks. Develop Android and backend systems.",
        curriculum: ["Java Syntax & Core Pillars", "Object Oriented Design", "Exception Handling & Collections", "Multithreading & Concurrency", "Spring Boot Framework", "Unit Testing with JUnit"],
        benefits: ["Build enterprise software", "Foundational coding logic", "Entry to Android dev", "Robust backend skills"],
        faqs: [
            { q: "Is this just Core Java?", a: "We cover Core Java and then introduce Spring Boot for building enterprise APIs." },
            { q: "Will I learn about Android?", a: "We cover the Java language foundation required for professional Android development." }
        ]
    },
    {
        id: 14, name: "Machine Learning", price: 8499, duration: "3 Months", level: "Intermediate", category: "AI & ML", enrolled: 124,
        image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=400&fit=crop&auto=format",
        desc: "Implement supervised unsupervised learning algorithms. Build predictive models using techniques. Master feature engineering model optimization.",
        curriculum: ["Regression & Classification", "Clustering & Data Groups", "Feature Selection Methods", "Model Evaluation Metrics", "Deep Learning Basics", "Deploying ML Models"],
        benefits: ["Predict future trends", "Analyze complex patterns", "Master data algorithms", "Leading AI expertise"],
        faqs: [
            { q: "How is this different from the AI course?", a: "This course focuses specifically on the algorithms and statistical models behind predictive AI." },
            { q: "What's the difficulty level?", a: "It's intermediate; a basic understanding of Python is required." }
        ]
    },
    {
        id: 15, name: "Nano Technology", price: 8999, duration: "3 Months", level: "Advanced", category: "Science", enrolled: 45,
        image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=600&h=400&fit=crop&auto=format",
        desc: "Explore nanoscale materials physical properties. Learn nanofabrication and characterization methods. Understand applications in medicine electronics.",
        curriculum: ["Material Science at Nano", "Fabrication Techniques", "Characterization Devices", "Nano-Electronics & Sensors", "Biomedical Applications", "Future Nano Scenarios"],
        benefits: ["Cutting-edge science", "High-tech manufacturing", "Innovative research skills", "Expertise in future tech"],
        faqs: [
            { q: "Is this a theoretical course?", a: "It covers heavy scientific theory along with modern industrial application case studies." },
            { q: "What are the career paths?", a: "Research scientist, Materials Engineer, and Biotech consultant roles are common." }
        ]
    },
    {
        id: 16, name: "Psychology", price: 6999, duration: "6 Weeks", level: "Beginner", category: "Social", enrolled: 156,
        image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=400&fit=crop&auto=format",
        desc: "Understand human behavior cognitive processes. Learn psychological theories research methodologies. Develop counseling and assessment techniques.",
        curriculum: ["Cognitive & Mind Studies", "Behavioral Theories", "Developmental Psychology", "Research Methods", "Mental Health Awareness", "Practical Counseling"],
        benefits: ["Understand people better", "Improve communication", "Mental health foundations", "Better leadership skills"],
        faqs: [
            { q: "Is this for professionals or general public?", a: "It's designed for anyone interested in understanding human behavior and mental health basics." },
            { q: "Do I get a counselor certificate?", a: "This is an introductory foundation course, not a clinical licensing program." }
        ]
    },
    {
        id: 17, name: "Python Programming", price: 6999, duration: "6 Weeks", level: "Beginner", category: "Programming", enrolled: 342,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop&auto=format",
        desc: "Master Python fundamentals advanced concepts. Build automation scripts analysis tools. Develop applications using Django Flask.",
        curriculum: ["Standard Python Syntax", "Data Structures & Loops", "Scripting & Automation", "Modules & Libraries", "Django Web Framework", "Flask API Basics"],
        benefits: ["Easiest entry to code", "Automate boring tasks", "High market demand", "Power your AI/Data projects"],
        faqs: [
            { q: "Is this course for absolute beginners?", a: "Yes, Python is the best first language and we teach it from zero." },
            { q: "Can I build websites after this?", a: "Yes, we introduce Django and Flask which are used for web backend development." }
        ]
    },
    {
        id: 18, name: "Stock Marketing", price: 7999, duration: "6 Weeks", level: "Beginner", category: "Business", enrolled: 217,
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop&auto=format&sat=-100",
        desc: "Master technical analysis chart patterns. Learn fundamental analysis valuation methods. Develop trading strategies risk management.",
        curriculum: ["Technical Chart Reading", "Fundamental Analysis", "Option Trading Basics", "Portfolio Selection", "Risk Management Rules", "Live Market Training"],
        benefits: ["Expert money management", "Smart investing skills", "Market analysis expertise", "Manage risks effectively"],
        faqs: [
            { q: "Do we learn about Intraday trading?", a: "Yes, we cover Intraday, Swing trading, and Long-term investment strategies." },
            { q: "Is there a live trading session?", a: "We use simulators for live market practice to ensure a risk-free learning environment." }
        ]
    },
    {
        id: 19, name: "UI/UX & Graphic Design", price: 8499, duration: "2 Months", level: "Beginner", category: "Design", enrolled: 189,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop&auto=format",
        desc: "Master user interface design principles. Create visuals using Adobe Suite. Design intuitive interfaces conduct research.",
        curriculum: ["Design Foundations", "Figma & Adobe Tools", "Prototyping Interaction", "User Research Methods", "Graphic Design Basics", "Portfolio Projects"],
        benefits: ["Create beautiful apps", "User-centric design skills", "Professional portfolio", "High creative demand"],
        faqs: [
            { q: "Which software will I learn?", a: "You'll master Figma for UI/UX and Adobe Illustrator/Photoshop for Graphics." },
            { q: "Is a drawing background needed?", a: "No, design is about logic and layout. We teach you the visual principles from scratch." }
        ]
    },
    {
        id: 20, name: "Very Large Scale Integration (VLSI)", price: 8499, duration: "3 Months", level: "Advanced", category: "Hardware", enrolled: 58,
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop&auto=format",
        desc: "Design integrated circuits semiconductor technology. Master digital analog circuit design. Learn chip fabrication layout rules.",
        curriculum: ["Digital Logic Design", "CMOS Technology", "VLSI Design Flow", "Verification & Testing", "Analog Circuit Design", "Chip Fabrication Basics"],
        benefits: ["Master chip electronics", "Future of hardware tech", "Precision design skills", "High-tier engineering"],
        faqs: [
            { q: "Is Verilog/VHDL covered?", a: "Yes, we focus on Verilog for hardware description language training." },
            { q: "What's the job market for VLSI?", a: "It's a high-paying niche in semiconductor companies like Intel, Qualcomm, and NVIDIA." }
        ]
    },
    {
        id: 21, name: "Web Development", price: 8499, duration: "2 Months", level: "Beginner", category: "Web", enrolled: 298,
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop&auto=format",
        desc: "Build websites using HTML CSS. Master JavaScript and React framework. Create responsive designs optimize performance.",
        curriculum: ["HTML5 & CSS3 Mastery", "Responsive Web Design", "JavaScript Fundamentals", "React Components & State", "API Integration", "Deployment to Cloud"],
        benefits: ["Build any website", "Master web platforms", "Start freelance career", "Core digital foundation"],
        faqs: [
            { q: "Will I learn how to host my site?", a: "Yes, we show you how to deploy your projects to Vercel and Netlify." },
            { q: "Is this for backend or frontend?", a: "This course has a heavy focus on professional frontend development with React." }
        ]
    },
    {
        id: 22, name: "English Communication", price: 5999, duration: "4 Weeks", level: "Beginner", category: "Soft Skills", enrolled: 450,
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=700&fit=crop&auto=format&q=80",
        /** Extra visuals for course detail (English & workplace communication) */
        gallery: [
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=500&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=500&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=500&fit=crop&auto=format",
        ],
        desc: "Improve your English fluency and professional communication. Master public speaking, professional writing, and everyday conversation.",
        curriculum: ["Grammar Fundamentals", "Daily Conversation Practice", "Professional Email Writing", "Public Speaking Techniques", "Vocabulary Building", "Body Language & Soft Skills"],
        benefits: ["Speak English confidently", "Master professional writing", "Improve public speaking", "Enhance career prospects"],
        faqs: [
            { q: "Is this for absolute beginners?", a: "Yes, we help you build confidence from the ground up." },
            { q: "Will this help with workplace English?", a: "Yes — we cover meetings, email, and presentations used in real companies." }
        ]
    }
];

export default DEFAULT_COURSES;

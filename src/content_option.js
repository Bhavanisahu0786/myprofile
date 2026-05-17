import profileImg from "./assets/images/profileimage.png";
import project1Img from "./assets/images/project1.png";
import project2Img from "./assets/images/news.png";
import project3Img from "./assets/images/dr.png";
import project4Img from "./assets/images/life.png";
import project5Img from "./assets/images/pc.png";
import project6Img from "./assets/images/khajuraho.png";
import project7Img from "./assets/images/sfai.png";
import project8Img from "./assets/images/real.png";
import project9Img from "./assets/images/ratio.png";

const logotext = "BHAVANI SAHU";
const meta = {
    title: "Bhavani Sahu | Software Developer",
    description: "Software Developer specializing in React.js, Next.js, Node.js, and MySQL. View projects, experience, and contact details.",
};

const introdata = {
    title: "Hi, I'm Bhavani Sahu",
    animated: {
        first: "Software Developer",
        second: "Full Stack Developer",
        third: "React & Next.js Developer",
    },
    description: "Computer Science Engineering student with hands-on experience building scalable web applications and delivering live client projects.",
    your_img_url: profileImg,
};

const dataabout = {
    title: "Professional Summary",
    aboutme: "Software Developer and Computer Science Engineering student with experience in building scalable web applications using React.js, Next.js, and MySQL. Completed multiple internships and currently working as a Full Stack Developer contributing to live client projects. Passionate about building efficient, user-focused applications and continuously improving technical skills.",
};

const experience = [
    {
        role: "Full Stack Developer",
        company: "Yashsoft Solutions Pvt. Ltd., Jabalpur",
        date: "Dec 2025 - Present",
        details: [
            "Built and maintained scalable full-stack applications using React.js, Node.js, Express.js, and MySQL.",
            "Delivered 5+ production-grade client projects across multiple domains.",
            "Owned end-to-end development lifecycle from requirements to deployment and support.",
            "Designed RESTful APIs, implemented secure authentication, and optimized database-driven systems.",
            "Improved performance, ensured responsive cross-browser compatibility, and supported hosting & release processes.",
            "Collaborated with clients and cross-functional teams to deliver high-quality, production-ready solutions.",
        ],
    },
];

const education = [
    {
        degree: "B. Tech in Computer Science Engineering",
        institution: "St. Aloysius Institute of Technology, Jabalpur",
        date: "2022 - 2026 (Expected)",
        score: "CGPA: 7.0/10",
    },
    {
        degree: "Higher Secondary (XII) - PCM",
        institution: "Govt Boys Higher Secondary School, Barela",
        date: "2022",
        score: "Percentage: 67.8%",
    },
];

const skills = [
    {
        category: "Frontend",
        items: "HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Tailwind CSS, Bootstrap, jQuery",
    },
    {
        category: "Backend",
        items: "Node.js, Express.js, PHP, MySQL, REST APIs, Python",
    },
    {
        category: "Tools",
        items: "Git, GitHub, VS Code, XAMPP",
    },
    {
        category: "UI/UX & Design",
        items: "Responsive Design, Adobe Photoshop, Canva, Three.js, GSAP",
    },
];

const certifications = [
    "Fullstack Developer Internship - Yashsoft Solution Pvt Ltd (2025)",
    "Frontend Developer Internship - Coding Nectars Pvt Ltd (2025)",
    "Frontend Developer Internship - Innomatics Research Labs (2025)",
    "WordPress Development Internship - MBG Card (2025)",
    "React.js & Next.js Training - SRB IT Solutions (2024)",
    "Google & Kaggle - AI Agents Intensive Capstone Project (Participation, Nov 2025)",
    "Python Programming Certification - Coding Seekho (2025)",
];

const dataportfolio = [
    {
        img: project9Img,
        title: "Ratio Clone Website",
        description: "Modern and responsive Ratio website clone with smooth UI, animations, and fully optimized frontend experience.",
        tech: "React.js, HTML, CSS, JavaScript",
        link: "https://ratio-clon.onrender.com",
        mediaClass: "media-ratio",
        category: "Business",
    },
     {
        img: project1Img,
        title: "Education Website",
        description: "Modern and responsive Education website clone with smooth UI, animations, and fully optimized frontend experience.",
        tech: "React.js, HTML, CSS, JavaScript",
        link: "#",
        mediaClass: "media-ratio",
        category: "Education",
    },
    {
        img: project2Img,
        title: "React News Portal",
        description: "Dynamic React-based news website with category-wise news updates, responsive layouts, and fast loading performance.",
        tech: "React.js, JavaScript, CSS",
        link: "https://bundelichugli.com/",
        mediaClass: "media-news",
        category: "News",
    },
    {
        img: project3Img,
        title: "Healthcare Management System",
        description: "Complete full-stack healthcare management system with patient management, appointment handling, and admin dashboard.",
        tech: "React.js, Node.js, Express.js, MySQL",
        link: "https://github.com/Bhavanisahu0786",
        mediaClass: "media-healthcare",
        category: "Healthcare",
    },
    {
        img: project4Img,
        title: "Life Care Generic Store",
        description: "Full-stack ecommerce medical store website with product listings, order management, and responsive shopping experience.",
        tech: "PHP, MySQL, JavaScript",
        link: "https://lifecaregenericstore.in/index.html",
        mediaClass: "media-lifecare",
        category: "Ecommerce",
    },
    {
        img: project6Img,
        title: "Khajuraho Routes",
        description: "Travel and booking platform with modern UI, responsive design, and dynamic full-stack functionality.",
        tech: "React.js, Node.js, Express.js, MySQL",
        link: "https://khajurahoroutes.com/",
        mediaClass: "media-khajuraho",
        category: "Travel",
    },
    {
        img: project5Img,
        title: "PC Care Computer",
        description: "Professional full-stack business website for computer services, repairs, and technical support solutions.",
        tech: "React.js, Node.js, Express.js, MySQL",
        link: "https://pccarecomputer.com/",
        mediaClass: "media-pccare",
        category: "Ecommerce",
    },
    {
        img: project8Img,
        title: "Graaho Builders",
        description: "Modern real-estate and construction company website with responsive design and full-stack functionality.",
        tech: "React.js, Node.js, Express.js, MySQL",
        link: "https://graahobuilders.com/",
        mediaClass: "media-graaho",
        category: "Real Estate",
    },
    {
        img: project7Img,
        title: "The Safaiwala",
        description: "Professional enquiry and service booking platform with responsive UI and customer lead management system.",
        tech: "React.js, JavaScript, CSS",
        link: "https://thesafaiwala.com/",
        mediaClass: "media-safaiwala",
        category: "Enquiry",
    },
];

const contactConfig = {
    YOUR_EMAIL: "bhavanimukeshsahu0786@gmail.com",
    YOUR_FONE: "+91 9165645050",
    description: "Open to full-time roles, internships, and freelance projects. Let's build something great together.",
    // EmailJS configuration (optional)
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com/Bhavanisahu0786",
    linkedin: "https://www.linkedin.com/in/bhavani-sahu4b3985278",
};

export {
    meta,
    dataabout,
    dataportfolio,
    experience,
    education,
    skills,
    certifications,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};

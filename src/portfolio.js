/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "LingYuan's Portfolio",
  description:
    "Passionate about robotics and AI, I thrive on learning new technologies and building end-to-end systems that are scalable, sustainable, and impactful.",
  og: {
    title: "LingYuan Portfolio",
    type: "website",
    url: "http://lingyuanchen.github.io",
  },
};

//Home Page
const greeting = {
  title: "Ling-Yuan Chen",
  logo_name: "LingYuanChen",
  nickname: "",
  subTitle:
    "Passionate about robotics and AI, I thrive on learning new technologies and building end-to-end systems that are scalable, sustainable, and impactful.",
  resumeLink:
    "https://drive.google.com/file/d/1GOYYXRL-yKfKYZGv6ELScUVp4RHtdEnH/view?usp=drive_link",
  portfolio_repository:
    "https://github.com/lingyuanchen/lingyuanchen.github.io",
  githubProfile: "https://github.com/lingyuanchen",
};

const socialMediaLinks = [
  /* Your Social Media Link */

  {
    name: "Github",
    link: "https://github.com/lingyuanchen",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/lingyuanchen/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  {
    name: "Gmail",
    link: "mailto:topangutppy@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
];

const skills = {
  data: [
    {
      title: "Robotics & AI",
      fileName: "FirmwareImg",
      skills: [
        "⚡ Developing scalable, production-ready policies for robotic control using imitation learning, reinforcement learning, and transformer-based architectures",
        "⚡ Experience with multi-modal inputs (vision, proprioception) for complex robotic manipulation tasks",
        "⚡ Designing and training policies for bimanual and multi-arm systems in both simulation (MuJoCo) and real-world environments",
      ],
      softwareSkills: [
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos-pytorch",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Hugging Face",
          fontAwesomeClassname: "logos-hugging-face",
          style: {
            backgroundColor: "transparent",
          },
        },

        {
          skillName: "C++",
          fontAwesomeClassname: "logos-c-plusplus",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "ROS",
          fontAwesomeClassname: "logos-ros",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Deeplearning",
          imageSrc: "deeplearning_ai_logo.png",
        },
      ],
    },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Building responsive web frontends using React, Next.js, and Tailwind CSS",
        "⚡ Developing scalable backends with Node.js and FastAPI, integrating REST APIs and third-party services (Stripe, Firebase, etc.)",
        "⚡ Designing and managing relational and NoSQL databases (MySQL, PostgreSQL, MongoDB, TimescaleDB)",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "FastAPI",
          fontAwesomeClassname: "simple-icons:fastapi",
          style: {
            color: "#009688",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
      ],
    },
    {
      title: "Cloud Infrastructure",
      fileName: "CloudHostingImg",
      skills: [
        "⚡ Experienced with multi-cloud platforms (AWS, GCP) for scalable and reliable solutions",
        "⚡ Hosting and maintaining web applications on cloud VM instances (AWS EC2, GCP Compute Engine) with integrated databases",
        "⚡ Deploying and optimizing AI/GenAI models on cloud and edge environments (Google ADK, AWS Lambda)",
        "⚡ Automating backend workflows with AWS Lambda functions for event-driven data processing",
        "⚡ Containerizing applications with Docker and automating deployments with CI/CD pipelines",
      ],
      softwareSkills: [
        {
          skillName: "GCP",
          fontAwesomeClassname: "simple-icons:googlecloud",
          style: {
            color: "#4285F4",
          },
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: {
            color: "#FF9900",
          },
        },
        {
          skillName: "Azure",
          fontAwesomeClassname: "simple-icons:microsoftazure",
          style: {
            color: "#0089D6",
          },
        },
        {
          skillName: "Firebase",
          fontAwesomeClassname: "simple-icons:firebase",
          style: {
            color: "#FFCA28",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
        {
          skillName: "Kubernetes",
          fontAwesomeClassname: "simple-icons:kubernetes",
          style: {
            color: "#326CE5",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "LeetCode",
      iconifyClassname: "simple-icons:leetcode",
      style: {
        color: "#F79F1B",
      },
      profileLink: "https://leetcode.com/u/Ling-Yuan/",
    },
    // {
    //   siteName: "HackerRank",
    //   iconifyClassname: "simple-icons:hackerrank",
    //   style: {
    //     color: "#2EC866",
    //   },
    //   profileLink: "https://www.hackerrank.com/layman_brother",
    // },
    // {
    //   siteName: "Codechef",
    //   iconifyClassname: "simple-icons:codechef",
    //   style: {
    //     color: "#5B4638",
    //   },
    //   profileLink: "https://www.codechef.com/users/ashutosh_1919",
    // },
    // {
    //   siteName: "Codeforces",
    //   iconifyClassname: "simple-icons:codeforces",
    //   style: {
    //     color: "#1F8ACB",
    //   },
    //   profileLink: "http://codeforces.com/profile/layman_brother",
    // },
    // {
    //   siteName: "Hackerearth",
    //   iconifyClassname: "simple-icons:hackerearth",
    //   style: {
    //     color: "#323754",
    //   },
    //   profileLink: "https://www.hackerearth.com/@ashutosh391",
    // },
    // {
    //   siteName: "Kaggle",
    //   iconifyClassname: "simple-icons:kaggle",
    //   style: {
    //     color: "#20BEFF",
    //   },
    //   profileLink: "https://www.kaggle.com/laymanbrother",
    // },
  ],
};

const degrees = {
  degrees: [
    {
      title: "University of California, Davis",
      subtitle: "M.S. in Computer Science",
      logo_path: "ucdavis_logo.png",
      alt_name: "UC Davis",
      duration: "2021 - 2024",
      descriptions: [
        "⚡ I built a strong foundation in Algorithms, Operating Systems, Artificial Intelligence, Machine Learning, Computer Architecture, Theory of Computation, Distributed Databases, and Computer Networks.",
        "⚡ Leveraging this, I expanded my skills through applied projects in deep learning, data-driven systems, and scalable software development, bridging theory with real-world applications.",
        "⚡ Worked as a Graduate Researcher at the Laboratory for AI, Robotics, and Automation (LARA), focusing on policy learning for robotic manipulation and developing scalable solutions for intelligent robotics.",
      ],
      website_link: "https://www.ucdavis.edu/",
    },
    {
      title: "University of California, Davis",
      subtitle: "M.S. in Mechanical Engineering",
      logo_path: "ucdavis_logo.png",
      alt_name: "UC Davis",
      duration: "2021 - 2024",
      descriptions: [
        "⚡ I built a strong foundation in control systems and mechanical system modeling through courses such as Advanced Modeling & Simulation of Mechanical Systems, Theory & Design of Control Systems, MIMO Optimal & Robust Control, and Guidance & Control of Unmanned Aerial Systems. These gave me a deep understanding of dynamic systems and real-time control.",
        "⚡ Building on this, I became interested in how emerging methods like deep learning and machine learning can augment traditional control approaches — enabling more adaptive, robust, and intelligent robotic control strategies compared to classical methods alone.",
        "⚡ I connect control theory with embedded software and intelligent algorithms, bridging mechanical systems with modern AI-driven autonomy to develop reliable and scalable robotic software solutions.",
      ],
      website_link: "https://www.ucdavis.edu/",
    },
    {
      title: "National Sun Yat-sen University",
      subtitle: "B.S. in Mechanical Engineering",
      logo_path: "nsysu_logo.png",
      alt_name: "NSYSU",
      duration: "2016 - 2020",
      descriptions: [
        "⚡ I developed a strong base in mechanical design, thermodynamics, fluid mechanics, and dynamics, which grounded my understanding of how physical systems behave and interact.",
        "⚡ Alongside this, I was particularly drawn to courses in control systems and mechatronics, which first sparked my interest in integrating hardware with intelligent algorithms.",
        "⚡ I built an Automated Guided Vehicle (AGV) using Arduino and machine learning for camera-based vision, which gave me my first hands-on experience integrating hardware with AI — inspiring my passion for robotics and motivating me to pursue advanced studies in intelligent control and robotic software systems.",
      ],
      website_link: "https://www.nsysu.edu.tw/?Lang=en",
    },
  ],
};

const certifications = {
  certifications: [],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "I have worked across research labs and industry projects as a Robotics and AI Developer, focusing on imitation learning, perception, and embedded software systems. \n My experience spans from building robotic policies and simulation environments in academia to developing AI-driven applications and scalable backend systems in startups. \nBeyond professional work, I actively participate in hackathons and open-source communities, where I collaborate on innovative projects, mentor peers, and contribute to advancing robotics and AI applications.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Software Development Engineer",
          company: "Comida For Familias, Inc.",
          company_url: "https://www.comidaforfamilias.com/",
          logo_path: "ucdavis_logo.png",
          duration: "Mar 2025 – Present",
          location: "Suisun City, CA, USA",
          description:
            "Boosted system prediction accuracy by 83% building scalable AI-powered backend test infrastructure supporting real-time validation and deployment. Improved app responsiveness by 45% with event-driven architecture and async task handling for faster GenAI recommendations. Increased task efficiency by 37% with a responsive UI and role-based access control. Enabled faster iteration cycles by implementing async FastAPI services and logging frameworks for GenAI pipelines.",
          color: "#000000",
        },
        {
          title: "Software Engineer - Robotics",
          company: "Zhongda Automatic Control Co., Ltd.",
          company_url: "https://www.kingsteel.com/",
          logo_path: "kingsteel_logo.png",
          duration: "Jul 2020 – Aug 2021",
          location: "Taiwan",
          description:
            "Enhanced robotic simulation validation accuracy by 35% through motion planning, inverse kinematics, and control logic for a 6-DOF robotic arm using ROS and Python. \n Reduced manual analysis time by 49% by integrating sensor data into automated validation pipelines and real-time Power BI dashboards. \n Cut commissioning time by 32% and reduced system errors by 18% by designing PLC programs and intuitive HMIs. \n Improved machine monitoring efficiency by 47% with a real-time system using FastAPI, Modbus/TCP, and TimescaleDB.",
          color: "#000000",
        },
        {
          title: "Graduate Researcher",
          company: "Laboratory for AI, Robotics and Automation (LARA)",
          company_url: "https://www.lara-soltani.com/",
          logo_path: "ucdavis_logo.png",
          duration: "Jan 2024 – Dec 2024",
          location: "Davis, CA, USA",
          description:
            "Contributed to the publication of 'InterACT: Inter-dependency Aware Action Chunking with Hierarchical Attention Transformers for Bimanual Manipulation' on arXiv. Improved dual-arm manipulation success rates by 63% with a real-world bimanual robotic system using a hierarchical transformer-based policy (InterACT) and optimized motion planning. Increased system reliability by 83% by developing scalable MuJoCo- and PyTorch-based test infrastructure for reproducible simulation and regression testing.",
          color: "#000000",
        },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "Software Engineering Intern",
          company: "King Steel Machinery Co., Ltd.",
          company_url: "https://www.kingsteel.com.tw/",
          logo_path: "kingsteel_logo.png",
          duration: "Jul 2022 – Sep 2022",
          location: "Taiwan",
          description:
            "Built infrastructure for real-time machine process monitoring and validation via FastAPI and MySQL, reducing tracking errors by 59%. Integrated the S7 protocol to collect and process machine data for industrial automation, improving data accuracy and operational efficiency.",
          color: "#000000",
        },
        {
          title: "Automation Engineering Intern",
          company: "RuhYih Co., Ltd.",
          company_url: "",
          logo_path: "ruhyih_logo.png",
          duration: "Jul 2019 – Aug 2019",
          location: "Taiwan",
          description:
            "Improved motion precision by 33% through stepper motor control using Ladder Logic programming. Increased HMI usability by 67% by designing intuitive interfaces and enhancing electrical schematics for automation workflows.",
          color: "#000000",
        },
      ],
    },
    // {
    //   title: "Volunteerships",
    //   experiences: [],
    // },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "I enjoy exploring diverse technologies, with my best experiences coming from creating and deploying web applications powered by cloud infrastructure.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    {
      id: "interact",
      name:
        "InterACT: Inter-dependency Aware Action Chunking with Hierarchical Attention Transformers for Bimanual Manipulation",
      createdAt: "2024-09-12T10:30:44Z",
      description:
        "Paper Published at Conference on Robot Learning (CoRL) 2024",
      url: "https://arxiv.org/abs/2409.07914",
    },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "developer-avatar.png",
    description:
      "I’m always open to connecting about robotics, AI, software engineering, or potential collaborations. Whether you’re interested in my research, want to discuss a project, or just want to say hello, feel free to reach out!",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};

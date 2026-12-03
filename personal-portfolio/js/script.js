
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Project details
const projectDetails = {
    career: {
        title: "CareerConnect",
        description: "A full-stack job and internship portal with student, recruiter and admin roles. Features include job listings, applications, saved jobs, resume uploads, profile management and administrative controls. Technologies: React, Node.js, Express.js and MySQL."
    },
    sentinel: {
        title: "SentinelX",
        description: "A Security Operations Center dashboard concept. Planned features include login, role-based access, security alerts, MITRE ATT&CK mapping, network analysis, PDF reports and audit logs. Technologies: Flask and SQLite."
    },
    smart: {
        title: "Smart Home IoT Control System",
        description: "A smart-home project concept focused on managing connected devices through a simple dashboard. It explores device status, controls and home automation."
    },
    policy: {
        title: "PolicyMind",
        description: "An AI-agent project exploring policy decisions in simulated epidemics using SIR and SEIR models. Technologies include Python, Gemini and Groq."
    },
    abvs: {
        title: "ABVS - Blockchain Voting System",
        description: "An academic project exploring transparent voting workflows using blockchain concepts and a Flask application."
    },
    qr: {
        title: "QR Phishing Detection",
        description: "A computer vision project exploring QR-code processing and identification of potentially harmful links using OpenCV and NumPy."
    }
};

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
        const project = projectDetails[button.dataset.project];

        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;

        modal.classList.add("show");
    });
});

document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        modal.classList.remove("show");
    }
});

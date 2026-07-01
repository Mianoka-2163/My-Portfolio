const projects = [
    {
        title: "Velbis – Droppshipping Management Plateform",
        image: "https://picsum.photos/600/400?random=21",
        description:
            "A mobile web app that creates shopping lists from recipes using Cordova, SQLite and Bootstrap.",
        tech: ["Cordova", "SQLite", "Bootstrap"],
        takeaways: "Improved mobile UX and offline handling.",
        source: "#",
        live: "#",
    },
    {
        title: "PrioriTeam – Task Management Platform",
        image: "./assets/imgs/PrioriTeam.png",
        description: "<p>I developed <strong>prioriTeam</strong>, a <strong>task management app</strong> for <strong>Infrassur</strong> based on the <strong>Eisenhower Matrix</strong> to help teams <strong>organize and distribute tasks efficiently</strong>. The platform allows <strong>task creation and assignment</strong>, and each task can include elements such as <strong>photos</strong>, <strong>videos</strong>, and <strong>external links</strong> to facilitate collaboration. I also integrated <strong>ChatGPT</strong> to assist in <strong>generating task titles</strong>.</p><ul><li><strong>Task creation and assignment</strong></li><li><strong>Adding multimedia and external links to tasks</strong></li><li><strong>ChatGPT integration</strong> for automatic task title generation</li><li><strong>Efficient team collaboration</strong></li></ul>",
        tech: [".NET", "jQuery", "SQL Server"],
        takeaways: "<p>This project allowed me to <strong>deep dive into .NET</strong> and tackle <strong>critical engineering problems</strong>. I strengthened my skills in <strong>database design</strong>, <strong>object-oriented programming</strong>, <strong>team leadership</strong>, and <strong>IT project management</strong>, delivering a <strong>practical tool</strong> that improved <strong>task organization</strong> and <strong>team efficiency</strong>.</p>",
        source: "#",
        live: "http://www.priori.team",
    },
    {
        title: "Raph Emploi – Recruitment Platform",
        image: "./assets/imgs/Raph-Emploi.png",
        description:
            '<p>I built a <strong>two-sided recruitment platform</strong> for Raph & Co, connecting <strong>recruiters</strong> and <strong>candidates</strong> in a seamless, efficient way. Recruiters can post jobs and evaluate applications, while candidates can create profiles, submit applications, and track their status. I personally implemented an <strong>algorithm to rank candidacies</strong> based on compatibility with the job, allowing recruiters to view the most suitable candidates first. The platform was developed with <strong>Laravel</strong> (backend), <strong>Vue.js</strong> (frontend), and <strong>MySQL</strong> (database), ensuring a dynamic, responsive, and scalable solution.</p><h4>Key Features:</h4><ul><li>Job posting and management for recruiters</li><li>Candidate profiles and application tracking</li><li>Compatibility algorithm to rank applications</li><li>Responsive, user-friendly interface for both sides</li></ul><h4>Takeaway / Impact:</h4><p>This project strengthened my skills in <strong>full-stack development, algorithm design, and building real-world business solutions</strong>. The compatibility ranking algorithm improved the recruitment process efficiency, enabling faster, more informed hiring decisions and demonstrating my ability to combine technical implementation with practical business impact.</p>',
        tech: ["Vue.js", "Laravel", "MySQL"],
        takeaways: "<p>This project allowed me to <strong>deep dive into Laravel and Vue.js</strong>, learning to manage component relations, data flow, and full-stack architecture. Implementing the compatibility algorithm also strengthened my skills in algorithm design and building practical business solutions.</p>",
        source: "#",
        live: "https://www.raph-emploi.com/",
    },
];

const aiProjects = [
    {
        title: "AI Chatbot",
        image: "https://picsum.photos/600/400?random=31",
        description: "A conversational AI built with NLP models.",
        tech: ["Python", "TensorFlow", "NLP"],
        takeaways: "Learned natural language processing and chatbot design.",
        source: "#",
        live: "#",
    },
    {
        title: "Image Classifier",
        image: "https://picsum.photos/600/400?random=32",
        description: "Classifies images into categories using CNN.",
        tech: ["Python", "Keras", "OpenCV"],
        takeaways: "Experience with convolutional networks and dataset handling.",
        source: "#",
        live: "#",
    },
];

function buildGrid(list, containerId) {
    const grid = document.getElementById(containerId);
    list.forEach((p, i) => {
        grid.innerHTML += `
        <div class="project-card slide-in mb-2">
            <img src="${p.image}" class="project-img">
            <div class="card-body">
                <h5 class="card-title">${p.title}</h5>
                <p class="card-text">${p.description.substring(0, 100)}...</p>
                <p class="project-tech">
                    ${p.tech.map((t) => `<span class='badge badge-tech'>${t}</span>`).join('')}
                </p>
            </div>
            <div class='card-footer'>
                <a class='details-btn' onclick='openProject(${i}, "${containerId}")'>Details</a>
            </div>
        </div>`;
    });
}

buildGrid(projects, "projectGrid");
buildGrid(aiProjects, "aiGrid");

function openProject(i, container) {
    const p = container === "projectGrid" ? projects[i] : aiProjects[i];
    document.getElementById("modalTitle").innerText = p.title;
    document.getElementById("modalImage").src = p.image;
    document.getElementById("modalDescription").innerHTML = p.description;
    document.getElementById("modalTech").innerHTML = p.tech
        .map((t) => `<span class='badge badge-tech'>${t}</span>`)
        .join("");
    document.getElementById("modalTakeaways").innerHTML = p.takeaways;
    const sourceBtn = document.getElementById('modalSource');
    const liveBtn = document.getElementById('modalLive');

    // Source badge
    if (!p.source || p.source === '#') {
        sourceBtn.href = 'javascript:void(0)';
        sourceBtn.innerHTML = '<i class="ti-lock"></i> No Access';
        sourceBtn.style.background = '#dc3545'; // red
        sourceBtn.style.color = '#fff';
    } else {
        sourceBtn.href = p.source;
        sourceBtn.innerHTML = '<i class="ti-github"></i> Source';
        sourceBtn.style.background = '#000';
        sourceBtn.style.color = '#fff';
    }

    // Live badge
    if (!p.live || p.live === '#') {
        liveBtn.href = 'javascript:void(0)';
        liveBtn.innerHTML = '<i class="ti-world"></i> Still Building';
        liveBtn.style.background = '#fff';
        liveBtn.style.color = '#000';
        liveBtn.style.border = '1px solid #000';
    } else {
        liveBtn.href = p.live;
        liveBtn.innerHTML = '<i class="ti-world"></i> Live';
        liveBtn.style.background = '#fff';
        liveBtn.style.color = '#000';
        liveBtn.style.border = '1px solid #000';
    }

    new bootstrap.Modal(document.getElementById("projectModal")).show();
}

// Slide-in animation
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".slide-in");
    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) e.target.classList.add("animate");
            });
        },
        { threshold: 0.3 }
    );
    cards.forEach((c) => obs.observe(c));
});

// Render hero section
const hero = document.getElementById("hero");
hero.innerHTML = `
  <h1>${content.hero.name}</h1>
  <h2>${content.hero.title}</h2>
  <p>${content.hero.subtitle}</p>
`;

// Render Skills
const skillsSection = document.getElementById("skills");
skillsSection.innerHTML = `
  <h2>Skills</h2>
  <div>
    ${content.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join("")}
  </div>
`;

// Render Experience
const expSection = document.getElementById("experience");
expSection.innerHTML = `
  <h2>Experience</h2>
  ${content.experience.map(exp => `
    <div class="card">
      <h3>${exp.title}</h3>
      <p><em>${exp.duration}</em></p>
      <ul>
        ${exp.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("")}
`;

// Render Projects
const projectSection = document.getElementById("projects");
projectSection.innerHTML = `
  <h2>Projects</h2>
  ${content.projects.map(proj => `
    <div class="card">
      <h3>${proj.title}</h3>
      <ul>
        ${proj.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("")}
`;

// Render Education
const eduSection = document.getElementById("education");
eduSection.innerHTML = `
  <h2>Education</h2>
  ${content.education.map(edu => `
    <div class="card">
      <h3>${edu.title}</h3>
      <p>${edu.school}</p>
      <p><em>${edu.duration}</em></p>
    </div>
  `).join("")}
`;

// Render Certifications
const certSection = document.getElementById("certifications");
certSection.innerHTML = `
  <h2>Certifications</h2>
  <ul>
    ${content.certifications.map(cert => `<li>${cert}</li>`).join("")}
  </ul>
`;

const projects = [
  { title: "To-Do List", desc: "Task manager using JS" },
  { title: "Calculator", desc: "Basic calculator app" },
  { title: "Image Gallery", desc: "Responsive gallery" }
];

const projectList = document.getElementById("projectList");

projects.forEach(project => {
  const div = document.createElement("div");
  div.classList.add("project-card");

  div.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.desc}</p>
  `;

  projectList.appendChild(div);
});

const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    msg.textContent = "All fields are required!";
    msg.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    msg.textContent = "Enter a valid email!";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Message sent successfully!";
  msg.style.color = "green";
  form.reset();
});
function createProject() {
    const id = "project_" + Date.now();
    saveProject(id, { elements: [] });
    window.location = "project.html?id=" + id;
}

function loadProjects() {
    const list = document.getElementById("projectList");
    list.innerHTML = "";

    getAllProjects().forEach(id => {
        const div = document.createElement("div");
        div.className = "project-item";
        div.innerHTML = `
            <p>${id}</p>
            <button onclick="openProject('${id}')">Open</button>
        `;
        list.appendChild(div);
    });
}

function openProject(id) {
    window.location = "project.html?id=" + id;
}

loadProjects();
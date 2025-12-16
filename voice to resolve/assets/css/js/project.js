const url = new URL(window.location.href);
const projectId = url.searchParams.get("id");

let projectData = loadProject(projectId) || { elements: [] };

function addElement(type) {
    const canvas = document.getElementById("canvas");
    const el = document.createElement(type);

    if (type === "button") el.textContent = "Button";
    if (type === "p") el.textContent = "New Text";

    canvas.appendChild(el);

    projectData.elements.push({ type });
    saveProject(projectId, projectData);
}
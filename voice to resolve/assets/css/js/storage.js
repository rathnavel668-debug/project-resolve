function saveProject(id, data) {
    localStorage.setItem(id, JSON.stringify(data));
}

function loadProject(id) {
    const data = localStorage.getItem(id);
    if (!data) return null;
    try {
        return JSON.parse(data);
    } catch {
        return null;
    }
}

function getAllProjects() {
    return Object.keys(localStorage);
}

function clearAll() {
    localStorage.clear();
    alert("All projects deleted");
}
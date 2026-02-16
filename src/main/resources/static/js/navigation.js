const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

async function loadPaths() {

    const response = await fetch("/api/paths");
    const paths = await response.json();

    const select = document.getElementById("pathSelect");

    select.innerHTML = "";

    paths.forEach(p => {
        const option = document.createElement("option");
        option.value = p.id;
        option.text = p.pathName;
        select.appendChild(option);
    });
}

async function showSelected() {

    const id = document.getElementById("pathSelect").value;

    const response = await fetch(`/api/paths/${id}`);
    const path = await response.json();

    const coordinates = JSON.parse(path.coordinatesJson);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    coordinates.forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "red";
        ctx.fill();
    });
}

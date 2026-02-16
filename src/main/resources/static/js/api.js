async function savePath() {

    const name = prompt("Enter Path Name");

    const data = {
        pathName: name,
        coordinatesJson: JSON.stringify(path)
    };

    await fetch("/api/paths", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    alert("Path Saved!");
}

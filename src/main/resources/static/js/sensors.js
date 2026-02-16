let path = [];
let x = 200;
let y = 200;
let heading = 0;
let recording = false;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function startRecording() {

    recording = true;

    window.addEventListener("deviceorientation", (event) => {
        heading = event.webkitCompassHeading || (360 - event.alpha);
    });

    window.addEventListener("devicemotion", (event) => {

        if (!recording) return;

        const acc = event.accelerationIncludingGravity;

        if (!acc) return;

        const magnitude = Math.sqrt(
            acc.x * acc.x +
            acc.y * acc.y +
            acc.z * acc.z
        );

        if (magnitude > 11) {
            move();
        }
    });
}

function move() {

    const rad = (heading - 90) * Math.PI / 180;

    x += 5 * Math.cos(rad);
    y += 5 * Math.sin(rad);

    path.push({x: x, y: y});

    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "blue";
    ctx.fill();
}

function stopRecording() {
    recording = false;
}

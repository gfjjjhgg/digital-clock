function updateClock() {

    let now = new Date();

    function updateClock() {

    let now = new Date();

    // Time
    let hours = now.getHours();
    let greeting = "";

if (hours >= 5 && hours < 12) {
    greeting = "🌅 Good Morning";
}
else if (hours >= 12 && hours < 17) {
    greeting = "☀️ Good Afternoon";
}
else if (hours >= 17 && hours < 21) {
    greeting = "🌇 Good Evening";
}
else {
    greeting = "🌙 Good Night";
}

document.getElementById("greeting").innerHTML = greeting;
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = "AM";

    if (hours >= 12) {
        ampm = "PM";
    }

    if (hours > 12) {
        hours = hours - 12;
    }

    if (hours == 0) {
        hours = 12;
    }

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    let currentTime =
        hours + ":" +
        minutes + ":" +
        seconds + " " + ampm;

    document.getElementById("time").innerHTML = currentTime;

    // Date
    let day = String(now.getDate()).padStart(2, "0");
    let month = String(now.getMonth() + 1).padStart(2, "0");
    let year = now.getFullYear();

    let currentDate =
        day + "/" +
        month + "/" +
        year;

    document.getElementById("date").innerHTML = currentDate;
}

setInterval(updateClock, 1000);

updateClock();

    document.getElementById("time").innerHTML = currentTime;
    let colors = [
    "cyan",
    "red",
    "yellow",
    "green",
    "orange",
    "pink",
    "white",
    "lime",
    "violet"
];

let randomColor = colors[Math.floor(Math.random() * colors.length)];

document.getElementById("time").style.color = randomColor;
// Live Background Change

if (hours >= 5 && hours < 12) {

    document.body.style.backgroundColor = "skyblue";

}

else if (hours >= 12 && hours < 17) {

    document.body.style.backgroundColor = "lightyellow";

}

else if (hours >= 17 && hours < 21) {

    document.body.style.backgroundColor = "orange";

}

else {

    document.body.style.backgroundColor = "darkblue";

}

    // Date
    let day = String(now.getDate()).padStart(2, "0");
    let month = String(now.getMonth() + 1).padStart(2, "0");
    let year = now.getFullYear();

    let currentDate =
        day + "/" +
        month + "/" +
        year;

    document.getElementById("date").innerHTML = currentDate;
}

setInterval(updateClock, 1000);

updateClock();
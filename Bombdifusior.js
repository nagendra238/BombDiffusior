let defuser = document.getElementById("defuser");
let timer = document.getElementById("timer");
let count = 10;
let id = setInterval(function() {
    count = count - 1;
    timer.textContent = count;
    if (count === 0) {
        timer.textContent = "BHOOM";
        clearInterval(id);
    }
}, 1000);

defuser.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && defuser.value === "defuse" && count !== 0) {
        timer.textContent = "You did It!";
        clearInterval(id);

    }
});
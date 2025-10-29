// Practice Question: Handling Mouse Events with Event Listeners
// Select two elements — one button and one box — using their 
// respective IDs.
// Add three separate event listeners to the button:
// When the button is clicked, change the box’s background color 
// and text to a custom message.
// When the mouse hovers over the button, update the box with a 
// different background color and message.
// When the mouse leaves the button, revert the box’s background 
// and text back to its original style.
// Ensure each event callback correctly accesses the elements 
// through the event parameter.

const box = document.getElementById("box")

const clickSound = new Audio("memeAudio1.mp3")
const hoverSound = new Audio("memeAudio3.mp3")

function stopAllSounds(){
    [hoverSound, clickSound].forEach(sound => {
        sound.pause()
        sound.currentTime = 0;
    })
}

document.body.addEventListener("click", () => {
    hoverSound.play().then(() => hoverSound.pause());
    clickSound.play().then(() => clickSound.pause());
    outSound.play().then(() => outSound.pause());
    console.log("🔓 Audio unlocked!");
}, { once: true });

box.addEventListener("mouseover", event => {
    stopAllSounds();
    event.target.style.backgroundColor = "yellow"
    event.target.textContent = "oooooohhh👀"
    hoverSound.play();
})
box.addEventListener("click", event => {
    stopAllSounds();
    event.target.style.backgroundColor = "red"
    event.target.textContent = "aaahhh🫦"
    clickSound.play();
})
box.addEventListener("mouseout", event => {
    stopAllSounds();
    event.target.style.backgroundColor = "lightgreen"
    event.target.textContent = "Click Me😏"
})

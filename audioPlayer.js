const sound = document.getElementById("sound");
const button = document.createElement('button');

document.body.appendChild(button);
button.addEventListener('click', () => {
    sound.play();
});
button.click();
button.remove();
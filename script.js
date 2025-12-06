const muteBtn = document.getElementById('mute');
const volumeSlider = document.getElementById('volume');
const buttons = document.querySelectorAll('.play'); 

let currentVolume = 0.5;
let isMuted = false;

volumeSlider.addEventListener('input', function(e) {
    currentVolume = e.target.value;
});

muteBtn.addEventListener('click', function() {
    isMuted = !isMuted; 

    if (isMuted) {
        muteBtn.textContent = 'Unmute';
        muteBtn.style.backgroundColor = 'red'; 
    } else {
        muteBtn.textContent = 'Mute';
        muteBtn.style.backgroundColor = ''; 
    }
});

buttons.forEach(button => {
    button.addEventListener('click', function() {
        const soundFile = this.getAttribute('data-sound');
        const audio = new Audio(soundFile);
        
        audio.volume = isMuted ? 0 : currentVolume;
        
        audio.play();
    });
});
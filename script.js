// Provided audio tracks
const songs = [
    {
        id: 1,
        title: "Track 1",
        artist: "WhatsApp Audio",
        url: "https://res.cloudinary.com/dtrfbpxsd/video/upload/v1778474699/WhatsApp_Audio_2026-05-11_at_10.01.28_AM_1_vx7rjz.m4a",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Track 2",
        artist: "WhatsApp Audio",
        url: "https://res.cloudinary.com/dtrfbpxsd/video/upload/v1778474690/WhatsApp_Audio_2026-05-11_at_10.01.28_AM_j9zzll.m4a",
        cover: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f9af?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Track 3",
        artist: "WhatsApp Audio",
        url: "https://res.cloudinary.com/dtrfbpxsd/video/upload/v1778474682/WhatsApp_Audio_2026-05-11_at_10.01.29_AM_a7wpai.m4a",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Track 4",
        artist: "WhatsApp Audio",
        url: "https://res.cloudinary.com/dtrfbpxsd/video/upload/v1778474671/WhatsApp_Audio_2026-05-11_at_10.01.22_AM_ia34j9.m4a",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop"
    }
];

// DOM Elements
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const trackList = document.getElementById('track-list');

const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');

// State
let currentSongIndex = 0;
let isPlaying = false;

// Initialize App
function init() {
    renderTracks();
    loadSong(songs[currentSongIndex]);
}

// Render tracks in the main view
function renderTracks() {
    trackList.innerHTML = '';
    
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${song.cover}" alt="${song.title}" class="card-img">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
            <button class="card-play-btn" data-index="${index}">
                <i class="fa-solid fa-play"></i>
            </button>
        `;
        
        // Add click listener to the play button on the card
        const playCardBtn = card.querySelector('.card-play-btn');
        playCardBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentSongIndex === index) {
                togglePlay();
            } else {
                currentSongIndex = index;
                loadSong(songs[currentSongIndex]);
                playSong();
            }
        });
        
        trackList.appendChild(card);
    });
}

// Load a song into the player
function loadSong(song) {
    audioPlayer.src = song.url;
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    currentCover.src = song.cover;
    
    // Reset progress
    progressBar.value = 0;
    updateProgressBarBackground(progressBar);
}

// Play/Pause controls
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fa-solid fa-circle-pause"></i>';
    audioPlayer.play();
    
    // Update card buttons
    updateCardButtons();
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fa-solid fa-circle-play"></i>';
    audioPlayer.pause();
    
    // Update card buttons
    updateCardButtons();
}

function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(songs[currentSongIndex]);
    playSong();
}

function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) {
        currentSongIndex = 0;
    }
    loadSong(songs[currentSongIndex]);
    playSong();
}

function updateCardButtons() {
    const cardBtns = document.querySelectorAll('.card-play-btn');
    cardBtns.forEach((btn, index) => {
        if (index === currentSongIndex && isPlaying) {
            btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            btn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
    });
}

// Time Formatting
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Event Listeners

// Play/Pause button
playBtn.addEventListener('click', togglePlay);

// Previous button
prevBtn.addEventListener('click', prevSong);

// Next button
nextBtn.addEventListener('click', nextSong);

// Audio update time
audioPlayer.addEventListener('timeupdate', (e) => {
    const { duration, currentTime } = e.srcElement;
    
    if (!isNaN(duration)) {
        // Update progress bar
        const progressPercent = (currentTime / duration) * 100;
        progressBar.value = progressPercent;
        updateProgressBarBackground(progressBar);
        
        // Update time text
        currentTimeEl.textContent = formatTime(currentTime);
        totalTimeEl.textContent = formatTime(duration);
    }
});

// Update duration once metadata loads
audioPlayer.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
});

// Auto play next song when ended
audioPlayer.addEventListener('ended', nextSong);

// Seek bar functionality
progressBar.addEventListener('input', (e) => {
    const duration = audioPlayer.duration;
    const value = e.target.value;
    audioPlayer.currentTime = (value / 100) * duration;
    updateProgressBarBackground(e.target);
});

// Volume bar functionality
volumeBar.addEventListener('input', (e) => {
    const value = e.target.value;
    audioPlayer.volume = value / 100;
    updateProgressBarBackground(e.target);
});

// Helper for custom range input background fill
function updateProgressBarBackground(element) {
    const value = element.value;
    element.style.background = `linear-gradient(to right, #1db954 0%, #1db954 ${value}%, #5e5e5e ${value}%, #5e5e5e 100%)`;
}

// Call initialization
init();

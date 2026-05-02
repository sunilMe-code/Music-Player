const url = "http://127.0.0.1:5500/songs.json";
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let songsGlobal = [];
let currentIndex = 0;
let currentLi = null;
let listItems = [];


async function loadSongs() {
  try {
    const response = await fetch(url);
    const songs = await response.json();

    songsGlobal = songs;

    displaySongs(songs);
    currentIndex = 0;
    audio.src = songs[0].file;

    title.textContent = songs[0].name;
    artist.textContent = songs[0].artist;

    currentLi = listItems[0];
    toggleGif(currentLi, false);

  } catch (err) {
    console.error("Error loading songs:", err);
  }
}

loadSongs();

function displaySongs(songs) {
  let list = document.getElementById("songList");


  songs.forEach((song, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <img class="cover" src="cover.png" alt="">
      <div class="song">
        <h3>${song.name}</h3>
        <span>${song.artist}</span>
      </div>
     <i class="music-icon ri-music-2-line"></i>
    <img class="music-gif" src="images/Music Gif.gif" alt="">
    `;


    listItems.push(li);

    li.addEventListener("click", () => {
      playSong(index);
    })

    list.appendChild(li);


  });
}



const audio = new Audio();
let icons = document.querySelectorAll(".icons i")
isPlaying = false;

function playSong(index) {
  const song = songsGlobal[index];
  const currentItem = listItems[index];


  if (currentLi && currentLi !== currentItem) {
    toggleGif(currentLi, false);
  }

  if (currentIndex === index) {
    if (audio.paused) {
      audio.play();
      isPlaying = true;
      toggleGif(currentItem, true);
      updateIcon(true);
    } else {
      audio.pause();
      isPlaying = false;
      toggleGif(currentItem, false);
      updateIcon(false);
    }
  } else {
    currentIndex = index;
    audio.src = song.file;
    audio.play();

    title.textContent = song.name;
    artist.textContent = song.artist;
    isPlaying = true;
    toggleGif(currentItem, true);
    updateIcon(true);
  }

  currentLi = currentItem;
}

function toggleGif(li, isPlaying) {
  const gif = li.querySelector(".music-gif");
  const icon = li.querySelector(".music-icon");

  if (isPlaying) {
    gif.style.display = "block";
    icon.style.display = "none";
  } else {
    gif.style.display = "none";
    icon.style.display = "block";
  }
}

function updateIcon(isPlaying) {
  if (isPlaying) {
    play.classList.replace("ri-play-fill", "ri-pause-fill");
  } else {
    play.classList.replace("ri-pause-fill", "ri-play-fill");
  }
}

let play = document.getElementById("play");
let previous = document.getElementById("previous");
let next = document.getElementById("next");



play.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    updateIcon(true);
    if (currentLi) toggleGif(currentLi, true);
  } else {
    audio.pause();
    updateIcon(false);
    if (currentLi) toggleGif(currentLi, false);
  }
});

audio.addEventListener("ended", () => {
  updateIcon(false);

  if (currentLi) {
    toggleGif(currentLi, false);
  }
});


previous.addEventListener("click", () => {
  let prevIndex = currentIndex - 1;

  if (prevIndex < 0) {
    prevIndex = songsGlobal.length - 1;
  }

  playSong(prevIndex);

})


next.addEventListener("click", () => {
  let nextIndex = currentIndex + 1;

  if (nextIndex >= songsGlobal.length) {
    nextIndex = 0;
  }

  playSong(nextIndex);
})

const progressContainer = document.getElementById("progressContainer");
const progress = document.getElementById("progress");
const dot = document.getElementById("dot");


audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";
    dot.style.left = percent + "%";
  }
});


progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
});


let isDragging = false;

progressContainer.addEventListener("mousedown", () => {
  isDragging = true;
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  const rect = progressContainer.getBoundingClientRect();
  let offsetX = e.clientX - rect.left;

  if (offsetX < 0) offsetX = 0;
  if (offsetX > rect.width) offsetX = rect.width;

  const percent = offsetX / rect.width;
  progress.style.width = percent * 100 + "%";
  audio.currentTime = percent * audio.duration;
});



const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");


function formatTime(seconds) {
  if (isNaN(seconds)) return "00:00";

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("ended", () => {
  currentTimeEl.textContent = "00:00";
});



let songsLibrary = document.querySelector('.songsLibrary');

function playListBar(e) {
  if (e.target.id === "playList") {
    songsLibrary.style.left = "0"
  }
}

function closeBar(e) {
  if (e.target.id === "close") {
    songsLibrary.style.left = "-150%"
  }
}




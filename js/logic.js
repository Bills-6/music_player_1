import {isPlay} from "./interactive.js";

const response = await fetch(
	`https://api.jamendo.com/v3.0/tracks/?client_id=d9f8e623&format=json&limit=10`
);
const data = await response.json();
const songs = data.results;

console.log(songs);
let currentSongs = 0;
// element DOM
const coverSong = document.getElementById("cover-song");
const titleSong = document.getElementById("music-title");
const artistName = document.getElementById("artist-name");
const artistCover = document.getElementById("artist-cover");

function renderSongs() {
	
	const songData = songs[currentSongs];

	coverSong.src = `${songData.album_image}`;
	titleSong.textContent = `${songData.name}`;
	artistName.textContent = `${songData.artist_name}`;
	artistCover.src = `${songData.image}`;
}
renderSongs();
let audio = new Audio();

export function playSong() {
	if (!audio.src) {
        audio.src = songs[currentSongs].audio;
    }
	audio.play();
	proggress();
}

export function pauseSong(isPlay) {
	audio.pause();
}

// proggress + count
const proggressBar = document.getElementById("proggress");
const countCurrent = document.getElementById("current-duration");
const countDuration = document.getElementById("total-duration");

function formatTime(seconds) {
	const mins = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);

	return `${mins}:${secs.toString().padStart(2, "0")}`;
}

let ProggressID;
function proggress() {
	clearInterval(ProggressID);

	ProggressID = setInterval(() => {
		const num = 
		(audio.currentTime / audio.duration) * 100;

		proggressBar.style.width = `${num}%`;

		// count code
		
		countCurrent.textContent = `${formatTime(audio.currentTime)}`;
		countDuration.textContent = 
		isNaN(audio.duration) ? "0:00" : formatTime(audio.duration);
	}, 1000);
}

// next + prev
const nextButton = document.getElementById("next-btn");

nextButton.addEventListener("click", () => {
	audio.pause();
	audio = null;
	
	currentSongs++;

	if (currentSongs >= songs.length) {
		currentSongs = 0;
	}
	audio = new Audio();
	renderSongs();
	playSong();
});
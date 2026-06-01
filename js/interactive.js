import {playSong, pauseSong} from "./logic.js";

// interactive playback button
export let isPlay = false;
document.getElementById("playback-btn").addEventListener('click', () => {
	const icon = document.getElementById("icon-playback");
	if (isPlay === false) {
		isPlay = true;
		playSong();
		icon.classList.replace("bi-play-fill", "bi-pause-fill");
	} else {
		isPlay = false;
		pauseSong();
		icon.classList.replace("bi-pause-fill", "bi-play-fill");
	}
});
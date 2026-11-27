const albums = [
    {
        title: "COLOR OUTSIDE THE LINES",
        year: "2025",
        type: "EP",
        img: "images/album-1.jpg",
        tracks: ["GO!", "What You Want", "FaSHioN", "JoyRide", "Lullaby"]
    },
    {
        title: "GREENGREEN",
        year: "2026",
        type: "EP",
        img: "images/album-2.jpg",
        tracks: ["TNT", "REDRED", "ACAI", "YOUNGCREATORCREW", "Wassup", "Blue Lips"]
    },
    {
        title: "GREENGREEN_playextended",
        year: "2026",
        type: "EP (Extended)",
        img: "images/album-2.jpg",
        tracks: ["TNT", "REDRED", "ACAI", "YOUNGCREATORCREW", "Wassup", "Blue Lips",
                 "PACK IT UP", "MONEYMONEYMONEY"],
        newTracks: ["PACK IT UP", "MONEYMONEYMONEY"]  
    }
];

const albumCards = document.querySelectorAll(".album > div");
const albumModal = document.querySelector("#album-modal");
const albumImg = document.querySelector("#album-img");
const albumTitle = document.querySelector("#album-title");
const albumYear = document.querySelector("#album-year");
const albumType = document.querySelector("#album-type");
const albumPlay = document.querySelector("#album-play");
const albumCount = document.querySelector("#album-count");
const albumTracks = document.querySelector("#album-tracks");
const albumClose = document.querySelector("#album-close");

function twoDigits(number) {
    if (number < 10) {
        return "0" + number;
    }
    return "" + number;
}

function youtubeLink(text) {
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent("CORTIS " + text);
}

function openAlbum(index) {
    const album = albums[index];
    const total = twoDigits(album.tracks.length);

    albumImg.src = album.img;
    albumImg.alt = "Cover " + album.title;
    albumTitle.textContent = album.title.replace("_", "_​");
    albumYear.textContent = "CORTIS · " + album.year;
    albumType.textContent = album.type + " / " + total + " TRACKS";
    albumCount.textContent = total + " SONGS";
    albumPlay.href = youtubeLink(album.title);

    albumTracks.innerHTML = "";

    for (let i = 0; i < album.tracks.length; i++) {
        const title = album.tracks[i];

        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = youtubeLink(title);
        link.target = "_blank";
        link.rel = "noopener";

        const no = document.createElement("span");
        no.className = "track-no";
        no.textContent = twoDigits(i + 1);

        const name = document.createElement("span");
        name.className = "track-title";
        name.textContent = title;

        if (album.newTracks && album.newTracks.includes(title)) {
            const badge = document.createElement("span");
            badge.className = "new-badge";
            badge.textContent = "NEW";
            name.appendChild(badge);
        }

        const icon = document.createElement("i");
        icon.className = "bi bi-play-circle";

        link.appendChild(no);
        link.appendChild(name);
        link.appendChild(icon);
        li.appendChild(link);
        albumTracks.appendChild(li);
    }

    albumModal.classList.add("show");
}

function closeAlbum() {
    albumModal.classList.remove("show");
}

for (let i = 0; i < albumCards.length; i++) {
    albumCards[i].addEventListener("click", function () {
        openAlbum(i);
    });
}

albumClose.addEventListener("click", closeAlbum);

albumModal.addEventListener("click", function (event) {
    if (event.target === albumModal) {
        closeAlbum();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && albumModal.classList.contains("show")) {
        closeAlbum();
    }
});
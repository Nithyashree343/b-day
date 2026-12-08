
/* ===== A Birthday Surprise for mental 🤍 ===== */

// HTML ELEMENTS

const openSurprise = document.getElementById("openSurprise");
const welcome = document.getElementById("welcome");
const birthdayPage = document.getElementById("birthdayPage");

const birthdaySong = document.getElementById("birthdaySong");
const musicToggle = document.getElementById("musicToggle");

const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");

const openSecret = document.getElementById("openSecret");
const secretMessage = document.getElementById("secret");


// 1. OPEN BIRTHDAY SURPRISE

openSurprise.addEventListener("click", async function () {

    welcome.hidden = true;
    birthdayPage.hidden = false;
    musicToggle.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Start music after the user taps

    try {

        await birthdaySong.play();

        musicToggle.textContent = "♫ Pause Music";

    } catch (error) {

        musicToggle.textContent = "♫ Play Music";

        console.log("Music could not start:", error);

    }

});


// 2. PLAY / PAUSE MUSIC

musicToggle.addEventListener("click", async function () {

    if (birthdaySong.paused) {

        try {

            await birthdaySong.play();

            musicToggle.textContent = "♫ Pause Music";

        } catch (error) {

            musicToggle.textContent = "♫ Play Music";

            alert("Please check your birthday-song.mp3 file.");

            console.log("Music error:", error);

        }

    } else {

        birthdaySong.pause();

        musicToggle.textContent = "♫ Play Music";

    }

});


// 3. AUTOMATICALLY UPDATE MUSIC BUTTON

birthdaySong.addEventListener("play", function () {

    musicToggle.textContent = "♫ Pause Music";

});

birthdaySong.addEventListener("pause", function () {

    musicToggle.textContent = "♫ Play Music";

});


// 4. OPEN / CLOSE BIRTHDAY LETTER

openLetter.addEventListener("click", function () {

    letter.hidden = !letter.hidden;

    openLetter.textContent = letter.hidden
        ? "Open your letter 💌"
        : "Close your letter ♡";

});


// 5. REVEAL / HIDE SECRET MESSAGE

openSecret.addEventListener("click", function () {

    secretMessage.hidden = !secretMessage.hidden;

    openSecret.textContent = secretMessage.hidden
        ? "Tap for a secret ♡"
        : "Hide secret ♡";

});


// 6. CHECK MUSIC FILE

birthdaySong.addEventListener("error", function () {

    console.log("Song not found. Check music/birthday-song.mp3");

});

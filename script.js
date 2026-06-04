function typeText(element, text, speed = 60, callback) {
    let i = 0;
    element.innerHTML = "";

    let interval = setInterval(() => {
        element.innerHTML += text[i];
        i++;

        if (i >= text.length) {
            clearInterval(interval);
            if (callback) callback();
        }
    }, speed);
}

function openNotice() {
    document.getElementById("screen").innerHTML = `
        <div id="noticeBox">
            <h2 id="line1"></h2>
            <p id="line2"></p>
            <p id="line3"></p>
            <p id="line4"></p>
            <p id="line5"></p>
            <h2 id="line6"></h2>
            <p id="status"></p>
        </div>
    `;

    let l1 = document.getElementById("line1");
    let l2 = document.getElementById("line2");
    let l3 = document.getElementById("line3");
    let l4 = document.getElementById("line4");
    let l5 = document.getElementById("line5");
    let l6 = document.getElementById("line6");
    let status = document.getElementById("status");

    typeText(l1, "PUBLIC NOTICE", 60, () => {

        typeText(l2,
            "After careful review, the management has decided to celebrate the birthday of our most valuable human asset, Shravs",
            70, () => {

                typeText(l3, "Benefits effective immediately:", 60, () => {

                    typeText(l4, "• Unlimited birthday wishes", 60, () => {

                        typeText(l5, "• Extra happiness 🎉", 60, () => {

                            typeText(l6, "Happy Birthday Shravs ❤️", 60, () => {

                                typeText(status, "PUBLIC NOTICE COMPLETE...", 50, () => {

                                    setTimeout(() => {
                                        startGallery();
                                    }, 1500);

                                });

                            });

                        });

                    });

                });

            });

    });
}

const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg"
];

function startGallery() {

    let currentPhoto = 0;

    document.body.innerHTML = `
        <div id="slideshow">
            <audio id="music" autoplay>
                <source src="music/birthday.mp3" type="audio/mpeg">
            </audio>

            <img id="photo" src="${photos[0]}" style="
                width: 350px;
                max-width: 90%;
                border-radius: 15px;
                box-shadow: 0 0 20px rgba(0,0,0,0.4);
                transition: opacity 1s ease;
            ">
        </div>
    `;

    let photoElement = document.getElementById("photo");

    setInterval(() => {

        currentPhoto++;

        if (currentPhoto >= photos.length) {
            showFinalMessage();
            return;
        }

        photoElement.style.opacity = "0";

        setTimeout(() => {
            photoElement.src = photos[currentPhoto];
            photoElement.style.opacity = "1";
        }, 800);

    }, 3000);
}

function showFinalMessage() {

    document.body.style.background = "linear-gradient(135deg, #c9d6ff, #e2e2e2)";
    document.body.style.color = "#222";

    document.body.innerHTML = `
        <div style="
            text-align:center;
            font-family:Arial;
            padding:40px;
        ">
            <h1>🎂 Happy Birthday, Shravs 🎂</h1>

            <p>Thank you for being an amazing friend.</p>

            <p>Have a wonderful year ahead.</p>

            <p>
                May this year bring happiness,<br>
                success, and unforgettable memories.
            </p>
        </div>
    `;
}
console.log("Ferienwohnung App gestartet");
const bilder = [
    "images/ferienwohnung-mallorca-mit-meerblick.jpg",
    "images/images.jpg",
    "images/images (1).jpg",
    "images/images (2).jpg",
    "images/Story pin image.png",
    "images/This may contain_ an aerial view of a modern house overlooking the ocean and hills with lounge chairs on it.png"
];

let startIndex = 0;

const bild1 = document.getElementById("bild1");
const bild2 = document.getElementById("bild2");
const bild3 = document.getElementById("bild3");

function galerieAktualisieren() {

    bild1.src = bilder[startIndex % bilder.length];

    bild2.src = bilder[(startIndex + 1) % bilder.length];

    bild3.src = bilder[(startIndex + 2) % bilder.length];
}

document
    .getElementById("weiter")
    ?.addEventListener("click", () => {

        startIndex++;

        galerieAktualisieren();
    });

document
    .getElementById("zurueck")
    ?.addEventListener("click", () => {

        startIndex--;

        if (startIndex < 0) {

            startIndex = bilder.length - 1;
        }

        galerieAktualisieren();
    });

setInterval(() => {

    startIndex++;

    galerieAktualisieren();

}, 3000);

const imagenes = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg"
];

let actual = 0;

setInterval(() => {
    actual++;
    if (actual >= imagenes.length) {
        actual = 0;
    }
    document.getElementById("imagenCarrusel").src = imagenes[actual];}, 2500
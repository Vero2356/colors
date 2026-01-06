const container = document.getElementById('grid-container');
const GRID_SIZE = 100; // Celkový počet prvků (10x10)
// colors in hue are 0-360deg
let hue = 0; // saves the current color I have
/**
 * Inicializace mřížky
*/
function createGrid() {
    for (let i = 0; i < GRID_SIZE; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        
        // Přidáme posluchač události pro budoucí interakci
        dot.addEventListener('mouseenter', () => {
            handleHover(dot);
        });
        
        container.appendChild(dot);
    }
}

/**
 * Logika pro reakci na hover (zatím prázdná pro tvůj engine)
*/
function handleHover(element) {
    // Tady budeme implementovat tvůj "Vibrant" barevný kód
    let color = `hsl(${hue}, 100%, 50%)`;
    console.log('Kruh aktivován!');
    hue = hue + Math.floor(Math.random() * 11);
    if(hue > 360){
        hue = 0;
    }
    console.log(hue);
    element.style.background = color;


    element.style.backgroundColor = color;  setTimeout(() => {
        // Tady provedeme "Reset"
        element.style.backgroundColor = '#111'; // Smažeme barvu, aby se vrátila k černé
    }, 500);

}

// Spuštění generování
createGrid();
const container = document.getElementById('grid-container');
const GRID_SIZE = 100; // Celkový počet prvků (10x10)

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
    console.log('Kruh aktivován!');
}

// Spuštění generování
createGrid();
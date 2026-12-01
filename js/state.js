// Estado da ficha
let characterState = {
    name: '',
    level: 1,
    race: { modifier: '+0' },
    class: { modifier: '+0' },
    attributes: {
        STR: 15, DEX: 14, CON: 16, INT: 13, WIS: 12, CHA: 11
    }
};

// Salvar estado para localStorage
function saveToLocalStorage() {
    localStorage.setItem('characterState', JSON.stringify(characterState));
}

// Carregar estado do localStorage
function loadFromLocalStorage() {
    const saved = localStorage.getItem('characterState');
    if (saved) characterState = JSON.parse(saved);
}
// Função para atualizar a UI com os cálculos
function updateUI() {
    const modifiers = characterState.attributes.reduce((acc, attr) => {
        acc[attr] = calculateModifier(characterState.attributes[attr]);
        return acc;
    }, {})

    // Atualizar CA e Percepção Passiva
    const dexModifier = modifiers.DEX;
    const conModifier = modifiers.CON;
    const wisModifier = modifiers.WIS;
    
    document.getElementById('armor-class').textContent = calculateArmorClass(dexModifier);
    document.getElementById('perception-passive').textContent = calculatePerceptionPassive(wisModifier);
}

// Escutar eventos para recalcular e atualizar opções
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    updateUI();
    // Adicionar escuta para alteração de raça e classe
    document.getElementById('race').addEventListener('change', handleRaceChange);
    document.getElementById('class').addEventListener('change', handleClassChange);
});

// Função para atualizar estado ao selecionar uma nova raça
function handleRaceChange() {
    const selectedRace = JSON.parse(this.value);
    characterState.race = { name: selectedRace.name, modifier: selectedRace.modifier };
    saveToLocalStorage();
    updateUI();
}

// Função para atualizar estado ao selecionar uma nova classe
function handleClassChange() {
    const selectedClass = JSON.parse(this.value);
    characterState.class = { name: selectedClass.name, modifier: selectedClass.modifier };
    saveToLocalStorage();
    updateUI();
}
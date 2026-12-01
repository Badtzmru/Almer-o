// Importar funções de regras e estado
import { calculateModifier, calculateArmorClass, calculatePerceptionPassive } from './rules.js';
import { loadFromLocalStorage, saveToLocalStorage } from './state.js';

// Função para exportar JSON
function exportJSON() {
    const jsonData = JSON.stringify(characterState, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ficha.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    saveToLocalStorage();
}

// Inicializar aplicação
loadFromLocalStorage();

// Escutar eventos do botão de exportação
const exportJSONButton = document.getElementById('export-json');
exportJSONButton.addEventListener('click', exportJSON);
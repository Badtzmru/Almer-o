// Funções puras para cálculos de regras D&D 5e
function calculateModifier(score) {
    return Math.floor((score - 10) / 2);
}

function calculateBonus(level) {
    const bonuses = { '1-4': '+2', '5-8': '+3', '9-12': '+4', '13-16': '+5', '17-20': '+6' };
    return bonuses[`${level.slice(0, 2)}-${level.slice(-2)}`];
}

function calculateArmorClass(dexModifier, armorBonus = 0) {
    return Math.floor(10 + dexModifier + armorBonus);
}

function calculatePerceptionPassive(wisModifier) {
    return 10 + wisModifier;
}
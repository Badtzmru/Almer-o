# Gerador de Ficha D&D 5e — Projeto MVP

## Visão Geral
Este é o **Minimum Viable Product (MVP)** do gerador de fichas para **Dungeons & Dragons 5ª Edição**. O projeto visa criar uma interface web front-end para criação, edição e cálculo automático de atributos, bônus e testes de personagem.

## Estrutura do Projeto
Aplicação organizada em pastas para facilitar a manutenção:

```bash
dir Sheet/
├── index.html          # Página principal da aplicação
└── src/
    ├── css/              # Arquivos CSS (estilos)
    │   └── styles.css     # Estilo geral e responsividade
    ├── js/                # Arquivos JavaScript
    │   ├── rules.js       # Funções de cálculo das regras D&D 5e
    │   ├── state.js       # Gestiona o estado da ficha (localStorage)
    │   └── ui.js          # Interface de usuário e eventos
    └── data/             # Dados iniciais
        └── options.js     # Classes, raças e antecedentes
```

## Arquivos Detalhados
### `index.html`
- **Estrutura inicial**: Cabeçalho do personagem (nome, nível), seleção dinâmica de raça/classe, tabela de atributos (`STR`, `DEX`, `CON`, `INT`, `WIS`, `CHA`), e botões para cálculos e exportação.
- **Integração com JavaScript**: Importa dados de `options.js` e inicializa a aplicação.

### `src/css/styles.css`
- **Estilo responsivo**: Layout limpo, tabelas de atributos, botões interativos e design para impressão/PDF.

### `src/js/rules.js`
- **Funções puras**: Cálculo dos modificadores de atributos (`Math.floor((score - 10) / 2)`), bônus por nível, Classe de Armadura (CA), Percepção Passiva e outros cálculos matemáticos da D&D 5e.

### `src/js/state.js`
- **Gestão do estado**: Manipulação do estado local (`localStorage`) para salvar e carregar dados da ficha, incluindo nome, nível, raça, classe e atributos.

### `src/js/ui.js`
- **Interface de usuário**: Renderização dinâmica dos inputs, escuta de eventos (alteração de raça/classe), atualização automática dos cálculos após alterações.
- **Funções adicionais**: `handleRaceChange`, `handleClassChange`: Atualizam o estado e recalculam os bônus ao selecionar uma nova opção.

### `src/js/main.js`
- **Inicialização da aplicação**: Importa funções de regras e estado, carrega dados do localStorage, e configura eventos para exportação JSON.

### `src/data/options.js`
- **Dados iniciais**: Classes (`Ladrão`, `Mago`) e raças (`Humano`, `Elfo`) com seus respectivos bônus de modificadores. Estrutura para expansão futura.

## Funcionalidades Implementadas
✅ **Cálculo automático** dos modificadores de atributos.
✅ **Seleção dinâmica** de raça e classe com atualização do estado.
✅ **Exportação JSON** da ficha para salvar ou compartilhar.
✅ **Recalculo automático** da Classe de Armadura (CA) e Percepção Passiva.

## Próximos Passos
- Expansão das opções de raças, classes e subclasses.
- Adição de testes de perícias e habilidades.
- Integração de cálculos avançados para combate e magia.
- Melhorias visuais e responsividade em dispositivos móveis.

## Como Usar
1. Abra o arquivo `index.html` em um navegador moderno (Chrome, Edge, Firefox).
2. Preencha os campos do cabeçalho e atributos.
3. Selecione uma raça e classe para aplicar bônus automaticamente.
4. Clique no botão **Calcular Bônus** ou altere as opções para recalcular.
5. Use o botão **Exportar JSON** para salvar a ficha em um arquivo local.

## Regras de Negócio Adotadas
- **Modificadores**: `Math.floor((score - 10) / 2)`.
- **Bônus por nível**: Aplicados conforme tabela do escopo.
- **Classe de Armadura (CA)**: `10 + modificador de Destreza + bônus de armadura`.
- **Percepção Passiva**: `10 + modificador de Sabedoria`.

## Dependências
- **Front-end**: HTML5, CSS3, JavaScript puro (ES6+).
- **Persistência**: `localStorage` para salvar dados localmente.
- **Sem frameworks**: Não utiliza React, Vue ou outros frameworks. Usa apenas funcionalidades nativas do navegador.

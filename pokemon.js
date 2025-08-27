const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let estagio = 1;
let time = []; // time do jogador: array de pokemons {nome, xp, evolucoes}
let pokemonAtivo = null;

// BANCO DE POKEMONS
const pokemonData = {
  // Kanto Starters (original)
  "Bulbasaur": { evoluiPara: "Ivysaur", nivelEvolui: 16 },
  "Ivysaur": { evoluiPara: "Venusaur", nivelEvolui: 32 },
  "Venusaur": { evoluiPara: null, nivelEvolui: Infinity },

  "Charmander": { evoluiPara: "Charmeleon", nivelEvolui: 16 },
  "Charmeleon": { evoluiPara: "Charizard", nivelEvolui: 36 },
  "Charizard": { evoluiPara: null, nivelEvolui: Infinity },

  "Squirtle": { evoluiPara: "Wartortle", nivelEvolui: 16 },
  "Wartortle": { evoluiPara: "Blastoise", nivelEvolui: 36 },
  "Blastoise": { evoluiPara: null, nivelEvolui: Infinity },

  // Johto
  "Chikorita": { evoluiPara: "Bayleef", nivelEvolui: 16 },
  "Bayleef": { evoluiPara: "Meganium", nivelEvolui: 32 },
  "Meganium": { evoluiPara: null, nivelEvolui: Infinity },

  "Cyndaquil": { evoluiPara: "Quilava", nivelEvolui: 14 },
  "Quilava": { evoluiPara: "Typhlosion", nivelEvolui: 36 },
  "Typhlosion": { evoluiPara: null, nivelEvolui: Infinity },

  "Totodile": { evoluiPara: "Croconaw", nivelEvolui: 18 },
  "Croconaw": { evoluiPara: "Feraligatr", nivelEvolui: 30 },
  "Feraligatr": { evoluiPara: null, nivelEvolui: Infinity },

  // Hoenn
  "Treecko": { evoluiPara: "Grovyle", nivelEvolui: 16 },
  "Grovyle": { evoluiPara: "Sceptile", nivelEvolui: 36 },
  "Sceptile": { evoluiPara: null, nivelEvolui: Infinity },

  "Torchic": { evoluiPara: "Combusken", nivelEvolui: 16 },
  "Combusken": { evoluiPara: "Blaziken", nivelEvolui: 36 },
  "Blaziken": { evoluiPara: null, nivelEvolui: Infinity },

  "Mudkip": { evoluiPara: "Marshtomp", nivelEvolui: 16 },
  "Marshtomp": { evoluiPara: "Swampert", nivelEvolui: 36 },
  "Swampert": { evoluiPara: null, nivelEvolui: Infinity },

  // Sinnoh
  "Turtwig": { evoluiPara: "Grotle", nivelEvolui: 18 },
  "Grotle": { evoluiPara: "Torterra", nivelEvolui: 32 },
  "Torterra": { evoluiPara: null, nivelEvolui: Infinity },

  "Chimchar": { evoluiPara: "Monferno", nivelEvolui: 14 },
  "Monferno": { evoluiPara: "Infernape", nivelEvolui: 36 },
  "Infernape": { evoluiPara: null, nivelEvolui: Infinity },

  "Piplup": { evoluiPara: "Prinplup", nivelEvolui: 16 },
  "Prinplup": { evoluiPara: "Empoleon", nivelEvolui: 36 },
  "Empoleon": { evoluiPara: null, nivelEvolui: Infinity },

  // Unova
  "Snivy": { evoluiPara: "Servine", nivelEvolui: 17 },
  "Servine": { evoluiPara: "Serperior", nivelEvolui: 36 },
  "Serperior": { evoluiPara: null, nivelEvolui: Infinity },

  "Tepig": { evoluiPara: "Pignite", nivelEvolui: 17 },
  "Pignite": { evoluiPara: "Emboar", nivelEvolui: 36 },
  "Emboar": { evoluiPara: null, nivelEvolui: Infinity },

  "Oshawott": { evoluiPara: "Dewott", nivelEvolui: 17 },
  "Dewott": { evoluiPara: "Samurott", nivelEvolui: 36 },
  "Samurott": { evoluiPara: null, nivelEvolui: Infinity },

  // Kalos
  "Chespin": { evoluiPara: "Quilladin", nivelEvolui: 16 },
  "Quilladin": { evoluiPara: "Chesnaught", nivelEvolui: 36 },
  "Chesnaught": { evoluiPara: null, nivelEvolui: Infinity },

  "Fennekin": { evoluiPara: "Braixen", nivelEvolui: 16 },
  "Braixen": { evoluiPara: "Delphox", nivelEvolui: 36 },
  "Delphox": { evoluiPara: null, nivelEvolui: Infinity },

  "Froakie": { evoluiPara: "Frogadier", nivelEvolui: 16 },
  "Frogadier": { evoluiPara: "Greninja", nivelEvolui: 36 },
  "Greninja": { evoluiPara: null, nivelEvolui: Infinity },

  // Alola
  "Rowlet": { evoluiPara: "Dartrix", nivelEvolui: 17 },
  "Dartrix": { evoluiPara: "Decidueye", nivelEvolui: 34 },
  "Decidueye": { evoluiPara: null, nivelEvolui: Infinity },

  "Litten": { evoluiPara: "Torracat", nivelEvolui: 17 },
  "Torracat": { evoluiPara: "Incineroar", nivelEvolui: 34 },
  "Incineroar": { evoluiPara: null, nivelEvolui: Infinity },

  "Popplio": { evoluiPara: "Brionne", nivelEvolui: 17 },
  "Brionne": { evoluiPara: "Primarina", nivelEvolui: 34 },
  "Primarina": { evoluiPara: null, nivelEvolui: Infinity },

  // Galar
  "Grookey": { evoluiPara: "Thwackey", nivelEvolui: 16 },
  "Thwackey": { evoluiPara: "Rillaboom", nivelEvolui: 35 },
  "Rillaboom": { evoluiPara: null, nivelEvolui: Infinity },

  "Scorbunny": { evoluiPara: "Raboot", nivelEvolui: 16 },
  "Raboot": { evoluiPara: "Cinderace", nivelEvolui: 35 },
  "Cinderace": { evoluiPara: null, nivelEvolui: Infinity },

  "Sobble": { evoluiPara: "Drizzile", nivelEvolui: 16 },
  "Drizzile": { evoluiPara: "Inteleon", nivelEvolui: 35 },
  "Inteleon": { evoluiPara: null, nivelEvolui: Infinity },

  // Paldea
  "Sprigatito": { evoluiPara: "Floragato", nivelEvolui: 16 },
  "Floragato": { evoluiPara: "Meowscarada", nivelEvolui: 35 },
  "Meowscarada": { evoluiPara: null, nivelEvolui: Infinity },

  "Fuecoco": { evoluiPara: "Crocalor", nivelEvolui: 16 },
  "Crocalor": { evoluiPara: "Skeledirge", nivelEvolui: 35 },
  "Skeledirge": { evoluiPara: null, nivelEvolui: Infinity },

  "Quaxly": { evoluiPara: "Quaxwell", nivelEvolui: 16 },
  "Quaxwell": { evoluiPara: "Quaquaval", nivelEvolui: 35 },
  "Quaquaval": { evoluiPara: null, nivelEvolui: Infinity },

  // Adições para pokémons selvagens (evoluções por nível canônicas, com níveis aproximados para métodos não-nível como trade/stone)
  "Pidgey": { evoluiPara: "Pidgeotto", nivelEvolui: 18 },
  "Pidgeotto": { evoluiPara: "Pidgeot", nivelEvolui: 36 },
  "Pidgeot": { evoluiPara: null, nivelEvolui: Infinity },

  "Rattata": { evoluiPara: "Raticate", nivelEvolui: 20 },
  "Raticate": { evoluiPara: null, nivelEvolui: Infinity },

  "Caterpie": { evoluiPara: "Metapod", nivelEvolui: 7 },
  "Metapod": { evoluiPara: "Butterfree", nivelEvolui: 10 },
  "Butterfree": { evoluiPara: null, nivelEvolui: Infinity },

  "Weedle": { evoluiPara: "Kakuna", nivelEvolui: 7 },
  "Kakuna": { evoluiPara: "Beedrill", nivelEvolui: 10 },
  "Beedrill": { evoluiPara: null, nivelEvolui: Infinity },

  "Pikachu": { evoluiPara: "Raichu", nivelEvolui: 30 }, // approximated for stone

  "Raichu": { evoluiPara: null, nivelEvolui: Infinity },

  "Jigglypuff": { evoluiPara: "Wigglytuff", nivelEvolui: 30 }, // stone

  "Wigglytuff": { evoluiPara: null, nivelEvolui: Infinity },

  "Meowth": { evoluiPara: "Persian", nivelEvolui: 28 },
  "Persian": { evoluiPara: null, nivelEvolui: Infinity },

  "Psyduck": { evoluiPara: "Golduck", nivelEvolui: 33 },
  "Golduck": { evoluiPara: null, nivelEvolui: Infinity },

  "Poliwag": { evoluiPara: "Poliwhirl", nivelEvolui: 25 },
  "Poliwhirl": { evoluiPara: "Poliwrath", nivelEvolui: 30 }, // stone or trade for Politoed, chose stone

  "Poliwrath": { evoluiPara: null, nivelEvolui: Infinity },

  "Abra": { evoluiPara: "Kadabra", nivelEvolui: 16 },
  "Kadabra": { evoluiPara: "Alakazam", nivelEvolui: 36 }, // trade

  "Alakazam": { evoluiPara: null, nivelEvolui: Infinity },

  "Machop": { evoluiPara: "Machoke", nivelEvolui: 28 },
  "Machoke": { evoluiPara: "Machamp", nivelEvolui: 36 }, // trade

  "Machamp": { evoluiPara: null, nivelEvolui: Infinity },

  "Geodude": { evoluiPara: "Graveler", nivelEvolui: 25 },
  "Graveler": { evoluiPara: "Golem", nivelEvolui: 36 }, // trade

  "Golem": { evoluiPara: null, nivelEvolui: Infinity },

  "Nidoran♂": { evoluiPara: "Nidorino", nivelEvolui: 16 },
  "Nidorino": { evoluiPara: "Nidoking", nivelEvolui: 30 }, // stone

  "Nidoking": { evoluiPara: null, nivelEvolui: Infinity },

  "Nidoran♀": { evoluiPara: "Nidorina", nivelEvolui: 16 },
  "Nidorina": { evoluiPara: "Nidoqueen", nivelEvolui: 30 }, // stone

  "Nidoqueen": { evoluiPara: null, nivelEvolui: Infinity },

  "Oddish": { evoluiPara: "Gloom", nivelEvolui: 21 },
  "Gloom": { evoluiPara: "Vileplume", nivelEvolui: 30 }, // stone, chose Vileplume

  "Vileplume": { evoluiPara: null, nivelEvolui: Infinity },

  "Bellsprout": { evoluiPara: "Weepinbell", nivelEvolui: 21 },
  "Weepinbell": { evoluiPara: "Victreebel", nivelEvolui: 30 }, // stone

  "Victreebel": { evoluiPara: null, nivelEvolui: Infinity },

  "Ekans": { evoluiPara: "Arbok", nivelEvolui: 22 },
  "Arbok": { evoluiPara: null, nivelEvolui: Infinity },

  "Sandshrew": { evoluiPara: "Sandslash", nivelEvolui: 22 },
  "Sandslash": { evoluiPara: null, nivelEvolui: Infinity },

  "Zubat": { evoluiPara: "Golbat", nivelEvolui: 22 },
  "Golbat": { evoluiPara: "Crobat", nivelEvolui: 20 }, // happiness, added Crobat from Gen 2

  "Crobat": { evoluiPara: null, nivelEvolui: Infinity },

  "Paras": { evoluiPara: "Parasect", nivelEvolui: 24 },
  "Parasect": { evoluiPara: null, nivelEvolui: Infinity },

  "Venonat": { evoluiPara: "Venomoth", nivelEvolui: 31 },
  "Venomoth": { evoluiPara: null, nivelEvolui: Infinity },

  "Diglett": { evoluiPara: "Dugtrio", nivelEvolui: 26 },
  "Dugtrio": { evoluiPara: null, nivelEvolui: Infinity },

  "Mankey": { evoluiPara: "Primeape", nivelEvolui: 28 },
  "Primeape": { evoluiPara: "Annihilape", nivelEvolui: 35 }, // added from Gen 9, special

  "Annihilape": { evoluiPara: null, nivelEvolui: Infinity },

  "Magnemite": { evoluiPara: "Magneton", nivelEvolui: 30 },
  "Magneton": { evoluiPara: "Magnezone", nivelEvolui: 40 }, // special, added from Gen 4

  "Magnezone": { evoluiPara: null, nivelEvolui: Infinity },

  "Voltorb": { evoluiPara: "Electrode", nivelEvolui: 30 },
  "Electrode": { evoluiPara: null, nivelEvolui: Infinity },

  "Seel": { evoluiPara: "Dewgong", nivelEvolui: 34 },
  "Dewgong": { evoluiPara: null, nivelEvolui: Infinity },

  "Grimer": { evoluiPara: "Muk", nivelEvolui: 38 },
  "Muk": { evoluiPara: null, nivelEvolui: Infinity },

  "Shellder": { evoluiPara: "Cloyster", nivelEvolui: 30 },
  "Cloyster": { evoluiPara: null, nivelEvolui: Infinity },

  "Drowzee": { evoluiPara: "Hypno", nivelEvolui: 26 },
  "Hypno": { evoluiPara: null, nivelEvolui: Infinity },

  "Krabby": { evoluiPara: "Kingler", nivelEvolui: 28 },
  "Kingler": { evoluiPara: null, nivelEvolui: Infinity },

  "Exeggcute": { evoluiPara: "Exeggutor", nivelEvolui: 30 },
  "Exeggutor": { evoluiPara: null, nivelEvolui: Infinity },

  "Ponyta": { evoluiPara: "Rapidash", nivelEvolui: 40 },
  "Rapidash": { evoluiPara: null, nivelEvolui: Infinity },

  "Slowpoke": { evoluiPara: "Slowbro", nivelEvolui: 37 },
  "Slowbro": { evoluiPara: null, nivelEvolui: Infinity },

  "Doduo": { evoluiPara: "Dodrio", nivelEvolui: 31 },
  "Dodrio": { evoluiPara: null, nivelEvolui: Infinity },

  "Gastly": { evoluiPara: "Haunter", nivelEvolui: 25 },
  "Haunter": { evoluiPara: "Gengar", nivelEvolui: 36 },
  "Gengar": { evoluiPara: null, nivelEvolui: Infinity },

  "Cubone": { evoluiPara: "Marowak", nivelEvolui: 28 },
  "Marowak": { evoluiPara: null, nivelEvolui: Infinity },

  "Growlithe": { evoluiPara: "Arcanine", nivelEvolui: 30 },
  "Arcanine": { evoluiPara: null, nivelEvolui: Infinity },

  "Koffing": { evoluiPara: "Weezing", nivelEvolui: 35 },
  "Weezing": { evoluiPara: null, nivelEvolui: Infinity },

  "Rhyhorn": { evoluiPara: "Rhydon", nivelEvolui: 42 },
  "Rhydon": { evoluiPara: "Rhyperior", nivelEvolui: 36 }, // trade with item, added from Gen 4

  "Rhyperior": { evoluiPara: null, nivelEvolui: Infinity },

  "Dragonair": { evoluiPara: "Dragonite", nivelEvolui: 55 },
  "Dragonite": { evoluiPara: null, nivelEvolui: Infinity },

  // Pokémons sem evolução (ou evoluções não implementadas)
  "Onix": { evoluiPara: "Steelix", nivelEvolui: 36 }, // trade with item, added Gen 2

  "Steelix": { evoluiPara: null, nivelEvolui: Infinity },

  "Hitmonlee": { evoluiPara: null, nivelEvolui: Infinity },

  "Hitmonchan": { evoluiPara: null, nivelEvolui: Infinity },

  "Lickitung": { evoluiPara: "Lickilicky", nivelEvolui: 30 }, // level with move, added Gen 4

  "Lickilicky": { evoluiPara: null, nivelEvolui: Infinity },

  "Chansey": { evoluiPara: "Blissey", nivelEvolui: 20 }, // happiness, added Gen 2

  "Blissey": { evoluiPara: null, nivelEvolui: Infinity },

  "Tangela": { evoluiPara: "Tangrowth", nivelEvolui: 30 }, // level with move, added Gen 4

  "Tangrowth": { evoluiPara: null, nivelEvolui: Infinity },

  "Scyther": { evoluiPara: "Scizor", nivelEvolui: 36 }, // trade with item, added Gen 2

  "Scizor": { evoluiPara: null, nivelEvolui: Infinity },

  "Electabuzz": { evoluiPara: "Electivire", nivelEvolui: 36 }, // trade with item, added Gen 4

  "Electivire": { evoluiPara: null, nivelEvolui: Infinity },

  "Magmar": { evoluiPara: "Magmortar", nivelEvolui: 36 }, // trade with item, added Gen 4

  "Magmortar": { evoluiPara: null, nivelEvolui: Infinity },

  "Pinsir": { evoluiPara: null, nivelEvolui: Infinity },

  "Tauros": { evoluiPara: null, nivelEvolui: Infinity },

  "Gyarados": { evoluiPara: null, nivelEvolui: Infinity },

  "Lapras": { evoluiPara: null, nivelEvolui: Infinity },

  "Jynx": { evoluiPara: null, nivelEvolui: Infinity },

  "Starmie": { evoluiPara: null, nivelEvolui: Infinity },

  "Snorlax": { evoluiPara: null, nivelEvolui: Infinity },

  "Mewtwo": { evoluiPara: null, nivelEvolui: Infinity },

  // Adding more from Gen 2
  "Sentret": { evoluiPara: "Furret", nivelEvolui: 15 },
  "Furret": { evoluiPara: null, nivelEvolui: Infinity },

  "Hoothoot": { evoluiPara: "Noctowl", nivelEvolui: 20 },
  "Noctowl": { evoluiPara: null, nivelEvolui: Infinity },

  "Ledyba": { evoluiPara: "Ledian", nivelEvolui: 18 },
  "Ledian": { evoluiPara: null, nivelEvolui: Infinity },

  "Spinarak": { evoluiPara: "Ariados", nivelEvolui: 22 },
  "Ariados": { evoluiPara: null, nivelEvolui: Infinity },

  "Pichu": { evoluiPara: "Pikachu", nivelEvolui: 20 }, // happiness

  "Cleffa": { evoluiPara: "Clefairy", nivelEvolui: 20 },

  "Clefairy": { evoluiPara: "Clefable", nivelEvolui: 30 },

  "Clefable": { evoluiPara: null, nivelEvolui: Infinity },

  // Adding from Gen 3
  "Poochyena": { evoluiPara: "Mightyena", nivelEvolui: 18 },
  "Mightyena": { evoluiPara: null, nivelEvolui: Infinity },

  "Zigzagoon": { evoluiPara: "Linoone", nivelEvolui: 20 },
  "Linoone": { evoluiPara: "Obstagoon", nivelEvolui: 35 }, // Gen 8

  "Obstagoon": { evoluiPara: null, nivelEvolui: Infinity },

  "Wurmple": { evoluiPara: "Silcoon", nivelEvolui: 7 }, // branch to Silcoon or Cascoon

  "Silcoon": { evoluiPara: "Beautifly", nivelEvolui: 10 },
  "Beautifly": { evoluiPara: null, nivelEvolui: Infinity },

  "Cascoon": { evoluiPara: "Dustox", nivelEvolui: 10 },
  "Dustox": { evoluiPara: null, nivelEvolui: Infinity },

  "Lotad": { evoluiPara: "Lombre", nivelEvolui: 14 },
  "Lombre": { evoluiPara: "Ludicolo", nivelEvolui: 30 }, // stone

  "Ludicolo": { evoluiPara: null, nivelEvolui: Infinity },

  // Add more as needed, but this extends beyond Gen 1

  // ... You can continue adding more Pokémon from other generations in the same way.
};

// POKEMONS SELVAGENS POR FAIXA DE ESTÁGIO - added some from other gens for variety
const selvagens = {
    "1-9": ["Pidgey", "Rattata", "Caterpie", "Weedle", "Pikachu", "Jigglypuff", "Meowth", "Psyduck", "Poliwag", "Abra", "Machop", "Geodude", "Nidoran♂", "Nidoran♀", "Oddish", "Bellsprout", "Sentret", "Hoothoot", "Pichu", "Cleffa", "Poochyena", "Zigzagoon", "Wurmple", "Lotad"],
    "10-19": ["Ekans", "Sandshrew", "Zubat", "Paras", "Venonat", "Diglett", "Mankey", "Poliwhirl", "Magnemite", "Voltorb", "Seel", "Grimer", "Shellder", "Drowzee", "Krabby", "Exeggcute", "Ledyba", "Spinarak"],
    "20-29": ["Machop", "Geodude", "Oddish", "Poliwhirl", "Ponyta", "Slowpoke", "Magnemite", "Doduo", "Seel", "Grimer", "Shellder", "Gastly", "Drowzee", "Krabby", "Exeggcute", "Cubone", "Lombre", "Silcoon", "Cascoon"],
    "30-39": ["Growlithe", "Magnemite", "Grimer", "Shellder", "Onix", "Hitmonlee", "Hitmonchan", "Lickitung", "Koffing", "Rhyhorn", "Chansey", "Tangela", "Scyther", "Electabuzz", "Magmar", "Furret", "Noctowl", "Ledian", "Ariados", "Mightyena", "Linoone"],
    "40-59": ["Electabuzz", "Magmar", "Scyther", "Pinsir", "Tauros", "Gyarados", "Lapras", "Jynx", "Pinsir", "Kingler", "Weezing", "Rhydon", "Scyther", "Golem", "Magneton", "Crobat", "Annihilape", "Magnezone", "Steelix", "Electivire", "Magmortar", "Beautifly", "Dustox", "Ludicolo"],
    "60-79": ["Gengar", "Alakazam", "Rhydon", "Exeggutor", "Hitmonchan", "Hitmonlee", "Starmie", "Electrode", "Magneton", "Muk", "Cloyster", "Slowbro", "Jynx", "Kingler", "Golem", "Scyther", "Pinsir", "Lapras", "Blissey", "Tangrowth", "Scizor", "Rhyperior", "Lickilicky", "Obstagoon"],
    "80-99": ["Dragonair", "Snorlax", "Lapras", "Gyarados", "Exeggutor", "Starmie", "Rhydon", "Electabuzz", "Magmar", "Gengar", "Alakazam", "Pinsir", "Scyther", "Tauros"],
    "100": ["Mewtwo"]
};

// The rest of the code remains the same...

// FUNÇÃO ALEATÓRIA
function rand(lista){
    return lista[Math.floor(Math.random() * lista.length)];
}

// PEGAR POKÉMON PELO ESTÁGIO
function getPokemonSelvagem(estagio){
    if(estagio <= 9) return rand(selvagens["1-9"]);
    if(estagio <= 19) return rand(selvagens["10-19"]);
    if(estagio <= 29) return rand(selvagens["20-29"]);
    if(estagio <= 39) return rand(selvagens["30-39"]);
    if(estagio <= 59) return rand(selvagens["40-59"]);
    if(estagio <= 79) return rand(selvagens["60-79"]);
    if(estagio <= 99) return rand(selvagens["80-99"]);
    return "Mewtwo";
}

// === INÍCIO ===
function cemecar(){
    console.log("Escolha a região do seu Pokémon inicial:");
    console.log("1 - Kanto");
    console.log("2 - Johto");
    console.log("3 - Hoenn");
    console.log("4 - Sinnoh");
    console.log("5 - Unova");
    console.log("6 - Kalos");
    console.log("7 - Alola");
    console.log("8 - Galar");
    console.log("9 - Paldea");

    rl.question("Digite o número da região: ", (regiao) => {
        switch(regiao.trim()){
            case '1': escolherInicial("Kanto"); break;
            case '2': escolherInicial("Johto"); break;
            case '3': escolherInicial("Hoenn"); break;
            case '4': escolherInicial("Sinnoh"); break;
            case '5': escolherInicial("Unova"); break;
            case '6': escolherInicial("Kalos"); break;
            case '7': escolherInicial("Alola"); break;
            case '8': escolherInicial("Galar"); break;
            case '9': escolherInicial("Paldea"); break;
            default:
                console.log("Opção inválida.");
                cemecar();
        }
    });
}

// Função para escolher o inicial de cada região
function escolherInicial(regiao){
    let iniciaisRegiao = [];

    switch(regiao){
        case "Kanto": iniciaisRegiao = ["Bulbasaur","Charmander","Squirtle"]; break;
        case "Johto": iniciaisRegiao = ["Chikorita","Cyndaquil","Totodile"]; break;
        case "Hoenn": iniciaisRegiao = ["Treecko","Torchic","Mudkip"]; break;
        case "Sinnoh": iniciaisRegiao = ["Turtwig","Chimchar","Piplup"]; break;
        case "Unova": iniciaisRegiao = ["Snivy","Tepig","Oshawott"]; break;
        case "Kalos": iniciaisRegiao = ["Chespin","Fennekin","Froakie"]; break;
        case "Alola": iniciaisRegiao = ["Rowlet","Litten","Popplio"]; break;
        case "Galar": iniciaisRegiao = ["Grookey","Scorbunny","Sobble"]; break;
        case "Paldea": iniciaisRegiao = ["Sprigatito","Fuecoco","Quaxly"]; break;
    }

    console.log(`Escolha seu Pokémon inicial de ${regiao}:`);
    iniciaisRegiao.forEach((poke, i) => console.log(`${i+1} - ${poke}`));

    rl.question("Digite o número do Pokémon: ", (res) => {
        const index = parseInt(res.trim()) - 1;
        if(iniciaisRegiao[index]){
            escolherPokemon(iniciaisRegiao[index]);
        } else {
            console.log("Opção inválida.");
            escolherInicial(regiao);
        }
    });
}

function escolherPokemon(nome) {
    time.push({nome, xp:0});
    pokemonAtivo = time[0];
    console.log(`\n🔥 Seu Pokémon inicial é ${nome}!`);
    comecarJogo();
}

function comecarJogo(){
    console.log("\n=== O JOGO COMEÇOU! ===");
    console.log("Você deve vencer até o estágio 100!\n");
    proximoEstagio();
}

// ESCOLHER POKÉMON ATIVO
function escolherPokemonAtivo(callback){
    console.log("\nEscolha qual Pokémon usar na batalha:");
    time.forEach((p, i) => {
        console.log(`${i+1} - ${p.nome} (XP: ${p.xp})`);
    });
    rl.question("Escolha: ", (res) => {
        const index = parseInt(res)-1;
        if(time[index]){
            pokemonAtivo = time[index];
            callback();
        } else {
            console.log("Opção inválida.");
            escolherPokemonAtivo(callback);
        }
    });
}

// PRÓXIMO ESTÁGIO
function proximoEstagio(){
    if(estagio > 100){
        console.log("\n🎉 PARABÉNS! VOCÊ VENCEU O JOGO! 🎉");
        console.log("Seu time final:");
        time.forEach(p => console.log(`- ${p.nome} (XP: ${p.xp})`));
        rl.close();
        return;
    }

    const inimigo = getPokemonSelvagem(estagio);
    console.log(`\n--- Estágio ${estagio} ---`);
    console.log(`Um ${inimigo} selvagem apareceu!`);

    escolherPokemonAtivo(() => {
        console.log(`Seu Pokémon ativo: ${pokemonAtivo.nome} (XP: ${pokemonAtivo.xp})`);
        console.log("O que deseja fazer?");
        console.log("1 - Batalhar");
        console.log("2 - Correr");
        console.log("3 - Tentar Capturar");

        rl.question("Escolha: ", (acao) => {
            switch(acao.trim()){
                case '1': batalhar(inimigo); break;
                case '2': correr(); break;
                case '3': capturar(inimigo); break;
                default:
                    console.log("Opção inválida!");
                    proximoEstagio();
            }
        });
    });
}

// BATALHA
function batalhar(inimigo){
    let chance = 0.6;
    if(Math.random() < chance){
        console.log(`✅ Você derrotou ${inimigo}!`);
        ganharXP(pokemonAtivo, 5); // antes era 20
        estagio++;
        proximoEstagio();
    } else {
        console.log(`❌ ${pokemonAtivo.nome} foi derrotado!`);
        if(time.length > 1){
            time = time.filter(p => p!==pokemonAtivo);
            console.log("Escolha outro Pokémon para continuar a batalha:");
            escolherPokemonAtivo(() => batalhar(inimigo));
        } else {
            console.log("😢 Todos os seus pokémons foram derrotados. Fim de jogo.");
            rl.close();
        }
    }
}
// CORRER
function correr(){
    console.log("🏃 Você correu com sucesso!");
    estagio++;
    proximoEstagio();
}

// CAPTURAR
function capturar(inimigo){
    let chance = 0.4;
    if(Math.random() < chance){
        console.log(`🎊 Você capturou ${inimigo}!`);
        rl.question("Deseja adicionar ao time? (s/n): ", (res) => {
            if(res.toLowerCase() === 's'){
                time.push({nome: inimigo, xp:0});
                console.log(`${inimigo} adicionado ao time!`);
            }
            ganharXP(pokemonAtivo, 2); // antes era 10
            estagio++;
            proximoEstagio();
        });
    } else {
        console.log(`${inimigo} escapou!`);
        estagio++;
        proximoEstagio();
    }
}

// GANHAR XP E EVOLUIR
function ganharXP(pokemon, valor){
    pokemon.xp += valor;
    console.log(`⭐ ${pokemon.nome} ganhou ${valor} XP (total: ${pokemon.xp})`);

    // Checar evolução gradual
    let info = pokemonData[pokemon.nome];
    while(info && pokemon.xp >= info.nivelEvolui && info.evoluiPara){
        console.log(`⚡✨ ${pokemon.nome} está evoluindo... ✨⚡`);
        console.log(`🔥 ${pokemon.nome} evoluiu para ${info.evoluiPara}! 🔥`);
        pokemon.nome = info.evoluiPara;
        info = pokemonData[pokemon.nome];
    }
}

// START
cemecar();
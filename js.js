const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let estagio = 1;
let time = []; // time do jogador: array de pokemons {nome, xp, evolucoes}
let pokemonAtivo = null;

// BANCO DE POKEMONS DO JOGADOR
const iniciais = {
  // Kanto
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
  "Quaquaval": { evoluiPara: null, nivelEvolui: Infinity }
};
// POKEMONS SELVAGENS POR FAIXA DE ESTÁGIO
const selvagens = {
    "1-9": ["Pidgey", "Rattata", "Caterpie", "Weedle", "Pikachu", "Jigglypuff", "Meowth", "Psyduck", "Poliwag", "Abra", "Machop", "Geodude", "Nidoran♂", "Nidoran♀", "Oddish", "Bellsprout"],
    "10-19": ["Ekans", "Sandshrew", "Zubat", "Paras", "Venonat", "Diglett", "Mankey", "Poliwhirl", "Magnemite", "Voltorb", "Seel", "Grimer", "Shellder", "Drowzee", "Krabby", "Exeggcute"],
    "20-29": ["Machop", "Geodude", "Oddish", "Poliwhirl", "Ponyta", "Slowpoke", "Magnemite", "Doduo", "Seel", "Grimer", "Shellder", "Gastly", "Drowzee", "Krabby", "Exeggcute", "Cubone"],
    "30-39": ["Growlithe", "Magnemite", "Grimer", "Shellder", "Onix", "Hitmonlee", "Hitmonchan", "Lickitung", "Koffing", "Rhyhorn", "Chansey", "Tangela", "Scyther", "Electabuzz", "Magmar"],
    "40-59": ["Electabuzz", "Magmar", "Scyther", "Pinsir", "Tauros", "Gyarados", "Lapras", "Jynx", "Pinsir", "Kingler", "Weezing", "Rhydon", "Scyther", "Golem", "Magneton"],
    "60-79": ["Gengar", "Alakazam", "Rhydon", "Exeggutor", "Hitmonchan", "Hitmonlee", "Starmie", "Electrode", "Magneton", "Muk", "Cloyster", "Slowbro", "Jynx", "Kingler", "Golem", "Scyther", "Pinsir", "Lapras"],
    "80-99": ["Dragonair", "Snorlax", "Lapras", "Gyarados", "Exeggutor", "Starmie", "Rhydon", "Electabuzz", "Magmar", "Gengar", "Alakazam", "Pinsir", "Scyther", "Tauros"],
    "100": ["Mewtwo"]
};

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
    let info = iniciais[pokemon.nome];
    while(info && pokemon.xp >= info.nivelEvolui && info.evoluiPara){
        console.log(`⚡✨ ${pokemon.nome} está evoluindo... ✨⚡`);
        console.log(`🔥 ${pokemon.nome} evoluiu para ${info.evoluiPara}! 🔥`);
        pokemon.nome = info.evoluiPara;
        info = iniciais[pokemon.nome];
    }
}

// START
cemecar();

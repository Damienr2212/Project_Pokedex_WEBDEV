import { pokemon } from "./pokemon.js"; // Importation du fichier pokemon.js


//console.log(pokemon);  // Affichage du tableau de Pokémon dans la console

function chercherPokemonParNom(nom) {       // Fonction pour chercher un Pokémon par son nom
    //return pokemon.find((p) => p.Nom.toLowerCase() == nom.toLowerCase());
    console.log(pokemon.filter((p) => p.Nom.toLowerCase().includes(nom.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))))
}


function chercherPokemonParType(type) {  // Fonction pour filtrer les Pokemon par types 

    // return pokemon.filter(p => p.Type1 === type || p.Type2 === type);
    console.log(pokemon.filter((p) => p.Type1.toLowerCase() === type.toLowerCase() || p.Type2.toLowerCase() === type.toLowerCase())); 
  };  


function chercherPokemonParNumero(numero) {  // Fonction pour chercher un Pokémon par son numéro
    //return pokemon.find((p) => p.Numero === numero);
    console.log(pokemon.filter((p) => p.Numero === numero));
}


function encadrementCaracteristique(min, max, caracteristique) {    // Affiche les pokemons avec la caracteristique aui respecte les bornes
    // return pokemon.filter((p) => p[caracteristique] >= min && p[caracteristique] <= max).sort((a, b) => a[caracteristique] - b[caracteristique]);
    console.log(pokemon.filter((p) => p[caracteristique] >= min && p[caracteristique] <= max).sort((a, b) => a[caracteristique] - b[caracteristique]));
}


function trieCroissantDecroissant(caracteristique, ordre = "asc") {     // trie de maniere croissante ou decroissante en fonction des caracteristique choisie
    let sens = 1;

    if (ordre === "asc") {
        sens = 1;
    }
    if (ordre === "desc") {
        sens = -1;
    }

    const tab = [...pokemon].sort((a, b) => (a[caracteristique] - b[caracteristique]) * sens);
    //return tab;
    console.log(tab);
}


window.chercherPokemonParNom = chercherPokemonParNom;
window.chercherPokemonParType = chercherPokemonParType;
window.chercherPokemonParNumero = chercherPokemonParNumero;
window.encadrementCaracteristique = encadrementCaracteristique;
window.trieCroissantDecroissant = trieCroissantDecroissant;




let filtres = {Numéro : null,Nom :null,Type:null,image: null,Taille:null,Poid:null,Attaque:null,Attaque_Spé:null,
        Defense:null,Spé:null,Vitesse:null,PV:null};


const grille = document.getElementById("grille");
pokemon.forEach((pokemon) => {

    const block = document.createElement("div");
    block.className = "cards";
    grille.appendChild(block);

    const numero = document.createElement("h3");
    numero.className = "num_poke";
    numero.textContent = "N°" + pokemon.id;
    block.appendChild(numero);

    const titre = document.createElement("h1");
    titre.className = "titrecards";
    titre.textContent = pokemon.Nom;
    block.appendChild(titre);

    const block2 = document.createElement("div");
    block2.className = "contenu";
    block.appendChild(block2);

    const img = document.createElement("img");
    img.src = `images/${pokemon.Nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}-RFVF.png`;
    img.className = "pokemon";
    block.appendChild(img);

    const block3 = document.createElement("div");
    block3.className = "card-content";
    block2.appendChild(block3);

    const description = document.createElement("p");
    description.textContent = pokemon.Description;
    block3.appendChild(description);

    const type_text = document.createElement("p");
    type_text.textContent = "Type : ";
    block.appendChild(type_text);
    
    if (pokemon.Type1 !== "" ) {
    const img_type1 = document.createElement("img");
    img_type1.src = `imagestypes/Type_${pokemon.Type1.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}_EV.png`;
    type_text.appendChild(img_type1);
    }
    if (pokemon.Type2 !== "" ) {
    const img_type2 = document.createElement("img");
    img_type2.src = `imagestypes/Type_${pokemon.Type2.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}_EV.png`;
    type_text.appendChild(img_type2);

    }
});


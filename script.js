import { pokemon } from "./pokemon.js"; // Importation du fichier pokemon.js


//console.log(pokemon);  // Affichage du tableau de Pokémon dans la console

function chercherPokemonParNom(nom) {       // Fonction pour chercher un Pokémon par son nom
    return pokemon.filter((p) => p.Nom.toLowerCase().includes(nom.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')))
}


function chercherPokemonParType(type) {  // Fonction pour filtrer les Pokemon par types 

    // return pokemon.filter(p => p.Type1 === type || p.Type2 === type);
    return (pokemon.filter((p) => p.Type1.toLowerCase() === type.toLowerCase() || p.Type2.toLowerCase() === type.toLowerCase())); 
  };  


function chercherPokemonParNumero(numero) {  // Fonction pour chercher un Pokémon par son numéro
    //return pokemon.find((p) => p.Numero === numero);
    return pokemon.filter((p) => p.Numero === numero);
}


function encadrementCaracteristique(min, max, caracteristique) {    // Affiche les pokemons avec la caracteristique aui respecte les bornes
    // return pokemon.filter((p) => p[caracteristique] >= min && p[caracteristique] <= max).sort((a, b) => a[caracteristique] - b[caracteristique]);
    return (pokemon.filter((p) => p[caracteristique] >= min && p[caracteristique] <= max).sort((a, b) => a[caracteristique] - b[caracteristique]));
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
    return tab;
}


window.chercherPokemonParNom = chercherPokemonParNom;
window.chercherPokemonParType = chercherPokemonParType;
window.chercherPokemonParNumero = chercherPokemonParNumero;
window.encadrementCaracteristique = encadrementCaracteristique;
window.trieCroissantDecroissant = trieCroissantDecroissant;





let filtres = {Numéro : null,Nom :null,Type:null,image: null,Taille:null,Poid:null,Attaque:null,Attaque_Spé:null,
        Defense:null,Spé:null,Vitesse:null,PV:null};
let liste = "";
//Récupération de la recherche par nom dans l'URL

//                      -----Affichage des cartes pokemon-----
function affichercarte(pokeliste){
    const grille = document.getElementById("grille");

    pokeliste.forEach((pokemon) => {

        //Crée la carte
        const block = document.createElement("div");
        block.className = "cards";
        grille.appendChild(block);

        
        const clic = document.createElement("a");
        clic.href = "detail.html?id=" + pokemon.id;
        block.appendChild(clic);
        
        //Ajoute le Numéro du pokemon en titre de la carte
        const numero = document.createElement("h3");
        numero.className = "num_poke";
        numero.textContent = "N°" + pokemon.id;
        clic.appendChild(numero);

        //Ajoute le Nom du pokemon en titre de la carte
        const titre = document.createElement("h1");
        titre.className = "titrecards";
        titre.textContent = pokemon.Nom;
        clic.appendChild(titre);

        //Div qui contiens la div de la description (sert au placement)
        const block2 = document.createElement("div");
        block2.className = "contenu";
        clic.appendChild(block2);

        
        //Ajoute l'image du pokemon
        const img = document.createElement("img");
        img.src = `images/${pokemon.Nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}-RFVF.png`;
        img.className = "pokemon";
        clic.appendChild(img);

        //Div qui contiens le texte de la description, sert au style
        const block3 = document.createElement("div");
        block3.className = "card-content";
        block2.appendChild(block3);

        //Description du pokemon
        const description = document.createElement("p");
        description.textContent = pokemon.Description;
        block3.appendChild(description);

        // Texte anonciateur des type "Type : "
        const type_text = document.createElement("p");
        type_text.textContent = "Type : ";
        clic.appendChild(type_text);
        
        //Type 1 du pokemon (image)
        const img_type1 = document.createElement("img");
        img_type1.src = `imagestypes/Type_${pokemon.Type1.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}_EV.png`;
        type_text.appendChild(img_type1);
        
        //Type 2 du pokemon (image) si il existe
        if (pokemon.Type2 !== "" ) { // Affiché uniquement en cas de double type
        const img_type2 = document.createElement("img");
        img_type2.src = `imagestypes/Type_${pokemon.Type2.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}_EV.png`;
        type_text.appendChild(img_type2);

        }
    });
}
//
const params = new URLSearchParams(window.location.search);
if (params.has('q')) {
    let recher = params.get("q");
    liste = chercherPokemonParNom(recher);
    if (liste != ""){
        affichercarte(liste);
}
    else{
        affichercarte(pokemon);
    }
}
else{
    affichercarte(pokemon);
}

//filtres[Nom] = params.get("q");










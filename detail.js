import { pokemon } from "./pokemon.js"; // Importation du fichier pokemon.js

function chercherPokemonParNom(nom) {
    // Fonction pour chercher un Pokémon par son nom
    return pokemon.find(p => p.Nom.toLowerCase() == nom.toLowerCase());
    //console.log(pokemon.filter((p) => p.Nom.toLowerCase().includes(nom.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))))
}

function chercherPokemonParType(type) {
    // Fonction pour filtrer les Pokemon par types

    return pokemon.filter(p => p.Type1 === type || p.Type2 === type);
    //console.log(pokemon.filter((p) => p.Type1.toLowerCase() === type.toLowerCase() || p.Type2.toLowerCase() === type.toLowerCase()));
}

function chercherPokemonParNumero(numero) {
    // Fonction pour chercher un Pokémon par son numéro
    return pokemon.find(p => p.id === numero);
    //console.log(pokemon.filter((p) => p.Numero === numero));
}

function encadrementCaracteristique(min, max, caracteristique) {
    // Affiche les pokemons avec la caracteristique aui respecte les bornes
    return pokemon
        .filter(p => p[caracteristique] >= min && p[caracteristique] <= max)
        .sort((a, b) => a[caracteristique] - b[caracteristique]);
    //console.log(pokemon.filter((p) => p[caracteristique] >= min && p[caracteristique] <= max).sort((a, b) => a[caracteristique] - b[caracteristique]));
}

function trieCroissantDecroissant(caracteristique, ordre = "asc") {
    // trie de maniere croissante ou decroissante en fonction des caracteristique choisie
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

let filtres = {
    Numéro: null,
    Nom: null,
    Type: null,
    image: null,
    Taille: null,
    Poid: null,
    Attaque: null,
    Attaque_Spé: null,
    Defense: null,
    Spé: null,
    Vitesse: null,
    PV: null,
};

const params = new URLSearchParams(window.location.search);
const numero = Number(params.get("id"));
const detail_poke = chercherPokemonParNumero(numero);
const container = document.getElementById("container");
const header = document.getElementById("header");
header.innerHTML = `
            <img src="pokemon_gif/${detail_poke.Nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}.gif" alt="${detail_poke.Nom}" width="300">

            <div class="detail">
                <h1>N°${detail_poke.id} ${detail_poke.Nom}</h1>

                <div class="detail-type">
                    <img src="imagestypes/Type_${detail_poke.Type1}_EV.png" alt="${detail_poke.Type1}" width="100">
                    <img src="imagestypes/Type_${detail_poke.Type2}_EV.png" alt="${detail_poke.Type2}" width="100">
                </div>
                <div>
                    <h2> cartes Pokemon </h2>
                    <!--<img src="/images/cartesPokemon/cartepokemonflorizarre.gif" alt="Bulbizarre card" width="150">-->
                </div>

                <p>${detail_poke.Description}</p>
            </div>

        `;
container.appendChild(header);
const info_grid = document.getElementById("info_grid");
container.appendChild(info_grid);
const info_section = document.getElementById("info_section");

info_section.innerHTML = `
            <h2>ⓘ Information</h2>

            <div class="pokemon_info_row">
                <span class="pokemon_info_label">Pokedex N°</span>
                <span class="pokemon_info_value">#${detail_poke.id}</span>
            </div>

            <div class="pokemon_info_row">
                <span class="pokemon_info_label">Génération</span>
                <span class="pokemon_info_value">1</span>
            </div>

            <div class="pokemon_info_row">
                <span class="pokemon_info_label">Taille</span>
                <span class="pokemon_info_value">${detail_poke.Taille} m</span>
            </div>

            <div class="pokemon_info_row">
                <span class="pokemon_info_label">Poids</span>
                <span class="pokemon_info_value">${detail_poke.Poid} kg</span>
            </div>

            <div class="pokemon_info_row">
                <span class="pokemon_info_label">Genre</span>
                <span class="pokemon_info_value">
                    <i class="female_gender_color" style="color: #ff6b9d">♀</i> ${detail_poke.Pourcent_Femelle}%
                    <i class="male_gender_color" style="color: #6b9fff; margin-left: .5rem">♂</i> ${detail_poke.Pourcent_Male}%
                </span>
            </div>

            <div class="pokemon_info_row">
                <span class="pokemon_info_label">Famille d'oeuf</span>
                <span class="pokemon_info_value">${detail_poke.Famille_Oeuf}</span>
            </div>
    `;

info_grid.appendChild(info_section);

const info_section2 = document.getElementById("info_section2");
info_section2.innerHTML = `
            <div forme="alternative-forms">
                <h2>Formes Alternatives:</h2>
                <div class="alternative-forms-grid">
                    <div class="alternative-form">
                        <span>Forme Normale</span>
                        <img src="images/${detail_poke.Nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}-RFVF.png" alt=" ${detail_poke.Nom} Normale" width="150">        
                    </div>
                    <div class="alternative-form">
                        <span>Forme Shiny</span>
                        <img src="images/${detail_poke.Nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}Shiny.png" alt="${detail_poke.Nom} Shiny" width="150">
                    </div>
                </div>
            </div>
    `;
info_grid.appendChild(info_section2);

const detail_evo = document.getElementById("info_section3");

if (detail_poke.Stade_Evolution === 1) {
    if (detail_poke.Evolution_Precedente === "" && detail_poke.Evolution_Suivante === "") {
        console.log("detail poke :");
        console.log(detail_poke);
        var str = "";
        str = `
        <h2>Evolution :</h2>
                <br>
            <div class="evo_box">
                        <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke.Nom}" width="80">
                            <span>${detail_poke.Nom}</span>
                            <span>
                                <img src="imagestypes/Type_${detail_poke.Type1}_EV.png" alt="${detail_poke.Type1}" width="50">
                                <img src="imagestypes/Type_${detail_poke.Type2}_EV.png" alt="${detail_poke.Type2}" width="50">
                            </span>
                        </a>
                    </div>
        `;
        detail_evo.innerHTML = str;
    } else {
        console.log("detail poke :");
        console.log(detail_poke);
        const detail_poke2 = chercherPokemonParNom(detail_poke.Evolution_Suivante);
        console.log("detail moyenne evolution :");
        console.log(detail_poke2);

        var str = "";
        str = `
            <h2>Evolution :</h2>
                <br>
                <div class="list_evo">
                    <div class="evo_box">
                        <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke.Nom}" width="80">
                            <span>${detail_poke.Nom}</span>
                            <span>
                                <img src="imagestypes/Type_${detail_poke.Type1}_EV.png" alt="${detail_poke.Type1}" width="50">
                                <img src="imagestypes/Type_${detail_poke.Type2}_EV.png" alt="${detail_poke.Type2}" width="50">
                            </span>
                        </a>
                    </div>

                    
                    <div class="evo_box-suivante">
                        <div class="next-symbole">
                            <div class="symbole">
                                <i class="fleche-evo-suivante">➜</i>
                                <span class="evo-method">lvl ${detail_poke.Niveau_Evolution}</span>
                            </div>
                        </div>
                        <div class="next-evo">
                        <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke2.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke2.Nom}" width="80">
                            <span>${detail_poke2.Nom}</span>
                            <span>
                                <img src="imagestypes/Type_${detail_poke2.Type1}_EV.png" alt="${detail_poke2.Type1}" width="50">
                                <img src="imagestypes/Type_${detail_poke2.Type2}_EV.png" alt="${detail_poke2.Type2}" width="50">
                            </span>
                        </a>
                        </div>
                    </div>`;

        if (detail_poke2.Evolution_Suivante !== "") {
            const detail_poke3 = chercherPokemonParNom(detail_poke2.Evolution_Suivante);
            console.log("detail grande evolution :");
            console.log(detail_evo.detail_poke3);

            str += `
     <div class="evo_box-suivante">
                        <div class="next-symbole">
                            <div class="symbole">
                                <i class="fleche-evo-suivante">➜</i>
                                <span class="evo-method"> lvl ${detail_poke2.Niveau_Evolution}</span>
                            </div>
                        </div>
                        <div class="next-evo">
                            <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke3.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke3.Nom}" width="80">
                                <span>${detail_poke3.Nom}</span>
                                <span>
                                    <img src="imagestypes/Type_${detail_poke3.Type1}_EV.png" alt="${detail_poke3.Type1}" width="50">
                                    <img src="imagestypes/Type_${detail_poke3.Type2}_EV.png" alt="${detail_poke3.Type2}" width="50">
                                </span>
                            </a>
                        </div>
                    </div>
                    
        `;
        }
        detail_evo.innerHTML = str;
    }
}

if (detail_poke.Stade_Evolution === 2) {
    console.log("detail evolution moyenne :");
    console.log(detail_poke);
    const detail_poke_precedent = chercherPokemonParNom(detail_poke.Evolution_Precedente);
    console.log("detail petite evolution :");
    console.log(detail_poke_precedent);

    var str = "";
    str = `
            <h2>Evolution :</h2>
                <br>
                <div class="list_evo">
                    <div class="evo_box">
                        <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke_precedent.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke_precedent.Nom}" width="80">
                            <span>${detail_poke_precedent.Nom}</span>
                            <span>
                                <img src="imagestypes/Type_${detail_poke_precedent.Type1}_EV.png" alt="${detail_poke_precedent.Type1}" width="50">
                                <img src="imagestypes/Type_${detail_poke_precedent.Type2}_EV.png" alt="${detail_poke_precedent.Type2}" width="50">
                            </span>
                        </a>
                    </div>

                    
                    <div class="evo_box-suivante">
                        <div class="next-symbole">
                            <div class="symbole">
                                <i class="fleche-evo-suivante">➜</i>
                                <span class="evo-method">lvl ${detail_poke_precedent.Niveau_Evolution}</span>
                            </div>
                        </div>
                        <div class="next-evo">
                        <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke.Nom}" width="80">
                            <span>${detail_poke.Nom}</span>
                            <span>
                                <img src="imagestypes/Type_${detail_poke.Type1}_EV.png" alt="${detail_poke.Type1}" width="50">
                                <img src="imagestypes/Type_${detail_poke.Type2}_EV.png" alt="${detail_poke.Type2}" width="50">
                            </span>
                        </a>
                        </div>
                    </div>`;

    if (detail_poke.Evolution_Suivante !== "") {
        const detail_poke_suivant = chercherPokemonParNom(detail_poke.Evolution_Suivante);
        console.log("detail grande evolution:");
        console.log(detail_poke_suivant);
        str += `
                    <div class="evo_box-suivante">
                        <div class="next-symbole">
                            <div class="symbole">
                                <i class="fleche-evo-suivante">➜</i>
                                <span class="evo-method">lvl ${detail_poke.Niveau_Evolution}</span>
                            </div>
                        </div>
                        <div class="next-evo">
                            <a href="#" class="chaine-evolution">
                                <img src="images/${detail_poke_suivant.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke_suivant.Nom}" width="80">
                                <span>${detail_poke_suivant.Nom}</span>
                                <span>
                                    <img src="imagestypes/Type_${detail_poke_suivant.Type1}_EV.png" alt="${detail_poke_suivant.Type1}" width="50">
                                    <img src="imagestypes/Type_${detail_poke_suivant.Type2}_EV.png" alt="${detail_poke_suivant.Type2}" width="50">
                                </span>
                            </a>
                        </div>
                    </div>

        `;
    }
    detail_evo.innerHTML = str;
}
if (detail_poke.Stade_Evolution === 3) {
    console.log("detail poke :");
    console.log(detail_poke);
    const detail_poke_precedent1 = chercherPokemonParNom(detail_poke.Evolution_Precedente);
    console.log("detail poke evolution moyenne:");
    console.log(detail_poke_precedent1);
    const detail_poke_precedent2 = chercherPokemonParNom(detail_poke_precedent1.Evolution_Precedente);
    console.log("detail petite evolution:");
    console.log(detail_poke_precedent2);
    var str = "";
    str = `
            <h2>Evolution :</h2>
                <br>
                <div class="list_evo">
                    <div class="evo_box">
                        <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke_precedent2.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke_precedent2.Nom}" width="80">
                            <span>${detail_poke_precedent2.Nom}</span>
                            <span>
                                <img src="imagestypes/Type_${detail_poke_precedent2.Type1}_EV.png" alt="${detail_poke_precedent2.Type1}" width="50">
                                <img src="imagestypes/Type_${detail_poke_precedent2.Type2}_EV.png" alt="${detail_poke_precedent2.Type2}" width="50">
                            </span>
                        </a>
                    </div>

                    
                    <div class="evo_box-suivante">
                        <div class="next-symbole">
                            <div class="symbole">
                                <i class="fleche-evo-suivante">➜</i>
                                <span class="evo-method">lvl ${detail_poke_precedent2.Niveau_Evolution}</span>
                            </div>
                        </div>
                        <div class="next-evo">
                        <a href="#" class="chaine-evolution">
                            <img src="images/${detail_poke_precedent1.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke_precedent1.Nom}" width="80">
                            <span>${detail_poke_precedent1.Nom}</span>
                            <span>
                                <img src="imagestypes/Type_${detail_poke_precedent1.Type1}_EV.png" alt="${detail_poke_precedent1.Type1}" width="50">
                                <img src="imagestypes/Type_${detail_poke_precedent1.Type2}_EV.png" alt="${detail_poke_precedent1.Type2}" width="50">
                            </span>
                        </a>
                        </div>
                    </div>


                    <div class="evo_box-suivante">
                        <div class="next-symbole">
                            <div class="symbole">
                                <i class="fleche-evo-suivante">➜</i>
                                <span class="evo-method">lvl ${detail_poke_precedent1.Niveau_Evolution}</span>
                            </div>
                        </div>
                        <div class="next-evo">
                            <a href="#" class="chaine-evolution">
                                <img src="images/${detail_poke.Nom.replace(/[éèêë]/g, "e")}-RFVF.png" alt="${detail_poke.Nom}" width="80">
                                <span>${detail_poke.Nom}</span>
                                <span>
                                    <img src="imagestypes/Type_${detail_poke.Type1}_EV.png" alt="${detail_poke.Type1}" width="50">
                                    <img src="imagestypes/Type_${detail_poke.Type2}_EV.png" alt="${detail_poke.Type2}" width="50">
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
        `;
    detail_evo.innerHTML = str;
}
info_grid.appendChild(detail_evo);

info_grid.appendChild(detail_evo);

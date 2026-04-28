// Remplir le menu avec les types de pokémon
let ul = document.querySelector('#liste-types')
for (let type of types) {
	let li = document.createElement("li")
	li.innerHTML = `<a href="type.html?id=${type}">${type}</a>`
	ul.appendChild(li)
}

// Renvoie un tableau avec les pokémon du type id
function get_pokemons(data, id) {
	let pokemons = []
	for (let pokemon of data) {
		for (let type of pokemon["type"]) {
			if (type === id) {
				pokemons.push(pokemon)
	  		}
		}
	}
	return pokemons
}



// Trouver le type de pokémon à montrer en fonction du paramètre dans l'URL
let queryString = window.location.search
let urlParams = new URLSearchParams(queryString)
let id = urlParams.get('id')

// Différentes descriptions des types pokémon
const descriptionsTypes = {
	Feu: "À l'image de son élément, le groupe Feu est à caractère offensif, avec une Attaque Spéciale qui se détache assez nettement. Le type Feu a face à lui 4 types faibles et autant de résistances, et les Pokémon dotés de Peau Sèche ou de Boule de Poils y sont aussi exposés. Le soleil renforce les attaques Feu en multipliant leurs dégâts par 1,5 ; activé par la capacité Zénith ou le talent Sécheresse, ce climat permet en outre d'annuler l'avantage de l'Eau sur le Feu. D'autres talents comme Braiser ou Torche peuvent également intervenir et augmenter encore la puissance des attaques Feu. La pluie au contraire les affaiblit, mais pas autant que Tourniquet",
	Eau: "Le groupe Eau, dont les Pokémon utilisant l'élément du même nom dans toutes leurs attaques, présente des statistiques très homogènes. Crédité de 4 résistances, le type Eau ne craint que 2 types ainsi que la capacité Lyophilisation, et s'inclut dans différentes combinaisons défensives, en particulier avec le Sol qui fait disparaître sa sensibilité Elektrik.",
	Electrik: "Déclinant l'électricité sous toutes ses formes, le type Électrik se caractérise principalement par son Attaque Spéciale et sa Vitesse, au détriment de ses statistiques défensives. Comme des courants électriques se manifestent typiquement autour des Pokémon paralysés, Électrik est souvent associé à ce statut, bien qu'il ne soit pas le seul type à pouvoir l'induire.",
	Vol: "Le type Vol représente les Pokémon qui se meuvent dans les airs, souvent avec une grande Vitesse. Ils utilisent essentiellement le vent et leurs appendices corporels (bec ou ailes) pour exploiter leur avantage naturel face au type Combat. Le groupe Vol n'est en revanche pas réputé pour sa Défense, physique comme spéciale, malgré des exceptions. ",
	Plante: "Le groupe Plante n'est pas composé que de Pokémon à l'apparence de plantes proprement dites. Nombre d'entre eux sont simplement des créatures animales faisant pousser feuilles et fleurs sur leur corps, et contrairement à ce qu'affirme la biologie réelle, les Pokémon champignons sont aussi affiliés au type Plante. En revanche, tous tirent leurs pouvoirs du règne végétal. ",
	Poison: "Le type Poison est associé au venin, à la toxicité et à l'altération de statut qui fait perdre à la victime plus ou moins de PV à chaque tour selon la capacité qui en est à l'origine. Certains représentants du groupe Poison peuvent d'ailleurs être vus comme des allégories de la pollution",
	Combat: "Le groupe Combat est celui des Pokémon spécialisés dans la force brute, et dont la moyenne d'Attaque surpasse celle des autres types. Les quelques combattants frappant dans le Spécial doivent leur particularité à un second type, le plus souvent Feu ou Psy. Dans les autres statistiques, l'écart-type est élevé et l'on peut distinguer deux classes de Pokémon Combat : ceux qui misent sur la Vitesse, et ceux qui privilégient l'endurance. ",
	Normal: "Le type Normal peut être vu comme un type de Pokémon par défaut : en effet, beaucoup de capacités de ce type ne requièrent pas de pouvoir particulier.",
	Roche: "Le groupe Roche rassemble les Pokémon faits de la matière du même nom, mais aussi les Pokémon préhistoriques et ceux inspirés d'espèces panchroniques. À l'instar du type Glace contre lequel il a l'avantage, le type Roche est associé à une altération climatique : la Tempête de sable, qui enlève des PV à 15 types sur 18 et bonifie de 50 % la Défense Spéciale des Pokémon Roche.",
	Sol: "Basé sur la terre et les forces telluriques, le type Sol est celui qui assure la meilleure couverture offensive avec 5 avantages, notamment contre Electrik qu'il neutralise complètement ainsi que les trois types à 5 résistances ou plus, tout en n'étant contrarié que par 3 types. De plus, le Sol entre dans plusieurs combinaisons permettant de tripler les dégâts sur 8 types, et même 9 pour le binôme Glace/Sol. ",
	Fée: "Ayant pour toile de fond les pouvoirs de la nature, le type Fée a été créé dans le but d'affaiblir Dragon en particulier (avec une immunité en plus de l'avantage offensif), mais aussi Combat et Ténèbre. Ce type à forte affinité Spéciale est le seul point faible du double type Spectre/Ténèbre.",
	Insecte: "Le type Insecte regroupe divers Pokémon à l'image des animaux du même nom. Certaines familles d'évolution poussent la ressemblance jusqu'à reproduire les trois stades du cycle évolutif propre aux insectes (larve, chrysalide, imago) comme on peut le constater dans le cas de Chenipan entre autres, mais on trouve également dans ce groupe des Pokémon inspirés d'autres invertébrés.",
	Spectre: "Le type Spectre est peuplé de Pokémon dont l'aspect suffit à expliquer leur double immunité caractéristique : fantômes, objets possédés par des esprits ou encore créatures flasques au toucher. Les cimetières et les lieux propices aux activités paranormales sont l'habitat privilégié des représentants de ce type, dont beaucoup font l'objet de descriptions horrifiques. ",
	Psy: "Le type Psy regroupe tous les Pokémon ayant des pouvoirs mentaux (télékinésie, télépathie, téléportation, prescience, etc.) en contrepoint du type Combat qu'ils sont censés battre. Certains Pokémon Psy se distinguent par une intelligence ou une puissance de calcul hors normes.",
	Ténébres: "Si la couleur noire du thème semble évoquer l'obscurité ou la nuit, le type Ténèbres trouve plutôt son origine dans la notion de malveillance. Cela ne veut pas dire que ce type ne compte que des Pokémon agressifs ou sournois : certains d'entre eux ont un bon fond et sont simplement affublés d'une réputation peu enviable. ",
	Acier: "Regroupant les Pokémon faits de métaux en tous genres, le type Acier est de loin le meilleur type défensif avec 10 résistances, dont une immunité face au type Poison et par corollaire une quasi-immunité à l’empoisonnement. Pour donner un aperçu du potentiel défensif de l'Acier, celui-ci pourrait pallier à lui seul les faiblesses des types Combat, Dragon et Fée. En contrepartie, les Pokémon Acier sont souvent lents et leurs statistiques offensives bien en deçà de leur Défense, qui est en moyenne la plus élevée tous types confondus. "
	

}
// Descriptions des pokemon
let description = descriptionsTypes[id]
document.querySelector("#descriptiontypes").textContent = description
// Remplir la page
// Ce code est identique à celui de main.js
document.querySelector("title").textContent += id
document.querySelector("h1").textContent = id
let pokemons = get_pokemons(data, id)
ul = document.querySelector('#liste-pokemon')
for (let pokemon of pokemons) {
	let li = document.createElement("li")
	li.innerHTML = `${pokemon['nom']} <a href="pokemon.html?id=${pokemon['nom']}">lien</a> <img src="img/${pokemon['gif']}" height="20px">`
	ul.appendChild(li)
}

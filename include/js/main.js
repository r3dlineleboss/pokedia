// Remplir le menu avec les types de pokémon
let ul = document.querySelector('#liste-types')
for (let type of types) {
    let li = document.createElement("li")
    li.innerHTML = `<a href="type.html?id=${type}">${type}</a>`
    ul.appendChild(li)
}
const table = document.getElementById("pokemonTable");
if (table) {
    for (let pokemon of data) {
        const numero_pokedex = pokemon.png.slice(0, 3);
        let typepokemon = "";
        for (let i = 0; i < pokemon.type.length; i++) {
            let types = pokemon.type[i].toLowerCase();
            typepokemon += `<img src="include/js/types/${types}.png" class="iconestypes" title="${pokemon.type[i]}"> `;
        }
        table.innerHTML += 
        `<tr>
            <td>${numero_pokedex}</td>
            <td>${typepokemon}</td>
            <td><img src="img/${pokemon['gif']}" height="20px"></td>
            <td><a href="pokemon.html?id=${pokemon['nom']}" class="pokemonlien">${pokemon['nom']}</a></td>
        </tr>`
        ;
    }
}
const fond = document.querySelectorAll("#image-fond .imagefond");
const boutonavant = document.getElementById("imageavant");
const boutonapres = document.getElementById("imageapres");
let numeroimage = 0
function arriereplan(index) {
    fond.forEach((bg, i) => {
        bg.classList.toggle("active", i === index);
    });
}
arriereplan(numeroimage)
boutonavant.addEventListener("click",() => {
    numeroimage = (numeroimage-1+fond.length)%fond.length;
    arriereplan(numeroimage);
});
boutonapres.addEventListener("click", ()=> {
    numeroimage=(numeroimage+1)%fond.length;
    arriereplan(numeroimage);
});
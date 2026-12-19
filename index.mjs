const API_URL = "http://127.0.0.1:8000/api/pizzas/";




const list = document.getElementById("pizza-list");




async function loadPizzas() {
    try {
        const response = await fetch(API_URL);




        if (!response.ok) {
            throw new Error("Erreur HTTP : " + response.status);
        }




        const pizzas = await response.json();

        if (pizzas.length ===0) {
            const message = document.createElement("p");
            message.textContent = "Aucune pizza disponible pour le moment.";
            list.append(message);
            return;
        }


        pizzas.forEach(pizza => {
            const column = document.createElement("div");
            column.className = "col-md-4";
            column.dataset.ingredients = pizza.ingredients.join(" ").toLowerCase();




            const card = document.createElement("div");
            card.className = "card h-100";




            const image = document.createElement("img");
            image.src = pizza.image_url;
            image.alt = pizza.name;
            image.className = "card-img-top";
            image.style.height = "220px";
            image.style.objectFit = "cover";




            const body = document.createElement("div");
            body.className = "card-body";




            const title = document.createElement("h2");
            title.className = "card-title h5";
            title.textContent = pizza.name;

            const count = document.createElement("p");
            count.className = "card-text text-muted";
            count.textContent = `${pizza.ingredients.length} ingrédients`;




            const link = document.createElement("a");
            link.href = `pizza.html?id=${pizza.id}`;
            link.className = "btn";
            link.style.backgroundColor = "#f081b5";
            link.style.color = "white";
            link.textContent = "View Details →";




            body.append(title, count, link);
            card.append(image, body);
            column.append(card);
            list.append(column);
        });
    } catch (error) {
        const message = document.createElement("p");
        message.textContent = "Impossible de charger les pizzas.";
        list.append(message);
        console.error(error);
    }
}

const search = document.getElementById("search");
const compteur = document.getElementById("compteur");

function mettreAjourCompteur() {
    const visibles = [...list.children].filter(colonne =>
        colonne.dataset.ingredients && !colonne.hidden
    );
    const n = visibles.length;

    if (search.value === "") {
        compteur.textContent = `${n} pizzas`
    } else if (n ===  0){
        compteur.textContent = "Aucune pizza trouvée";
    } else if (n === 1) {
        compteur.textContent = "1 pizza trouvée";
    } else {
        compteur.textContent = `${n} pizzas trouvées`;
    }
}
search.addEventListener("input",() => {
    const mot = search.value.toLowerCase();
    [...list.children].forEach(colonne=> {
        const ingredients = colonne.dataset.ingredients || "";
        colonne.hidden = !ingredients.includes(mot);
    });
    mettreAjourCompteur();
});


loadPizzas().then(mettreAjourCompteur);
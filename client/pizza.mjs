const API_URL = "http://127.0.0.1:8000/api/pizzas/";




function getPizzaIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}




async function loadPizza() {
    const id = getPizzaIdFromUrl();
    const message = document.getElementById("message");




    if (!id || !/^\d+$/.test(id)) {
        message.textContent = "Identifiant de pizza invalide.";
        return;
    }




    try {
        const response = await fetch(`${API_URL}${id}/`);




        if (response.status === 404) {
            message.textContent = "Cette pizza n'existe pas.";
            return;
        }




        if (!response.ok) {
            throw new Error("Erreur HTTP : " + response.status);
        }




        const pizza = await response.json();




        document.getElementById("pizza-name").textContent =
            pizza.name;




        const image = document.getElementById("pizza-image");
        image.src = pizza.image_url;
        image.alt = pizza.name;




        const ingredients =
            document.getElementById("pizza-ingredients");




        pizza.ingredients.forEach(ingredient => {
            const item = document.createElement("li");
            item.textContent = ingredient;
            ingredients.append(item);
        });
    } catch (error) {
        message.textContent =
            "Impossible de récupérer les détails de la pizza.";
        console.error(error);
    }
}




loadPizza();
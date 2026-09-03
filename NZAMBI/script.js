const formulaire = document.getElementById("presenceForm");
formulaire.addEventListener("submit", function(event) {
    event.preventDefault();
    const nom = document.getElementById("nom").value;
    const prenom = document.getElementById("prenom").value;
    const activite = document.getElementById("activite").value;
    const date = new Date().toLocaleDateString("fr-FR");
    document.getElementById("message").textContent =
        "✅ Présence enregistrée pour " +
        prenom + " " + nom +
        " — " + activite +
        " — " + date;
    formulaire.reset();
});
function allerPresence() {
    document.getElementById("presence").scrollIntoView({
        behavior: "smooth"
    });
}*+
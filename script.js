const id_c = document.getElementById("id_contact");
const nom = document.querySelector("#nom");
const prenom = document.querySelector("#prenom");
const telephone = document.getElementById("telephone");
const list = document.getElementById("list-contact");
const btnadd = document.getElementById("btn-ajout");

let currentPage = 1;
const contactsParPage = 5;

let tabContact = [
    { prenom: "Moussa", nom: "Diop", tel: "771234567" },
    { prenom: "Awa", nom: "Ndiaye", tel: "781112233" },
    { prenom: "Cheikh", nom: "Fall", tel: "761234567" },
    { prenom: "Fatou", nom: "Sarr", tel: "701234567" },
    { prenom: "Ousmane", nom: "Ba", tel: "771111111" },
    { prenom: "Khadija", nom: "Sy", tel: "781234567" },
    { prenom: "Mamadou", nom: "Diallo", tel: "761111111" },
    { prenom: "Aminata", nom: "Kane", tel: "701111111" },
    { prenom: "Ibrahima", nom: "Seck", tel: "771998877" },
    { prenom: "Mariama", nom: "Ndao", tel: "781998877" },
    { prenom: "Pape", nom: "Gueye", tel: "761998877" },
    { prenom: "Sokhna", nom: "Mbaye", tel: "701998877" },
    { prenom: "Modou", nom: "Faye", tel: "771223344" },
    { prenom: "Astou", nom: "Cissé", tel: "781223344" },
    { prenom: "Serigne", nom: "Thiam", tel: "761223344" }
];

telephone.addEventListener("keyup", () => {
    if (isNaN(telephone.value) == false && telephone.value.length == 9) {
        telephone.style.borderColor = "green";
    } else {
        telephone.style.borderColor = "red";
    }
});

function supprimer(position) {
    if (confirm("Voulez-vous supprimer ce contact ?")) {
        tabContact.splice(position, 1);
        listerContact();
    }
}

function modifier(position) {
    prenom.value = tabContact[position].prenom;
    nom.value = tabContact[position].nom;
    telephone.value = tabContact[position].tel;

    btnadd.innerText = "Mettre à jour";
    btnadd.classList.remove("btn-success");
    btnadd.classList.add("btn-warning");

    id_c.value = position;
}

function listerContact() {

    let recherche = document.getElementById("recherche").value.toLowerCase();

    let filtre = tabContact.filter(contact =>
        contact.prenom.toLowerCase().startsWith(recherche) ||
        contact.nom.toLowerCase().startsWith(recherche)
    );

    let debut = (currentPage - 1) * contactsParPage;
    let fin = debut + contactsParPage;

    let contactsAffiches = filtre.slice(debut, fin);

    list.innerHTML = "";

    contactsAffiches.forEach((element, index) => {

        list.innerHTML += `
        <tr>
            <td>${debut + index + 1}</td>
            <td>${element.prenom}</td>
            <td>${element.nom}</td>
            <td>${element.tel}</td>
            <td>
                <button class="btn btn-sm btn-outline-warning"
                onclick="modifier(${tabContact.indexOf(element)})">
                ✏️
                </button>

                <button class="btn btn-sm btn-outline-danger"
                onclick="supprimer(${tabContact.indexOf(element)})">
                ❌
                </button>
            </td>
        </tr>
        `;
    });

    afficherPagination(filtre.length);
}

function afficherPagination(totalContacts) {

    let totalPages = Math.ceil(totalContacts / contactsParPage);

    let pagination = document.getElementById("pagination");

    pagination.innerHTML = `
        <button class="btn btn-primary me-2"
        ${currentPage == 1 ? "disabled" : ""}
        onclick="pagePrecedente()">
        Précédent
        </button>

        <span class="fw-bold">
            Page ${currentPage} / ${totalPages}
        </span>

        <button class="btn btn-primary ms-2"
        ${currentPage == totalPages ? "disabled" : ""}
        onclick="pageSuivante()">
        Suivant
        </button>
    `;
}

function pageSuivante() {
    currentPage++;
    listerContact();
}

function pagePrecedente() {
    currentPage--;
    listerContact();
}

btnadd.onclick = function () {

    if (prenom.value.trim() == "" ||
        nom.value.trim() == "" ||
        telephone.value.trim() == "") {

        alert("Veuillez remplir tous les champs");

    } else {

        let ct = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: telephone.value.trim()
        };

        if (id_c.value == "") {

            tabContact.push(ct);

        } else {

            tabContact[id_c.value] = ct;

            id_c.value = "";

            btnadd.innerText = "Ajouter";

            btnadd.classList.remove("btn-warning");
            btnadd.classList.add("btn-success");
        }

        prenom.value = "";
        nom.value = "";
        telephone.value = "";

        listerContact();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    listerContact();
});
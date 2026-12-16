
window.onload = function() {
    dohvatiNacrt();

    document.getElementById("sacuvaj")
        .addEventListener("click", sacuvajNacrt);

    document.getElementById("obrisi")
        .addEventListener("click", obrisiNacrt);
};

function dohvatiNacrt() {
    let ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {
        if (ajax.readyState == 4) {
            if (ajax.status == 200) {
                const odgovor = JSON.parse(ajax.responseText);

                if (odgovor.nacrt) {
                    document.getElementById("naslov").value =
                        odgovor.nacrt.naslov;

                    document.getElementById("opis").value =
                        odgovor.nacrt.opis;

                    document.getElementById("kategorija").value =
                        odgovor.nacrt.kategorija;

                    document.getElementById("poruka").textContent =
                        "Sacuvani nacrt je ucitan.";
                } else {
                    document.getElementById("poruka").textContent =
                        odgovor.poruka;
                }
            } else {
                document.getElementById("poruka").textContent =
                    "Greska pri dohvatanju nacrta.";
            }
        }
    };

    ajax.open("GET", "/nacrt", true);
    ajax.send();
}

function sacuvajNacrt() {
    let naslov = document.getElementById("naslov").value;
    let opis = document.getElementById("opis").value;
    let kategorija = document.getElementById("kategorija").value;

    let podaci = {
        naslov: naslov,
        opis: opis,
        kategorija: kategorija
    };

    let ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {
        if (ajax.readyState == 4) {
            if (ajax.status == 200 || ajax.status == 400) {
                const odgovor = JSON.parse(ajax.responseText);

                document.getElementById("poruka").textContent =
                    odgovor.poruka;
            } else {
                document.getElementById("poruka").textContent =
                    "Greska pri cuvanju nacrta.";
            }
        }
    };

    ajax.open("POST", "/nacrt", true);

    ajax.setRequestHeader(
        "Content-Type",
        "application/json"
    );

    ajax.send(JSON.stringify(podaci));
}

function obrisiNacrt() {
    let ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {
        if (ajax.readyState == 4) {
            if (ajax.status == 200) {
                const odgovor = JSON.parse(ajax.responseText);

                document.getElementById("naslov").value = "";
                document.getElementById("opis").value = "";
                document.getElementById("kategorija").value = "";

                document.getElementById("poruka").textContent =
                    odgovor.poruka;
            } else {
                document.getElementById("poruka").textContent =
                    "Greska pri brisanju nacrta.";
            }
        }
    };

    ajax.open("DELETE", "/nacrt", true);
    ajax.send();
}

$(document).ready(function() {
    const odobravanjeNarudzbe = document.querySelectorAll(".odobravanje-narudzbe");
    const terminiBtn = document.querySelectorAll(".btn-termin-mjenjanje");
    let brojTermina = document.querySelector(".btns-termini-mjenjanje").dataset.brojTermina;
    const brojTerminaPrikazi = document.querySelector(".profil-prikaz-termina h2 span");
    let ulogiraniKorisnik = document.querySelector("input[type='hidden']").dataset.ulogiraniKorisnik;
    let smjer, pozicijaTermina = 0;

    function azurirajPrikazTermina() {
        --brojTermina;
        brojTerminaPrikazi.innerHTML = `(${brojTermina})`;

        if(brojTermina == 1){
            odobravanjeNarudzbe.forEach(narudzba => {
                narudzba.style.transform = `translateX(0%)`;
            });
        } else if((pozicijaTermina / 100) == brojTermina){
            pozicijaTermina = promijniPolozajPrikaza(pozicijaTermina, 0);
        }
        
        provjeraGumba(pozicijaTermina);
    }

    function posaljiZahtjev(url, narudzbaId, korisnikId, poruka, porukaUspjeha) {
        // Pripremamo podatke koje ćemo poslati
        const podaci = {
            narudzbaid: narudzbaId,
            korisnikId: korisnikId,
            poruka: poruka,
            ulogiraniKorisnik: ulogiraniKorisnik // Pretpostavljam da je ulogiraniKorisnik globalna varijabla
        };
    
        // Slanje POST zahtjeva koristeći fetch
        fetch(url, {
            method: 'POST',
            body: JSON.stringify({narudzbaid: narudzbaId, korisnikId: korisnikId, poruka: poruka, ulogiraniKorisnik: ulogiraniKorisnik}) // Prebacujemo podatke u odgovarajući format
        })
        .then(response => response.json()) // Pretvaramo odgovor u JSON
        .then(odgovor => {
            if (odgovor.status === 'success') {
                document.querySelector('.narudzba-' + narudzbaId).remove(); // Uklanja element na osnovu klase
                alert("Narudžba " + narudzbaId + " je upravo " + porukaUspjeha);
            } else {
                console.error("Greška: " + odgovor.message);
            }
        })
        .catch(error => {
            console.error("Greška: " + error);
        });
    }
    
    // Dodajemo event listener za klik na elemente s klasom .odabri-termin
    document.querySelector('.profil-prikaz-termina').addEventListener('click', function(event) {
        if (event.target.classList.contains('odabri-termin')) {
            let narudzbaId = event.target.getAttribute('data-narudzbaid');
            let korisnikId = event.target.getAttribute('data-korisnikid');
            let poruka = event.target.getAttribute('data-poruka');
            poruka += " prihvaćena.";
    
            azurirajPrikazTermina(); // Ovdje se poziva funkcija koja osvježava prikaz termina
    
            posaljiZahtjev('./includes/odobriTermin.php', narudzbaId, korisnikId, poruka, 'Zakazana!');
        }
    });
    
    // Dodajemo event listener za klik na elemente s klasom .obrisi-zahtjev-termin
    document.querySelector('.profil-prikaz-termina').addEventListener('click', function(event) {
        if (event.target.classList.contains('obrisi-zahtjev-termin')) {
            let narudzbaId = event.target.getAttribute('data-narudzbaid');
            let korisnikId = event.target.getAttribute('data-korisnikid');
            let poruka = event.target.getAttribute('data-poruka');
            poruka += " odbijena.";
    
            azurirajPrikazTermina(); // Osvježava prikaz termina
    
            posaljiZahtjev('./includes/obrisiZahtjevTermin.php', narudzbaId, korisnikId, poruka, 'Obrisana!');
        }
    });
    


    provjeraGumba(pozicijaTermina)

    terminiBtn.forEach(btn => {
        btn.addEventListener("click", () => {
            if(btn.dataset.radnja == "pre"){
                smjer = 0;
            } else if(btn.dataset.radnja == "slje"){
                smjer = 1;
            }
            pozicijaTermina = promijniPolozajPrikaza(pozicijaTermina, smjer);
            provjeraGumba(pozicijaTermina);
        });
    });
    
    function promijniPolozajPrikaza(pozicijaTermina, smjer){
        if(smjer == 0){
            pozicijaTermina -= 100;
        } else if(smjer == 1){
            pozicijaTermina += 100;
        }
        odobravanjeNarudzbe.forEach(narudzba => {
            narudzba.style.transform = `translateX(${-pozicijaTermina}%)`;
        })
        return pozicijaTermina;
    }
    
    
    function provjeraGumba(pozicijaTermina){
        if(brojTermina == 1 || brojTermina == 0){
            terminiBtn[0].classList.add("aktivnost-onemogucena");
            terminiBtn[1].classList.add("aktivnost-onemogucena");
        } else if(pozicijaTermina == 0){
            terminiBtn[0].classList.add("aktivnost-onemogucena");
            terminiBtn[1].classList.remove("aktivnost-onemogucena");
        } else if(pozicijaTermina == (brojTermina*100)-100){
            terminiBtn[1].classList.add("aktivnost-onemogucena");
            terminiBtn[0].classList.remove("aktivnost-onemogucena");
        } else{
            terminiBtn[0].classList.remove("aktivnost-onemogucena");
            terminiBtn[1].classList.remove("aktivnost-onemogucena");
        }
    }
});
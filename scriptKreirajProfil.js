window.addEventListener("DOMContentLoaded", () => {
    const btnSubmit = document.querySelector("button[value='U redu']");
    const pogreskaForme = document.querySelector(".ispis-pogreske-forme");

    // Kreiranje profila
    btnSubmit.addEventListener("click", (e) => {
        pogreskaForme.innerHTML = "";
        e.preventDefault();
        const ime = document.getElementById("ime-novi-profil");
        const prezime = document.getElementById("prezime-novi-profil");
        const email = document.getElementById("email-novi-profil");
        const loznika = document.getElementById("lozinka-novi-profil");
        const pLozinka = document.getElementById("p-lozinka-novi-profil");
        const brojTelefona = document.getElementById("broj-novi-profil");
        const ulogaId = document.querySelector("select[name='uloga-novi-profil']")
        let poruka = "";  

        if(!(ime.value && prezime.value && email.value && loznika.value && pLozinka.value && brojTelefona.value)){
            poruka += "<p>Popunite sva polja!</p>"   
        }

        if(loznika.value !== pLozinka.value){
          poruka += "<p>Lozinke se ne podudaraju!</p>"
        }
        
        if(!(email.value.includes("@"))){
            poruka += "<p>U polje za email napišite cijeli email s znakom '@'!</p>"
        }
        
        let dijeloviBroja = brojTelefona.value.split("-");
        if (dijeloviBroja.length !== 3 || dijeloviBroja[0].length !== 3 || dijeloviBroja[1].length !== 3 || dijeloviBroja[2].length !== 4) {
            poruka += "<p>Kod pisanja broj telefona upišite broj od 10 znamenaka formata: 123-456-7890!</p>";
        }
        
        if(ulogaId == ""){
            poruka += "<p>Odaberite ulogu!</p>";
        }

        if(poruka !== ""){
            pogreskaForme.innerHTML += poruka;
        } else{
            fetch(`./includes/kreirajNoviProfil.php`, {
                method: "POST",
                body: JSON.stringify({ime: ime.value, prezime: prezime.value, email:email.value, lozinka: loznika.value, brojTelefona: brojTelefona.value.replace("-", "").replace("-", ""), ulogaid: ulogaId.value})
            })
                .then((odgovor) => odgovor.json())
                .then((podaci) => {
                    console.log('Uspeh:', podaci);
                    alert(podaci.message);
                })
                .catch((greska) => consloe.error("Greška - kreiranje novog korisnika:" + greska))

            ime.value = "";
            prezime.value = "";
            email.value = "";
            loznika.value = "";
            pLozinka.value = "";
            brojTelefona.value = "";
            ulogaId.value = "";
        }

    })

    // Brisanje/izmijena profila
    const formaAkcijaObrisi = document.getElementById("forma-akcija-obrisi");
    const formaAkcijaIzmijeni = document.getElementById("forma-akcija-izmijeni");
    const inputKorisnikID = document.getElementById("korisnikid-brisi");
    const inputImeBrisi = document.getElementById("ime-obrisi");
    const inputPrezimeBrisi = document.getElementById("prezime-obrisi");
    const inputEmailBrisi = document.getElementById("email-obrisi");
    const inputBrojTeleBrisi = document.getElementById("brojTele-obrisi");
    const inputUlogaBrisi = document.getElementById("uloga-obrisi");
    const emailDatalist = document.getElementById("email-datalist-brisi");
    const brojTelefonaDatalist = document.getElementById("brojTele-datalist-brisi");
    const btnPotvrdiPodatkeKorisnik = document.querySelector(".potvrdi-unesene-podatke-obrisi");
    const btnOcistiPodatkeKorisnik = document.querySelector(".ocisti-unesene-podatke-obrisi");
    const btnObrisiKorisnika = document.querySelector(".obrisi-korisnika-btn");
    const btnIzmijeniKorisnika = document.querySelector(".izmijeni-korisnika-btn");
    const ulogaObrisiKorisnikaContainer = document.querySelector(".uloga-obrisi-korisnika");
    const ulogaLozinkaIzmijeniKorisnikaContainer = document.querySelector(".uloga-lozinka-izmijeni-korisnika");
    const checkboxKorisnikUloga = document.querySelector(".checkbox-korisnik-uloga");
    const novaLozinkaContainer = document.querySelector(".nova-lozinka-container");
    const novaLozinkaContainerInput = novaLozinkaContainer.querySelectorAll("input[type='password']");
    const checkboxKorisnikNovaLozinka = document.querySelector(".checkbox-korisnik-nova-lozinka");
    const ulogaIzmijeniProfil = document.querySelector("#uloga-izmijeni-profil");
    const izmijeniKorisnikaLozinka = document.querySelector("#izmijeni-korisnika-lozinka");
    let prazno, lozinkaKorisnika, ulogaIdKorisnika;

    inputEmailBrisi.addEventListener("keyup", () => {
        if(inputEmailBrisi.value == ""){
            emailDatalist.innerHTML = ""
        } else{
            btnPotvrdiPodatkeKorisnik.disabled = false;
            ajaxDohvatiPodatkeKorisnika(inputEmailBrisi.value, prazno, false)
        }

        if(inputEmailBrisi.value == "" && inputBrojTeleBrisi.value == ""){
            btnPotvrdiPodatkeKorisnik.disabled = true;
        }
    })
    inputBrojTeleBrisi.addEventListener("keyup", () => {
        if(inputBrojTeleBrisi.value == ""){
            brojTelefonaDatalist.innerHTML = ""
        } else{
            btnPotvrdiPodatkeKorisnik.disabled = false;
            ajaxDohvatiPodatkeKorisnika(prazno, inputBrojTeleBrisi.value, false)
        }

        if(inputEmailBrisi.value == "" && inputBrojTeleBrisi.value == ""){
            btnPotvrdiPodatkeKorisnik.disabled = true;
        }
    })

    btnPotvrdiPodatkeKorisnik.addEventListener("click", () => {
        if(inputBrojTeleBrisi.value == ""){
            ajaxDohvatiPodatkeKorisnika(inputEmailBrisi.value, prazno, true)
        } else{
            ajaxDohvatiPodatkeKorisnika(prazno, inputBrojTeleBrisi.value, true)
        }
        inputBrojTeleBrisi.disabled = true;
        inputEmailBrisi.disabled = true;
    })

    btnObrisiKorisnika.addEventListener("click", () => {
        if(confirm("Želite li trajno obrisati korisnika?")){
            fetch(`./includes/obrisiKorisnika.php`, {
                method: "POST",
                body: JSON.stringify({korisnikid: inputKorisnikID.value})
            })
                .then((odgovor) => odgovor.json())
                .then((podaci) => {
                    alert(podaci.message);
                    resetirajNaPocetnoStanje();
                })
                .catch((greska) => console.error("Greška - brisanje korisnika: " + greska));
        }
    })

    btnIzmijeniKorisnika.addEventListener("click", () => {
        if (confirm("Želite li trajno izmijeniti podatke o korisniku?")) {
            let ulogaKorisnika, novaUnesenaLozinka, porukaGreske = "";
    
            // Validacije i određivanje varijabli
            if (inputKorisnikID.dataset.korisnikSesija == 1 || inputKorisnikID.dataset.korisnikSesija == 2) {
                if (checkboxKorisnikUloga.checked && ulogaIzmijeniProfil.value) {
                    ulogaKorisnika = ulogaIzmijeniProfil.value;
                } else if (checkboxKorisnikUloga.checked && ulogaIzmijeniProfil.value == '') {
                    porukaGreske += "Unesite ulogu!\n";
                } else{
                    ulogaKorisnika = ulogaIdKorisnika;
                }
    
                if (checkboxKorisnikNovaLozinka.checked && izmijeniKorisnikaLozinka.value) {
                    novaUnesenaLozinka = izmijeniKorisnikaLozinka.value;
                } else if (checkboxKorisnikNovaLozinka.checked) {
                    porukaGreske += "Unesite lozinku!\n";
                }
    
                if (!(inputImeBrisi.value && inputPrezimeBrisi.value && inputEmailBrisi.value && inputBrojTeleBrisi.value)) {
                    porukaGreske += "Popunite sva polja!\n";
                }

                let dijeloviBroja = inputBrojTeleBrisi.value.split("-");
                if (dijeloviBroja[0].length !== 3 || dijeloviBroja[1].length !== 3 || dijeloviBroja[2].length !== 4) {
                    porukaGreske += "Kod pisanja broj telefona upišite broj od 10 znamenaka formata: 123-456-7890!";
                }
    
                if (porukaGreske) {
                    alert(porukaGreske);
                } else {
                    // Korištenje POST zahtjeva
                    fetch('./includes/izmijeniKorisnika.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            korisnikid: inputKorisnikID.value,
                            ime: inputImeBrisi.value,
                            prezime: inputPrezimeBrisi.value,
                            email: inputEmailBrisi.value,
                            brojTelefona: inputBrojTeleBrisi.value.replace("-","").replace("-",""),
                            ulogaid: ulogaKorisnika,
                            loznika: novaUnesenaLozinka
                        })
                    })
                    .then((odgovor) => odgovor.json())
                    .then((podaci) => {
                        alert(podaci.message);
                        console.log("Uspješna izmjena podataka korisnika!");
                        resetirajNaPocetnoStanje();
                    })
                    .catch((greska) => console.error("Greška - izmjena podataka korisnika: " + greska));
                }
            }
        }
    });
    

    btnOcistiPodatkeKorisnik.addEventListener("click", () => {
        resetirajNaPocetnoStanje();
    })

    function resetirajNaPocetnoStanje(){
        inputKorisnikID.value = "";
        inputImeBrisi.value = "";
        inputImeBrisi.disabled = true;
        inputPrezimeBrisi.value = "";
        inputPrezimeBrisi.disabled = true;
        inputEmailBrisi.value = "";
        inputBrojTeleBrisi.value = "";
        inputUlogaBrisi.value = "";
        izmijeniKorisnikaLozinka.value = "";

        inputBrojTeleBrisi.disabled = false;
        inputEmailBrisi.disabled = false;

        ulogaObrisiKorisnikaContainer.style.display = "block";
        ulogaLozinkaIzmijeniKorisnikaContainer.style.display = "none";
        
        btnPotvrdiPodatkeKorisnik.disabled = true;
        btnObrisiKorisnika.style.display = "none";
        btnIzmijeniKorisnika.style.display = "none";

        checkboxKorisnikUloga.checked = false
        checkboxKorisnikNovaLozinka.checked = false
        novaLozinkaContainerInput.forEach(input => {
            input.disabled = true;
        })
        ulogaIzmijeniProfil.disabled = true;

        formaAkcijaObrisi.disabled = false;
        formaAkcijaIzmijeni.disabled = false;

    }

    let hasRun;
    let rukujPodacimaBrojAJAX = (podaci, potvrda) => {
        if(!hasRun){
            if(!potvrda){
                for(let i=0; i<podaci.length; i++){
                    // Podaci iz baze se postave u datalist
                    const optionBrojTelefona = document.createElement("option");
                    optionBrojTelefona.value = podaci[i].brojTelefona;
                    brojTelefonaDatalist.appendChild(optionBrojTelefona);
                    const optionEmail = document.createElement("option");
                    optionEmail.value = podaci[i].email;
                    emailDatalist.appendChild(optionEmail);
                }
            } 
            else{
                // Ako se stisbe ba gumb "Potvrdi podatke" podaci se postave u inpute
                inputKorisnikID.value = podaci[0].korisnikId;
                inputImeBrisi.value = podaci[0].imeKorisnika;
                inputPrezimeBrisi.value = podaci[0].prezimeKorisnika;
                let brojTelePocetano = podaci[0].brojTelefona;
                let brojTelePrikazi = `${brojTelePocetano.slice(0,3)}-${brojTelePocetano.slice(3,6)}-${brojTelePocetano.slice(6,10)}`;
                inputBrojTeleBrisi.value = brojTelePrikazi;
                inputEmailBrisi.value = podaci[0].email;
                inputUlogaBrisi.value = podaci[0].imeUloga;
                ulogaIdKorisnika = podaci[0].ulogaId;
                lozinkaKorisnika = podaci[0].lozinka;
                console.log(lozinkaKorisnika)
            }
        }
        hasRun = true

        if(formaAkcijaObrisi.checked == true){
            prikaziGumbZaBrisanje();
        }

        if(formaAkcijaIzmijeni.checked == true){
            prikaziGumbZaIzmijenu();
        }
    }

    function ajaxDohvatiPodatkeKorisnika(email, broj, potvrda){
        emailDatalist.innerHTML = "";
        brojTelefonaDatalist.innerHTML = "";
        hasRun = false;
        fetch(`./includes/dohvatPodatakaKorisnikObrisiAJAX.php?broj=${broj}&email=${email}&korisnikSesija=${inputKorisnikID.dataset.korisnikSesija}`)
            .then(odgovor => odgovor.json())
            .then(podaci => rukujPodacimaBrojAJAX(podaci, potvrda))
            .catch((greska) => console.error("Greška - ispis podataka o korisniku AJAX: " + greska))
    }

    function prikaziGumbZaBrisanje(){
        if(inputKorisnikID.value){
            btnObrisiKorisnika.style.display = "inline-block";
            formaAkcijaObrisi.disabled = true;
            formaAkcijaIzmijeni.disabled = true;

        }
    }

    function prikaziGumbZaIzmijenu(){
        if(inputKorisnikID.value){
            btnIzmijeniKorisnika.style.display = "inline-block";
            inputImeBrisi.disabled = false;
            inputPrezimeBrisi.disabled = false;
            inputEmailBrisi.disabled = false;
            inputBrojTeleBrisi.disabled = false;
            ulogaObrisiKorisnikaContainer.style.display = "none";
            ulogaLozinkaIzmijeniKorisnikaContainer.style.display = "block";
            if(inputKorisnikID.dataset.korisnikSesija == 1){
                ulogaIzmijeniProfil.value = ulogaIdKorisnika;
            }
            formaAkcijaObrisi.disabled = true;
            formaAkcijaIzmijeni.disabled = true;
        }
    }

    checkboxKorisnikUloga.addEventListener("click", () => {
        if(checkboxKorisnikUloga.checked){
            ulogaIzmijeniProfil.disabled = false;
        }else{
            ulogaIzmijeniProfil.disabled = true;
        }
    })

    checkboxKorisnikNovaLozinka.addEventListener("click", () => {
        if(checkboxKorisnikNovaLozinka.checked){
            novaLozinkaContainerInput.forEach(input => {
                input.disabled = false;
            })
        }else{
            novaLozinkaContainerInput.forEach(input => {
                input.disabled = true;
            })
        }
    })

})
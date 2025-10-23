window.addEventListener("DOMContentLoaded", () => {
    // Neradno
    const radioBtnsNeradno = document.querySelectorAll(".neradno-radio-btns");
    const neradnoDatum = document.querySelector(".neradno-datum-container");
    const neradnoVrijeme = document.querySelector(".neradno-vrijeme-container");
    const neradniDanBtn = document.getElementById("neradni-dan");
    const neradniVrijemeBtn = document.getElementById("neradno-vrijeme");
    const neradnoPotvrdi = document.querySelector(".neradno-potvrdi");
    const neradniDanInput = document.getElementById("neradni-dan-input");
    const neradnoOpis = document.getElementById("neradno-opis");
    const neradnoVrijemePocetak = document.querySelector(".neradno-vrijeme-pocetak");
    const neradnoVrijemeZavrsetak = document.querySelector(".neradno-vrijeme-zavrsetak");
    let provjeraIspunjenihPodataka, neradnoPodaciZaPrijenos, datum;
    // Nova usluga
    const novaUslugaBtn = document.querySelector(".nova-usluga-potvrdi");
    const novaUslugaIme = document.getElementById("ime-nove-usluge");
    const novaUslugaTrajanje = document.getElementById("trajanje-nove-usluge");
    const novaUslugaCijena = document.getElementById("cijena-nove-usluge");
    // Broj radnika po smjeni
    const brojRadnikaPrikaz = document.querySelector(".broj-radnika-smjena-dohvati");
    const novaVrijednostRadnikaInput = document.querySelector("#nova-vrijednost-broj-radnika");
    const noviBrojRadnikaBtn = document.querySelector(".novi-broj-radnika-potvrdi");
    // Vremenski interval
    const vremenskiIntervalPrikaz = document.querySelector(".vremenski-interval-dohvati");
    const novaVrijednostIntRastaInput = document.querySelector("#nova-vrijednost-intervala-rasta");
    const novaVrijednostIntervalaBtn = document.querySelector(".nova-vrijednost-int-rasta-potvrdi");


    radioBtnsNeradno.forEach(btn => {
        btn.addEventListener("change", () => {
            neradnoDatum.classList.toggle("neradno-onemoguceno");
            neradnoVrijeme.classList.toggle("neradno-onemoguceno");
        })
    })
    
    neradnoPotvrdi.addEventListener("click", (event) => {
        event.preventDefault();
        provjeraIspunjenihPodataka = false;
        datum = "";
        neradnoPodaciZaPrijenos = "";
        if(neradniDanBtn.checked == true){
            if(!(neradniDanInput.value)){
                alert("Molimo unesite datum!");
            } else{
                provjeraIspunjenihPodataka = true;
                datum = neradniDanInput.value;
            }
        } else if(neradniVrijemeBtn.checked == true){
            if(!(neradnoVrijemePocetak.value) && !(neradnoVrijemeZavrsetak.value)){
                alert("Molimo unesite početno i završno vrijeme!");
            } else if(neradnoVrijemePocetak.value >= neradnoVrijemeZavrsetak.value){
                alert("Molimo neka početno vrijeme bude prije završnoga!");
                provjeraIspunjenihPodataka = false;
            } else{
                provjeraIspunjenihPodataka = true;
                neradnoPodaciZaPrijenos = `${neradnoVrijemePocetak.value}-${neradnoVrijemeZavrsetak.value}`;
            }
        }

        if(neradnoOpis.value && provjeraIspunjenihPodataka){
            provjeraIspunjenihPodataka = true;
        } else if (!neradnoOpis.value){
            alert("Molimo unesite opis!");
            provjeraIspunjenihPodataka = false;
        }

        if(provjeraIspunjenihPodataka){
            prijanosNeradnoNaBazu(datum, neradnoPodaciZaPrijenos, neradnoOpis.value);
            resetirajInpute();
        }

    });

    function resetirajInpute(){
        neradniDanInput.value = "";
        neradnoVrijemePocetak.value = "";
        neradnoVrijemeZavrsetak.value = "";
        neradnoOpis.value = "";
    }

    novaUslugaBtn.addEventListener("click", (event) => {
        event.preventDefault();
        let poruka = "";
        if(novaUslugaIme.value == ""){
            poruka += "Molimo unesite ime usluge.\n";
        }
        if(novaUslugaTrajanje.value == ""){
            poruka += "Molimo unesite trajanje usluge.\n";
        }

        if(novaUslugaCijena.value == ""){
            poruka += "Molimo unesite cijenu usluge.\n";
        } else {
            let cijenaFloat = parseFloat(novaUslugaCijena.value);
            if(isNaN(cijenaFloat) || cijenaFloat.toFixed(2) != novaUslugaCijena.value){
                poruka += "Molimo unesite cijenu u formatu broja s dvije decimale (npr. 5.00).\n";
            }
        }

        if(poruka != ""){
            alert(poruka);
        } else {
            prijenosNovaUsluga(novaUslugaIme.value, novaUslugaTrajanje.value, novaUslugaCijena.value);
            resetirajInputeNovaUsluga();
        }
    })

    function resetirajInputeNovaUsluga(){
        novaUslugaIme.value = "";
        novaUslugaTrajanje.value = "";
        novaUslugaCijena.value = "";
    }

    function prijanosNeradnoNaBazu(datum, vrijeme, opis){
        const korisnikID = document.getElementById("korisnik-id-forma").dataset.korisnikid;
        fetch(`./includes/prijenosNeradnoNaBazu.php`, {
            method: "POST",
            body: JSON.stringify({datum: datum, vrijeme: vrijeme, opis: opis, korisnikid: korisnikID})
        })
            .then((odgovor) => odgovor.json())
            .then((podaci) => {
                alert(podaci.message);
            })
            .catch((greska) => console.error("Greška - prijenos neradnih dana/sati na bazu" + greska));
    }

    function prijenosNovaUsluga(ime, trajanje, cijena){
        fetch("./includes/prijenosNovaUsluga.php", {
            method: "POST",
            body: JSON.stringify({ime: ime, trajanje: trajanje, cijena: cijena})
        })
            .then((odgovor) => odgovor.json())
            .then((podaci) => {
                alert(podaci.message);
            })
            .catch((greska) => console.error("Greška - prijenos nove usluge: " + greska));
    }

    function rukujPodacimaPostavkama(podaci){
        for(let i=0; i<podaci.length; i++){
            if(podaci[i].opis == "brojRadnika"){
                brojRadnikaPrikaz.innerHTML = podaci[i].vrijednost;
                novaVrijednostRadnikaInput.value = podaci[i].vrijednost;
            }
            if(podaci[i].opis == "vremenskiRazmak"){
                vremenskiIntervalPrikaz.innerHTML = `${podaci[i].vrijednost}min`
                novaVrijednostIntRastaInput.value = podaci[i].vrijednost;
            }
        }
    }

    noviBrojRadnikaBtn.addEventListener("click", () => {
        if(novaVrijednostRadnikaInput.value == brojRadnikaPrikaz.innerHTML){
            alert("Ta je vrijednost već postavljena!");
        } else{
            izmijeniPostavke(novaVrijednostRadnikaInput.value, 0)
        }
    })
    novaVrijednostIntervalaBtn.addEventListener("click", () => {
        if(novaVrijednostIntRastaInput.value == parseInt(vremenskiIntervalPrikaz.innerHTML)){
            alert("Ta je vrijednost već postavljena!");
        } else{
            izmijeniPostavke(0, novaVrijednostIntRastaInput.value)
        }
    })

    fetch("./includes/dohvatiPostavke.php")
        .then((odgovor) => odgovor.json())
        .then((podaci) => rukujPodacimaPostavkama(podaci))
        .catch((greska) => console.error("Greška - dogvaćanje postavki: " + greska))
        
    function izmijeniPostavke(brojRadnika, intervalRasta){
        fetch("./includes/izmijeniPostavke.php", {
            method: "POST",
            body: JSON.stringify({brojRadnika: brojRadnika, intervalRasta: intervalRasta})
        })
            .then((odgovor) => odgovor.json())
            .then((podaci) => {
                alert(podaci.message);
            })
            .catch((greska) => console.error("Greška - dogvaćanje postavki: " + greska))
    }
    

})
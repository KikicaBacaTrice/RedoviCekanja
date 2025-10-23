window.addEventListener("DOMContentLoaded", () => {
    const gumbi = document.querySelectorAll(".btns-mjenjanje-mjeseca");
    const tjedanRaspored = document.querySelector(".tjedan-raspored");
    const odabirPosluziteljaSelect = document.querySelector("#posluzitelj-odabir-prikaz");
    const odabirPosluziteljaSelectForma = document.querySelector("#odabir-posluzitelja");
    const informacijeZakazanaNarudzbaContainer = document.querySelector(".informacije-zakazana-narudzba-container");
    const informacijeZakazanaNarudzba = document.querySelector(".informacije-zakazana-narudzba");
    const tjedanRasporedZatvori = document.querySelector(".tjedan-raspored h1");
    const izlazIzProzoraNarudzba = document.querySelector(".izlaz-iz-prozora-narudzba h1");
    const daniOdabraniTjedan = document.querySelector(".dani-odabrani-tjedan");
    const ulogaidProvjeraDohvati = document.querySelector(".ulogaid-provjera");
    const neradniDaniPrikaz = document.querySelector(".neradniDani");
    const vrijemePauza = document.querySelector(".vrijemePauza");
    const ulogaidProvjera = ulogaidProvjeraDohvati.dataset.ulogaid;
    const podaciKorisnika = ulogaidProvjeraDohvati.dataset.podacikorisnika;
    let odabirTerminaIndex, opisNeradnogDana;

    let bojaAna = "yellow";
    let bojaPero = "pink";
    let bojaAdam = "lightblue";

    const mjesecGodinaInput = document.querySelector("#mjesecGodina");
    const datumOdabraniDanInput = document.querySelector("#datumOdabraniDan");

    let formaKorisnika,
    popisUsluga, 
    potvrdiOdabirUslugeBtn, 
    ocistiIzborBtn, 
    pogreskaUnosa, 
    informacijeNarudzba, 
    informacijeTermin,
    informacijeTerminPosluzitelj, 
    potvrdiNarudzbuBtn, 
    korisnikIDInput, 
    uslugaIDInput, 
    korisnikImeInput, 
    korisnikPrezimeInput, 
    brojTelefonaInput , 
    brojTelefonaDatalist , 
    emailInput, 
    emailDatalist, 
    btnPotvrdiPodatkeKorisnik, 
    btnPonovoPostaviPodatkeKorisnik, 
    radioBtnsPostojanjeKorisnika, 
    radioBtnsPostojanjeKorisnikaDa, 
    radioBtnsPostojanjeKorisnikaNe;
    
    const daniSkracenoIspis = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"];
    const daniSkracenoIspisProvjera = ["pon", "uto", "sri", "čet", "pet", "sub", "ned"];
    const neradniDani = ["Sub", "Ned"];
    let arrayZakazanihUsluga = [];
    let datumPrvogDanaTjedna, datumZadnjegDanaTjedna;
    let dodatniNeradniDani = [];
    let pauzaVremenskoRazdoblje = [];
    let odabraniTjedanDatumi = [];
    let sviPosluziteljiPopis = [];
    let brojRadnikaSmijena;
    let pocetakRadaSati = 7; // h
    let maxMinuta = 60;
    let intervalRasta;// min
    let trenutneMinute;// min
    let krajRadnihSati = 15; // h
    // Postavljanje vremena na 7 umjesto 7:15, zato su i minute na 45
    let pocetakRadaSatiDisplay = pocetakRadaSati-1; // h
    let trenutnoVrijeme = pocetakRadaSatiDisplay;
    let brojac, pomBrojac, prazno;
    let hue, saturation, lightness;
    let ispravanUnos = false;

    function dohvatiPotrebneElementeForme(){
        formaKorisnika = document.querySelector('.forma-korisnika');
        popisUsluga = document.querySelector(".popis-usluga");
        potvrdiOdabirUslugeBtn = document.querySelector(".potvrdi-odabir-usluge");
        ocistiIzborBtn = document.querySelector(".ocisti-izbor");
        pogreskaUnosa = document.querySelector(".pogreska-unos");
        informacijeNarudzba = document.querySelector(".informacije-narudzba");
        informacijeTermin = document.querySelector(".informacije-termin");
        informacijeTerminPosluzitelj = document.querySelector(".informacije-termin-posluzitelj");
        potvrdiNarudzbuBtn = document.querySelector(".potvrdi-narudzbu");
        korisnikIDInput = document.querySelector("#korisnikID");
        uslugaIDInput = document.querySelector("#uslugaID");
        korisnikImeInput = document.querySelector("#ime");
        korisnikPrezimeInput = document.querySelector("#prezime");
        brojTelefonaInput = document.querySelector(".brojTeleInput");
        brojTelefonaDatalist = document.querySelector("#brojTele");
        emailInput = document.querySelector(".emailInput");
        emailDatalist = document.querySelector("#emailList");
        btnPotvrdiPodatkeKorisnik = document.querySelector(".potvrdiPodatkeKorisnik");
        btnPonovoPostaviPodatkeKorisnik = document.querySelector(".ponovoPostaviPodatkeKorisnik");
        radioBtnsPostojanjeKorisnika = document.querySelectorAll('input[type="radio"][name="postojiAcc"]');
        radioBtnsPostojanjeKorisnikaDa = document.querySelector('input[type="radio"][value="da"]');
        radioBtnsPostojanjeKorisnikaNe = document.querySelector('input[type="radio"][value="ne"]');
    }

    let popisUslugaNiz = []
    // const popisUslugaNiz = [{ime: "frizura1", trajanje: 15, boja: "blue"}, {ime: "frizura2", trajanje: 30, boja: "yellow"}, {ime: "frizura3", trajanje: 45, boja: "green"}, {ime: "frizura4", trajanje: 60, boja: "purple"}, {ime: "frizura5", trajanje: 90, boja: "brown"}]

    gumbi.forEach(gumb => {
        gumb.removeEventListener("click", otvaranjeTjedna);
        gumb.addEventListener("click", otvaranjeTjedna);
    });

    function rukujPodacimaPostavkama(podaci){
        for(let i=0; i<podaci.length; i++){
            if(podaci[i].opis == "brojRadnika"){
                brojRadnikaSmijena = podaci[i].vrijednost;
            }
            if(podaci[i].opis == "vremenskiRazmak"){
                intervalRasta = parseInt(podaci[i].vrijednost) // min
                trenutneMinute = maxMinuta - intervalRasta; // min
            }
        }
    }
    function dohvatiOpcePostavke(){
        fetch("./includes/dohvatiPostavke.php")
            .then((odgovor) => odgovor.json())
            .then((podaci) => rukujPodacimaPostavkama(podaci))
            .catch((greska) => console.error("Greška - dogvaćanje postavki: " + greska))
    }
    
    dohvatiOpcePostavke()

    function rukujPodacimaPosluzitelji(podaci){
        let optionSvi = document.createElement("option");
        optionSvi.value = "svi";
        optionSvi.innerHTML = "Svi";
        odabirPosluziteljaSelect.appendChild(optionSvi);
        if(ulogaidProvjera == 1 || ulogaidProvjera == 2 || ulogaidProvjera == 3){
            let optionSviForma = document.createElement("option");
            optionSviForma.value = "svi";
            optionSviForma.innerHTML = "Bilo tko";
            odabirPosluziteljaSelectForma.appendChild(optionSviForma);
        }

        for(let i=0; i<podaci.length; i++){
            let optionKorisnik = document.createElement("option");
            let optionKorisnikForma = document.createElement("option");
            optionKorisnik.value = `${podaci[i].korisnikID}`;
            optionKorisnikForma.value = `${podaci[i].korisnikID}`;
            if(podaciKorisnika.split("-")[0] == podaci[i].korisnikID){
                optionKorisnik.selected = true;
                optionKorisnikForma.selected = true;
            }
            optionKorisnik.innerHTML = `${podaci[i].ime}`;
            optionKorisnikForma.innerHTML = `${podaci[i].ime}`;
            odabirPosluziteljaSelect.appendChild(optionKorisnik);
            if(ulogaidProvjera == 1 || ulogaidProvjera == 2 || ulogaidProvjera == 3){
                odabirPosluziteljaSelectForma.appendChild(optionKorisnikForma);
            }

            let object = {
                korisnikid: podaci[i].korisnikID,
                ime: podaci[i].ime
            }
            sviPosluziteljiPopis.push(object);
        }
    }
    function radniciUSmjeni(){
        fetch("./includes/dohvatiRadnike.php")
            .then((odgovor) => odgovor.json())
            .then((podaci) => rukujPodacimaPosluzitelji(podaci))
            .catch((greska) => console.error("Greška - dogvaćanje poslužitelja: " + greska))
    }
    radniciUSmjeni();

    function postaviPosluziteljaForma(){
        let optionKorisnik = document.querySelectorAll("#odabir-posluzitelja option");
        if(ulogaidProvjera == 1 || ulogaidProvjera == 3){
            optionKorisnik.forEach(option => {
                if(option.value == "svi"){
                    option.selected = true;
                }
            })
        } else if(ulogaidProvjera == 2){
            optionKorisnik.forEach(option => {
                if(podaciKorisnika.split("-")[0] == option.value){
                    option.selected = true;
                }
            })
        }
    }

    function otvaranjeTjedna(){
        const daniContainerTjedana = document.querySelectorAll(".dani-container-tjedana");
        daniOdabraniTjedan.style.gridTemplateColumns = `repeat(${daniSkracenoIspis.length+1}, 1fr)`;

        if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2 || ulogaidProvjera == 3){
            dohvatiPotrebneElementeForme()
            if(ulogaidProvjera == 3){
                radioBtnsPostojanjeKorisnikaDa.checked = true;
                radioBtnsPostojanjeKorisnikaNe.disabled = true;
                formaKorisnika.classList.add("forma-korisnika-omoguci");
                emailInput.disabled = true;
                brojTelefonaInput.disabled = true;
                korisnikIDInput.value = podaciKorisnika.split("-")[0];
                korisnikImeInput.value = podaciKorisnika.split("-")[1];
                korisnikPrezimeInput.value = podaciKorisnika.split("-")[2];
                brojTelefonaInput.value = podaciKorisnika.split("-")[3];
                emailInput.value = podaciKorisnika.split("-")[4];
                btnPotvrdiPodatkeKorisnik.disabled = true;
                btnPonovoPostaviPodatkeKorisnik.disabled = true;
                korisnikImeInput.disabled = true;
                korisnikPrezimeInput.disabled = true;
            } else{
                radioBtnsPostojanjeKorisnikaDa.checked = false;
                radioBtnsPostojanjeKorisnikaNe.checked = true;
                radioBtnsPostojanjeKorisnika.forEach(btn => {
                    btn.addEventListener("change", () => {
                        formaKorisnika.classList.toggle("forma-korisnika-omoguci");
                    })
                })
                brojTelefonaDatalist.innerHTML = "";
                emailDatalist.innerHTML = "";
            }
        

            // AJAX - dohvaćanje podataka iz baze
            emailInput.addEventListener("keyup", () => {
                if(emailInput.value == ""){
                    emailDatalist.innerHTML = ""
                } else{
                    ajaxDohvatiPodatkeKorisnika(emailInput.value, prazno, false)
                }
            })
            brojTelefonaInput.addEventListener("keyup", () => {
                if(brojTelefonaInput.value == ""){
                    brojTelefonaDatalist.innerHTML = ""
                } else{
                    ajaxDohvatiPodatkeKorisnika(prazno, brojTelefonaInput.value, false)
                }
            })
    
            btnPotvrdiPodatkeKorisnik.addEventListener("click", () => {
                if(brojTelefonaInput.value == ""){
                    ajaxDohvatiPodatkeKorisnika(emailInput.value, prazno, true)
                } else{
                    ajaxDohvatiPodatkeKorisnika(prazno, brojTelefonaInput.value, true)
                }
                brojTelefonaInput.disabled = true;
                emailInput.disabled = true;
            })
    
            btnPonovoPostaviPodatkeKorisnik.addEventListener("click", () => {
                korisnikImeInput.value = "";
                korisnikPrezimeInput.value = "";
                brojTelefonaInput.value = "";
                emailInput.value = "";
                brojTelefonaInput.disabled = false;
                emailInput.disabled = false;
            })
            
            // Potvrđivnaje unosa i zatvaranje okvira
            
            potvrdiNarudzbuBtn.addEventListener("click", () => {
                prijenosPodatakaNaBazu();
                zatvaranjeOkvira();
            })
        }

        hue = 30;
        saturation = 100;
        lightness = 70;

        daniContainerTjedana.forEach(tjedan => {
            tjedan.addEventListener("click", () => {
                
                // Podaci o odabranome tjednu
                kalkulacijaDanaIVremena(tjedan);

                const pocetnoVrijemeAktivnost = document.querySelectorAll(".aktivnost");
                if(ulogaidProvjera != 1 && ulogaidProvjera != 2 && ulogaidProvjera != 3){
                    pocetnoVrijemeAktivnost.forEach(div => {
                        div.classList.add("aktivnost-anonimno");
                    })
                } else{
                    pocetnoVrijemeAktivnost.forEach(div => {
                        div.classList.remove("aktivnost-anonimno");
                    })
                }

                if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2 || ulogaidProvjera == 3){
                    // Ocisti odabir radio button-a
                    ocistiIzborBtn.addEventListener("click", () => {
                        ocistiIzbor()
                    })

                    // Izračun vremena i trajanje aktivnosti
                    potvrdiOdabirUslugeBtn.addEventListener("click", () => {
                        provjeraForme(pocetnoVrijemeAktivnost);
                    })
                }

                // Odabir početnog i završnog vremena aktivnosti
                pocetnoVrijemeAktivnost.forEach(div => {
                    div.classList.add("aktivnost-onemogucena-inic");
                    div.addEventListener("click", () => {
                        odabirPocetnogZavrsnogVremena(pocetnoVrijemeAktivnost, div);
                    });
                });

                 // Prikaz narudzbi prema odabranom poslužitelju
                 odabirPosluziteljaSelect.addEventListener("change", () => {
                    let zakazano = document.querySelectorAll(".zakazano-dijete");
                    zakazano.forEach(div => {
                        let divParentElementSakrij = div.parentElement;
                        
                        if(div.dataset.posluziteljid == odabirPosluziteljaSelect.value){
                            div.classList.remove("zakazno-sakrij");
                            divParentElementSakrij.classList.remove("zakazano-sakij-roditelj");
                            divParentElementSakrij.classList.add("div-zakazano-bg-color");
                            if(div.dataset.posluziteljid == 4){
                                divParentElementSakrij.style.setProperty("--bg-color-zakano", bojaAna);
                            }
                            if(div.dataset.posluziteljid == 3){
                                divParentElementSakrij.style.setProperty("--bg-color-zakano", bojaPero);
                            }
                            if(div.dataset.posluziteljid == 20){
                                divParentElementSakrij.style.setProperty("--bg-color-zakano", bojaAdam);
                            }
                        } else{
                            divParentElementSakrij.classList.remove("div-zakazano-bg-color");
                        }

                        if(odabirPosluziteljaSelect.value == "svi"){
                            let zakazanoSakrij = document.querySelectorAll(".zakazno-sakrij");
                            zakazanoSakrij.forEach(divSakrij => {
                                divSakrij.classList.remove("zakazno-sakrij");
                                let divParentElementSakrij = divSakrij.parentElement;
                                divParentElementSakrij.classList.remove("zakazano-sakij-roditelj");
                            })
                        } else if(div.dataset.posluziteljid != odabirPosluziteljaSelect.value){
                            div.classList.add("zakazno-sakrij");
                            let divParentElement = div.parentElement;
                            let divDjecaParentEl = divParentElement.children;
                            divParentElement.classList.add("zakazano-sakij-roditelj");

                            for (let i = 0; i < divDjecaParentEl.length; i++) {
                                if(divDjecaParentEl[i].dataset.posluziteljid == odabirPosluziteljaSelect.value){
                                    divParentElement.classList.remove("zakazano-sakij-roditelj");
                                }
                            }
                        }
                    })
                 })

                dohvatiZakazaneUsluge();
            })
        })
        

        // Zatvarnje ovkira - narudzba
        izlazIzProzoraNarudzba.addEventListener("click", () => {
            zatvaranjeOkviraNarudzba();
        })

        // Zatvarnje ovkira - tjedan
        tjedanRasporedZatvori.addEventListener("click", () => {
            zatvaranjeOkvira();
        })
        
    }

    otvaranjeTjedna();
    if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2 || ulogaidProvjera == 3){
        ispisUslugaForma();
    }
    
    // Forma - odabir usluga
    function prikazUslugaFn(){
        popisUslugaNiz.forEach((usluga, index) => {
            const uslugaInput = document.createElement("input");
            const uslugaLabel = document.createElement("label")
            uslugaInput.type = "radio";
            uslugaInput.name = `usluga`;
            uslugaInput.dataset.index = index;
            uslugaInput.dataset.uslugaid = usluga.uslugaId;
            uslugaInput.id = `${usluga.ime}`;
            uslugaInput.value = `${usluga.ime}`;
            uslugaInput.dataset.trajanje = usluga.trajanje;
            uslugaInput.dataset.cijena = usluga.cijena;
            uslugaLabel.htmlFor = `${usluga.ime}`;
            uslugaLabel.innerHTML = `${usluga.ime} ➡ ${usluga.trajanje}min`;
            popisUsluga.appendChild(uslugaInput);
            popisUsluga.appendChild(uslugaLabel);
            const br = document.createElement("br");
            popisUsluga.appendChild(br);
        })
    }

    function brojDanaMjesecaFn(datum){
        return new Date(datum.getFullYear(), datum.getMonth()+1, 0).toLocaleString("hr-HR", {day: "numeric"});
    }

    function kalkulacijaDanaIVremena(tjedan){
        // Prvi redak grida
        brojac = 0;
        tjedanRaspored.classList.add("tjedan-raspored-animacija");
        let datum = tjedan.dataset.datum;
        datum = new Date(datum);
        let datumPon = datum.toLocaleString("hr-HR", {day: "numeric"}).replace(".", "");
        let datumImeDana = datum.toLocaleString("hr-HR", {weekday: "short"});
        let datumIndex = parseInt(daniSkracenoIspisProvjera.indexOf(datumImeDana));
        let brojDanaMjeseca = brojDanaMjesecaFn(datum).replace(".", "");
        brojDanaMjeseca = parseInt(brojDanaMjeseca);
        let datumZadnjiDanTj = parseInt(datumPon) + daniSkracenoIspis.length - 1 - datumIndex;
        if(datumZadnjiDanTj > brojDanaMjeseca){
            datumZadnjiDanTj = brojDanaMjeseca;
        }
        let datumMjesec = datum.toLocaleString("hr-HR", {month: "short"});
        let datumGod = datum.toLocaleString("hr-HR", {year: "2-digit"});
        let datumMjesecBroj = datum.toLocaleString("hr-HR", {month: "numeric"}).replace(".", "");
        let datumGodCijela = datum.toLocaleString("hr-HR", {year: "numeric"}).replace(".", "");
        let konacnoVijeme;

        mjesecGodinaInput.value = `${datumGodCijela}-${datumMjesecBroj}-`;
        // datumOstatak =`${datumGodCijela}-${datumMjesecBroj}-`;
        datumPrvogDanaTjedna = mjesecGodinaInput.value + datumPon;
        datumZadnjegDanaTjedna = mjesecGodinaInput.value + datumZadnjiDanTj;

        // Datum odabranog tjedna
        const paragraf = document.createElement("p");
        paragraf.classList.add("datum-odabrani-tjedan");
        paragraf.innerHTML = `${datumPon}.-${datumZadnjiDanTj}. ${datumMjesec} ${datumGod}`;
        // console.log("Prvi dan tjedna: " + mjesecGodinaInput.value + datumPon + "\nZadnji dan tjedna: " + mjesecGodinaInput.value + datumZadnjiDanTj)
        daniOdabraniTjedan.appendChild(paragraf);
        pomBrojac = datumZadnjiDanTj - datumPon;
        odabraniTjedanDatumi = [];
        dohvaćanjeNeradnihDana();
        daniSkracenoIspis.forEach(dan => {
            const paragraf = document.createElement("p");
            if(pomBrojac < 6 && datumZadnjiDanTj < 8){
                // Početak mjeseca
                if(pomBrojac == 0){
                    // Ako je 1. nedjelja
                    if(brojac == 6){
                        paragraf.innerHTML = `${dan} - 1.`;
                    } else{
                        paragraf.innerHTML = `${dan}`;
                        paragraf.classList.add("neradniDan");
                        let object = {
                            danNaziv: dan,
                            opis: ""
                        }
                        dodatniNeradniDani.push(object);
                    }
                } else if(pomBrojac < 6){
                    // Krenuti od iza
                    if(brojac < pomBrojac){
                        paragraf.innerHTML = `${dan}`;
                        paragraf.classList.add("neradniDan");
                         let object = {
                            danNaziv: dan,
                            opis: ""
                        }
                        dodatniNeradniDani.push(object);
                    } else{
                        paragraf.innerHTML = `${dan} - ${parseInt(datumPon) + brojac - pomBrojac}.`;
                    }
                }
            } else if(pomBrojac < 6 && datumZadnjiDanTj > 20){
                // Kraj mjeseca
                if(parseInt(datumPon) + brojac > brojDanaMjeseca){
                    paragraf.innerHTML = `${dan}`;
                    paragraf.classList.add("neradniDan");
                     let object = {
                            danNaziv: dan,
                            opis: ""
                        }
                        dodatniNeradniDani.push(object);
                } else{
                    paragraf.innerHTML = `${dan} - ${parseInt(datumPon) + brojac}.`;
                }
            } else{
                // Sredina mjeseca
                paragraf.innerHTML = `${dan} - ${parseInt(datumPon) + brojac}.`;
            }

            if(paragraf.innerHTML.split("-")[1]){
                const object = {
                    dan: paragraf.innerHTML.split(" -")[0],
                    datum: paragraf.innerHTML.split("- ")[1].replace(".", ""),
                }
                odabraniTjedanDatumi.push(object);
            }


            daniOdabraniTjedan.appendChild(paragraf);
            brojac++;
        })

        // Popunjavanje grida satima radnog vremena - ostatak grida
        while(trenutnoVrijeme != krajRadnihSati){
            trenutneMinute += intervalRasta;
            if(trenutneMinute == 60){
                trenutnoVrijeme++;
                trenutneMinute = 0;
            } else if(trenutneMinute > 60){
                trenutnoVrijeme++;
                trenutneMinute %= 60;
            }
            const divVrijeme = document.createElement("div");
            divVrijeme.classList.add("aktivnost-radni-sati");
            if(trenutneMinute == 0){
                konacnoVijeme = `${trenutnoVrijeme}:00`;
                divVrijeme.innerHTML = konacnoVijeme;
            } else{
                konacnoVijeme = `${trenutnoVrijeme}:${trenutneMinute}`;
                divVrijeme.innerHTML = konacnoVijeme;
                divVrijeme.classList.add("aktivnost-radni-sati");
            }
            daniOdabraniTjedan.appendChild(divVrijeme);
            
            // Popunjavanje ostatka grida
            for(let i=0; i<daniSkracenoIspis.length; i++){
                const divAktivnosti = document.createElement("div");
                divAktivnosti.classList.add("aktivnost");
                divAktivnosti.dataset.vrijeme = `${konacnoVijeme}`;
                if(konacnoVijeme == `${krajRadnihSati}:00`){
                    divAktivnosti.classList.add("kraj-radnih-sati-onemoguci");
                }
                divAktivnosti.dataset.dan = `${daniSkracenoIspis[i]}`;
                daniOdabraniTjedan.appendChild(divAktivnosti);
            }
        }
    }

    // Restiraj formu
    function ocistiIzbor() {
        const radioButtons = document.querySelectorAll('input[type="radio"][name="usluga"]');
        radioButtons.forEach(radio => {
            radio.checked = false;
        });
        deselectPopunjavanjeGridaNarudzba();
        const pocetnoVrijemeAktivnost = document.querySelectorAll(".aktivnost")
        provjeraForme(pocetnoVrijemeAktivnost);
        potvrdiNarudzbuBtn.classList.remove("informacije-termin-spremno")
        informacijeNarudzba.innerHTML = "";

        postaviPosluziteljaForma();
        ispravanUnos = false;
    }

    // Algoritam traženja datuma termina
    function popunjavanjeGridaNarudzba(pocetakTermina, zavrsetakTermina, danTjedna){
        let dolje = parseFloat(pocetakTermina.replace(":", "."));
        let gore = parseFloat(zavrsetakTermina.replace(":", "."));
        let danTj = danTjedna;
        const sviDiv = document.querySelectorAll(".dani-odabrani-tjedan div");
        let porukaPogreske = "";
        let vrijemePopunjeno = false;
        let vrijednostPosluzitelja = odabirPosluziteljaSelectForma.value;
        let posluziteljiPopis = [...sviPosluziteljiPopis];
        brojRadnikaSmijena;
        sviDiv.forEach(div => {
            if(div.dataset.dan == danTj){
                let vrijemeDataset = div.dataset.vrijeme.replace(":", ".");
                vrijemeDataset = parseFloat(vrijemeDataset)
                if(vrijemeDataset >= dolje && vrijemeDataset < gore && div.classList.contains("kraj-radnih-sati-onemoguci")){
                    porukaPogreske = "Trajanje vaše narudžbe prelazi trajanje radnog vremena!";
                    vrijemePopunjeno = true;
                }
                if(vrijednostPosluzitelja == "svi"){
                    if(vrijemeDataset >= dolje && vrijemeDataset < gore){
                        if(div.classList.contains("zakazano") && div.childElementCount == brojRadnikaSmijena){
                            porukaPogreske = `Maksimalan broj termina u jednom trenutnu iznosi: ${brojRadnikaSmijena}.`;
                            vrijemePopunjeno = true;
                        } else{
                            if(div.classList.contains("zakazano")){
                                for(let i=0; i<div.children.length; i++){
                                    let zakazaniTerminPosluzitelj = div.children[i].dataset.posluziteljid;
                                    let vrijednost;
                                    let index = posluziteljiPopis.findIndex(obj => obj.korisnikid === zakazaniTerminPosluzitelj);
                                    if (index !== -1) {
                                        posluziteljiPopis.splice(index, 1);  // Uklanja 1 element na pronađenom indeksu
                                    }

                                    vrijednost = nasumicniObjekt(posluziteljiPopis);
                                    odabirPosluziteljaSelectForma.value = vrijednost.korisnikid;
                                }
                            } else{
                                let vrijednost = nasumicniObjekt(posluziteljiPopis);
                                odabirPosluziteljaSelectForma.value = vrijednost.korisnikid;
                            }
                        }
                    }
                } else{
                    if(vrijemeDataset >= dolje && vrijemeDataset < gore){
                        for(let i=0; i<div.children.length; i++){
                            if(div.classList.contains("zakazano") && div.children[i].dataset.posluziteljid == vrijednostPosluzitelja){
                                let imePosluzitelja;
                                sviPosluziteljiPopis.forEach(pos => {
                                    if(pos.korisnikid == vrijednostPosluzitelja){
                                        imePosluzitelja = pos.ime;
                                    }
                                })
                                porukaPogreske = `Poslužitelj ${imePosluzitelja} je u to vrijeme zauzet!`;
                                vrijemePopunjeno = true;
                            }
                        }
                        if(div.classList.contains("zakazano") && div.childElementCount >= brojRadnikaSmijena){
                            porukaPogreske = `Maksimalan broj termina u jednom trenutnu iznosi: ${brojRadnikaSmijena}.`;
                            vrijemePopunjeno = true;
                        }
                    }
                }
                if(vrijemeDataset >= dolje && vrijemeDataset < gore && div.classList.contains("vrijeme-pauze-onemoguci")){
                    porukaPogreske = "Trajanje vaše narudžbe prelazi u trajanje vremena pauze!";
                    vrijemePopunjeno = true;
                }
            }
        })
        if(vrijemePopunjeno || !ispravanUnos){
            ocistiIzbor()
            pogreskaUnosa.innerHTML = `${porukaPogreske}`;
            izbrisiActive()
        } else{
            sviDiv.forEach(div => {
                if(div.dataset.dan == danTj){
                    let vrijemeDataset = div.dataset.vrijeme.replace(":", ".");
                    vrijemeDataset = parseFloat(vrijemeDataset)
                    if(vrijemeDataset >= dolje && vrijemeDataset < gore){
                        div.classList.add("aktivnost-odabrana");
                        let djete = div.children;
                        for(let i=0; i<djete.length; i++){
                            djete[i].style.opacity = ".3";
                        }
                    }
                }
            })
        }
    }

    function izbrisiActive(){
        const isActive = document.querySelectorAll("aktivnost-oznacena")
        isActive.forEach(div =>{
            div.classList.remove("aktivnost-oznacena");
            
        })

        const pocetnoVrijemeAktivnost = document.querySelectorAll(".aktivnost")
        pocetnoVrijemeAktivnost.forEach(div => {
            div.classList.add("aktivnost-onemogucena-inic");
        })
    }

    function nasumicniObjekt(niz) {
        let index = Math.floor(Math.random() * niz.length);
        return niz[index];
    }

    function deselectPopunjavanjeGridaNarudzba(){
        document.querySelectorAll(".aktivnost-odabrana").forEach(div => {
            div.classList.remove("aktivnost-odabrana");
            let djete = div.children;
            for(let i=0; i<djete.length; i++){
                djete[i].style.opacity = "1";
            }
        })
    }

    function provjeraForme(pocetnoVrijemeAktivnost){
        const radioButtons = document.querySelectorAll('input[type="radio"][name="usluga"]');
        const formaIme = document.getElementById("ime").value;
        const formaPrezime = document.getElementById("prezime").value;
        
        let uslugaPrikazIme, uslugaPrikazTrajanje, uslugaPrikazCijena;

        
        if(radioBtnsPostojanjeKorisnikaDa.checked == true){
            radioButtons.forEach(btn => {
                if(btn.checked && formaIme && formaPrezime){ 
                    odabirTerminaIndex = btn.dataset.index
                    uslugaPrikazIme = btn.value;
                    uslugaPrikazTrajanje = btn.dataset.trajanje;
                    uslugaPrikazCijena = btn.dataset.cijena;
                    uslugaIDInput.value = btn.dataset.uslugaid;
                    
                    ispravanUnos = true;
                }
            })
            if(ispravanUnos){
                pocetnoVrijemeAktivnost.forEach(div => {
                    if(!neradniDani.includes(div.dataset.dan) && !provjeriJeLiDanUDodatniNeradniDani(div.dataset.dan)){
                        div.classList.remove("aktivnost-onemogucena-inic");
                    }
                    pauzaVremenskoRazdoblje.forEach(raz => {
                        let divVrijeme = parseFloat(div.dataset.vrijeme.replace(":", "."))
                        let provjera1 = divVrijeme >= parseFloat(raz.pocetno.replace(":", "."));
                        let provjera2 = divVrijeme < parseFloat(raz.zavrsno.replace(":", "."));
                        if(provjera1 && provjera2){
                            div.classList.add("vrijeme-pauze-onemoguci");
                        }
                    })

                    izbrisiPocetnoVrijeme(pocetnoVrijemeAktivnost, div);
                })
                pogreskaUnosa.innerHTML = "";
                informacijeNarudzba.innerHTML = `Ime: ${formaIme}<br />Prezime: ${formaPrezime}<br />Usluga: ${uslugaPrikazIme}<br />Trajanje: ${uslugaPrikazTrajanje}min<br />Cijena: ${uslugaPrikazCijena}€`;
            } else{
                pogreskaUnosa.innerHTML = "";
                const poruka = document.createElement("p");
                poruka.innerHTML = "Unesite ime, prezime i uslugu prije potvrđivanja forme!";
                pogreskaUnosa.appendChild(poruka)
                pocetnoVrijemeAktivnost.forEach(div => {
                    div.classList.add("aktivnost-onemogucena-inic");
                    izbrisiPocetnoVrijeme(pocetnoVrijemeAktivnost, div);
                })
            }
        }
        if(radioBtnsPostojanjeKorisnikaDa.checked == false){
            radioButtons.forEach(btn => {
                if(btn.checked){ 
                    odabirTerminaIndex = btn.dataset.index
                    uslugaPrikazIme = btn.value;
                    uslugaPrikazTrajanje = btn.dataset.trajanje;
                    uslugaPrikazCijena = btn.dataset.cijena;
                    uslugaIDInput.value = btn.dataset.uslugaid;

                    ispravanUnos = true;
                }
            })
            if(ispravanUnos){
                pocetnoVrijemeAktivnost.forEach(div => {
                    if(!neradniDani.includes(div.dataset.dan) && !provjeriJeLiDanUDodatniNeradniDani(div.dataset.dan)){
                        div.classList.remove("aktivnost-onemogucena-inic");
                    }

                    pauzaVremenskoRazdoblje.forEach(raz => {
                        let divVrijeme = parseFloat(div.dataset.vrijeme.replace(":", "."))
                        let provjera1 = divVrijeme >= parseFloat(raz.pocetno.replace(":", "."));
                        let provjera2 = divVrijeme < parseFloat(raz.zavrsno.replace(":", "."));
                        if(provjera1 && provjera2){
                            div.classList.add("vrijeme-pauze-onemoguci");
                        }
                    })

                })
                pocetnoVrijemeAktivnost.forEach(div => {
                    izbrisiPocetnoVrijeme(pocetnoVrijemeAktivnost, div);
                })
                pogreskaUnosa.innerHTML = "";
                informacijeNarudzba.innerHTML = `Ime: Anonimno<br />Prezime: Anonimno<br />Usluga: ${uslugaPrikazIme}<br />Trajanje: ${uslugaPrikazTrajanje}min<br />Cijena: ${uslugaPrikazCijena}€`;
            } else{
                pogreskaUnosa.innerHTML = "";
                const poruka = document.createElement("p");
                poruka.innerHTML = "Unesite uslugu prije potvrđivanja forme!";
                pogreskaUnosa.appendChild(poruka)
                pocetnoVrijemeAktivnost.forEach(div => {
                    div.classList.add("aktivnost-onemogucena-inic");
                    izbrisiPocetnoVrijeme(pocetnoVrijemeAktivnost, div);
                })
            }
        }
    }

    function izbrisiPocetnoVrijeme(pocetnoVrijemeAktivnost, div){
        const isActive = div.classList.contains("aktivnost-oznacena");
                            
        if (isActive) {
            div.classList.remove("aktivnost-oznacena");
            pocetnoVrijemeAktivnost.forEach(otherDiv => {
                otherDiv.classList.remove('aktivnost-onemogucena');
                deselectPopunjavanjeGridaNarudzba();
                informacijeTermin.innerHTML = "";
                informacijeTerminPosluzitelj.innerHTML = "";
            });
        }
    }

    function provjeriJeLiDanUDodatniNeradniDani(dan){
        let objektSadrziDan = dodatniNeradniDani.find(obj => obj.danNaziv === dan);
        if (objektSadrziDan) {
            opisNeradnogDana = objektSadrziDan.opis;
            return true
        } else {
            return false;
        }
    }

    function odabirPocetnogZavrsnogVremena(pocetnoVrijemeAktivnost, div){
        if(odabirTerminaIndex){
            let terminSati = parseInt(div.dataset.vrijeme.split(":")[0]);
            let terminMin = parseInt(div.dataset.vrijeme.split(":")[1]);
            let odabraniTerminTrajanje = popisUslugaNiz[odabirTerminaIndex].trajanje;
            let dohvatiPosluziteljauslugeVrijednost;
            let krajTermina;
            let pom;
            if(terminMin + odabraniTerminTrajanje < 60){
                terminMin += odabraniTerminTrajanje;
            } else{
                pom = terminMin + odabraniTerminTrajanje;
                terminMin = pom % 60;
                if(terminMin == 0){
                    terminMin = "00";
                }
                terminSati += Math.trunc(pom / 60);
            }
            krajTermina = `${terminSati}:${terminMin}`;
            potvrdiNarudzbuBtn.classList.add("informacije-termin-spremno")
            informacijeTermin.innerHTML = `<br /><b>Termin:</b><br />${div.dataset.dan}: ${div.dataset.vrijeme} - ${krajTermina}`;
            popunjavanjeGridaNarudzba(div.dataset.vrijeme, krajTermina, div.dataset.dan, pocetnoVrijemeAktivnost)

            do{
                dohvatiPosluziteljauslugeVrijednost = dohvatiPosluziteljausluge();
                if(dohvatiPosluziteljauslugeVrijednost != "Svi" && ispravanUnos){
                    const posluziteljIme = dohvatiPosluziteljauslugeVrijednost;
                    informacijeTerminPosluzitelj.innerHTML += `<b>Poslužitelj</b>:<br />${posluziteljIme}<br /><br />`;
                }
            }while(dohvatiPosluziteljauslugeVrijednost == "Svi");

            odabraniTjedanDatumi.forEach(danDatum => {
                if(danDatum.dan == div.dataset.dan){
                    datumOdabraniDanInput.value = danDatum.datum;
                }
            })
        } else{
            if(!div.classList.contains("zakazano")){
                informacijeTermin.innerHTML = `${div.dataset.dan}: ${div.dataset.vrijeme} - odaberite uslugu -> potvrdite <br> -> ponovo odaberite termin`;
            }
        }
        
        const isActive = div.classList.contains("aktivnost-oznacena");
        
        if (!isActive) {
            div.classList.add("aktivnost-oznacena");
            pocetnoVrijemeAktivnost.forEach(otherDiv => {
                if (otherDiv !== div) {
                    otherDiv.classList.add('aktivnost-onemogucena');
                }
            });
        } else {
            div.classList.remove("aktivnost-oznacena");
            pocetnoVrijemeAktivnost.forEach(otherDiv => {
                otherDiv.classList.remove('aktivnost-onemogucena');
                deselectPopunjavanjeGridaNarudzba();
                potvrdiNarudzbuBtn.classList.remove("informacije-termin-spremno")
                informacijeTermin.innerHTML = "";
                informacijeTerminPosluzitelj.innerHTML = "";
            });
        }
    }

    function dohvatiPosluziteljausluge(){
        const posluziteljSelect = document.querySelector("#odabir-posluzitelja");
        return posluziteljSelect.selectedOptions[0].text;
    }

    function zatvaranjeOkvira(){
        tjedanRaspored.classList.remove("tjedan-raspored-animacija");
        daniOdabraniTjedan.innerHTML = "";
        trenutnoVrijeme = pocetakRadaSatiDisplay;
        trenutneMinute = 45;

        if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2 || ulogaidProvjera == 3){
            const formaIme = document.getElementById("ime");
            const formaPrezime = document.getElementById("prezime");
            if(ulogaidProvjera != 3){
                emailInput.value = ""
                brojTelefonaInput.value = ""
                formaIme.value = "";
                formaPrezime.value = "";
                radioBtnsPostojanjeKorisnikaDa.checked = false;
                radioBtnsPostojanjeKorisnikaNe.checked = true;
                formaKorisnika.classList.remove("forma-korisnika-omoguci");
            }else{
                radioBtnsPostojanjeKorisnikaDa.checked = true;
                radioBtnsPostojanjeKorisnikaNe.checked = false;
            }
            
            informacijeNarudzba.innerHTML = "";
            informacijeTermin.innerHTML = "";
            informacijeTerminPosluzitelj.innerHTML = "";
            pogreskaUnosa.innerHTML = "";
            
            ocistiIzbor();
        }
        neradniDaniPrikaz.innerHTML = "";
        vrijemePauza.innerHTML = "";

        pauzaVremenskoRazdoblje = [];
        dodatniNeradniDani = [];
        arrayZakazanihUsluga = [];
        
        ispravanUnos = false;

        postaviPosluziteljaForma();
    }

    function informacijeOZakazanojUsluzi(div){
        informacijeZakazanaNarudzba.innerHTML = "";
        const narudzbaID = div.dataset.narudzbaid;
        let ispis = "";
        let dan, mjesec, godina, posluziteljIme;
        arrayZakazanihUsluga.forEach(obj => {
            if (obj.narudzbaID === narudzbaID) {
                ispis += "<h3>Podaci o korisniku: </h3>";
                ispis += `<p><b>Ime i prezime korisnika</b>: ${obj.imeKorisnika} ${obj.prezimeKorisnika}</p>`;
                ispis += `<p><b>Email korisnika</b>: ${obj.email == null ? "Nema informacija o tom podatku" : obj.email}</p>`;
                ispis += `<p><b>Broj telefona korisnika</b>: ${obj.brojTelefona  == null ? "Nema informacija o tom podatku" : obj.brojTelefona}</p>`;
                ispis += "<br>";
                ispis += "<h3>Podaci o narudžbi: </h3>";
                ispis += `<p><b>Vrsta usluge</b>: ${obj.imeUsluge}</p>`;
                ispis += `<p><b>Trajanje usluge</b>: ${obj.trajanje}min</p>`;
                ispis += `<p><b>Cijena usluge</b>: ${obj.cijena}€</p>`;
                ispis += `<p><b>Status usluge</b>: ${obj.status}</p>`;
                dan = obj.datum.split("-")[2];
                mjesec = obj.datum.split("-")[1];
                godina = obj.datum.split("-")[0];
                ispis += `<p><b>Datum</b>: ${dan}.${mjesec}.${godina}</p>`;
                ispis += `<p><b>Početak</b>: ${obj.pocetak}h</p>`;
                ispis += `<p><b>Završetak</b>: ${obj.zavrsetak}h</p>`;
                sviPosluziteljiPopis.forEach(pos => {
                    if (pos.korisnikid === obj.posluziteljID) {
                        posluziteljIme = pos.ime;
                    }
                })
                if(posluziteljIme){
                    ispis += `<p><b>Poslužitelj</b>: ${posluziteljIme}</p><br />`;
                }
                let porukaPrihati = `Vaša usluga ${obj.imeUsluge} s početkom u ${obj.pocetak} ${dan}.${mjesec}.${godina} je izbrisana!`;
                if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2){
                    let trenutiUlogiraniKorisnik =  podaciKorisnika.split("-")[0];
                    let korisnikPodaci = `${trenutiUlogiraniKorisnik}-${obj.korisnikaID}`;
                    // console.log(`korisnikPodaci: ${korisnikPodaci}`)
                    ispis += `<button class='obrisi-zakazanu-narudzbu' data-narudzbaid="${obj.narudzbaID}" data-poruka="${porukaPrihati}" data-korisnik="${korisnikPodaci}">Obriši narudžbu</button>`;
                }
                informacijeZakazanaNarudzba.innerHTML += ispis;
                informacijeZakazanaNarudzbaContainer.classList.add("zakazana-narudzba-aktivno");
            }
        })

        if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2){
            let obrisiZakazanuNarudzbu = document.querySelector(".obrisi-zakazanu-narudzbu");
            obrisiZakazanuNarudzbu.addEventListener("click", () => {
                let salje = `${obrisiZakazanuNarudzbu.dataset.korisnik.split("-")[0]}`;
                let prima = `${obrisiZakazanuNarudzbu.dataset.korisnik.split("-")[1]}`;
                obrisiZakazanuNarudzbuFn(obrisiZakazanuNarudzbu.dataset.narudzbaid, obrisiZakazanuNarudzbu.dataset.poruka, salje, prima);
                zatvaranjeOkviraNarudzba();
                zatvaranjeOkvira();
            })
        }
    }

    function obrisiZakazanuNarudzbuFn(narudzbaID, poruka, salje, prima){
        fetch(`./includes/obrisiZakazanuNarudzbu.php`, {
            method: "POST",
            body: JSON.stringify({narudzbaid: narudzbaID, poruka: poruka, salje: salje, prima: prima})
        })
            .then((odgovor) => odgovor.json())
            .then((podaci) => {
                console.log('Uspeh:', podaci);
                alert(podaci.message)
            })
            .catch((greska) => console.error("Greška - brisanje zakazanih usluga: " + greska));
        }
        
        function zatvaranjeOkviraNarudzba(){
            informacijeZakazanaNarudzba.innerHTML = "";
            informacijeZakazanaNarudzbaContainer.classList.remove("zakazana-narudzba-aktivno");
        }
        
        function informacijeOUsluziCekanje(div){
            informacijeZakazanaNarudzba.innerHTML = "";
            const narudzbaID = div.dataset.narudzbaid;
            let ispis = "";
            let dan, mjesec, godina, posluziteljIme;
            arrayZakazanihUsluga.forEach(obj => {
            if (obj.narudzbaID === narudzbaID) {
                ispis += "<h3>Podaci o korisniku: </h3>";
                ispis += `<p><b>Ime i prezime korisnika</b>: ${obj.imeKorisnika} ${obj.prezimeKorisnika}</p>`;
                ispis += `<p><b>Email korisnika</b>: ${obj.email == null ? "Nema informacija o tom podatku" : obj.email}</p>`;
                ispis += `<p><b>Broj telefona korisnika</b>: ${obj.brojTelefona  == null ? "Nema informacija o tom podatku" : obj.brojTelefona}</p>`;
                ispis += "<br>";
                ispis += "<h3>Podaci o narudžbi: </h3>";
                ispis += `<p><b>Vrsta usluge</b>: ${obj.imeUsluge}</p>`;
                ispis += `<p><b>Trajanje usluge</b>: ${obj.trajanje}min</p>`;
                ispis += `<p><b>Cijena usluge</b>: ${obj.cijena}€</p>`;
                ispis += `<p><b>Status usluge</b>: ${obj.status}</p>`;
                dan = obj.datum.split("-")[2];
                mjesec = obj.datum.split("-")[1];
                godina = obj.datum.split("-")[0];
                ispis += `<p><b>Datum</b>: ${dan}.${mjesec}.${godina}</p>`;
                ispis += `<p><b>Početak</b>: ${obj.pocetak}h</p>`;
                ispis += `<p><b>Završetak</b>: ${obj.zavrsetak}h</p>`;
                sviPosluziteljiPopis.forEach(pos => {
                    if (pos.korisnikid === obj.posluziteljID) {
                        posluziteljIme = pos.ime;
                    }
                })
                if(posluziteljIme){
                    ispis += `<p><b>Poslužitelj</b>: ${posluziteljIme}</p><br />`;
                }
                let porukaOdbij = `Vaša usluga ${obj.imeUsluge} s početkom u ${obj.pocetak} ${dan}.${mjesec}.${godina} je odbijena!`;
                let porukaOdobri = `Vaša usluga ${obj.imeUsluge} s početkom u ${obj.pocetak} ${dan}.${mjesec}.${godina} je odobrena!`;
                if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2){
                    let trenutiUlogiraniKorisnik =  podaciKorisnika.split("-")[0];
                    let korisnikPodaci = `${trenutiUlogiraniKorisnik}-${obj.korisnikaID}`;
                    // console.log(`korisnikPodaci: ${korisnikPodaci}`)
                    ispis += `<button class='odobri-narudzbu-cekanje' data-narudzbaid="${obj.narudzbaID}" data-poruka="${porukaOdobri}" data-korisnik="${korisnikPodaci}">Odobri narudžbu</button>  `;
                    ispis += `<button class='odbij-narudzbu-cekanje' data-narudzbaid="${obj.narudzbaID}" data-poruka="${porukaOdbij}" data-korisnik="${korisnikPodaci}">Odbij narudžbu</button>`;
                }
                informacijeZakazanaNarudzba.innerHTML += ispis;
                informacijeZakazanaNarudzbaContainer.classList.add("zakazana-narudzba-aktivno");
            }
        })

        if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2){
            let odobriNarudzbaCekanje = document.querySelector(".odobri-narudzbu-cekanje");
            let odbijNarudzbaCekanje = document.querySelector(".odbij-narudzbu-cekanje");
            let salje, prima;
            odobriNarudzbaCekanje.addEventListener("click", () => {
                salje = `${odobriNarudzbaCekanje.dataset.korisnik.split("-")[0]}`;
                prima = `${odobriNarudzbaCekanje.dataset.korisnik.split("-")[1]}`;
                odobriZakazanuNarudzbuFn(odobriNarudzbaCekanje.dataset.narudzbaid, odobriNarudzbaCekanje.dataset.poruka, salje, prima);
                zatvaranjeOkviraNarudzba();
                zatvaranjeOkvira();
            })
            odbijNarudzbaCekanje.addEventListener("click", () => {
                salje = `${odbijNarudzbaCekanje.dataset.korisnik.split("-")[0]}`;
                prima = `${odbijNarudzbaCekanje.dataset.korisnik.split("-")[1]}`;
                odbijZakazanuNarudzbuFn(odbijNarudzbaCekanje.dataset.narudzbaid, odbijNarudzbaCekanje.dataset.poruka, salje, prima);
                zatvaranjeOkviraNarudzba();
                zatvaranjeOkvira();
            })
        }
    }

    function odobriZakazanuNarudzbuFn(narudzbaID, poruka, salje, prima){
        fetch("./includes/odobriTermin.php", {
            method: "POST",
            body: JSON.stringify({narudzbaid: narudzbaID, korisnikId: prima, poruka: poruka, ulogiraniKorisnik: salje})
        })
            .then((odgovor) => odgovor.json())
            .then((podaci) => {
                console.log(podaci.message)
                alert(podaci.message)
            })
            .catch((greska) => console.error("Greška - odobravanje termina na cekanju: " + greska))
    }
    function odbijZakazanuNarudzbuFn(narudzbaID, poruka, salje, prima){
        console.log("odobri: id: " + narudzbaID + "\nporuka: " + poruka + "\nsalje: " + salje + "\nprima: " + prima)
        fetch("./includes/obrisiZahtjevTermin.php", {
            method: "POST",
            body: JSON.stringify({narudzbaid: narudzbaID, korisnikId: prima, poruka: poruka, ulogiraniKorisnik: salje})
        })
            .then((odgovor) => odgovor.json())
            .then((podaci) => {
                console.log(podaci.message)
                alert(podaci.message)
            })
            .catch((greska) => console.error("Greška - odbijanje termina na cekanju: " + greska))
    }
    
    // AJAX - dohvaćanje iz baze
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
                korisnikIDInput.value = podaci[0].korisnikId;
                korisnikImeInput.value = podaci[0].imeKorisnika;
                korisnikPrezimeInput.value = podaci[0].prezimeKorisnika;
                brojTelefonaInput.value = podaci[0].brojTelefona;
                emailInput.value = podaci[0].email;
            }
        }
        hasRun = true
    }

    function ajaxDohvatiPodatkeKorisnika(email, broj, potvrda){
        emailDatalist.innerHTML = "";
        brojTelefonaDatalist.innerHTML = "";
        hasRun = false;
        fetch(`./includes/dohvatPodatakaKorisnikAJAX.php?broj=${broj}&email=${email}`)
            .then(odgovor => odgovor.json())
            .then(podaci => rukujPodacimaBrojAJAX(podaci, potvrda))
            .catch((greska) => console.log("Greška - ispis podataka o korisniku AJAX: " + greska))
    }

    let rukujPodacimaUsluge = (podaci) => {
        for(let i = 0; i<podaci.length; i++){
            let usluga = {
                uslugaId : podaci[i].uslugaId,
                ime : podaci[i].imeUsluge,
                trajanje : parseInt(podaci[i].trajanje),
                cijena : podaci[i].cijena
            }
            
            popisUslugaNiz.push(usluga);
        }
        prikazUslugaFn();
    }

    function ispisUslugaForma(){
        fetch("./includes/dohvatPodatakaUsluge.php")
            .then((odgovor) => odgovor.json())
            .then((podaci) => rukujPodacimaUsluge(podaci))
            .catch((greska) => console.error("Greška - ispis usluga: " + greska));
    }

    let prikazZakazanihUsluga = (podaci) => {
        let trenutiUlogiraniKorisnik =  podaciKorisnika.split("-")[0]; // korisnika_id ulogiranog korisnika
        let datumDan = "";
        let nazivDan = "";
        for(let i=0; i<podaci.length; i++){
            let uslugaObj = {
                narudzbaID: podaci[i].narudzbaID,
                pocetak: podaci[i].pocetak,
                zavrsetak: podaci[i].zavrsetak,
                datum: podaci[i].datum,
                status: podaci[i].status,
                imeUsluge: podaci[i].imeUsluge,
                trajanje: podaci[i].trajanje,
                cijena: podaci[i].cijena,
                imeKorisnika: podaci[i].imeKorisnika,
                prezimeKorisnika: podaci[i].prezimeKorisnika,
                brojTelefona: podaci[i].brojTelefona,
                email: podaci[i].email,
                korisnikaID: podaci[i].korisnikaID,
                posluziteljID: podaci[i].posluziteljID,
            }
            datumDan = podaci[i].datum.split("-")[2];
            if(datumDan != 10){
                datumDan.replace("0", "");
            }
            odabraniTjedanDatumi.forEach(datumi => {

                if(parseInt(datumDan) == parseInt(datumi.datum)){
                    nazivDan = datumi.dan;
                }
            })
            // let randomBoja = `rgb(${nasumičanBrojBoje(0, 200)}, ${nasumičanBrojBoje(0, 255)}, ${nasumičanBrojBoje(0, 255)})`;
            let randomBoja2 = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
            let divAktivnosti = document.querySelectorAll(`div.aktivnost[data-dan=${nazivDan}]`);
            let brojac = 0, opacityNarudzba;
            let obojaj;
            divAktivnosti.forEach(div => {
                let ulogiraniKorisnik = false;
                let danVrijeme = parseFloat(div.dataset.vrijeme.replace(":", "."));
                    if(danVrijeme >= parseFloat(podaci[i].pocetak.replace(":", ".")) && danVrijeme < parseFloat(podaci[i].zavrsetak.replace(":", "."))){
                        let postaviDiv = document.createElement("div");
                            if(podaci[i].status == "Cekanje"){
                                div.classList.add("cekanje");
                                postaviDiv.dataset.korisnikid = podaci[i].korisnikaID; 
                                postaviDiv.dataset.narudzbaid = podaci[i].narudzbaID;
                                if(ulogaidProvjera == 3){
                                    if(trenutiUlogiraniKorisnik == podaci[i].korisnikaID){
                                        obojaj = "red";
                                        opacityNarudzba = 1;
                                        ulogiraniKorisnik = true;
                                    } else{
                                        opacityNarudzba = .3;
                                    }
                                }else{
                                    opacityNarudzba = 1;
                                }
                                postaviDiv.style.opacity = opacityNarudzba;
                                div.style.opacity = opacityNarudzba;

                                if(trenutiUlogiraniKorisnik == podaci[i].korisnikaID){
                                    postaviDiv.style.backgroundColor = `hsl(0, 90%, 85%)`;
                                    if(brojac++ == 0){
                                        postaviDiv.classList.add("zakazano-korisnik");
                                    }
                                } else if(podaci[i].posluziteljID == 3){
                                    postaviDiv.style.backgroundColor = `hsl(351, 78%, 93%)`;
                                    // div.style.backgroundColor = `${bojaPero}`;
                                } else if (podaci[i].posluziteljID == 4){
                                    postaviDiv.style.backgroundColor = `hsl(60, 90%, 93%)`;
                                    // div.style.backgroundColor = `${bojaAna}`;
                                }
                                if(brojac++ == 0){
                                    if(ulogiraniKorisnik){
                                        div.style.borderTopColor = "yellow";
                                        div.style.borderTopWidth = "5px";   
                                    }else{
                                        // div.style.borderTopColor = `hsl(${hue + 180}, ${saturation}%, ${lightness<50 ? 70 : 30}%)`;
                                        // div.style.borderTopWidth = "5px";
                                        postaviDiv.classList.add("cekanje-dodaj-border-top")
                                    }
                                }
                                postaviDiv.classList.add("cekanje-dijete");
                            } else{
                                div.classList.add("zakazano");
                                postaviDiv.classList.add("zakazano-dijete");
                                postaviDiv.dataset.korisnikid = podaci[i].korisnikaID;
                                postaviDiv.dataset.narudzbaid = podaci[i].narudzbaID;
                                postaviDiv.dataset.posluziteljid = podaci[i].posluziteljID;
                                // Ako je ulogirana uloga = korisnik, onda su crevni termini njegovi, a ostali, koji nisu njegovi, su ostale boje i s manjim opacitijem
                                if(ulogaidProvjera == 3){
                                    if(trenutiUlogiraniKorisnik == podaci[i].korisnikaID && ulogaidProvjera == 3){
                                        obojaj = "red";
                                        opacityNarudzba = 1;
                                        ulogiraniKorisnik = true;

                                    } else{
                                        opacityNarudzba = .3;
                                    }
                                }else{
                                    opacityNarudzba = 1;
                                }

                                
                                if(podaci[i].posluziteljID == 3){
                                    obojaj = bojaPero;
                                } else if (podaci[i].posluziteljID == 4){
                                    obojaj = bojaAna;
                                } else if (podaci[i].posluziteljID == 20){
                                    obojaj = bojaAdam;
                                }

                                if(trenutiUlogiraniKorisnik != podaci[i].korisnikaID){
                                    if(ulogaidProvjera == 3){
                                        // div.style.opacity = "0.3";
                                        postaviDiv.style.borderColor = obojaj;
                                        postaviDiv.style.border = "0";
                                        div.style.opacity = "1";
                                    } else{
                                        div.style.opacity = opacityNarudzba;

                                    }
                                } else{
                                    obojaj = "red"
                                    div.style.opacity = opacityNarudzba;
                                }
                                
                                postaviDiv.style.backgroundColor = obojaj;
                                // postaviDiv.style.borderTopColor = obojaj;
                                // postaviDiv.style.borderBottomColor = obojaj;
                                div.style.border = "0";
                                // postaviDiv.style.outline = "0";
                                // div.style.backgroundColor = obojaj;
                                // div.style.borderColor = "transparent";
                                
                                // postaviDiv.style.backgroundColor = randomBoja2;
                                // postaviDiv.style.borderColor = randomBoja2;
                                postaviDiv.style.opacity = opacityNarudzba;
                                // div.style.opacity = opacityNarudzba;
                                if(brojac++ == 0){
                                    if(ulogiraniKorisnik){
                                        // postaviDiv.style.borderTopColor = "yellow";
                                        // postaviDiv.style.borderTopWidth = "5px";   
                                        postaviDiv.classList.add("zakazano-korisnik");   
                                    }else{
                                        // div.style.borderTopColor = `hsl(${hue + 180}, ${saturation}%, ${lightness<50 ? 70 : 30}%)`;
                                        // div.style.borderTopWidth = "5px";
                                        postaviDiv.style.border = "0";
                                        postaviDiv.classList.add("zakazano-dodaj-border-top")
                                    }
                                }
                                
                            }
                            // console.log("Zakazno:" + div.dataset.dan + "\nVrijeme: " + div.dataset.vrijeme)
                            div.appendChild(postaviDiv);
                            // let divChilder = div.children;
                            // let smjer; 
                            // if(divChilder.length >1){
                            //     for(let i=0; i<divChilder.length; i++){
                            //         if(divChilder[i].dataset.posluziteljid == 3){
                            //             smjer = "left"
                            //         } else if (divChilder[i].dataset.posluziteljid == 4){
                            //             smjer = "right";
                            //         }
                            //     }
                            //     div.style.background = `linear-gradient(to ${smjer}, ${bojaPero}, ${bojaPero} 50%, ${bojaAna} 51%, ${bojaAna} 100%)`;
                            // }
                        }
                    })
            arrayZakazanihUsluga.push(uslugaObj);

            // Mjenjanje boje
            lightness -= 2;
            if (lightness <= 30) {
                lightness = 70;
                hue += 15;

                if (hue > 330) {
                    hue = 30;
                }
            }
        }

        // Prikaz informacija o usluzi
        if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2 || ulogaidProvjera == 3){
            const zakazaneUslugeDiv = document.querySelectorAll(".zakazano-dijete");
            const cekanjeUslugeDiv = document.querySelectorAll(".cekanje-dijete");
            zakazaneUslugeDiv.forEach(divZakazno => {
                    divZakazno.addEventListener("click", () => {
                        if((divZakazno.dataset.korisnikid == podaciKorisnika.split("-")[0] && ulogaidProvjera == 3)){
                            informacijeOZakazanojUsluzi(divZakazno);
                        } else if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2){
                            informacijeOZakazanojUsluzi(divZakazno);
                        }
                })
            })
            cekanjeUslugeDiv.forEach(divCekanje => {
                    divCekanje.addEventListener("click", () => {
                        if((divCekanje.dataset.korisnikid == podaciKorisnika.split("-")[0] && ulogaidProvjera == 3)){
                            informacijeOUsluziCekanje(divCekanje);
                        } else if(ulogaidProvjera == 1 ||  ulogaidProvjera == 2){
                            informacijeOUsluziCekanje(divCekanje);
                        }
                })
            })
        }
    }
    // function nasumičanBrojBoje(min, max){
    //     return Math.round(Math.random() * (max - min) + min);
    // }

    function dohvatiZakazaneUsluge(){
        fetch(`./includes/dohvatiZakazaneAktivnosti.php?pocetniDatumTj=${datumPrvogDanaTjedna}&zavrsniDatumTj=${datumZadnjegDanaTjedna}`)
            .then((odgovor) => odgovor.json())
            .then((podaci) => prikazZakazanihUsluga(podaci))
            .catch((greska) => console.log("Greška - dohvaćanje zakazanih usluga: " + greska));
    }

    function rukujPodacimaNeradniDani(podaci){
        let object;
        for(let i=0; i<podaci.length; i++){
            if(podaci[i].datum && !(podaci[i].vrijeme)){
                odabraniTjedanDatumi.forEach(danDatum => {
                    if(danDatum.datum == podaci[i].datum.split("-")[2]){
                        object = {
                            danNaziv: danDatum.dan,
                            opis: `${podaci[i].opis}`
                        }
                        dodatniNeradniDani.push(object);
                    }
                })
            }else if(podaci[i].vrijeme){
                let object = {
                    pocetno: podaci[i].vrijeme.split("-")[0],
                    zavrsno: podaci[i].vrijeme.split("-")[1],
                }
                pauzaVremenskoRazdoblje.push(object);
            }
        }

        daniSkracenoIspis.forEach(dan => {
            const paragraf = document.createElement("p");
            if(neradniDani.includes(dan) || provjeriJeLiDanUDodatniNeradniDani(dan)){
                paragraf.classList.add("neradniDan");
                if(provjeriJeLiDanUDodatniNeradniDani(dan)){
                    neradniDaniPrikaz.innerHTML += `<p>${dan} - ${opisNeradnogDana}</p>`;
                } else{
                    neradniDaniPrikaz.innerHTML += `<p>${dan} - neradani dan</p>`;
                }
            }
        })

        pauzaVremenskoRazdoblje.forEach(raz => {
            vrijemePauza.innerHTML += `<p><b>Pauza:</b> ${raz.pocetno} - ${raz.zavrsno}</p>`;
        })
    }

    function dohvaćanjeNeradnihDana(){;
        fetch(`./includes/dohvatiNeradneDane.php?datumPrviDan=${datumPrvogDanaTjedna}&datumZadnjiDan=${datumZadnjegDanaTjedna}`)
            .then((odgovor) => odgovor.json())
            .then((podaci) => rukujPodacimaNeradniDani(podaci))
            .catch((greska) => console.error("Greška - dohvaćanje neradnih dana: " + greska));
    }

    function prijenosPodatakaNaBazu(){
            let korisnikID = korisnikIDInput.value ? korisnikIDInput.value : (korisnikIDInput.value == 1 ? 2 : 2);
            let uslugaID = uslugaIDInput.value;
            let mjesecGodina = mjesecGodinaInput.value;
            let datumDan = datumOdabraniDanInput.value;
            let datum = `${mjesecGodina}${datumDan}`;
            let vrijemeUsluge = informacijeTermin.innerHTML.split(": ")[1];
            let pocetnoVrijeme = vrijemeUsluge.split(" -")[0];
            let zavrsnoVrijeme = vrijemeUsluge.split("- ")[1];

            let statusPoslaneNarudzbe = ulogaidProvjera == 3 ? "Cekanje" : "Zakazano";
            let posluziteljID = document.querySelector("#odabir-posluzitelja").value;
    
            // console.log(`KorisnikID: ${korisnikID}\nUslugaID: ${uslugaID}\nDatum: ${datum}\nPocetno vrijeme: ${pocetnoVrijeme.toString()}\nZavrsno vrijeme: ${zavrsnoVrijeme.toString()}`)
    
            fetch(`./includes/prijenosPodatakaNaBazu.php`, {
                method: "POST",
                body: JSON.stringify({korisnikID: korisnikID, uslugaID: uslugaID, datum:datum, pocetak:pocetnoVrijeme.toString(), zavrsetak: zavrsnoVrijeme.toString(), status: statusPoslaneNarudzbe, posluziteljID: posluziteljID})
            })
            .then(odgovor => odgovor.json()) // Pretpostavljaš da će server vratiti JSON odgovor
            .then(podaci => {
                console.log('Uspeh:', podaci.message);
                alert(podaci.message)
                ispravanUnos = false;
            })
            .catch((greska) => {
                console.error('Greška:', greska);
            });
    }

})
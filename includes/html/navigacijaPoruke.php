<!-- <script src="./scriptDohvatiPoruke.js"></script> -->
<div class="navigacija-poruke-container">
    <p class='zvono-obavijesti-navigacija'>🔔</p>
    <?php
        $korisnikIDSesija = $_SESSION['korisnik_id'];
        if($_SESSION['uloga_id'] == 2){
            $korisnikIDSesija = 1;
        }
    ?>
    <div class="navigacija-obavijesti" data-korisnikid="<?php echo $korisnikIDSesija ?>"></div>
</div>

<script>
    const zvono = document.querySelector('.zvono-obavijesti-navigacija');
    const navigacijaObavijesti = document.querySelector('.navigacija-obavijesti');
    let brojac = 0, godinaDatum, mjesecDatum, danDatumVrijeme, danDatum, vrijeme, satiVrijeme, minuteSekundeVrijeme, minuteVrijeme, puniDatumVrijeme;
    zvono.addEventListener("click", () => {
        let postojiPoslano = false;
        if(brojac == 1){
            if(zvono.classList.contains("dodaj-zvono-crveno")){
                zvono.classList.remove("dodaj-zvono-crveno");
            }
            
            let container = document.querySelectorAll(".obavijest-poruka-container");
            container.forEach(porukaCon => {
                if(porukaCon.classList.contains("dodaj-nova-obavijest")){
                    postojiPoslano = true;
                }
            });
            if(postojiPoslano){
                postaviPorukaVidjena();
            }
        }
        navigacijaObavijesti.classList.toggle("navigacija-obavijesti-spusti");
        brojac++;
    });

    function rukujPodacimaPoruka(podaci, roditelj){
        let postojiStatusPoslano = false;
        let ispis = "";
        let brojacPoslanih=0, brojacVidjenih=0;

        if(podaci.length == 0){
            ispis += "<p>Nema postojećih poruka!</p>";
        }
        for(let i=0; i<podaci.length; i++){
            if(podaci[i].status == "Poslano" && brojacPoslanih == 0){
                ispis += "<p><b>Nove poruke:</b></p>";
                brojacPoslanih++;
            } else if(podaci[i].status == "Vidjeno" && brojacVidjenih == 0){
                if(brojacPoslanih > 0){
                    ispis += "<hr / style='padding: 0; margin-top: 20px; width: 100%'>";
                }
                ispis += "<p style='margin-bottom:-20px'><b>Stare poruke:</b></p>";
                brojacVidjenih++;
            }
            ispis += `<div class="obavijest-poruka-container ${podaci[i].status == "Poslano" ? "dodaj-nova-obavijest" : ""}">`;
                ispis += "<p>" + podaci[i].opis + "</p>";
                godinaDatum = podaci[i].vrijeme.split("-")[0];
                mjesecDatum = podaci[i].vrijeme.split("-")[1];
                if(mjesecDatum != 10){
                    mjesecDatum = mjesecDatum.replace("0", "");
                }
                danDatumVrijeme = podaci[i].vrijeme.split("-")[2];
                danDatum = danDatumVrijeme.split(" ")[0];
                if(danDatum != 10){
                    danDatum = danDatum.replace("0", "");
                }
                vrijeme = danDatumVrijeme.split(" ")[1];
                satiVrijeme = vrijeme.split(":")[0];
                minuteSekundeVrijeme = vrijeme.split(":")[1];
                minuteVrijeme = minuteSekundeVrijeme.split(":")[0];
                puniDatumVrijeme = `${danDatum}.${mjesecDatum}.${godinaDatum} u ${satiVrijeme}:${minuteVrijeme}`;
                ispis += "<p class='poruka-datum-vrijeme'>" + puniDatumVrijeme + "</p>";
                if(navigacijaObavijesti.dataset.korisnikid == 1){
                    ispis += "<button onclick='lokacija()'>Odobri termin</button>"
                }
            ispis += "</div>";
            if(podaci[i].status == "Poslano"){
                postojiStatusPoslano = true;
            }
        }
        roditelj.innerHTML = ispis;
        if(postojiStatusPoslano){
            zvono.classList.add("dodaj-zvono-crveno");
            brojac = 0;
        } else{
            zvono.classList.remove("dodaj-zvono-crveno");
        }
    }

    function dohvatiPoruke(){
        fetch(`./includes/dohvatiPoruke.php?korisnikid=${navigacijaObavijesti.dataset.korisnikid}`)
            .then((odgovor) => odgovor.json())
            .then((podaci) => rukujPodacimaPoruka(podaci, navigacijaObavijesti))
            .catch((greska) => console.error("Greška - dohvat poruka: " + greska));

    }
    dohvatiPoruke()
    
    // Svakih 10 min se dohvaćaju nove poruka
    setInterval(() => {
        dohvatiPoruke()
    }, 600000);

    function postaviPorukaVidjena(){
        fetch("./includes/postaviPorukaVidjena.php",
        {
            method: "POST",
            body: JSON.stringify({korisnikid: `${navigacijaObavijesti.dataset.korisnikid}`})
        })
            .then((odgovor) => odgovor.json())
            .then((podaci) => {console.log(podaci.message)
                dohvatiPoruke();
            })
            .catch((greska) => console.error("Greška - potvrđivanje viđene poruke: " + greska));
    }

    function lokacija(){
        location.href = './profil.php'
    }
</script>
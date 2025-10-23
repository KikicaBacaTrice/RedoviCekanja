window.addEventListener("DOMContentLoaded", () => {
    const daniContainer = document.getElementById("dani");
    const opceInformacije = document.getElementsByClassName("opce-informacije-datum")[0];
    const prethodniMj = document.getElementById("prethodniMjesec");
    const sljedeciMj = document.getElementById("sljedeciMjesec");

    const daniTjedan = ["nedjelja", "ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota"];
    const daniSkracenoIspis = ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"];
    let mjesecBrojac = 0;
    let brojacTjedanaContainer = 0;
    let brojacDanaDisplay = 0;
    let indexPrviDan;
    let brojDanaMjeseca;
    let tjedanContainer;

    function dohvatiVrijeme(){

        // Resetiranje za novi mjesec
        daniContainer.innerHTML = '';
        opceInformacije.innerHTML = '';
        brojacTjedanaContainer = 0;
        brojacDanaDisplay = 0;

        const datum = new Date();
        datum.setMonth(datum.getMonth() + mjesecBrojac);
        let opceInformacijeDatum = datum.toLocaleString("hr-HR", { month: "long", year: "numeric"});
        const paragrafOpceInfo = document.createElement("p");
        paragrafOpceInfo.innerHTML = opceInformacijeDatum;
        opceInformacije.appendChild(paragrafOpceInfo);

        const tjedanContainerDaniUTjednu = document.createElement("div");
        tjedanContainerDaniUTjednu.classList.add("dani-container-tjedana");
        daniContainer.appendChild(tjedanContainerDaniUTjednu);

        daniSkracenoIspis.forEach(dan => {
            const paragraf = document.createElement("p");
            const div = document.createElement("div");
            paragraf.innerHTML = dan;
            div.appendChild(paragraf);
            div.classList.add("dani-container-tjedana-nazivi")
            tjedanContainerDaniUTjednu.appendChild(div);
        })
        brojacTjedanaContainer++;

        let prviDanMjeseca = prviDanMjesecaFn(datum);
        brojDanaMjeseca = parseInt(brojDanaMjesecaFn(datum).replace(".", ""));
        indexPrviDan = parseInt(daniTjedan.indexOf(prviDanMjeseca));

        //Dani popunjivanja/padding
        let prijasnjiMjesec = prijasnjiMjesecDani(datum).replace(".", "");

        // Ako je ned(index = 0) posatavi da je to zadnji/7 dan
        if(indexPrviDan == 0){
            indexPrviDan = 7;
        }

        let opceInformacijeDatumDataSet = datum.toLocaleString("hr-HR", {year: "numeric",  month: "numeric"}).replace(/\./g, "");

        kreirajTjedanContainer(brojacTjedanaContainer, 1, opceInformacijeDatumDataSet);
        for(let i = 1; i < indexPrviDan + brojDanaMjeseca; i++){
            if(brojacDanaDisplay % 7 == 0 && brojacDanaDisplay != 0){
                brojacTjedanaContainer++;
                kreirajTjedanContainer(brojacTjedanaContainer, i - indexPrviDan + 1, opceInformacijeDatumDataSet);
            }
            const span = document.createElement("span");
            if(i < indexPrviDan){
                span.style.opacity = ".5";
                span.innerHTML = prijasnjiMjesec - indexPrviDan + i + 1;
                tjedanContainer.appendChild(span)
            } else{
                span.innerHTML = i - indexPrviDan + 1;
                tjedanContainer.appendChild(span);
            }
            brojacDanaDisplay++;
        }

        const sljedeciMjesecDaniConatiner = document.getElementsByClassName(`tjedan-dana-${brojacTjedanaContainer}`)[0];
        let brojacDodatnihDana = 1;
        while(sljedeciMjesecDaniConatiner.children.length - 7 != 0){
            const span = document.createElement("span");
            span.style.opacity = ".5";
            span.innerHTML = brojacDodatnihDana++;
            sljedeciMjesecDaniConatiner.appendChild(span);
        }
    }

    dohvatiVrijeme();

    prethodniMj.addEventListener("click", () => {
        mjesecBrojac--;
        dohvatiVrijeme();
    });

    sljedeciMj.addEventListener("click", () => {
        mjesecBrojac++;
        dohvatiVrijeme();
    });


    function kreirajTjedanContainer(brojacTjedanaContainer, dan, mjesecGodina){
        tjedanContainer = document.createElement("div");
        tjedanContainer.classList.add("dani-container-tjedana");
        tjedanContainer.classList.add(`tjedan-dana-${brojacTjedanaContainer}`);
        tjedanContainer.classList.add(`tjedan-dana-overflow`);
        let godina = mjesecGodina.split(" ")[1];
        let mjesec = mjesecGodina.split(" ")[0];
        tjedanContainer.dataset.datum = `${godina} ${mjesec} ${dan}`;
        daniContainer.appendChild(tjedanContainer)
    }

    function prviDanMjesecaFn(datum){
        return new Date(datum.getFullYear(), datum.getMonth(), 1).toLocaleString("hr-HR", {weekday: "long"});
    }
    function brojDanaMjesecaFn(datum){
        return new Date(datum.getFullYear(), datum.getMonth()+1, 0).toLocaleString("hr-HR", {day: "numeric"});
    }
    function prijasnjiMjesecDani(datum){
        return new Date(datum.getFullYear(), datum.getMonth(), 0).toLocaleString("hr-HR", {day: "numeric"});
    }
}) 
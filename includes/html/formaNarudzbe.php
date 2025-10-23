<div class="popis-usluga-container">
    <h3>Forma narudžbe</h3>
    <div class="info-korisnik">
        <p>Ima li korisnik kreirani korisniči račun?</p><br>
        <input type="radio" name="postojiAcc" value="da" id="accPostoji" >
        <label for="accPostoji">Da</label>
        <br>
        <input type="radio" name="postojiAcc" value="ne" id="accNePostoji">
        <label for="accNePostoji">Ne</label>
        <br>
        <div class="forma-korisnika">
            <input type="hidden" id="informacije-termin-poc-zavrs-vrijeme" name="informacije-termin-poc-zavrs-vrijeme">
            <input type="hidden" id="korisnikID" name="korisnikID">
            <label>Ime</label>
            <input list="imena" autocomplete="off" type="text" id="ime" name="ime">
            <br>
            <label>Prezime</label>
            <input list="prezimena" autocomplete="off" type="text" id="prezime" name="prezime">
            <br>
            <label>Broj telefona</label>
            <input list="brojTele" autocomplete="off" type="text" id="brojTeleInput" class="brojTeleInput" name="brojTele">
            <datalist id="brojTele"></datalist>
            <br>
            <label>Email</label>
            <input list="emailList" autocomplete="off" type="text" id="emailInput" class="emailInput" name="email">
            <datalist id="emailList"></datalist>
            <br>
            <button class="potvrdiPodatkeKorisnik">Potvrdi podatke</button>
            <button class="ponovoPostaviPodatkeKorisnik">Ponovo postavi</button>
            <br><br>
        </div>
    </div>
    <div class="odabir-posluzitelja-container">
        <label for="odabir-posluzitelja">Odaberite poslužitelja:</label>
        <select name="odabir-posluzitelja" id="odabir-posluzitelja"></select>
    </div>
    <br>
    <form class="popis-usluga">
        <input type="hidden" id="uslugaID" name="uslugaID">
    </form>
    <div>
        <button class="potvrdi-odabir-usluge">Potvrdi</button>
        <button class="ocisti-izbor">Očisti</button>
    </div>
    <div class="pogreska-unos"></div>
    <div class="informacije-termin-container">
        <h3>Informacije o narudžbi</h3>
        <p class="informacije-narudzba"></p>
        <p class="informacije-termin"></p>
        <p class="informacije-termin-posluzitelj"></p>
        <button class="potvrdi-narudzbu">Potvrdi</button>
    </div>
</div>
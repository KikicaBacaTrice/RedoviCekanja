<script src="scriptOdobriTermin.js"></script>
<div class="profil-prikaz-termina">
    <input type="hidden" data-ulogirani-korisnik="<?php echo $_SESSION['korisnik_id']?>">
    <?php 
        require_once "includes/database.php";
        $baza = new Baza();
        $upitZaBrojanje = "SELECT COUNT(*) AS brojTerminaNaCekanju FROM narudzba WHERE status = 'Cekanje'";
        $rezultatZaBrojanje = $baza->dohvatiDB($upitZaBrojanje);
        $redZaBrojanje = $rezultatZaBrojanje->fetch_array();
        $brojTermina = $redZaBrojanje['brojTerminaNaCekanju'];

        echo "<h2>Termini na čekanju <span>({$brojTermina})</span>:</h2>";
    ?>
    <div class="flex btns-termini-mjenjanje" style="justify-content: flex-start; gap:0;" data-broj-termina="<?php echo $brojTermina ?>">
        <p class="btn-termin-mjenjanje" data-radnja="pre">⏪</p>
        <p class="btn-termin-mjenjanje" data-radnja="slje">⏩</p>
    </div>
    <div class="profil-prikaz-termina-container">
        <?php
            
            $upit = "SELECT narudzba_id, pocetak, zavrsetak, datum, status, usluga.ime AS 'imeUsluge', trajanje, cijena, korisnik.korisnik_id AS 'korisnikID', korisnik.ime AS 'imeKorisnika', prezime, email, brojTelefona FROM `narudzba` JOIN usluga ON narudzba.usluga_id = usluga.usluga_id JOIN korisnik ON narudzba.korisnik_id = korisnik.korisnik_id WHERE status = 'Cekanje' ORDER BY datum ASC, STR_TO_DATE(pocetak, '%H:%i') ASC";

            $rezultat = $baza->dohvatiDB($upit);
            if ($rezultat->num_rows > 0){
                while($red = $rezultat->fetch_array()){
                    echo "<div class='odobravanje-narudzbe narudzba-{$red['narudzba_id']}'>";
                        echo "<h4><b>Narudžba</b>: {$red['narudzba_id']}</h4>"; 
                        $datumFormatiran = date("d.m.Y", strtotime($red['datum']));
                        echo "<p><b>Datum</b>: {$datumFormatiran}</p>"; 
                        echo "<p><b>Početak termina</b>: {$red['pocetak']}h</p>"; 
                        echo "<p><b>Završetak termina</b>: {$red['zavrsetak']}h</p>"; 
                        echo "<p><b>Status</b>: {$red['status']}</p>"; 
                        echo "<br>";
                        echo "<p><b>Podaci o usluzi:</b></p>"; 
                        echo "<p><b>Ime usluge</b>: {$red['imeUsluge']}</p>"; 
                        echo "<p><b>Trajanje</b>: {$red['trajanje']}min</p>"; 
                        echo "<p><b>Cijena</b>: {$red['cijena']}€</p>";
                        echo "<br>"; 
                        echo "<p><b>Podaci o korisniku:</b></p>"; 
                        echo "<p><b>Korisnik ID</b>: {$red['korisnikID']}</p>"; 
                        echo "<p><b>Ime</b>: {$red['imeKorisnika']}</p>"; 
                        echo "<p><b>Prezime</b>: {$red['prezime']}</p>"; 
                        echo "<p><b>Email</b>: {$red['email']}</p>"; 
                        echo "<p><b>Broj telefona</b>: {$red['brojTelefona']}</p>";
                        $porukaPrihati = "Vaša usluga {$red['imeUsluge']} s početkom u {$red['pocetak']} {$datumFormatiran} je ";
                        echo "<button class='odabri-termin' data-narudzbaid='{$red['narudzba_id']}' data-korisnikid='{$red['korisnikID']}' data-poruka='{$porukaPrihati}'>Prihvati</button>";
                        echo "<button class='obrisi-zahtjev-termin' data-narudzbaid='{$red['narudzba_id']}' data-korisnikid='{$red['korisnikID']}' data-poruka='{$porukaPrihati}'>Obriši</button>";
                    echo "</div>";
                }
            } else{
                echo "<p>Nema termina na čekanju!</p>";
            }
                ?>
    </div>
</div>
<div class="profil-prikaz-termina">
    <h2>Aktivne narudžbe:</h2>
    <div class="aktivne-narudzbe-container">
        <?php
            require_once "includes/database.php";
            $baza = new Baza();
            $upit = "SELECT narudzba_id, pocetak, zavrsetak, datum, status, usluga.ime AS 'imeUsluge', trajanje, cijena FROM narudzba JOIN usluga ON narudzba.usluga_id=usluga.usluga_id WHERE korisnik_id = " . $_SESSION['korisnik_id'] . " ORDER BY datum ASC, STR_TO_DATE(pocetak, '%H:%i') ASC";

            $rezultat = $baza->dohvatiDB($upit);
            if ($rezultat->num_rows > 0) { 
                while($red = $rezultat->fetch_array()) {
                    echo "<div class='zakazana-narudzba-div'>";
                        echo "<p><b>Broj narudžbe/Narudžba ID: </b>{$red['narudzba_id']}</p>";
                        echo "<p><b>Vrijeme početka: </b>{$red['pocetak']}h</p>";
                        echo "<p><b>Vrijeme završetka: </b>{$red['zavrsetak']}h</p>";
                        $datumFormatiran = date("d.m.Y", strtotime($red['datum']));
                        echo "<p><b>Datum: </b>{$datumFormatiran}</p>";
                        echo "<p><b>Status narudžbe: </b>{$red['status']}</p>";
                        echo "<p><b>Ime usluge: </b>{$red['imeUsluge']}</p>";
                        echo "<p><b>Trajanje: </b>{$red['trajanje']}min</p>";
                        echo "<p><b>Cijena: </b>{$red['cijena']}€</p>";
                    echo "</div>";
                }
            } else {
                echo "<p>Nemate zakazanih narudžbi!</p>";
            }
        ?>
    </div>
</div>
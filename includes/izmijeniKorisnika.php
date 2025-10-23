<?php
    header('Content-Type: application/json; charset=utf-8');

    include 'database.php';

    // Dohvati tijelo zahtjeva i dekodiraj JSON podatke
    $jsonPodaci = file_get_contents('php://input');
    $podaci = json_decode($jsonPodaci, true);

    // Provjera da li su svi potrebni podaci poslani
    if (isset($podaci['korisnikid'], $podaci['ime'], $podaci['prezime'], $podaci['email'], $podaci['brojTelefona'], $podaci['ulogaid'])) {
        $korisnik_id = intval($podaci['korisnikid']);
        $ime = htmlspecialchars($podaci['ime']);
        $prezime = htmlspecialchars($podaci['prezime']);
        $email = htmlspecialchars($podaci['email']);
        $brojTelefona = htmlspecialchars($podaci['brojTelefona']);
        $uloga_id = intval($podaci['ulogaid']);
        $lozinka = isset($podaci['loznika']) ? htmlspecialchars($podaci['loznika']) : null;

        $baza = new Baza();

        // Ako je lozinka prisutna, ažuriraj i nju
        if ($lozinka) {
            $upit = "UPDATE korisnik SET ime='$ime', prezime='$prezime', brojTelefona='$brojTelefona', email='$email', uloga_id=$uloga_id, lozinka=md5('$lozinka') WHERE korisnik_id = $korisnik_id";
        } else {
            $upit = "UPDATE korisnik SET ime='$ime', prezime='$prezime', brojTelefona='$brojTelefona', email='$email', uloga_id=$uloga_id WHERE korisnik_id = $korisnik_id";
        }

        // Izvrši SQL upit i provjeri rezultat
        $statusPrijenosa = $baza->promijeniDB($upit);

        if ($statusPrijenosa) {
            $odgovor = ['status' => 'success', 'message' => 'Uspješna izmjena podataka korisnika!'];
        } else {
            $odgovor = ['status' => 'error', 'message' => 'Došlo je do pogreške kod izmjene korisnika!'];
        }
    } else {
        $odgovor = ['status' => 'error', 'message' => 'Nisu poslani svi potrebni podaci!'];
    }

    // Vrati odgovor kao JSON
    echo json_encode($odgovor);
?>

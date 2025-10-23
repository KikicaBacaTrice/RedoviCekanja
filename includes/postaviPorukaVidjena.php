<?php
    header('Content-Type: application/json; charset=utf-8');

    include 'database.php';

    // Dohvati tijelo zahtjeva i dekodiraj JSON podatke
    $jsonPodaci = file_get_contents('php://input');
    $podaci = json_decode($jsonPodaci, true);

    // Provjera da li su svi potrebni podaci poslani
    if (isset($podaci['korisnikid'])) {
        $korisnik_id = intval($podaci['korisnikid']);

        $baza = new Baza();

        // Ako je lozinka prisutna, ažuriraj i nju
        $upit = "UPDATE poruka SET status='Vidjeno' WHERE prima = $korisnik_id";

        // Izvrši SQL upit i provjeri rezultat
        $statusPrijenosa = $baza->promijeniDB($upit);

        if ($statusPrijenosa) {
            $odgovor = ['status' => 'success', 'message' => 'Uspješna izmjena podataka o poruci!'];
        } else {
            $odgovor = ['status' => 'error', 'message' => 'Došlo je do pogreške kod izmjene podataka o poruci!'];
        }
    } else {
        $odgovor = ['status' => 'error', 'message' => 'Nisu poslani svi potrebni podaci!'];
    }

    // Vrati odgovor kao JSON
    echo json_encode($odgovor);
?>

<?php
    header('Content-Type: application/json; charset=utf-8');

    include 'database.php';

    // Dohvati tijelo zahtjeva i dekodiraj JSON podatke
    $jsonPodaci = file_get_contents('php://input');
    $podaci = json_decode($jsonPodaci, true);

    // Provjera da li su svi potrebni podaci poslani
    if (isset($podaci['brojRadnika'], $podaci['intervalRasta'])) {
        $brojRadnika = intval($podaci['brojRadnika']);
        $intervalRasta = intval($podaci['intervalRasta']);

        $baza = new Baza();

        // Ako je lozinka prisutna, ažuriraj i nju
        if ($brojRadnika != 0 ) {
            // Izmijeni broj radnika po smjeni
            $upit = "UPDATE postavke SET vrijednost='$brojRadnika' WHERE opis LIKE 'brojRadnika'";
        } else if($intervalRasta != 0){
            // Izmijeni interval rasta po smjeni
            $upit = "UPDATE postavke SET vrijednost='$intervalRasta' WHERE opis LIKE 'vremenskiRazmak'";
        }

        // Izvrši SQL upit i provjeri rezultat
        $statusPrijenosa = $baza->promijeniDB($upit);

        if ($statusPrijenosa) {
            $odgovor = ['status' => 'success', 'message' => 'Uspješna izmjena podataka o postavci!'];
        } else {
            $odgovor = ['status' => 'error', 'message' => 'Došlo je do pogreške kod izmjene o postavci!'];
        }
    } else {
        $odgovor = ['status' => 'error', 'message' => 'Nisu poslani svi potrebni podaci!'];
    }

    // Vrati odgovor kao JSON
    echo json_encode($odgovor);
?>

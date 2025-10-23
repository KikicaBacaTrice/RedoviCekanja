<?php
header('Content-type: application/json; charset=utf-8');

include 'database.php';

$jsonPodaci = file_get_contents('php://input');
$podaci = json_decode($jsonPodaci, true);

// Provera da li su svi potrebni parametri poslani
if (isset($podaci['opis'], $podaci['korisnikid']) && (isset($podaci['datum']) || isset($podaci['vrijeme']))) {
    $datum = htmlspecialchars($podaci['datum']);
    $vrijeme = htmlspecialchars($podaci['vrijeme']);
    $datum = htmlspecialchars($podaci['datum']);
    $opis = htmlspecialchars($podaci['opis']);
    $korisnik_id = htmlspecialchars($podaci['korisnikid']);

    $baza = new Baza();

    $upit = "INSERT INTO neradno(datum, vrijeme, opis, korisnik_id) VALUES ('$datum', '$vrijeme', '$opis', '$korisnik_id')";
	$statusPrijenosa = $baza->promijeniDB($upit);

        if ($statusPrijenosa) {
            $odgovor = ['status' => 'success', 'message' => 'Uspješan prijenos podataka!'];
        } else {
            $odgovor = ['status' => 'error', 'message' => 'Došlo je do pogreške kod prijenosa podataka!'];
        }
        
    } else {
        $odgovor = ['status' => 'error', 'message' => 'Nije moguće povezati se na bazu podataka.'];
    }

echo json_encode($odgovor);
?>

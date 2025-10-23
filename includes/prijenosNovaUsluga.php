<?php
header('Content-type: application/json; charset=utf-8');

include 'database.php';

$jsonPodaci = file_get_contents('php://input');
$podaci = json_decode($jsonPodaci, true);

// Provera da li su svi potrebni parametri poslani
if (isset($podaci['ime'], $podaci['trajanje'], $podaci['cijena'])) {
    $ime = htmlspecialchars($podaci['ime']);
    $trajanje = intval($podaci['trajanje']);
    $cijena = intval($podaci['cijena']);

    $baza = new Baza();

    $upit = "INSERT INTO usluga(ime, trajanje, cijena) VALUES ('$ime', $trajanje, $cijena)";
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

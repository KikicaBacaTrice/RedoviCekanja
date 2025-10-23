<?php
header('Content-type: application/json; charset=utf-8');

include 'database.php';
$jsonPodaci = file_get_contents('php://input');
$podaci = json_decode($jsonPodaci, true);

// Provera da li su svi potrebni parametri poslani
if (isset($podaci['korisnikid'])) {
    $korisnik_id = intval($podaci['korisnikid']);

    $baza = new Baza();

    $upit = "DELETE FROM `korisnik` WHERE `korisnik`.`korisnik_id` = $korisnik_id";
	$statusPrijenosa = $baza->promijeniDB($upit);

        if ($statusPrijenosa) {
            $odgovor = ['status' => 'success', 'message' => 'Uspješno brisnje korisnika!'];
        } else {
            $odgovor = ['status' => 'error', 'message' => 'Došlo je do pogreške kod brisanja korisnika!'];
        }
        
    } else {
        $odgovor = ['status' => 'error', 'message' => 'Nije moguće povezati se na bazu podataka.'];
    }

echo json_encode($odgovor);
?>
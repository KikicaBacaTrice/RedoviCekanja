<?php
header('Content-type: application/json; charset=utf-8');

include 'database.php';
$jsonPodaci = file_get_contents('php://input');
$podaci = json_decode($jsonPodaci, true);

// Provera da li su svi potrebni parametri poslani
if (isset($podaci['ime'], $podaci['prezime'], $podaci['email'], $podaci['lozinka'], $podaci['brojTelefona'], $podaci['ulogaid'])) {
    $ime = htmlspecialchars($podaci['ime']);
    $prezime = htmlspecialchars($podaci['prezime']);
    $brojTelefona = htmlspecialchars($podaci['brojTelefona']);
    $email = htmlspecialchars($podaci['email']);
    $lozinka = htmlspecialchars($podaci['lozinka']);
    $ulogaid = intval($podaci['ulogaid']);
    $baza = new Baza();

    $upit = "INSERT INTO korisnik(ime, prezime, lozinka, brojTelefona, email, uloga_id) VALUES ('$ime', '$prezime', md5('$lozinka'), '$brojTelefona', '$email', '$ulogaid')";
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

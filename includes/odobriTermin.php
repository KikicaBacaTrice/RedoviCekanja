<?php
header('Content-type: application/json; charset=utf-8');

include 'database.php';
$jsonPodaci = file_get_contents('php://input');
$podaci = json_decode($jsonPodaci, true);

// Provera da li su svi potrebni parametri poslani
if (isset($podaci['narudzbaid'])) {
    $narudzba_id = intval($podaci['narudzbaid']);
    $korisnik_id = intval($podaci['korisnikId']);
    $poruka = htmlspecialchars($podaci['poruka']);
    $ulogirani_korisnik = htmlspecialchars($podaci['ulogiraniKorisnik']);

    $baza = new Baza();

    $upit = "UPDATE narudzba SET status = 'Zakazano' WHERE narudzba_id = '$narudzba_id'";
	$statusPrijenosa = $baza->promijeniDB($upit);

    $upitPoruka = "INSERT INTO poruka(salje, prima, opis, vrijeme, status) VALUES ($ulogirani_korisnik, $korisnik_id, '$poruka', now(), 'Poslano')";
    $statusPrijenosaPoruke = $baza->promijeniDB($upitPoruka);

        if ($statusPrijenosa && $statusPrijenosaPoruke) {
            $odgovor = ['status' => 'success', 'message' => 'Uspješan prijenos podataka!'];
        } else {
            $odgovor = ['status' => 'error', 'message' => 'Došlo je do pogreške kod prijenosa podataka!'];
        }
        
    } else {
        $odgovor = ['status' => 'error', 'message' => 'Nije moguće povezati se na bazu podataka.'];
    }

echo json_encode($odgovor);
?>

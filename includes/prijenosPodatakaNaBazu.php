<?php
header('Content-type: application/json; charset=utf-8');

include 'database.php';
$jsonPodaci = file_get_contents('php://input');
$podaci = json_decode($jsonPodaci, true);

// Provera da li su svi potrebni parametri poslani
if (isset($podaci['pocetak'], $podaci['zavrsetak'], $podaci['datum'], $podaci['uslugaID'], $podaci['korisnikID'], $podaci['status'])) {
    $pocetak = htmlspecialchars($podaci['pocetak']);
    $zavrsetak = htmlspecialchars($podaci['zavrsetak']);
    $datum = htmlspecialchars($podaci['datum']);
    $statusNarudzbe = htmlspecialchars($podaci['status']);
    $usluga_id = intval($podaci['uslugaID']);
    $korisnik_id = intval($podaci['korisnikID']);
    $posluzitelj_id = intval($podaci['posluziteljID']);

    $baza = new Baza();

    $upit = "INSERT INTO narudzba(pocetak, zavrsetak, datum, status, usluga_id, korisnik_id, posluzitelj_id) VALUES ('$pocetak', '$zavrsetak', '$datum', '$statusNarudzbe', '$usluga_id',' $korisnik_id', '$posluzitelj_id')";
	$statusPrijenosa = $baza->promijeniDB($upit);

    if($statusNarudzbe == "Cekanje"){
        // prima je uvijek 1, jer se poruka šalje adminu, a primaju ju i svi moderatori
        $upitPoruka = "INSERT INTO poruka(salje, prima, opis, vrijeme, status) VALUES ($korisnik_id, 1, 'Novi upit za termin na čekanju!', now(), 'Poslano')";
        $statusPrijenosaPoruke = $baza->promijeniDB($upitPoruka);
    }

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

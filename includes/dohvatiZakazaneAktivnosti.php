<?php
	/* zaglavlje koje šaljemo klijentu -> format koji šaljemo klijentu */
	header('Content-type:application/json;charset=utf-8');
	/* Dohvati podatke iz URL-a */
	$datumPrvogDanaTjedna = $_GET['pocetniDatumTj'];
	$datumZadnjegDanaTjedna = $_GET['zavrsniDatumTj'];
	/* uključivanje datoteke s definicijom klase za rad s bazom */
	include "database.php";
	/* kreiranje objekta iz klase */
	$baza = new Baza();
	/* definicija upita */
	$upit = "SELECT narudzba_id, pocetak, zavrsetak, datum, status, posluzitelj_id, usluga.ime AS 'imeUsluge', trajanje, cijena, korisnik.ime AS 'imeKorisnika', prezime, brojTelefona, email, korisnik.korisnik_id AS 'korisnikaID' FROM narudzba JOIN usluga ON narudzba.usluga_id=usluga.usluga_id JOIN korisnik ON narudzba.korisnik_id = korisnik.korisnik_id WHERE datum BETWEEN '$datumPrvogDanaTjedna' AND '$datumZadnjegDanaTjedna' ORDER BY datum ASC, STR_TO_DATE(pocetak, '%H:%i') ASC";
	/* slanje upita bazi pomoću metode objekta $baza */
	$rezultat = $baza->dohvatiDB($upit);

	/* ugradnja dohvaćenih podataka u željeni JSON format */
	
	$myArr = [];
	while($red = $rezultat->fetch_array()){
		$myObj = new stdClass();
		$myObj->narudzbaID = $red["narudzba_id"];
		$myObj->pocetak = $red["pocetak"];
		$myObj->zavrsetak = $red["zavrsetak"];
		$myObj->datum = $red["datum"];
		$myObj->posluziteljID = $red["posluzitelj_id"];
		$myObj->status = $red["status"];
		$myObj->imeUsluge = $red["imeUsluge"];
		$myObj->trajanje = $red["trajanje"];
		$myObj->cijena = $red["cijena"];
		$myObj->imeKorisnika = $red["imeKorisnika"];
		$myObj->prezimeKorisnika = $red["prezime"];
		$myObj->brojTelefona = $red["brojTelefona"];
		$myObj->email = $red["email"];
		$myObj->korisnikaID = $red["korisnikaID"];
		array_push($myArr, $myObj);
	}
	$myJSON = json_encode($myArr);
	echo $myJSON;
?>
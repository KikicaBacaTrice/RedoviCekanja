<?php
	/* zaglavlje koje šaljemo klijentu -> format koji šaljemo klijentu */
	header('Content-type:application/json;charset=utf-8');
	/* Dohvati podatke iz URL-a */
	$broj = $_GET['broj'];
	$email = $_GET['email'];
	$korisnikSesija = $_GET['korisnikSesija'];
	/* uključivanje datoteke s definicijom klase za rad s bazom */
	include "database.php";
	/* kreiranje objekta iz klase */
	$baza = new Baza();
	/* definicija upita */
	$upit = "SELECT korisnik_id, korisnik.ime AS 'imeKorisnika', prezime, email, brojTelefona, uloga.ime AS 'imeUloga', lozinka, uloga.uloga_id AS 'ulogaId' FROM korisnik JOIN uloga ON korisnik.uloga_id = uloga.uloga_id WHERE uloga.uloga_id > $korisnikSesija AND (brojTelefona LIKE '$broj%' OR email LIKE '$email%')";
	$rezultat = $baza->dohvatiDB($upit);

	/* ugradnja dohvaćenih podataka u željeni JSON format */
	
	$myArr = [];
	while($red = $rezultat->fetch_array()){
		$myObj = new stdClass();
		$myObj->korisnikId = $red["korisnik_id"];
		$myObj->imeKorisnika = $red["imeKorisnika"];
		$myObj->prezimeKorisnika = $red["prezime"];
		$myObj->email = $red["email"];
		$myObj->brojTelefona = $red["brojTelefona"];
		$myObj->imeUloga = $red["imeUloga"];
		$myObj->lozinka = $red["lozinka"];
		$myObj->ulogaId = $red["ulogaId"];
		array_push($myArr, $myObj);
	}
	$myJSON = json_encode($myArr);
	echo $myJSON;
?>
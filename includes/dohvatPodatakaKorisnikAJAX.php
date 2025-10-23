<?php
	/* zaglavlje koje šaljemo klijentu -> format koji šaljemo klijentu */
	header('Content-type:application/json;charset=utf-8');
	/* Dohvati podatke iz URL-a */
	$broj = $_GET['broj'];
	$email = $_GET['email'];
	/* uključivanje datoteke s definicijom klase za rad s bazom */
	include "database.php";
	/* kreiranje objekta iz klase */
	$baza = new Baza();
	/* definicija upita */
	$upit = "SELECT korisnik_id, ime, prezime, email, brojTelefona FROM korisnik WHERE brojTelefona LIKE '$broj%' OR email LIKE '$email%' AND uloga_id > 2";
	$rezultat = $baza->dohvatiDB($upit);

	/* ugradnja dohvaćenih podataka u željeni JSON format */
	
	$myArr = [];
	while($red = $rezultat->fetch_array()){
		$myObj = new stdClass();
		$myObj->korisnikId = $red["korisnik_id"];
		$myObj->imeKorisnika = $red["ime"];
		$myObj->prezimeKorisnika = $red["prezime"];
		$myObj->email = $red["email"];
		$myObj->brojTelefona = $red["brojTelefona"];
		array_push($myArr, $myObj);
	}
	$myJSON = json_encode($myArr);
	echo $myJSON;
?>
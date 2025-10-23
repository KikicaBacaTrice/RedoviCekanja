<?php
	/* zaglavlje koje šaljemo klijentu -> format koji šaljemo klijentu */
	header('Content-type:application/json;charset=utf-8');
	/* Dohvati podatke iz URL-a */
	$korisnik_id = $_GET['korisnikid'];
	/* uključivanje datoteke s definicijom klase za rad s bazom */
	include "database.php";
	/* kreiranje objekta iz klase */
	$baza = new Baza();
	/* definicija upita */
	$upit = "SELECT poruka_id, opis, vrijeme, status FROM poruka WHERE prima = $korisnik_id ORDER BY vrijeme DESC";
	/* slanje upita bazi pomoću metode objekta $baza */
	$rezultat = $baza->dohvatiDB($upit);

	/* ugradnja dohvaćenih podataka u željeni JSON format */
	
	$myArr = [];
	while($red = $rezultat->fetch_array()){
		$myObj = new stdClass();
		$myObj->poruka_id = $red["poruka_id"];
		$myObj->opis = $red["opis"];
		$myObj->vrijeme = $red["vrijeme"];
		$myObj->status = $red["status"];
		
		array_push($myArr, $myObj);
	}
	$myJSON = json_encode($myArr);
	echo $myJSON;
?>
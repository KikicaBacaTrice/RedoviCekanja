<?php
	/* zaglavlje koje šaljemo klijentu -> format koji šaljemo klijentu */
	header('Content-type:application/json;charset=utf-8');
	/* Dohvati podatke iz URL-a */
	$datumPrviDan = $_GET['datumPrviDan'];
	$datumZadnjiDan = $_GET['datumZadnjiDan'];
	/* uključivanje datoteke s definicijom klase za rad s bazom */
	include "database.php";
	/* kreiranje objekta iz klase */
	$baza = new Baza();
	/* definicija upita */
	$upit = "SELECT datum, opis, vrijeme FROM `neradno` WHERE datum BETWEEN '$datumPrviDan' AND '$datumZadnjiDan' OR datum = '' AND korisnik_id = 1";
	/* slanje upita bazi pomoću metode objekta $baza */
	$rezultat = $baza->dohvatiDB($upit);

	/* ugradnja dohvaćenih podataka u željeni JSON format */
	
	$myArr = [];
	while($red = $rezultat->fetch_array()){
		$myObj = new stdClass();
		$myObj->datum = $red["datum"];
		$myObj->opis = $red["opis"];
		$myObj->vrijeme= $red["vrijeme"];
		array_push($myArr, $myObj);
	}
	$myJSON = json_encode($myArr);
	echo $myJSON;
?>
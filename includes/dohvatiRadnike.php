<?php
    header('Content-type:application/json;charset=utf-8');

    include "database.php";

    $baza = new Baza();

    $upit = "SELECT korisnik_id, ime FROM korisnik WHERE uloga_id = 2";
	$rezultat = $baza->dohvatiDB($upit);

	$myArr = [];
	while($red = $rezultat->fetch_array()){
		$myObj = new stdClass();
		$myObj->korisnikID = $red["korisnik_id"];
		$myObj->ime = $red["ime"];
		array_push($myArr, $myObj);
	}
	$myJSON = json_encode($myArr);
	echo $myJSON;
?>
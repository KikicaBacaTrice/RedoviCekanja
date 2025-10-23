<?php
    header('Content-type:application/json;charset=utf-8');

    include "database.php";

    $baza = new Baza();

    $upit = "SELECT postavka_id, opis, vrijednost FROM postavke";
	$rezultat = $baza->dohvatiDB($upit);


    
	$myArr = [];
	while($red = $rezultat->fetch_array()){
		$myObj = new stdClass();
		$myObj->postavkaId = $red["postavka_id"];
		$myObj->opis = $red["opis"];
		$myObj->vrijednost = $red["vrijednost"];
		array_push($myArr, $myObj);
	}
	$myJSON = json_encode($myArr);
	echo $myJSON;
?>
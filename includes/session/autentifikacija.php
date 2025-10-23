<?php 
function autentifikacija($email, $lozinka){
	if(is_file("../database.php")){
		require_once "../database.php";
	}
	else{
		require_once "includes/database.php";
	}

	$baza = new Baza();
	
	$upit = "SELECT korisnik_id, ime, prezime, email, brojTelefona, lozinka, uloga_id FROM korisnik WHERE email = '$email' AND lozinka = '$lozinka'";

	$rezultat = $baza->dohvatiDB($upit);

	$broj = $rezultat->num_rows;
	
	if($broj != 0){
		$red = $rezultat->fetch_array();
		$niz = array($red['korisnik_id'], $red['ime'], $red['prezime'], $red['email'], $red['brojTelefona'], $red['lozinka'], $red['uloga_id']);
		return $niz;
	}
}
?>
<script src="../../scriptDohvatiPoruke.js"></script>

<?php
	// require_once "../html/navigacijaPoruke.php";
	require_once "autentifikacija.php";

	if (!isset($_POST['email-prijava'])) {
		$_POST['email'] = "undefined"; 
	}
	if (!isset($_POST['lozinka-prijava'])) {
		$_POST['lozinka'] = "undefined"; 
	}

	$email = $_POST['email-prijava'];
	$lozinka = md5($_POST['lozinka-prijava']);

	$korisnickiPodaci = autentifikacija($email, $lozinka);

	if(!empty($korisnickiPodaci[3]) && !empty($korisnickiPodaci[5]) && $email == $korisnickiPodaci[3] && $lozinka == $korisnickiPodaci[5]){
		session_start();
		$_SESSION['korisnik_id'] = $korisnickiPodaci[0];
		$_SESSION['ime'] = $korisnickiPodaci[1];
		$_SESSION['prezime'] = $korisnickiPodaci[2];
		$_SESSION['email'] = $korisnickiPodaci[3];
		$_SESSION['brojTelefona'] = $korisnickiPodaci[4];
		$_SESSION['lozinka'] = $korisnickiPodaci[5];
		$_SESSION['uloga_id'] = $korisnickiPodaci[6];
		$_SESSION['sviPodaci'] = "$korisnickiPodaci[0]-$korisnickiPodaci[1]-$korisnickiPodaci[2]-$korisnickiPodaci[3]-$korisnickiPodaci[4]";
		$_SESSION['status'] = 1;
		// echo "<script>dohvatiPoruke()</script>";
		// header("Location: ../../scriptDohvatiPoruke.js");
		// dohvatiPoruke();
		echo "<script>location.href = '../../index.php';</script>";
	}
	else{
		/* ako prijava nije uspjela, radimo sljedeće:
			1. bacamo poruku greške
			2. vraćamo korisnika na početnu stranicu bez otvaranja korisničke sesije
		*/
		echo "<meta charset='utf-8' />";
		echo "<script>alert('Pogrešna prijava!');</script>";
		echo "<script>location.href = '../../index.php';</script>";
		exit;
	}
?>
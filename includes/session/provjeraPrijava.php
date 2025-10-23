<?php
session_start(); 

if(!isset($_SESSION['email']) || !isset($_SESSION['lozinka'])){
	echo "<script>location.href = 'index.php';</script>";
	exit;
}

require_once "includes/session/autentifikacija.php";
$korisnickiPodaci = autentifikacija($_SESSION['email'], $_SESSION['lozinka']);
if($_SESSION['email'] != $korisnickiPodaci[3] || $_SESSION['lozinka'] != $korisnickiPodaci[5]){
	echo "<script>location.href = 'index.php';</script>";
	exit;
}
?>
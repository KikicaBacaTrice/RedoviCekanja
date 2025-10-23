<?php
    require "includes/session/provjeraPrijava.php";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profil</title>
    <link rel="icon" type="image/x-icon" href="./Slike/FavIcon.png">
    <link rel="stylesheet" href="style.css">
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
</head>
<body>
    <header>
    <?php
            include "./includes/html/navigacija.php";
        ?>
    <main class="flex">
        <div class="profil-podaci-container">
            <div class="profil-podaci-korisnik">
                <h2>Podaci o korisniku:</h2>
                <?php
                    echo "<p><b>Broj korisnika/korisnik_id: </b>" . $_SESSION['korisnik_id'] . "</p>";
                    echo "<p><b>Ime: </b>" . $_SESSION['ime'] . "</p>";
                    echo "<p><b>Prezime: </b> " . $_SESSION['prezime'] . "</p>";
                    echo "<p><b>Email: </b> " . $_SESSION['email'] . "</p>";
                    echo "<p><b>Broj telefona: </b> " . $_SESSION['brojTelefona'] . "</p>";
                    if($_SESSION['uloga_id'] == 1){
                        $uloga = "Admin";
                    } else if($_SESSION['uloga_id'] == 2){
                        $uloga = "Moderator";
                    } else{
                        $uloga = "Korisnik";
                    }
                    echo "<p><b>Uloga: </b> " . $uloga . "</p>";
                ?>
            </div>
            <?php
                if($_SESSION['uloga_id'] == 3){
                    include "./includes/zakazaniTermini.php";
                } else{
                    include "./includes/terminiNaCekanju.php";
                }
            ?>
        </div>
    </main>
</body>
</html>
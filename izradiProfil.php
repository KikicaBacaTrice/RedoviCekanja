<?php
    require "includes/session/provjeraPrijava.php";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Izradi profil</title>
    <link rel="icon" type="image/x-icon" href="./Slike/FavIcon.png">
    <link rel="stylesheet" href="style.css">
    <script src="scriptKreirajProfil.js"></script>
</head>
<body>
    <header>
        <?php
            include "./includes/html/navigacija.php";
        ?>
    </header>
    <main>
        <div class="izradi-novi-profil">
            <?php  
                if($_SESSION['uloga_id'] == 1 || $_SESSION['uloga_id'] == 2){
                    include "./includes/html/izradiProfilForma.php";
                    include "./includes/html/promijeniProfilForma.php";

                } else{
                    echo "<script>location.href = './index.php';</script>";
                }
            ?>
        </div>
    </main>
</body>
</html>
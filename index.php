<?php
    session_start();
    if(!isset($_SESSION['status'])){
        $_SESSION['status'] = "undefined";
    }
    if(!isset($_SESSION['email'])){
        $_SESSION['email'] = "undefined";
    }
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Redovi</title>
    <link rel="icon" type="image/x-icon" href="./Slike/FavIcon.png">
    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>
    <script src="scriptOtvaranjeTjedna.js"></script>
</head>
<body>
    <header>
            <?php
                include "./includes/html/navigacija.php";
            ?>
    </header>
    <main>
        <div class="kalendar-container">
            <div class="ulogaid-provjera" data-ulogaid="<?php echo $_SESSION['uloga_id'] ?? 0; ?>" 
            data-podaciKorisnika = "<?php echo $_SESSION['sviPodaci'] ?? 0?>"
            ></div>
            <?php
                if($_SESSION['status'] != 1){
                    include "./includes/session/obrazacPrijava.php";
                }
            ?>
            <div class="kalendar">
                <div class="opce-informacije-container">
                    <div class="opce-informacije-datum"></div>
                    <div class="btn-mjenjanje-mjeseca">
                        <p id="prethodniMjesec" class="btns-mjenjanje-mjeseca">⏪</p>
                        <p id="sljedeciMjesec" class="btns-mjenjanje-mjeseca">⏩</p>
                    </div>
                </div>
                
                <div id="dani" class="dani"></div>
            </div>
            <div class="informacije-zakazana-narudzba-container">
                <div class="izlaz-iz-prozora-narudzba">
                    <h1>X</h1>
                </div>
                <div class="informacije-zakazana-narudzba"></div>
            </div>
            <div class="tjedan-raspored">
                <div class="izlaz-iz-prozora">
                    <div class="posluzitelj-container">
                        <p>Termini poslužitelja: </p>
                        <select name="posluzitelj-odabir" id="posluzitelj-odabir-prikaz"></select>
                    </div>
                    <h1>X</h1>
                </div>
                <div class="dani-odabrani-tjedan-container">
                    <div class="dani-odabrani-tjedan"></div>
                    <input type="hidden" id="mjesecGodina" name="mjesecGodina">
                    <input type="hidden" id="datumOdabraniDan" name="datumOdabraniDan">
                    <div class="forma-narudzba-container">
                        <h3>Podaci o radnome vremenu:</h3>
                        <div class="vrijemePauza"></div>
                        <div class="neradniDani"></div>
                        <br>
                        <?php
                            if($_SESSION['status'] == 1){
                                include "./includes/html/formaNarudzbe.php";
                            }
                        ?>
                    </div>
                </div>
            </div>
        </div>
    </main>
</body>
</html>
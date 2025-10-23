<?php
    require "includes/session/provjeraPrijava.php";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Prialgodi</title>
    <link rel="icon" type="image/x-icon" href="./Slike/FavIcon.png">
    <link rel="stylesheet" href="style.css">
    <script src="sciprtPrilagodi.js"></script>
</head>
<body>
    <header>
        <?php
                include "./includes/html/navigacija.php";
            ?>
    </header>
    <main class="main-prilagodi">
        <h1>Prilagodi</h1>
        <div class="prilagodbne-conatiner">
            <div class="neradno">
                <h2>Neradno</h2>
                <form>
                    <input type="hidden" data-korisnikid="<?php 
                        if($_SESSION['uloga_id'] == 1){
                            echo $_SESSION['korisnik_id'];
                        } else{
                            echo $_SESSION['4'];
                        }
                    ?>" id="korisnik-id-forma">
                    <p>Vrsta:</p>
                    <input type="radio" id="neradni-dan" value="neradni-dan" name="neradno-radio" class="neradno-radio-btns" checked>
                    <label for="neradni-dan">Neradni dan</label>
                    <input type="radio" id="neradno-vrijeme" value="neradno-vrijeme" name="neradno-radio" class="neradno-radio-btns">
                    <label for="neradno-vrijeme">Neradno vrijeme</label>
                    <br>
                    <br>
                    <div class="neradno-datum-container">
                        <p>Datum:</p>
                        <input type="date" id="neradni-dan-input">
                    </div>
                    <br>
                    <div class="neradno-vrijeme-container neradno-onemoguceno">
                        <p>Vrijeme:</p>
                        <input type="time" class="neradno-vrijeme-pocetak" >
                        <input type="time" class="neradno-vrijeme-zavrsetak">
                    </div>
                    <br>
                    <p>Opis:</p>
                    <textarea name="neradno-opis" id="neradno-opis" cols="30" rows="3"></textarea>
                    <br>
                    <br>
                    <button class="neradno-potvrdi">Potvrdi</button>
                </form>
            </div>
            <div>
                <h2>Nova usluga</h2>
                <form class="nova-usluga">
                    <label for="ime-nove-usluge">Ime usluge:</label>
                    <input type="text" id="ime-nove-usluge">
                    <br>
                    <label for="trajanje-nove-usluge">Trajanje usluge:</label>
                    <select name="trajanje-nove-usluge" id="trajanje-nove-usluge">
                            <option value="">Odabretire vrijeme</option>
                            <option value="15">15min</option>
                            <option value="30">30min</option>
                            <option value="45">45min</option>
                            <option value="60">1h</option>
                            <option value="75">1h 15min</option>
                            <option value="90">1h 30min</option>
                            <option value="105">1h 45min</option>
                            <option value="120">2h</option>
                    </select>
                    <br>
                    <label for="cijena-nove-usluge">Cijena usluge:</label>
                    <input type="text" id="cijena-nove-usluge" placeholder="Npr. 5.00">
                    <br>
                    <button class="nova-usluga-potvrdi">Potvrdi</button>
                </form>
            </div>
            <div>
                <h2>Broj radnika po smjeni</h2>
                <form class="broj-radnika">
                        <p>Trenutni broj radnika po smjeni: <span class="broj-radnika-smjena-dohvati"></span></p>
                        <br>
                        <label for="nova-vrijednost-broj-radnika">Unesite novu broj radnika po smjeni(min 1):</label>
                        <br>
                        <input type="number" id="nova-vrijednost-broj-radnika" min="1">
                        <br><br>
                        <button class="novi-broj-radnika-potvrdi">Potvrdi</button>
                </form>
            </div>
            <div>
                <h2>Vremenski interval</h2>
                <form class="vremenski-interval">
                        <p>Vremeneski interval grafika: <span class="vremenski-interval-dohvati"></span></p>
                        <br>
                        <label for="nova-vrijednost-intervala-rasta">Unesite novu vrijednost intervala rasta(min 10):</label>
                        <br>
                        <input type="number" id="nova-vrijednost-intervala-rasta" min="10">min
                        <br><br>
                        <button class="nova-vrijednost-int-rasta-potvrdi">Potvrdi</button>
                </form>
            </div>
        </div>
    </main>
    <script>
        document.querySelector('.neradno-vrijeme-pocetak').addEventListener('change', function(e) {
            let vrijeme = e.target.value;
            let [sati, minute] = vrijeme.split(':').map(Number);

            if (minute % 15 !== 0) {
                minute = Math.round(minute / 15) * 15;
                if (minute === 60) {
                    minute = 0;
                    sati = (sati + 1) % 24;
                }
                e.target.value = `${sati.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            }
        });
        document.querySelector('.neradno-vrijeme-zavrsetak').addEventListener('change', function(e) {
            let vrijeme = e.target.value;
            let [sati, minute] = vrijeme.split(':').map(Number);

            if (minute % 15 !== 0) {
                minute = Math.round(minute / 15) * 15;
                if (minute === 60) {
                    minute = 0;
                    sati = (sati + 1) % 24;
                }
                e.target.value = `${sati.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            }
        });
    </script>
</body>
</html>
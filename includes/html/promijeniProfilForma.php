<div class="obrisi-korisnika-forma">
    <h2>Obriši/Izmijeni korisnika</h2>
    <input type="radio" id="forma-akcija-obrisi" name="forma-akcija" value="obrisi" checked>
    <label for="forma-akcija-obrisi">Obriši</label>
    <input type="radio" id="forma-akcija-izmijeni" name="forma-akcija" value="izmijeni">
    <label for="forma-akcija-izmijeni">Izmijeni</label>
    <br>
    <br>
    <input type="hidden" id="korisnikid-brisi" data-korisnik-sesija="<?php echo $_SESSION['uloga_id'] ?>">
    <label for="ime-obrisi">Ime:</label>
    <input type="text" id="ime-obrisi" name="ime-obrisi" disabled>
    <br>
    <label for="prezime-obrisi">Prezime:</label>
    <input type="text" id="prezime-obrisi" name="prezime-obrisi" disabled>
    <br>
    <label for="email-obrisi">Email:</label>
    <input type="text" id="email-obrisi" name="email-obrisi" autocomplete="off" list="email-datalist-brisi">
    <datalist id="email-datalist-brisi"></datalist>
    <br>
    <label for="brojTele-obrisi">Broj telefona:</label>
    <input type="text" id="brojTele-obrisi" name="brojTele-obrisi" autocomplete="off" list="brojTele-datalist-brisi">
    <datalist id="brojTele-datalist-brisi"></datalist>
    <br>
    <div class="uloga-obrisi-korisnika">
        <label for="uloga-obrisi">Uloga:</label>
        <input type="text" id="uloga-obrisi" name="uloga-obrisi" disabled>
    </div>
    <?php
        if($_SESSION['uloga_id'] == 1 || $_SESSION['uloga_id'] == 2){
            echo "<div class='uloga-lozinka-izmijeni-korisnika' style='display: none'>";
                echo "<label for='uloga-izmijeni-profil'>Uloga: </label>";
                echo "<select name='uloga-izmijeni-profil' id='uloga-izmijeni-profil' disabled>";
                    echo "<option value=''>Odabretire ulogu</option>";
                    echo "<option value='3'>Korisnik</option>";
                    echo "<option value='2'>Moderator</option>";
                echo "</select>";
                echo "<input type='checkbox' class='checkbox-korisnik-uloga' />";
                echo "<br>";
                echo "<div class='nova-lozinka-container'>";
                    echo "<label for='izmijeni-korisnika-lozinka'>Nova lozinka: </label>";
                    echo "<input type='password' id='izmijeni-korisnika-lozinka' disabled />";
                    echo "<input type='checkbox' class='checkbox-korisnik-nova-lozinka' />";
                echo "</div>";
            echo "</div>";
        }
    ?>
    <!-- <br> -->
    <button class="potvrdi-unesene-podatke-obrisi" disabled>Potvrdi podatke</button>
    <button class="ocisti-unesene-podatke-obrisi">Očisti podatke</button>
    <button class="obrisi-korisnika-btn" style="display: none;">Obriši korisnika</button>
    <button class="izmijeni-korisnika-btn" style="display: none;">Izmijeni korisnika</button>
</div>
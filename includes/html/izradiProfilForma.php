<div class="izradi-profil-forma">
    <h2>Izradi profil</h2>
    <br>
    <form>
        <label for="ime-novi-profil">Ime:</label>
        <input type="text" id="ime-novi-profil" autocomplete="off" required>
        <br>
        <label for="prezime-novi-profil">Prezime:</label>
        <input type="text" id="prezime-novi-profil" autocomplete="off" required>
        <br>
        <label for="email-novi-profil">Email:</label>
        <input type="email" id="email-novi-profil" autocomplete="off" required>
        <br>
        <label for="lozinka-novi-profil">Lozinka:</label>
        <input type="password" id="lozinka-novi-profil" autocomplete="off" required>
        <br>
        <label for="p-lozinka-novi-profil">Potvrdi lozinku:</label>
        <input type="password" id="p-lozinka-novi-profil" autocomplete="off" required>
        <br>
        <label for="broj-novi-profil">Broj telefona:</label>
        <input type="tel" id="broj-novi-profil" placeholder="Format: 123-456-7890" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" autocomplete="off" required>
        <br>
        <?php
            if($_SESSION['uloga_id'] == 1){
                echo "<label for='uloga-novi-profil'>Uloga: </label>";
                echo "<select name='uloga-novi-profil' id='uloga-novi-profil'>";
                    echo "<option value=''>Odabretire ulogu</option>";
                    echo "<option value='3'>Korisnik</option>";
                    echo "<option value='2'>Moderator</option>";
                echo "</select>";
            }
            if($_SESSION['uloga_id'] == 2){
                echo "<label for='uloga-novi-profil'>Uloga: </label>";
                echo "<select name='uloga-novi-profil' id='uloga-novi-profil' disabled>";
                    echo "<option value='3'>Korisnik</option>";
                echo "</select>";
            }
        ?>
        <br>
        <button type="submit" value="U redu" name="submit">Kreiraj</button>
    </form>
    <br><br>
    <p class="ispis-pogreske-forme"></p>
</div>
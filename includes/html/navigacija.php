<nav class="navigacija-container">
    <h1>LOGO</h1>
    <div class='flex navigacija-linkovi-container'>
        
        <div class="navigacija-linkovi navigacija-linkovi-sakri">
            <a href="index.php">Početna</a>
            <a href="">O nama</a>
            <?php
                 if($_SESSION['status'] == 1){
                    echo "<div class='flex navigacija-linkovi'>";
                        echo "<a href='profil.php'>Moj profil</a>";
                        if($_SESSION['uloga_id'] == 1 || $_SESSION['uloga_id'] == 2){
                            echo "<a href='izradiProfil.php'>Izradi profil</a>";
                        }
                        if($_SESSION['uloga_id'] == 1){
                            echo "<a href='prilagodi.php'>Prilagodi</a>";
                        }
            
                        include "./includes/html/navigacijaPoruke.php";
                        // echo "<p>Dobrodošao/la: " . $_SESSION['ime'] . "</p>";
                        // echo "<a href='includes/session/zatvoriSesiju.php'><button>Odjava</button></a>";
                    echo "</div>";
                }
            ?>
        </div>
        <?php
            if($_SESSION['status'] == 1){
                echo "<p class='dobrodoslica'>Dobrodošao/la: " . $_SESSION['ime'] . "</p>";
                echo "<a href='includes/session/zatvoriSesiju.php'><button>Odjava</button></a>";
            }
        ?>
        <div id="sendvic" class="sendvic-navigacija">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
        </div>
    </div>
</nav>

<script>
    let sendvic = document.querySelector("#sendvic");
    let w = window.innerWidth;

    sendvic.addEventListener("click", () => {
        let navigacija = document.getElementsByClassName("navigacija-linkovi-sakri")[0];
        navigacija.classList.toggle("nav-dodaj-navigaciju");
        sendvic.classList.toggle("open");
    })
</script>
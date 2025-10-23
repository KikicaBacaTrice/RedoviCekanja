CREATE TABLE IF NOT EXISTS uloga(
    uloga_id INT AUTO_INCREMENT PRIMARY KEY, 
    ime VARCHAR(30) UNIQUE
);


CREATE TABLE IF NOT EXISTS usluga(
    usluga_id INT AUTO_INCREMENT PRIMARY KEY, 
    ime VARCHAR(50) UNIQUE, 
    trajanje INT, 
    cijena DECIMAL(10,2)
);

CREATE TABLE IF NOT EXISTS korisnik(
    korisnik_id INT AUTO_INCREMENT PRIMARY KEY,
    ime VARCHAR(20) NOT NULL, 
    prezime VARCHAR(20) NOT NULL,
    lozinka VARCHAR(32),
    brojTelefona VARCHAR(10), 
    email VARCHAR(30),
    uloga_id INT REFERENCES uloga(uloga_id)
);

CREATE TABLE IF NOT EXISTS neradno(
    neradno_id INT AUTO_INCREMENT PRIMARY KEY,
    datum DATE,
    opis VARCHAR(30) NOT NULL,
    vrijeme VARCHAR(20),
    korisnik_id INT REFERENCES korisnik(korisnik_id)
);

CREATE TABLE IF NOT EXISTS narudzba(narudzba_id INT AUTO_INCREMENT PRIMARY KEY, 
    pocetak VARCHAR(10), 
    zavrsetak VARCHAR(10), 
    datum DATE, 
    status VARCHAR(30) CHECK(status = 'Zakazano' OR status = 'Cekanje' OR status = 'Otkazano' OR status = 'Zavrseno'), 
    usluga_id INT REFERENCES usluga(usluga_id), 
    korisnik_id INT REFERENCES korisnik(korisnik_id),
    posluzitelj_id INT REFERENCES korisnik(korisnik_id)
);

CREATE TABLE IF NOT EXISTS poruka(poruka_id INT AUTO_INCREMENT PRIMARY KEY, 
    salje INT REFERENCES korisnik(korisnik_id), 
    prima INT REFERENCES korisnik(korisnik_id), 
    opis VARCHAR(100), 
    vrijeme DATETIME,
    status VARCHAR(10) CHECK(status = 'Poslano' OR status = 'Vidjeno')
);

CREATE TABLE IF NOT EXISTS postavke(postavka_id INT AUTO_INCREMENT PRIMARY KEY, 
    opis VARCHAR(50) NOT NULL, 
    vrijednost INT NOT NULL, 
    korisnik_id INT REFERENCES korisnik(korisnik_id)
);

INSERT INTO uloga(ime) VALUES ("Admin"), 
    ("Moderator"), 
    ("Korisnik");

INSERT INTO usluga(ime, trajanje, cijena) VALUES ("Muško šišanje", 15, 5.00), 
    ("Muško šišanje i brijanje", 30, 10.00), 
    ("Žensko šišanje", 45, 12.00), 
    ("Žensko šišanje i farbanje", 60, 25.00);

INSERT INTO korisnik(ime, prezime, lozinka, brojTelefona, email, uloga_id) VALUES ("Admin", "Admin", MD5("admin"), "0909990000", "a.admin@gmail.com", 1);

INSERT INTO korisnik(ime, prezime, uloga_id) VALUES ("Anonimo", "Anonimo", 3);

INSERT INTO korisnik(ime, prezime, lozinka, brojTelefona, email, uloga_id) VALUES ("Pero", "Perić", MD5("pero"), "0919991111", "p.peric@gmail.com", 2),
    ("Ana", "Anić", MD5("ana"), "0929992222", "a.anic@gmail.com", 2),
    ("Ante", "Antić", MD5("ante"), "0939993333", "a.antic@gmail.com", 3),
    ("Ivan", "Ivanić", MD5("ivan"), "0949994444", "i.ivanic@gmail.com", 3);

INSERT INTO postavke(opis, vrijednost, korisnik_id) VALUES ("brojRadnika", 2, 1),
    ("vremenskiRazmak", 15, 1);

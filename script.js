let userName;
let isPlaying = true;
let lastImg = null;
let playerObj;

let jatekospont = 0;
let gepPont = 0;

let felhasznalok = [{
        nev : "szuperadmin",
        email : "superadmin@admin.hu",
        nyeresSzam : 0
    }
]

function adatBevitel(mode){
    const nevValue = document.getElementById("nev").value
    const emailValue = document.getElementById("email").value

    try{
        if (nevValue == "")
            throw "Kell hogy legyen név!";

        else if (!/^[a-zA-ZáÁűŰúÚőŐéÉóÓüÜöÖ]+$/.test(nevValue))
            throw "Csak betűket tartalmazhat a név!";
        
        else if (nevValue.length < 8 || nevValue.length > 20)
            throw "8 és 20 db karakternek kell leenie a névnek!";

        else if (emailValue == "")
            throw "Kell hogy legyen e-mail!";
        
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue))
            throw "Nem helyes az e-mail formátuma!";
    }
    catch(hiba){
        document.getElementById("hiba").innerHTML = hiba;
        return;
    }

    if (mode == "bej"){
        if (felhasznalok.some(felhasznalo => felhasznalo.nev === nevValue && felhasznalo.email === emailValue)){
            userName = nevValue;
            document.getElementById("form").style.display = "none";
            document.getElementById("main").style.display = "block";
            playerObj = felhasznalok.find(felhasznalo => felhasznalo.nev == userName)
        }
        else
            document.getElementById("hiba").innerHTML = "Nincs ilyen felhsználó";
    }
    else{
        if (!felhasznalok.some(felhasznalo => felhasznalo.email === emailValue))
        {
            if (!felhasznalok.some(felhasznalo => felhasznalo.nev === nevValue))
            {
                felhasznalok.push({
                    nev : nevValue,
                    email : emailValue,
                    nyeresSzam : 0
                })
                document.getElementById("hiba").innerHTML = "Sikeres regisztráció";
            }
            else
                document.getElementById("hiba").innerHTML = "Már létezik ezzel a névvel felhasználó";
        }
        else
            document.getElementById("hiba").innerHTML = "Már létezik ezzel az e-mail címmel felhasználó";
    }
}

function jatekosValasztas(img) {
    if (isPlaying){
        if (lastImg) 
            lastImg.style.border = "none";
        lastImg = img;
        img.style.border = "3px solid red";

        let gepvalasztas = ["papir", "ko", "ollo"][Math.floor(Math.random() * 3)];
        document.getElementById("gepvalasztas").src = "./img/" + gepvalasztas + ".png";

        if ((img.alt == "papir" && gepvalasztas == "ko") ||
            (img.alt == "ko" && gepvalasztas == "ollo") ||
            (img.alt == "ollo" && gepvalasztas == "papir")){
            document.getElementById("jatekosP").innerHTML = ++jatekospont;
            document.getElementById("eredmeny").innerHTML = "Eredmény: Nyertél " + userName;
        }
        else if (img.alt == gepvalasztas){
            document.getElementById("eredmeny").innerHTML = "Eredmény: Döntetlen!";
        }
        else{
            document.getElementById("gepP").innerHTML = ++gepPont;
            document.getElementById("eredmeny").innerHTML = "Eredmény: Vesztettél!";
        }

        if (jatekospont == 10){
            document.getElementById("eredmeny").innerHTML = ("!!!Nyertél " + userName + "!!!\nNyerés szám: " + ++playerObj.nyeresSzam);
            isPlaying = false;
        }
        else if (gepPont == 10){
            document.getElementById("eredmeny").innerHTML = ("!!!Nyert a robot!!!");
            isPlaying = false;
        }
    }
}

function Ujrakezdes(){
    jatekospont = 0;
    gepPont = 0;
    document.getElementById("eredmeny").innerHTML = "Eredmény:";
    document.getElementById("gepvalasztas").src = "./img/ko.png";
    document.getElementById("gepP").innerHTML = "0";
    document.getElementById("jatekosP").innerHTML = "0";
    isPlaying = true;
    if (lastImg) 
        lastImg.style.border = "none";
}
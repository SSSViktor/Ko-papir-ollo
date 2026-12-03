let userName;
let isPlaying = true;
let lastImg = null;

let jatekospont = 0;
let gepPont = 0;

let felhasznalok = [
    {
        nev : "szuperadmin",
        email : "superadmin@admin.hu",
        nyeresSzam : 0
    }
]

function adatBevitel(dolog){
    const regex = /^[a-zA-ZáÁűŰúÚőŐéÉóÓüÜöÖ]+$/;
    const nevValue = document.getElementById("nev").value
    const emailValue = document.getElementById("email").value

    if (nevValue == ""){
        document.getElementById("hiba").innerHTML = "Kell hogy legyen név!";
        return;
    }
    else if (!regex.test(nevValue)){
        document.getElementById("hiba").innerHTML = "Csak betűket tartalmazhat a név!";
        return;
    }
    else if (nevValue.length < 8 || nevValue.length > 20){
        document.getElementById("hiba").innerHTML = "8 és 20 db karakternek kell leenie a névnek!";
        return;
    }

    else if (emailValue == ""){
        document.getElementById("hiba").innerHTML = "Kell hogy legyen e-mail!";
        return;
    }
    else if (
        !(emailValue.includes("@")) ||
        !(emailValue.includes(".", emailValue.indexOf("@"))) ||
        !(emailValue.length > emailValue.indexOf(".") + 1)  ||
        emailValue[0] == "@" ||
        emailValue.indexOf("@") + 1 == emailValue.indexOf("."))
    {
        document.getElementById("hiba").innerHTML = "Nem helyes az e-mail formátuma!";
        return;
    }

    dolog();

    userName = nevValue;
    document.getElementById("form").style.display = "none";
    document.getElementById("main").style.display = "block";
}

function jatekosValasztas(img) {
    if (isPlaying){
        if (lastImg) 
            lastImg.style.border = "none";
        lastImg = img;
        img.style.border = "5px solid red";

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
            document.getElementById("eredmeny").innerHTML = ("!!!Nyertél " + userName + "!!!");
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
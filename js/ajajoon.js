// Autor: meeskond (Eitus)
// Siin on kõik mängud ja nende tutvustused.
// Võti on sama mis HTMLs onclick sees.
var mangud = {
  gta1: { nimi: "Grand Theft Auto", 
    aasta: 1997, 
    pildid: ["pildid/GTA_1997_1.jpg", "pildid/GTA_1997_2.jpg"],
    tekst: `Esimene mäng GTA seerias, arendatud DMA Design poolt. Ülevalt alla vaatega mäng, mille tegevus toimub kolmes linnas - Liberty City, San Andreas ja Vice City. 
            <br><br>Mängija kehastab kurjategijat, kes saab erinevaid ülesandeid peamiselt telefoniputkade kaudu. 
            Eesmärgiks on tõusta kuritegelikus maailmas järjest kõrgemale läbi autovarguste, röövimise ja palgamõrvade. Kogudes piisavalt punkte ja raha, saab karakter edasi liikuda järgmisesse linna.` },
  london: { nimi: "GTA London 1969", 
    aasta: 1999, 
    pildid: ["pildid/GTA_London_2.jpg", "pildid/GTA_london_1.jpg"],
    tekst: `Rockstar Canada poolt arendatud mäng, mille tegevus toimub 1969. aasta Londonis. Siin säilib esimesest GTA-st tuttav ülevalt alla vaade. Vastavalt mängu temaatikale toimub liiklus vasakul teepoolel ning kasutuses on ajastule iseloomulikud Briti autod, muusika, släng ja riietus.
            <br><br> Mängija kehastab kurjategijat, kes üritab läbi erinevate kuritegelike organisatsioonide Londonis endale nime teha. Sarnaselt esimesele GTA'le, puudub mängus keskne süzee, lugu areneb missioonide kaudu. ` },
  gta2: { nimi: "Grand Theft Auto 2", 
    aasta: 1999, 
    pildid: ["pildid/GTA_2_2.jpg", "pildid/GTA_2_1.jpg", "pildid/GTA_2_3.jpg"],
    tekst: `DMA Design poolt arendatud GTA seeria teine põhimäng. Tegevus toimub väljamõeldud linnas nimega Anywhere City, mis jaguneb kolmeks piirkonnaks. Säilib klassikaline ülevalt alla vaade.
            <br><br>Mängus on seitse erinevat kuritegelikku jõuku, ning lisandunud on jõukude austussüsteem, kus ühe jõugu heaks töötamine võib halvendada suhteid teistega. Peategelaseks on Claude Speed, kelle eesmärg on tõusta kuritegelikus linnas võimalikult kõrgele, tehes koostööd erinevate jõukudega.` },
  gta3: { nimi: "Grand Theft Auto III", 
    aasta: 2001, 
    pildid: ["pildid/GTA_3_2.jpg", "pildid/GTA_3_1.jpg", "pildid/GTA_3_3.jpg"],
    tekst: `Esimene täielikult 3D maailmaga GTA mäng, arendatud DMA Design poolt. Tegevus toimub 2001. aastal Liberty Citys, mis on inspireeritud New Yorgist. Lisatud on põhjalikumad tegelased, dialoogid ja vaheklipid. Arendatud muutuvad ilmastikuolud ning öö ja päeva süsteem.
            <br><br>Mängu peategelane on Claude, kelle reedab ja tulistab pangaröövi käigus tema tüdruksõber Catalina. Claude vahistatakse aga transpordi käigus suudab ta põgeneda ning alustab tööd erinevate Liberty City kuritegelike organisatsioonide heaks. Mängu eesmärk on Catalinale reetmise eest kätte maksta.` },
  vc: { nimi: "Vice City", 
    aasta: 2002, 
    pildid: ["pildid/GTA_Vice_2.jpg", "pildid/GTA_Vice_1.jpg", "pildid/Vice-city-cover.jpg"],
    tekst: `Rockstar North'i poolt arendatud mäng, mille tegevus toimub 1986. aasta Vice Citys - inspireeritud Miamist. Mängumaailma iseloomustavad troopiline kliima, palmid, rannad ja neoonvalgustust. Lisatud on mootorrattad, juhitavad helikopterid ning mängijal on nüüd võimalik osta kinnisvara ja ettevõtteid.
            <br><br>Mängu peategelane on Tommy Vercetti, kes vabaneb pärast 15 aastat vanglast ning saadetakse Vice Citysse narkotehingut korraldama. Tehing aga ebaõnnestub ja Tommy kaotab kõik. Üritades välja selgitada, kes tehingu nurjas, loob Tommy sidemeid kohalike kurjategijatega ning hakkab üles ehitama enda kuritegelikku impeeriumi, et saavutada kontroll Vice City üle.` },
  sa: { nimi: "San Andreas", 
    aasta: 2004, 
    pildid: ["pildid/GTA_SA_2.jpg", "pildid/GTA_SA_1.jpg", "pildid/GTA_SA_3.webp"],
    tekst: `Tegevus toimub 1992. aastal väljamõeldud San Andrease osariigis, mis on inspireeritud Californiast ja Nevadast. Mängus on 3 suurt linna - Los Santos, San Fierra ja Las Venturas. Lisaks linnadele on kaardil ka rohkelt maapiirkondi. Lisandus võimalus ujuda ja ronida. Mängija saab muuta peategelase välimust, oma oskusi arendada, autosid tuunida ja palju muud.
            <br><br>Peategelaseks on Carl Johnson, kes naaseb peale viite aastat Liberty Cityst Los Santosesse, kuna ta ema on mõrvatud. Koju jõudes avastab ta, et tema perekond on lagunenud ja Grove Street Families jüuk on kaotanud suure osa oma mõjuvõimust. CJ proovib taastada oma jõugu positsiooni, aga satub vastamisi korrumpeerunud politseinke ja konkureerivate jõukudega.` },
  advance: { nimi: "Advance", 
    aasta: 2004, 
    pildid: ["pildid/GTA_ADV_2.jpg", "pildid/GTA_ADV_1.jpg", "pildid/GTA_ADV_3.jpeg"],
    tekst: `Digital Eclipse poolt loodud kõrvalmäng Game Boy Advance platformi jaoks. Tegevus toimub 2000. aastal Liberty Citys - aasta enne GTA 3 sündmusi. Tagasi on ka ülevalt alla vaade.
            <br><br>Mängu peategelane on Mike, kes plaanib koos oma kuritegeliku partneri Vinniega linnast lahkuda ja uut elu alustada. Enne lahkumist hukub Vinnie autoplahvatuses ning kõik nende kogutud raha kaob. Mike alustab süüdlase otsimist, uurimise käigus satub ta järjest sügavamale linna kuritegelikku maailma ning avastab, et sündmuste taga peitub reetmine.` },
  lcs: { nimi: "Liberty City Stories", 
    aasta: 2005, 
    pildid: ["pildid/GTA_LIB_2.webp", "pildid/GTA_LIB_1.jpg", "pildid/GTA_LIB_3.png"],
    tekst: `PSP konsoolile arendatud GTA, hiljem toodud ka Playstation 2 peale. Tegevus toimub 1998. aasta Liberty Citys, kolm aastat enne GTA 3 sündmusi. Maailm põhineb GTA 3 linnal, kuid kajastab varasemat perioodi - osad GTA 3 nähtavad hooned näiteks on ehitamisel.
            <br><br>Mängu peategelaseks on Toni Cipriani, kes naaseb Liberty Citysse pärast mitut aastat varjamist, kuna ta mõrvas ühe maffiategelase. Alustades tööd Leone maffiaperekonna juhi Salvatore heaks, satub Toni võimuvõitlusesse, üritades taastada oma positsioon maffiaperekonnas ja aidata Leonedel saavutada kontroll linna kuritegeliku maailma üle.` },
  vcs: { nimi: "Vice City Stories", 
    aasta: 2006, 
    pildid: ["pildid/GTA_VICESTORY_2.png", "pildid/GTA_VICESTORY_1.jpg"],
    tekst: `Järjekordne PSP konsoolile arendatud GTA, mis on saadaval ka Playstation 2 peal. GTA Vice City eellugu, mille tegevus toimub 1984. aasta Vice Citys. Lisatud on jõukude territooriumite süsteem ning rajada saab erinevaid ettevõtteid.
            <br><br>Peategelaseks on Victor Vance, Ameerika sõjaväelane, kes soovib oma perekonna jaoks raha teenida. Pärast korrumpeerunud ülemuse heaks ülesannete täitmist visatakse Victor sõjaväest välja. Keerulise majandusliku olukorra pärast satub ta kuritegelikku maailma ning hakkab koos oma venna Lance Vancega üles ehitama impeeriumit.` },
  gta4: { nimi: "Grand Theft Auto IV", 
    aasta: 2008, 
    pildid: ["pildid/GTA_4_2.jpeg", "pildid/GTA_4_1.jpg", "pildid/GTA_4_3.jpg"],
    tekst: `Rockstar North'i poolt loodud GTA seeria kuues põhimäng, esimene mis kasutab Rockstari enda RAGE mängumootorit. Tegevus toimub 2008. aastal Liberty Citys, mis on varasemast oluliselt detailsemalt New Yorki põhjal loodud. Rohkem keskenduti realismile, uue füüsikasüsteemi ja sõidukite juhitavusega. Lisandus ka telefon, mis on järgmiste GTA mängude suur osa.
            <br><br>Mängu peategelaseks on Ida-Euroopast pärit Niko Bellic, kes saabub laevaga Liberty Citysse oma nõbu Romani juurde. Selgub, et Romani kirjeldatud jõukas Ameerika elu on vale, ning ta nõbu vaevleb võlgades. Niko satub kohalikku kuritegelikku maailma, otsides samal ajal inimest, kes reetis aastaid tagasi tema sõjaväeüksuse. Mäng keskendub kättemaksule, lojaalsusele, immigratsioonile ja klassikalisele Ameerika unistuse tegelikkusele.` },
  cw: { nimi: "Chinatown Wars", 
    aasta: 2009, 
    pildid: ["pildid/GTA_CT_2.jpg", "pildid/GTA_CT_1.jpg"],
    tekst: `Algselt Nintendo DS'i peale arendatud ülevalt alla vaates GTA kõrvalmäng, mille tegevus toimub 2009. aasta Liberty Citys. Lisandus narkootikumidega kauplemise süsteem, kus hinnad sõltuvad piirkonnast ja nõudlusest, muudetud on ka politsei eest põgenemise süsteemi.
            <br><br>Peategelaseks on Huang Lee, jõuka Hongkongi kuritegevusliku organisatsiooni juhi poeg, kes saabub Liberty Citysse peale oma isa mõrva, et anda oma perekonnale kuuluv iidne mõõk üle oma onule. Vahetult peale saabumist langeb Huang aga rünnaku ohvriks ning mõõk varastatakse. Huang alustab oma isa mõrvari ja mõõga otsinguid, sattudes kohalike Hiina kuritegelike organisatsioonide vahelisse võimuvõitlusesse.` },
  gta5: { nimi: "Grand Theft Auto V", 
    aasta: 2013, 
    pildid: ["pildid/GTA_5_2.jpg", "pildid/GTA_5_1.png", "pildid/GTA_5_3.jpg"],
    tekst: `Rockstar North'i poolt loodud GTA põhimäng, mis kasutab edasiarendatud RAGE mängumootorit. Tegevus toimub 2013. aasta San Andrease osariigis, hõlmates Los Santose linna ja selle ümbritsevat Blaine County piirkonda. Esimest korda on mängus kolm peategelast, kelle vahel saab mängija vahetada.
            <br><br>Mängu kolm peategelast on pensionile jäänud pangaröövel Michael, noor kurjategija Franklin ning vägivaldne ja ettearvamatu Trevor. Nende teed ristuvad Los Santoses, kus nad hakkavad üheskoos korraldama suuremahulisi rööve, sattudes samal ajal konflikti korrumpeerunud föderaalagentide, kurjategijate ja ärimeestega.` },
  gta6: { nimi: "Grand Theft Auto VI", 
    aasta: 2026, 
    pildid: ["pildid/GTA_6_2.jpg", "pildid/GTA_6_1.jpg", "pildid/GTA_6_3.jpg"],
    tekst: `GTA seeria seitsmes ja tehniliselt kõige muljetavaldam mäng, mille tegevus toimub väljamõeldud Leonida osariigis, inspireeritud Floridast. Kokku on mängus 6 suurt piirkonda ja 2 peategelast. Suurt rõhku pandakse mängu detailsusele, realismile ja elutruule atmosfäärile.
            <br><br>Mängu peategelasteks on Jason Duval ja Lucia Caminos -  Jason on endine sõjaväelane, Lucia aga hiljuti vanglast vabanenud naine, kes otsib paremat elu. Peale ebaõnnestunud kuritegu satuvad nad üle kogu Leonida osariigi ulatuva kuritegeliku vandenõu keskele. Ellujäämiseks peavad nad üheskoos erinevate ohtudega toime tulema.` }
};

// mis mäng on praegu valitud ja mitmes pilt sellest
var valitud_mang = null;
var pildi_nr = 0;

// Funktsioon, mis näitab valitud mängu infot lehel
function naita(kood) {
  var mang = mangud[kood];
  valitud_mang = mang;
  pildi_nr = 0;
  // võtame lehelt elemendid kätte
  document.getElementById("mangu_nimi").innerHTML = mang.nimi;
  document.getElementById("mangu_aasta").innerHTML = "Aasta: " + mang.aasta;
  document.getElementById("mangu_tekst").innerHTML = mang.tekst;
  document.getElementById("pildi_kast").style.display = "block";
  naita_pilti();

  // ajajoonel teeme valitud mängu punkti teist värvi
  var punktid = document.getElementsByClassName("punkt");
  for (var i = 0; i < punktid.length; i++) {
    punktid[i].classList.remove("valitud");
  }
  document.getElementById(kood).classList.add("valitud");
}

// paneb pildi lehele ja kirjutab alla mitmes pilt see on
function naita_pilti() {
  document.getElementById("mangu_pilt").src = valitud_mang.pildid[pildi_nr];
  document.getElementById("pildi_number").innerHTML = (pildi_nr + 1) + " / " + valitud_mang.pildid.length;
}

// nupud piltide vahetamiseks, viimase pildi järel läheb tagasi esimese peale
function jargmine_pilt() {
  pildi_nr = pildi_nr + 1;
  if (pildi_nr >= valitud_mang.pildid.length) {
    pildi_nr = 0;
  }
  naita_pilti();
}

function eelmine_pilt() {
  pildi_nr = pildi_nr - 1;
  if (pildi_nr < 0) {
    pildi_nr = valitud_mang.pildid.length - 1;
  }
  naita_pilti();
}

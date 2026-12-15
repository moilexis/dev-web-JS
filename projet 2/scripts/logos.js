;


const chaineJSON = `
   [{"nom":"Class40","logo" : "Class40.jpg","voiliers" : [{"nom": "Voilier1","annee":"6767"},{"nom": "Voilier2","annee":"1661"},{"nom": "Voilier2","annee":"1565"}]},
    {"nom":"IMOCA","logo" : "Imoca.jpg","voiliers" : [{"nom": "Voilier4","annee":"3854"},{"nom": "Voilier5","annee":"1234"},{"nom": "Voilier6","annee":"7542"}]},
    {"nom":"Ocean Fifty","logo" : "OceanFifty.jpg","voiliers" : [{"nom": "Voilier7","annee":"0124"},{"nom": "Voilier8","annee":"0772"},{"nom": "Voilier9","annee":"7420"}]},
    {"nom":"Ultim","logo" : "Ultim.jpg","voiliers" : [{"nom": "Voilier10","annee":"2727"},{"nom": "Voilier11","annee":"2767"},{"nom": "Voilier12","annee":"0012"}]}]`;

const classesVoiliers = JSON.parse(chaineJSON);

window.onload = init;

function init() {
    for (let i = 0; i < classesVoiliers.length; i++) {
        let image = document.createElement("img");
        image.setAttribute('src',"photos/" + classesVoiliers[i].logo );
        image.setAttribute('id',i );
        image.setAttribute('alt',classesVoiliers[i].nom );
        image.setAttribute('width','300')
        image.setAttribute('height','200')
        image.onmouseover = afficheClass
        document.getElementById("logo").appendChild(image);

    }

}
function afficheClass() {
    document.getElementById("nomDeClasse").innerHTML =""
    let para = document.createElement('h2');
    para.appendChild(document.createTextNode(classesVoiliers[this.getAttribute('id')].nom));
    document.getElementById("nomDeClasse").appendChild(para);
    let tableau_plein = classesVoiliers[this.getAttribute('id')].voiliers;
    for (let i = 0; i < tableau_plein.length; i++) {
        let tableau = tableau_plein[i];
        let nom =document.createElement('h4');
        nom.appendChild(document.createTextNode( tableau.nom));
        let annee =document.createElement('h4');
        annee.appendChild(document.createTextNode( tableau.annee));
        document.getElementById("nomDeClasse").appendChild(nom);
        document.getElementById("nomDeClasse").appendChild(annee);
    }
}


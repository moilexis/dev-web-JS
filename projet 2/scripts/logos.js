;


const chaineJSON = '[{"nom":"Class40","logo" : "Class40.jpg"},' +
    '{"nom":"IMOCA","logo" : "Imoca.jpg"},'+
    '{"nom":"Ocean Fifty","logo" : "OceanFifty.jpg"},'+
    '{"nom":"Ultim","logo" : "Ultim.jpg"}]';

const classesVoiliers = JSON.parse(chaineJSON);

window.onload = init;

function init() {
    for (let i = 0; i < classesVoiliers.length; i++) {
        let image = document.createElement("img");
        image.setAttribute('src',"photos/" + classesVoiliers[i].logo );
        image.setAttribute('alt',classesVoiliers[i].nom );
        image.setAttribute('width','300')
        image.setAttribute('height','200')
        image.onmouseover = afficheClass
        image.onmouseout = retireClass
        document.getElementById("logo").appendChild(image);

    }

}
function afficheClass() {
    document.getElementById("nomDeClasse").innerHTML =""
    let para = document.createElement('h4');
    para.appendChild(document.createTextNode(this.getAttribute('alt')));
    document.getElementById("nomDeClasse").appendChild(para);
}
function retireClass() {

}
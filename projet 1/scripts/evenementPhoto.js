window.onload = init
function init() {
  let images = document.getElementsByTagName('img');
  for (let i = 0; i < images.length; i++) {
    images[i].onmouseover = afficheNoms
    images[i].onmouseout = retireNoms
  }
}


function afficheNoms() {
  let para = document.createElement('h4');
  para.appendChild(document.createTextNode(this.getAttribute('alt')));

  let voiliers = ["INITIATIVES COEUR-IMOCA", "SOLIDAIRES EN PELOTON - Ocean Fifty", "TEAMWORKTEAM SNEF",
    "ALLAGRANDE MAPEI-Imoca"]

  let image = document.createElement("img");
  image.setAttribute('src',"photos/" + voiliers[this.getAttribute('id')-1]+".jpg.webp" );
  image.setAttribute('alt',voiliers[this.getAttribute('id')-1] );
  image.setAttribute('width','300')
  image.setAttribute('height','200')
  let txt_image = document.createElement('h4');
  txt_image.appendChild(document.createTextNode(image.getAttribute('alt')));

  document.getElementById("result").appendChild(para);
  document.getElementById("result").appendChild(image);
  document.getElementById("result").appendChild(txt_image);
}


function retireNoms() {
  document.getElementById('result').innerHTML = '';

}

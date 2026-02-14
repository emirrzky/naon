const namaSaya = "emirrizky";
let umur = 18;

let biodata = document.getElementById(`biodata`);
console.log (biodata)

function perkenalan()  {
    let generasi;

    if (umur == 18) {
        generasi = "anda gen remaja";
    }else {
        generasi = "generasi cemas";
    }
    return biodata.innerHTML = generasi;
 

}

console.log(namaSaya);
console.log(umur);

perkenalan();

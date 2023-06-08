console.log("No 1 Looping While");
console.log("LOOPING PERTAMA");
var i = 2;
while (i <= 20) {
  console.log(i + " - I love coding");
  i += 2;
}
console.log("LOOPING KEDUA");
var j = 20;
while (j >= 2) {
  console.log(j + " - I will become a mobile developer");
  j -= 2;
}

console.log("No 2 Looping menggunakan for");
for (var i = 1; i <= 20; i++) {
    if (i % 2 === 1 && i % 3 === 0) {
      console.log(i + " - I Love Coding");
    } else if (i % 2 === 0) {
      console.log(i + " - Berkualitas");
    } else {
      console.log(i + " - Santai");
    }
  }
  
console.log("No 3 Membuat Persegi Panjang")
function makeRectangle(panjang, lebar) {
    for (var i = 0; i < lebar; i++) {
      var row = "";
      for (var j = 0; j < panjang; j++) {
        row += "*";
      }
      console.log(row);
    }
}
makeRectangle(8, 4);

console.log("No 4 Membuat Tangga")
function makeLadder(sisi) {
    for (var i = 1; i <= sisi; i++) {
      var row = "";
      for (var j = 1; j <= i; j++) {
        row += "*";
      }
      console.log(row);
    }
  }
makeLadder(8);  
  
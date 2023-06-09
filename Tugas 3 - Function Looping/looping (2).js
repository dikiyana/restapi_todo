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
for (var i = 0; i <= 20; i++) {
    // C. Jika angka yang sedang ditampilkan adalah kelipatan 3 DAN angka ganjil maka tampilkan I Love Coding.
    if (i % 2 === 1 && i % 3 === 0) {
      console.log(i + " - I Love Coding");
    } else if (i % 2 === 0) {
      // B. Jika angka genap maka tampilkan Berkualitas
      console.log(i + " - Berkualitas");
    } else {
      // A. Jika angka ganjil maka tampilkan Santai
      console.log(i + " - Santai");
    }
  }
  
console.log("No 3 Membuat Persegi Panjang")
function makeRectangle(panjang, lebar) {
    // membuat batas masksimal bawah
    for (var i = 0; i < lebar; i++) {
      var row = "";
      // mengisi dengan "*"
      for (var j = 0; j < panjang; j++) {
        row += "*";
      }
      console.log(row);
    }
}
makeRectangle(8, 4);

console.log("No 4 Membuat Tangga")
function makeLadder(sisi) {
    // membuat batas masksimal bawah
    for (var i = 0; i < sisi; i++) {
      var row = "";
      // mengisi dengan "*"
      for (var j = 0; j <= i; j++) {
        row += "*";
      }
      console.log(row);
    }
  }
makeLadder(8);  

console.log("Latihan")
function pagar_bintang(sisi) {
  for (var i = 1; i <= sisi; i++) {
    var row = "";
    if (i % 2 !== 0) {
      for (var j = 1; j <= sisi; j++) {
        row += "#";
      }
    } else {
      for (var j = 1; j <= sisi; j++) {
        row += "*";
      }
    }
    console.log(row);
  }
}

pagar_bintang(3);

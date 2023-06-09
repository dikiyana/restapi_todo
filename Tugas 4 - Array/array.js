console.log("Array Multidimensional")
var input = [
    ["0001", "Roman Alamsyah", "Bandar Lampung", "21/05/1989", "Membaca"],
    ["0002", "Dika Sembiring", "Medan", "10/10/1992", "Bermain Gitar"],
    ["0003", "Winona", "Ambon", "25/12/1965", "Memasak"],
    ["0004", "Bintang Senjaya", "Martapura", "6/4/1970", "Berkebun"]
  ];

function dataHandling(input) {
    var output = "";
    for (var i = 0; i < input.length; i++) {
      var data = input[i];
      var nomorID = data[0];
      var namaLengkap = data[1];
      var tempatTanggalLahir = data[2] + " " + data[3];
      var hobi = data[4];
  
      output += "Nomor ID: " + nomorID + "\n";
      output += "Nama Lengkap: " + namaLengkap + "\n";
      output += "TTL: " + tempatTanggalLahir + "\n";
      output += "Hobi: " + hobi + "\n";
      output += "\n";
    }
    return output;
  }  
console.log(dataHandling(input));

console.log("Soal No. 2 (Balik Kata)")
function balikKata(input) {
    var reversed = '';
    for (var i = input.length - 1; i >= 0; i--) {
      reversed += input.charAt(i);
    }
    return reversed;
  }
  
  console.log(balikKata("SanberCode"));
  console.log(balikKata("racecar"));
  console.log(balikKata("kasur rusak"));
  console.log(balikKata("haji ijah"));
  console.log(balikKata("I am Sanbers"));

  
  
  
console.log("Soal No. 1 (Array to Object))");
function arrayToObject(arr) {
  var now = new Date();
  var thisYear = now.getFullYear();

  if (arr.length === 0) {
    return "";
  }

  for (var i = 0; i < arr.length; i++) {
    var person = arr[i];

    if (person.length !== 4) {
      console.log("Invalid data length");
      continue;
    }

    var firstName = person[0];
    var lastName = person[1];
    var gender = person[2];
    var birthYear = person[3];

    if (typeof birthYear !== "number" || birthYear > thisYear) {
      console.log(firstName + " " + lastName + ": Invalid birth year");
      continue;
    }

    var age = thisYear - birthYear;

    var personObject = {
      firstName: firstName,
      lastName: lastName,
      gender: gender,
      age: age
    };

    console.log(firstName + " " + lastName + ": " + JSON.stringify(personObject));
  }
}
// Error case 
arrayToObject([]) // ""

var people = [
  ["Abduh", "Muhamad", "male", 1992],
  ["Ahmad", "Taufik", "male", 1985]
];
arrayToObject(people);

console.log("Soal No. 2 (Naik Angkot)");
function naikAngkot(arrPenumpang) {
    var rute = ['A', 'B', 'C', 'D', 'E', 'F'];
    var result = [];
  
    for (var i = 0; i < arrPenumpang.length; i++) {
      var penumpang = arrPenumpang[i];
      var nama = penumpang[0];
      var naikDari = penumpang[1];
      var tujuan = penumpang[2];
  
      var naikDariIndex = rute.indexOf(naikDari);
      var tujuanIndex = rute.indexOf(tujuan);
  
      var bayar = (tujuanIndex - naikDariIndex) * 2000;
  
      var dataPenumpang = {
        penumpang: nama,
        naikDari: naikDari,
        tujuan: tujuan,
        bayar: bayar
      };
  
      result.push(dataPenumpang);
    }
  
    return result;
  }
console.log(naikAngkot([['Dimitri', 'B', 'F'], ['Icha', 'A', 'B']]));


console.log("Soal No 3. (Nilai Tertinggi)")
function nilaiTertinggi(siswa) {
    var hasil = {};
  
    for (var i = 0; i < siswa.length; i++) {
      var dataSiswa = siswa[i];
      var kelas = dataSiswa.class;
      var nama = dataSiswa.name;
      var nilai = dataSiswa.score;
  
      if (!hasil[kelas] || nilai > hasil[kelas].score) {
        hasil[kelas] = {
          name: nama,
          score: nilai
        };
      }
    }
  
    return hasil;
  }
console.log(nilaiTertinggi([
   {
      name: 'Asep',
      score: 90,
      class: 'adonis'
    },
    {
      name: 'Ahmad',
      score: 85,
      class: 'vuejs'
    },
    {
      name: 'Regi',
      score: 74,
      class: 'adonis'
    },
    {
      name: 'Afrida',
      score: 78,
      class: 'reactjs'
    } 
]));  
console.log(nilaiTertinggi([
    {
      name: 'Bondra',
      score: 100,
      class: 'adonis'
    },
    {
      name: 'Putri',
      score: 76,
      class: 'laravel'
    },
    {
      name: 'Iqbal',
      score: 92,
      class: 'adonis'
    },
    {
      name: 'Tyar',
      score: 71,
      class: 'laravel'
    },
    {
      name: 'Hilmy',
      score: 80,
      class: 'vuejs'
    }
  ]));

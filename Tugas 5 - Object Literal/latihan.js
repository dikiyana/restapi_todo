var personArr = ["John", "Doe", "male", 27]
var personObj = {
    firstName: "John",
    lastName: "Doe",
    gender: "male",
    age: 27
}
console.log(personObj.firstName)
console.log(personObj["lastName"])


var car = {}
car.brand = "Ferrari"
car.type = "Sports Car"
car["horse powers"] = 1000
console.log(car)

// mengecek keys dan values
console.log(Object.keys(personObj))
console.log(Object.values(personObj))
console.log(Object.keys(car))
console.log(Object.values(car))

// mengecek apakah suatu objects memiliki suatu property tertentu
console.log(car.hasOwnProperty("horse powers"))


console.log("soal 2");
var arrPenumpang = ['Dimitri', 'B', 'F'];

for (let i = 0; i < arrPenumpang.length; i++) {
  console.log(i);

  var penumpang = arrPenumpang[i];
  var nama = penumpang[0];
  var naikDari = penumpang[1];
  var tujuan = penumpang[2];

  var naikDariIndex = rute.indexOf(naikDari);
  var tujuanIndex = rute.indexOf(tujuan);

  var bayar = (tujuanIndex - naikDariIndex) * 2000;


  console.log(bayar);
}






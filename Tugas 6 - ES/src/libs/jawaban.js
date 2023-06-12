export const menyapa = (nama) => {
    return(`hallo selamat pagi, ${nama}`)
}

export const ubah = (nama1, domisili, umur)  => {
    return{
        nama : nama1,
        domisili,
        umur
    }
}
export const cekSkor = (data) => {
    const items = data.split(',');
    const result = {};
  
    for (let item of items) {
      const [key, value] = item.split(':');
    //result[key.trim()] = value.trim(); // output score: '89'
       result[key.trim()] = isNaN(value.trim()) ? value.trim() : Number(value.trim());
    }
    return JSON.parse(JSON.stringify(result));
  };
  
import {menyapa, ubah, cekSkor} from './libs/jawaban'

const args = process.argv
const command = args[2]

switch (command) {
    case'sapa':
        let nama = args[3]
        console.log(menyapa(nama))
        break;
    case 'convert':
        const params = args.slice(3)

        let [nama1, domisili, umur] = params
        console.log(ubah(nama1, domisili, umur))    
        break;
    case 'checkScore':
        const stringData = args[3];
        const result = cekSkor(stringData);
        console.log(result);
        break;
        default:
        break;
}
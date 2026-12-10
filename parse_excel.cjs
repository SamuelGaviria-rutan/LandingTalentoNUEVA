const XLSX = require('xlsx');

const workbook = XLSX.readFile('/tmp/attachments/7fbd7d5c_Talento Landing Ofertas.xlsx');
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(worksheet);

console.log(JSON.stringify(data, null, 2));

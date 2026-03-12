const fs = require('fs');

const data = fs.readFileSync('fictional_characters_db_v2.csv', 'utf8');
const rows = data.trim().split('\n');
const headers = rows.shift().split(',');

const result = rows.map(row => {
  const values = row.split(',');
  const obj = {};
  
  headers.forEach((header, index) => {
    obj[header.trim()] = values[index] ? values[index].trim() : '';
  });
  
  return obj;
});

fs.writeFileSync('characters.json', JSON.stringify(result, null, 2));
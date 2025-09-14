#!/usr/bin/env node
// import_players.js
// Usage: node import_players.js players.txt http://localhost:5122

const fs = require('fs');
const path = require('path');

const playersFile = process.argv[2] || 'players.txt';
const apiBase = (process.argv[3] || 'http://localhost:5122').replace(/\/$/, '');

if (!fs.existsSync(playersFile)) {
  console.error(`Players file not found: ${playersFile}`);
  process.exit(2);
}

let fetchFn;
if (typeof globalThis.fetch === 'function') {
  fetchFn = globalThis.fetch.bind(globalThis);
} else {
  try {
    const nodeFetch = require('node-fetch');
    fetchFn = nodeFetch;
  } catch (err) {
    console.error('No global fetch and node-fetch not installed. Install node-fetch with: npm install node-fetch@3');
    process.exit(1);
  }
}

const playersRaw = fs.readFileSync(playersFile, 'utf8')
  .split(/\r?\n/)
  .map(l => l.trim())
  .filter(Boolean);

function rnd(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function randInt(min, max){ return Math.floor(Math.random()*(max-min+1))+min; }

const streets = [
  'Warszawska', 'Kwiatowa', 'Szkolna', 'Kościuszki', 'Kasprowicza',
  'Słoneczna', 'Leśna', 'Polna', 'Ogrodowa', 'Wesoła', 'Nowa', 'Grunwaldzka'
];

const towns = [
  'Warszawa','Kraków','Łódź','Wrocław','Poznań','Gdańsk','Szczecin','Lublin',
  'Białystok','Katowice','Radom','Rzeszów','Olsztyn','Toruń','Bydgoszcz'
];

function genHouseNumber(){
  const base = String(randInt(1, 200));
  const suffixChance = Math.random();
  if (suffixChance < 0.12) return `${base}${String.fromCharCode(65 + randInt(0,2))}`;
  if (suffixChance < 0.28) return `${base}/${randInt(1,50)}`;
  if (suffixChance < 0.34) return `${base}-${randInt(1,10)}`;
  return base;
}

function genApartmentNumber(){
  if (Math.random() < 0.35) return "";
  const base = String(randInt(1, 200));
  if (Math.random() < 0.2) return `${base}${String.fromCharCode(65 + randInt(0,1))}`;
  return base;
}

function genPostalCode(){
  const a = String(randInt(0,99)).padStart(2,'0');
  const b = String(randInt(0,999)).padStart(3,'0');
  return `${a}-${b}`;
}

function genPhone(){
  const providerFirst = [50,51,53,57,60,66,69,72,73,78,88];
  const p = rnd(providerFirst);
  const rest1 = String(randInt(100,999));
  const rest2 = String(randInt(100,999));
  return `+48 ${p}-${rest1}-${rest2}`;
}

function genDOB(){
  const year = randInt(1985, 2005);
  const month = randInt(1,12);
  const day = randInt(1, (new Date(year, month, 0)).getDate());
  const mm = String(month).padStart(2,'0');
  const dd = String(day).padStart(2,'0');
  return `${year}-${mm}-${dd}`;
}

function makeCustomer(firstName, lastName) {
  const street = rnd(streets);
  const town = rnd(towns);
  const houseNumber = genHouseNumber();
  const apartmentNumber = genApartmentNumber();
  const postalCode = genPostalCode();
  return {
    firstName,
    lastName,
    streetName: `${street}`,
    houseNumber,
    apartmentNumber,
    postalCode,
    town,
    phoneNumber: genPhone(),
    dateOfBirth: genDOB()
  };
}

async function main(){
  if (playersRaw.length === 0){
    console.error('No players found in file.');
    process.exit(2);
  }

  const added = playersRaw.map(nameLine => {
    const parts = nameLine.split(/\s+/);
    if (parts.length === 1) return makeCustomer(parts[0], '');
    const first = parts[0];
    const last = parts.slice(1).join(' ');
    return makeCustomer(first, last);
  });

  const payload = {
    Added: added,
    Updated: [],
    DeletedIds: []
  };

  const url = `${apiBase}/api/customers/batch`;
  console.log(`Posting ${added.length} records to ${url} ...`);
  try {
    const res = await fetchFn(url, {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const txt = await res.text();
      console.error('Server returned error:', res.status, res.statusText, '\n', txt);
      process.exit(3);
    }
    const json = await res.json();
    console.log('Import completed. Server returned', Array.isArray(json) ? `${json.length} customers` : json);
  } catch (err) {
    console.error('Request failed:', err);
    process.exit(4);
  }
}

main();

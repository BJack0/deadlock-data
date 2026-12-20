import fs from 'fs';

// Placeholder: load raw data and write a simplified snapshot
const heroesRaw = JSON.parse(fs.readFileSync('data/raw/heroes.json', 'utf8'));
const itemsRaw = JSON.parse(fs.readFileSync('data/raw/items.json', 'utf8'));

// Simplified example structure
const snapshot = {
  version: '1.0.0',
  fetchedAt: new Date().toISOString(),
  heroes: heroesRaw.map((h:any)=>({id:h.id, name:h.name})),
  items: itemsRaw.map((i:any)=>({id:i.id, name:i.name}))
};
fs.mkdirSync('data/snapshot', {recursive:true});
fs.writeFileSync('data/snapshot/heroSnapshot.json', JSON.stringify(snapshot,null,2));
console.log('Normalized snapshot written');
import fs from 'fs';
import fetch from 'node-fetch';

const HEROES_URL = 'https://api.deadlock-api.com/v1/assets/heroes';
const ITEMS_URL = 'https://api.deadlock-api.com/v1/assets/items';

async function main() {
  const [heroesRes, itemsRes] = await Promise.all([
    fetch(HEROES_URL),
    fetch(ITEMS_URL)
  ]);
  if (!heroesRes.ok || !itemsRes.ok) {
    console.error('Failed to fetch data');
    process.exit(1);
  }
  const heroes = await heroesRes.json();
  const items = await itemsRes.json();

  // Write raw snapshots for audit
  fs.mkdirSync('data/raw', { recursive: true });
  fs.writeFileSync('data/raw/heroes.json', JSON.stringify(heroes, null, 2));
  fs.writeFileSync('data/raw/items.json', JSON.stringify(items, null, 2));
  console.log('Fetched raw data');

  // TODO: process and write normalized snapshot
}

main();

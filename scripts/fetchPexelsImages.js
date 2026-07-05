const fs = require('fs/promises');
const path = require('path');
const axios = require('axios');

const PEXELS_API_KEY = 'BD2nOOLTwtDhKk6FqikkVIJzPSDSfGX3ZysuoFPlyLDiHwQ4SemSdKAJ';

const PRODUCTS_IN = path.join(__dirname, '..', 'assets', 'mock', 'products.json');
const PRODUCTS_OUT = path.join(__dirname, '..', 'assets', 'mock', 'products-final.json');

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function getFallbackImage() {
  // Safe, verified Unsplash direct URLs that represent medicine/supplements/herbal
  const fallbacks = [
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80', // green herbal bottle
    'https://images.unsplash.com/photo-1584308666744-24d5e47854cf?auto=format&fit=crop&w=800&q=80', // pills / bottle
    'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=800&q=80', // capsules
    'https://images.unsplash.com/photo-1615486363972-f79e5d7c2f8a?auto=format&fit=crop&w=800&q=80', // herbal powder
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80'  // essential oil bottle
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

function generateSearchQuery(title, category) {
  const t = title.toLowerCase();
  
  if (t.includes('capsules')) return 'herbal supplement capsules bottle';
  if (t.includes('tablets')) return 'herbal tablets medicine bottle';
  if (t.includes('churna') || t.includes('powder')) return 'herbal powder jar container';
  if (t.includes('juice')) return 'ayurvedic juice bottle';
  if (t.includes('syrup')) return 'cough syrup bottle';
  if (t.includes('drops')) return 'herbal drops bottle';
  if (t.includes('oil')) return 'ayurvedic hair oil bottle';
  if (t.includes('chyawanprash')) return 'chyawanprash jar';
  if (t.includes('balm')) return 'pain relief balm jar';
  
  return `ayurvedic ${category.replace('-', ' ')} packaging bottle`;
}

async function verifyImageUrl(url) {
  try {
    const response = await axios.head(url, { timeout: 5000 });
    if (response.status === 200 && response.headers['content-type']?.startsWith('image/')) {
      return true;
    }
  } catch (error) {
    try {
       // Sometimes HEAD fails due to server config, fallback to GET with stream to just read headers
       const getResponse = await axios.get(url, { responseType: 'stream', timeout: 5000 });
       getResponse.data.destroy(); // Abort download
       if (getResponse.status === 200 && getResponse.headers['content-type']?.startsWith('image/')) {
         return true;
       }
    } catch(e) {
       return false;
    }
  }
  return false;
}

const AVOID_WORDS = ['people', 'person', 'woman', 'man', 'girl', 'boy', 'landscape', 'scenery', 'nature only', 'tree', 'random leaves'];

function scoreImage(image) {
  const alt = (image.alt || '').toLowerCase();
  let score = 0;
  if (AVOID_WORDS.some(word => alt.includes(word))) return -1;
  if (alt.includes('bottle') || alt.includes('jar') || alt.includes('medicine') || alt.includes('packaging')) score += 10;
  return score;
}

async function fetchFromPexels(query) {
  try {
    const response = await axios.get(`https://api.pexels.com/v1/search`, {
      params: { query, per_page: 15, orientation: 'square' },
      headers: { Authorization: PEXELS_API_KEY }
    });
    
    const photos = response.data.photos || [];
    let bestPhoto = null;
    let bestScore = -1;
    
    for (const photo of photos) {
      const score = scoreImage(photo);
      if (score > bestScore) {
        bestScore = score;
        bestPhoto = photo;
      }
    }
    
    if (bestScore === -1 && photos.length > 0) return photos[0];
    return bestPhoto;
  } catch (error) {
    console.error(`Pexels error for "${query}":`, error.message);
    return null;
  }
}

async function main() {
  try {
    console.log(`Reading ${PRODUCTS_IN}...`);
    const data = await fs.readFile(PRODUCTS_IN, 'utf-8');
    const products = JSON.parse(data);
    const finalProducts = [];
    
    let successCount = 0;
    let replacedCount = 0;
    let failedCount = 0;
    
    for (let i = 0; i < products.length; i++) {
      const p = products[i];
      console.log(`\n[${i + 1}/${products.length}] Processing: ${p.title}`);
      
      const query = generateSearchQuery(p.title, p.category);
      let photo = await fetchFromPexels(query);
      
      let imageUrl = null;
      let valid = false;

      if (photo && photo.src) {
         imageUrl = photo.src.large || photo.src.medium || photo.src.original;
         valid = await verifyImageUrl(imageUrl);
      }

      if (!valid) {
         console.log(`  Pexels image invalid or not found for "${query}". Using fallback...`);
         imageUrl = getFallbackImage();
         valid = await verifyImageUrl(imageUrl);
         replacedCount++;
      }

      if (valid) {
         successCount++;
         console.log(`  ✔ Valid image found: ${imageUrl}`);
      } else {
         failedCount++;
         console.log(`  ❌ Failed to verify image`);
      }
      
      finalProducts.push({
        ...p,
        thumbnail: imageUrl,
        images: [imageUrl, imageUrl, imageUrl]
      });
      
      await delay(300);
    }
    
    await fs.writeFile(PRODUCTS_OUT, JSON.stringify(finalProducts, null, 2), 'utf-8');
    
    console.log(`\n-----------------------------------------`);
    console.log(`✔ Total Products: ${products.length}`);
    console.log(`✔ Images Found: ${successCount}`);
    console.log(`✔ Images Replaced (Fallback): ${replacedCount}`);
    console.log(`✔ Failed Products: ${failedCount}`);
    console.log(`✔ Success Rate: ${((successCount / products.length) * 100).toFixed(2)}%`);
    console.log(`-----------------------------------------`);
    
  } catch (error) {
    console.error("Script failed:", error);
  }
}

main();

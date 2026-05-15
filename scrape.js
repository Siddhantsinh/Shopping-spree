import google from 'googlethis';
import fs from 'fs';
import { products } from './src/data/products.js';

async function updateImages() {
  console.log("Starting web scrape for exact product images...");
  
  const updatedProducts = [...products];

  for (let i = 0; i < updatedProducts.length; i++) {
    const p = updatedProducts[i];
    console.log(`[${i+1}/${updatedProducts.length}] Scraping image for: ${p.brand} ${p.name}...`);
    
    try {
      const images = await google.image(`${p.brand} ${p.name} stationery high res -site:pinterest.com`, { safe: false });
      
      if (images && images.length > 0) {
        // Find the best image (avoiding base64 or weird short domains if possible)
        let bestImage = images.find(img => img.url.startsWith('http') && !img.url.includes('lookaside') && !img.url.includes('fbsbx'));
        
        if (bestImage) {
          updatedProducts[i].image = bestImage.url;
          console.log(` ---> Found: ${bestImage.url}`);
        } else {
          console.log(` ---> No suitable image found. Keeping default.`);
        }
      }
    } catch (e) {
      console.log(` ---> Scrape error for ${p.name}: ${e.message}`);
    }
    
    // Slight delay to avoid rate limits
    await new Promise(r => setTimeout(r, 800));
  }

  // Rewrite the products.js file
  const newContent = `export const products = ${JSON.stringify(updatedProducts, null, 2)};\n`;
  fs.writeFileSync('./src/data/products.js', newContent);
  console.log("Successfully scraped over internet and updated src/data/products.js with exact photos!");
}

updateImages();

/* eslint-disable @typescript-eslint/no-unused-vars */
import puppeteer from 'puppeteer';

async function testScraper(trackingNumber) {
  console.log(`Starting scraper for tracking number: ${trackingNumber}`);
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36');

  console.log("Navigating...");
  await page.goto(`https://parcelsapp.com/en/tracking/${trackingNumber}`, { waitUntil: 'networkidle2', timeout: 30000 });

  console.log("Waiting for selectors...");
  try {
    await page.waitForSelector('.tracking-result-wrapper, #trk-info, #parcel-not-found, .tracking-events', { timeout: 15000 });
    console.log("Found a selector!");
  } catch (e) {
    console.log("Timeout waiting for selector.");
    await browser.close();
    return;
  }
  
  const result = await page.evaluate(() => {
    const notFound = document.querySelector('#parcel-not-found');
    if (notFound && notFound.computedStyleMap().get('display').value !== 'none') {
      return { status: "not found" };
    }
    
    return { status: "found" };
  });

  console.log("Result:", result);
  await browser.close();
}

testScraper("BR005659890MG").catch(console.error);

//install puppeteer => npm i puppeteer
const puppeteer = require('puppeteer');
async function main(){
    //launch browser
   const browser  = await puppeteer.launch({headless:false});
   //create new page
   const page = await browser.newPage();
   // go to the url
   await page.goto('http://127.0.0.1:5500/E2E/app.html');
   await page.type('input[id=email]', 'test@email.com') ;
   await page.type('input[id=password]', 'password') ;
   await page.waitForTimeout(5000);
   await page.click('input[id=submit]') ;
  
}
main();
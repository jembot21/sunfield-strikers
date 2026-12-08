// Run in a browser-capable environment: node tools/capture.mjs.
// Start the game first with node serve.ts --port 8123.
import {createRequire} from 'node:module';
import {readFileSync,statSync} from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const shot of JSON.parse(readFileSync('shots.json','utf8'))){
  await page.goto(`http://localhost:8123/${shot.query}`);
  await page.waitForFunction(()=>window.__shotReady);
  const path=`screenshots/${shot.name}`;
  await page.screenshot({path,type:'jpeg',quality:85});
  if(statSync(path).size>262144)throw Error(`${path} exceeds 256 KiB`);
  console.log(path);
 }
 if(errors.length)throw Error(errors.join('\n'));
 await page.goto('http://localhost:8123/');
 await page.keyboard.press('Enter');await page.waitForTimeout(1750);
 const before=await page.evaluate(()=>window.__sunfield.players[3].x);
 await page.keyboard.down('ArrowRight');await page.waitForTimeout(500);await page.keyboard.up('ArrowRight');
 const after=await page.evaluate(()=>window.__sunfield.players[3].x);
 if(after-before<20)throw Error('Real keyboard movement failed');
 await page.screenshot({path:'/tmp/sunfield-live.jpg',type:'jpeg',quality:88});
 console.log('Live Enter and movement passed; open every capture for visual inspection.');
}finally{await browser.close();}

// 全画面を撮る: node shots.mjs [接頭辞]（server は python3 -m http.server 8790）
import './mute-auto.mjs'
import { chromium } from 'playwright'
const P = process.argv[2] || 'a', U = process.env.URL || 'http://localhost:8790/'
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:390,height:844}, deviceScaleFactor:2, hasTouch:true })
const err=[]; p.on('pageerror',e=>err.push(e.message)); p.on('console',m=>{ if(m.type()==='error') err.push(m.text()) })
await p.goto(U+'?t='+Date.now()); await p.waitForFunction(()=>window.__sortingReady); await p.waitForTimeout(800)
await p.screenshot({path:`shots/${P}1_home.png`})
await p.getByText('出勤する').first().click(); await p.waitForTimeout(600); await p.screenshot({path:`shots/${P}2_jobs.png`})
await p.getByText('宅配').first().click(); await p.waitForTimeout(6000); await p.screenshot({path:`shots/${P}3_work.png`})
// 何も取らずに流して早上がり→給与明細
await p.waitForFunction(()=>/給与|明細/.test(document.body.innerText) && [...document.querySelectorAll('.overlay')].some(o=>!o.classList.contains('hide')&&/明細|給/.test(o.innerText)),null,{timeout:90000}).catch(()=>{})
await p.waitForTimeout(1500); await p.screenshot({path:`shots/${P}4_pay.png`})
await p.evaluate(()=>window.__sorting.ending('saving')).catch(()=>p.evaluate(()=>window.__sorting.ending('bankrupt')))
await p.waitForTimeout(1500); await p.screenshot({path:`shots/${P}5_end.png`})
console.log('err',err.length, err.slice(0,3), 'sound', JSON.stringify(await p.evaluate(()=>Snd.played)))
await b.close()

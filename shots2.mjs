// 遊ぶ・買い物・食事・一日の精算・結果の画面を撮る
import './mute-auto.mjs'
import { chromium } from 'playwright'
const P = process.argv[2] || 'c'
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:390,height:844}, deviceScaleFactor:2, hasTouch:true })
const err=[]; p.on('pageerror',e=>err.push(e.message))
await p.goto('http://localhost:8790/?t='+Date.now()); await p.waitForFunction(()=>window.__sortingReady); await p.waitForTimeout(600)
await p.click('#aPlay'); await p.waitForTimeout(500); await p.screenshot({path:`shots/${P}6_play.png`}); await p.click('#btnPlayBack')
await p.click('#aShop'); await p.waitForTimeout(500); await p.screenshot({path:`shots/${P}7_shop.png`}); await p.click('#btnShopBack')
await p.click('#aSleep'); await p.waitForTimeout(700); await p.screenshot({path:`shots/${P}8_market.png`})
await p.locator('#marketList button:not([disabled])').first().click(); await p.waitForTimeout(2500); await p.screenshot({path:`shots/${P}9_day.png`})
await p.evaluate(()=>window.__sorting.ending('bankrupt')); await p.waitForTimeout(1200); await p.screenshot({path:`shots/${P}10_end.png`})
console.log('err',err)
await b.close()

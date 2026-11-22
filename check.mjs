// 音と画面の確認: 3サイズ×Chromium/WebKit。音は鳴らさず回数と読み込みで見る
import './mute-auto.mjs'
import { chromium, webkit } from 'playwright'
let ng = 0
for (const [n,bt] of [['chromium',chromium],['webkit',webkit]]) for (const [w,h] of [[360,640],[390,844],[430,932]]) {
 const b=await bt.launch(); const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true}); const err=[]
 p.on('pageerror',e=>err.push(e.message)); p.on('requestfailed',r=>err.push('失敗 '+r.url()))
 await p.goto('http://localhost:8790/?t='+Date.now()); await p.waitForFunction(()=>window.__sortingReady)
 await p.mouse.click(5,h/2); await p.waitForTimeout(300)
 const over = async () => p.evaluate(()=>{ const W=innerWidth; return [...document.querySelectorAll('.overlay:not(.hide) *')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && (r.right>W+1||r.left<-1)}).length })
 const o1 = await over()
 await p.click('#aWork'); await p.waitForTimeout(400); const o2 = await over()
 await p.locator('#jobList button:not([disabled])').first().click(); await p.waitForTimeout(4000)
 for (let i=0;i<6;i++){ await p.click('#btnGrab'); await p.waitForTimeout(250) }
 await p.keyboard.press('ArrowUp'); await p.waitForTimeout(300)
 const r = await p.evaluate(()=>({played:Snd.played, loops:Snd.playing(), bufs:Object.values(Snd.bufs).filter(x=>x&&x!=='loading').length, total:Object.keys(Snd.bufs).length, mute:window.__muteOk?window.__muteOk():null}))
 await p.click('#btnMute'); const m = await p.evaluate(()=>[Snd.muted, Snd.master?Snd.master.gain.value:null, document.getElementById('btnMute').textContent])
 await p.click('#btnMute')
 const bad = err.length || o1 || o2 || !r.played.pick && !r.played.empty || r.bufs < 10 || !m[0] || m[1]!==0
 if (bad) ng++
 console.log(n,w,h,'はみ出し',o1,o2,'鳴らした',JSON.stringify(r.played),'鳴っている',r.loops.join('/'),'読み込み',r.bufs+'/'+r.total,'消音',JSON.stringify(m),'無音',r.mute,'エラー',err.slice(0,2))
 await b.close() }
console.log('NG', ng)

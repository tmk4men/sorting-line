// SNS 用の画像（1200x630）を作る: 仕分けラインで荷物が流れている場面＋題名。node og.mjs（server は python3 -m http.server 8790 など）
import './mute-auto.mjs'
import { chromium } from 'playwright';
import fs from 'fs';
const URL = process.env.OG_URL || 'http://localhost:8790/'
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto(URL); await p.waitForTimeout(1200);
await p.getByText('出勤する').first().click(); await p.waitForTimeout(700);
await p.getByText('宅配').first().click(); await p.waitForTimeout(Number(process.env.OG_WAIT || 6000));
const shot = await p.screenshot({ clip: { x: 0, y: 0, width: 390, height: 640 } });
const q = await b.newPage({ viewport: { width: 1200, height: 630 } });
await q.setContent(`<body style="margin:0;width:1200px;height:630px;background:#141822;display:flex;align-items:center;font-family:'Hiragino Sans','Hiragino Kaku Gothic ProN',sans-serif;overflow:hidden">
<img src="data:image/png;base64,${shot.toString('base64')}" style="height:630px;width:auto;display:block;margin-left:70px;border-left:6px solid #f5b335">
<div style="flex:1;padding:0 60px 0 56px;color:#f3f0e8">
<div style="font-size:26px;letter-spacing:.3em;color:#f5b335;font-weight:700">ARUBAITER</div>
<div style="font-size:78px;font-weight:800;line-height:1.15;margin-top:10px">アルバイター<br>じゅん</div>
<div style="font-size:32px;line-height:1.55;margin-top:30px;font-weight:700">流れてくる荷物から<br>自分の番号だけ抜け。</div>
<div style="font-size:26px;line-height:1.6;margin-top:18px;color:#c9c4b8">30日で10万円貯めて、この部屋を出る</div>
</div></body>`);
await q.screenshot({ path: 'og.png' }); await b.close(); console.log('og.png', fs.statSync('og.png').size);

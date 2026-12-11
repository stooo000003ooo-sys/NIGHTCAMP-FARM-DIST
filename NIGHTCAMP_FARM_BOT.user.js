// ==UserScript==
// @name         NIGHTCAMP FARM BOT - AUTO ASSISTANT
// @namespace    nightcamp.bot.tools
// @version      0.4.4
// @updateURL    https://raw.githubusercontent.com/stooo000003ooo-sys/NIGHTCAMP-FARM-DIST/main/NIGHTCAMP_FARM_BOT.user.js
// @downloadURL  https://raw.githubusercontent.com/stooo000003ooo-sys/NIGHTCAMP-FARM-DIST/main/NIGHTCAMP_FARM_BOT.user.js
// @description  Supervises free AUTO and assists native Dash only during the game's active Travel movement; recovery remains pending.
// @match        https://play.nightcamp.app/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
  'use strict';
  const GUARD = '__NC_FARM_ASSISTANT_V044__';
  if (window.top !== window.self || window[GUARD]) return;
  window[GUARD] = true;
  const bootAt = Date.now();
  const gameReady = () => {
    const n = window.NC;
    return !!(n && n.game && n.game.player && n.Online && n.Online.snap && n.Online.snap.self);
  };

  function init() {
    if (!gameReady() || document.getElementById('nc-farm-assistant-v044')) return;
    const panel = document.createElement('section');
    panel.id = 'nc-farm-assistant-v044';
    panel.innerHTML = '<header><div class="brand"><span class="mark">N</span><span><b>NIGHTCAMP</b><small>FARM ASSISTANT · 0.4.4</small></span></div><button class="update-dot" type="button" title="ตรวจพบเวอร์ชันใหม่" aria-label="มีอัปเดตใหม่" hidden></button><button class="collapse" type="button" aria-label="ย่อหน้าต่าง" title="ย่อหน้าต่าง">−</button></header><div class="settings"><div class="caption">การทำงาน</div><label><input class="auto" type="checkbox" checked><span>ใช้ AUTO ฟรีของเกม</span></label><div class="feature"><i>↗</i><span><b>เดิน + Dash</b><small>ช่วย Dash ระหว่างเดินด้วยคำสั่งเกม</small></span><em>ทดลอง</em></div><div class="feature"><i>⤴</i><span><b>ฟื้นตัวและวาร์ปกลับ</b><small>ใช้ปุ่มและเมนูวาร์ปของเกม</small></span><em>รอเชื่อม</em></div></div><div class="status"><i></i><span>พร้อมทำงาน</span></div><div class="detail">เกมจัดการต่อสู้และเก็บไอเทมเอง</div><div class="actions"><button class="run">เริ่มดูแล AUTO</button><button class="stop" disabled>หยุด</button><button class="report">คัดลอกรายงาน</button></div><footer>RUN ควบคุม AUTO · STOP ปิด AUTO และหยุดการเดิน</footer>';
    const style = document.createElement('style');
    style.textContent = '#nc-farm-assistant-v044{position:fixed;z-index:2147483647;right:16px;bottom:16px;width:286px;color:#e8edf4;background:rgba(17,25,36,.94);border:1px solid rgba(153,177,198,.24);border-radius:13px;box-shadow:0 12px 34px #0007;backdrop-filter:blur(13px);font:12px/1.45 Inter,system-ui,sans-serif;overflow:hidden}#nc-farm-assistant-v044 header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:linear-gradient(110deg,#283b4c,#1c2938);border-bottom:1px solid #ffffff12}#nc-farm-assistant-v044 .brand{display:flex;align-items:center;gap:9px;letter-spacing:.05em}#nc-farm-assistant-v044 .mark{display:grid;place-items:center;width:27px;height:27px;border-radius:8px;background:linear-gradient(145deg,#7aa9b2,#3f6979);font-weight:800}#nc-farm-assistant-v044 .brand b,#nc-farm-assistant-v044 .brand small{display:block}#nc-farm-assistant-v044 .brand b{font-size:11px}#nc-farm-assistant-v044 .brand small{font-size:9px;color:#93a8ba;letter-spacing:.1em}#nc-farm-assistant-v044 button{border:1px solid #ffffff12;border-radius:7px;padding:7px 9px;color:#eaf1f7;background:#34485c;cursor:pointer;font:600 11px system-ui}#nc-farm-assistant-v044 button:disabled{opacity:.4;cursor:not-allowed}#nc-farm-assistant-v044 .collapse{border:0;background:#ffffff12;font-size:16px;line-height:1;color:#d6e3ec;padding:4px 8px;min-width:27px}#nc-farm-assistant-v044 .settings{padding:11px 12px 9px;border-bottom:1px solid #ffffff0d}#nc-farm-assistant-v044 .caption{font-size:10px;font-weight:700;color:#91a8bb;letter-spacing:.1em;margin-bottom:8px}#nc-farm-assistant-v044 label{display:flex;align-items:center;gap:8px;color:#e1e9f0}#nc-farm-assistant-v044 input{accent-color:#79b2a0;width:14px;height:14px;margin:0}#nc-farm-assistant-v044 .feature{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:9px;border-top:1px solid #ffffff0d}#nc-farm-assistant-v044 .feature i{display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#293a4a;color:#9fc4c3;font-style:normal;font-size:15px}#nc-farm-assistant-v044 .feature span{flex:1}#nc-farm-assistant-v044 .feature b,#nc-farm-assistant-v044 .feature small{display:block}#nc-farm-assistant-v044 .feature b{font-size:11px}#nc-farm-assistant-v044 .feature small{font-size:9px;color:#8498aa}#nc-farm-assistant-v044 .feature em{font-style:normal;font-size:9px;color:#d3b77d}#nc-farm-assistant-v044 .status{display:flex;align-items:center;gap:8px;padding:11px 12px 3px;color:#a9d9c0;font-weight:650}#nc-farm-assistant-v044 .status i{width:7px;height:7px;border-radius:50%;background:#70bd91;box-shadow:0 0 8px #70bd9166}#nc-farm-assistant-v044 .detail{padding:2px 12px 10px;color:#9eafc1;font-size:10px;min-height:14px}#nc-farm-assistant-v044 .actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:0 12px 10px}#nc-farm-assistant-v044 .run{grid-column:1/-1;background:linear-gradient(100deg,#397b69,#356b65);padding:9px}#nc-farm-assistant-v044 .stop{background:#63414a}#nc-farm-assistant-v044 .report{background:#293949;color:#c0ccda}#nc-farm-assistant-v044 footer{padding:0 12px 10px;text-align:center;color:#74899d;font-size:9px}@media(max-width:480px){#nc-farm-assistant-v044{right:8px;bottom:8px;width:min(286px,calc(100vw - 16px))}}';
    style.textContent += '#nc-farm-assistant-v044.collapsed{width:78px!important}#nc-farm-assistant-v044.collapsed header{padding:8px 9px}#nc-farm-assistant-v044.collapsed .brand>span:last-child{display:none}#nc-farm-assistant-v044.collapsed .brand{gap:0}#nc-farm-assistant-v044.collapsed .collapse{margin-left:auto}#nc-farm-assistant-v044.collapsed .settings,#nc-farm-assistant-v044.collapsed .status,#nc-farm-assistant-v044.collapsed .detail,#nc-farm-assistant-v044.collapsed .actions,#nc-farm-assistant-v044.collapsed footer{display:none}';
    style.textContent += '#nc-farm-assistant-v044 header{user-select:none}#nc-farm-assistant-v044 .update-dot{width:10px;height:10px;min-width:10px;padding:0;border:0;border-radius:50%;background:#ff4d5e;box-shadow:0 0 0 0 #ff4d5e99;animation:ncUpdatePulse 1.15s infinite;margin-left:auto;margin-right:9px}#nc-farm-assistant-v044 .update-dot[hidden]{display:none}@keyframes ncUpdatePulse{0%{box-shadow:0 0 0 0 #ff4d5e99;opacity:1}70%{box-shadow:0 0 0 7px #ff4d5e00;opacity:.75}100%{box-shadow:0 0 0 0 #ff4d5e00;opacity:1}}#nc-update-dialog{position:fixed;z-index:2147483647;right:20px;bottom:20px;width:min(320px,calc(100vw - 32px));padding:14px;border:1px solid #ffffff26;border-radius:12px;background:#172333;color:#edf4fa;box-shadow:0 12px 36px #0009;font:12px/1.5 system-ui,sans-serif}#nc-update-dialog b{display:block;margin-bottom:5px;font-size:13px}#nc-update-dialog p{margin:0 0 12px;color:#b8c7d5}#nc-update-dialog .buttons{display:flex;gap:8px}#nc-update-dialog button{flex:1;padding:8px;border:0;border-radius:7px;background:#397b69;color:white;font-weight:700;cursor:pointer}#nc-update-dialog .later{background:#34485c}';
    document.head.appendChild(style);
    document.body.appendChild(panel);
    const $ = s => panel.querySelector(s);
    $('.collapse').addEventListener('click', () => {
      const collapsed = panel.classList.toggle('collapsed');
      $('.collapse').textContent = collapsed ? '+' : '−';
      $('.collapse').title = collapsed ? 'ขยายหน้าต่าง' : 'ย่อหน้าต่าง';
      $('.collapse').setAttribute('aria-label', $('.collapse').title);
      if (!collapsed && panel.style.left !== '') {
        const rect = panel.getBoundingClientRect(), pos = clampPanel(rect.left, rect.top);
        panel.style.left = pos.left + 'px'; panel.style.top = pos.top + 'px';
      }
    });
    const DRAG_KEY = 'nc-farm-assistant-position-v044';
    const dragHeader = panel.querySelector('header');
    const clampPanel = (left, top) => ({
      left: Math.max(4, Math.min(window.innerWidth - panel.offsetWidth - 4, left)),
      top: Math.max(4, Math.min(window.innerHeight - panel.offsetHeight - 4, top))
    });
    try {
      const saved = JSON.parse(localStorage.getItem(DRAG_KEY) || 'null');
      if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
        const pos = clampPanel(saved.left, saved.top);
        panel.style.left = pos.left + 'px'; panel.style.top = pos.top + 'px';
        panel.style.right = 'auto'; panel.style.bottom = 'auto';
      }
    } catch (_) {}
    let dragState = null;
    dragHeader.style.cursor = 'move';
    dragHeader.style.touchAction = 'none';
    dragHeader.addEventListener('pointerdown', event => {
      if (event.target.closest('button')) return;
      const rect = panel.getBoundingClientRect();
      dragState = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
      try { dragHeader.setPointerCapture(event.pointerId); } catch (_) {}
      event.preventDefault();
    });
    dragHeader.addEventListener('pointermove', event => {
      if (!dragState) return;
      const pos = clampPanel(dragState.left + event.clientX - dragState.x, dragState.top + event.clientY - dragState.y);
      panel.style.left = pos.left + 'px'; panel.style.top = pos.top + 'px';
      panel.style.right = 'auto'; panel.style.bottom = 'auto';
    });
    const endDrag = () => {
      if (!dragState) return;
      dragState = null;
      try {
        const rect = panel.getBoundingClientRect();
        localStorage.setItem(DRAG_KEY, JSON.stringify({left:rect.left,top:rect.top}));
      } catch (_) {}
    };
    dragHeader.addEventListener('pointerup', endDrag);
    dragHeader.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', () => {
      if (panel.isConnected && panel.style.left !== '') {
        const rect = panel.getBoundingClientRect(), pos = clampPanel(rect.left, rect.top);
        panel.style.left = pos.left + 'px'; panel.style.top = pos.top + 'px';
      }
    });
    const UPDATE_MANIFEST = 'https://raw.githubusercontent.com/stooo000003ooo-sys/NIGHTCAMP-FARM-DIST/main/manifest.json';
    const CURRENT_VERSION = '0.4.4';
    let updateDialog = null;
    const newerVersion = (a,b) => {
      const aa=String(a||'0').split('.').map(x=>parseInt(x,10)||0), bb=String(b||'0').split('.').map(x=>parseInt(x,10)||0);
      for(let i=0;i<Math.max(aa.length,bb.length);i++){const d=(aa[i]||0)-(bb[i]||0);if(d)return d>0;}
      return false;
    };
    const showUpdate = manifest => {
      const dot=$('.update-dot'); dot.hidden=false;
      dot.onclick=()=>{
        if(updateDialog){updateDialog.remove();updateDialog=null;return;}
        updateDialog=document.createElement('div'); updateDialog.id='nc-update-dialog';
        const title=document.createElement('b'); title.textContent='มี NIGHTCAMP เวอร์ชันใหม่';
        const message=document.createElement('p'); message.textContent='เวอร์ชันปัจจุบัน '+CURRENT_VERSION+' · เวอร์ชันใหม่ '+manifest.latestVersion+'. กดเปิดหน้าไฟล์เพื่ออัปเดตเอง เมื่อพร้อมแล้วค่อยรีเกมด้วย F5';
        const buttons=document.createElement('div'); buttons.className='buttons';
        const open=document.createElement('button'); open.textContent='เปิดหน้าอัปเดต'; open.onclick=()=>window.open(manifest.releasePage,'_blank','noopener');
        const later=document.createElement('button'); later.className='later'; later.textContent='ไว้ก่อน'; later.onclick=()=>{updateDialog.remove();updateDialog=null;};
        buttons.append(open,later); updateDialog.append(title,message,buttons); document.body.appendChild(updateDialog);
      };
    };
    const checkForUpdate = async () => {
      try {
        const response=await fetch(UPDATE_MANIFEST,{cache:'no-store',credentials:'omit'});
        if(!response.ok) throw new Error('HTTP '+response.status);
        const manifest=await response.json();
        if(manifest && newerVersion(manifest.latestVersion,CURRENT_VERSION)) showUpdate(manifest);
      } catch(error) { console.warn('[NIGHTCAMP FARM BOT] update check failed:',String(error)); }
    };
    checkForUpdate();
    const updateCheckTimer=setInterval(checkForUpdate,10*60*1000);
    let active = false, timer = null, lastAuto = null, autoOffSince = 0, travelWasOn = false, lastDashPress = 0, dashRequestedByBot = false;
    const events = [];
    const N = () => window.NC;
    const show = (a,b) => { $('.status span').textContent=a; $('.detail').textContent=b||''; };
    const log = (type,detail) => { events.push({at:new Date().toISOString(),type,detail}); if(events.length>100) events.shift(); };
    const setAuto = wanted => {
      const n=N();
      if(!n||!n.Auto||typeof n.Auto.toggle!=='function') return false;
      if(!!n.Auto.on!==!!wanted) { try { n.Auto.toggle(n.game); } catch(e) { log('auto_toggle_error',String(e)); return false; } }
      return !!n.Auto.on===!!wanted;
    };
    const report = () => {
      const n=N(), p=n&&n.game&&n.game.player;
      return {tool:'NIGHTCAMP FARM BOT',version:'0.4.4',capturedAt:new Date().toISOString(),active,autoOn:!!(n&&n.Auto&&n.Auto.on),player:p?{x:p.x,y:p.y}:null,
        playerRelevantKeys:p?Object.keys(p).filter(k=>/dead|alive|hp|health|state|move|dash|attack|action/i.test(k)).slice(0,60):[],
        dash:n&&n.game&&n.game.player?{cooldown:Number(n.game.player.cd&&n.game.player.cd.dash)||0,want:!!(n.DASH&&n.DASH.want)}:null,travel:n&&n.Travel?{on:!!n.Travel.on,target:n.Travel.target||null}:null,apiNames:n?{auto:Object.keys(n.Auto||{}).filter(k=>/toggle|on|attack|counter|retaliat/i.test(k)),travel:Object.keys(n.Travel||{}).filter(k=>/go|stop|path|target|dash|move/i.test(k)),clickMove:Object.keys(n.ClickMove||{}).filter(k=>/go|move|stop/i.test(k)),dash:Object.keys(n.DASH||{}).filter(k=>/press|cdOf|view/i.test(k)),map:Object.keys(n).filter(k=>/map|warp|teleport|respawn|revive|dash/i.test(k))}:null,events:events.slice(-60)};
    };
    const stop = why => {
      if(timer) clearInterval(timer); timer=null; active=false;
      const n=N();
      if(dashRequestedByBot && n && n.DASH) { n.DASH.want=false; dashRequestedByBot=false; }
      if(n&&n.Travel&&n.Travel.on&&typeof n.Travel.stop==='function') { try { n.Travel.stop('หยุดตามคำสั่งผู้เล่น'); } catch(e) { log('travel_stop_error',String(e)); } }
      if(n&&n.Auto&&typeof n.Auto.toggle==='function') setAuto(false);
      if(n&&n.ClickMove&&typeof n.ClickMove.stopWalk==='function') { try { n.ClickMove.stopWalk(); } catch(e) { log('click_move_stop_error',String(e)); } }
      $('.run').disabled=false; $('.stop').disabled=true; show('หยุดแล้ว',why||'หยุดตามคำสั่งผู้เล่น'); log('stopped',why||'user');
    };
    const tick = () => {
      const n=N();
      if(!n||!n.game||!n.game.player||!n.Online||!n.Online.snap) { show('ข้อมูลเกมไม่พร้อม','หยุดตรวจสอบเพื่อความปลอดภัย'); log('game_context_missing','poll'); stop('ข้อมูลเกมไม่พร้อม'); return; }
      const on=!!(n.Auto&&n.Auto.on);
      if(on!==lastAuto) { log('auto_state_changed',on?'ON':'OFF'); lastAuto=on; }
      const p=n.game.player, travel=n.Travel, traveling=!!(travel&&travel.on&&travel.target);
      if(traveling) {
        travelWasOn=true;
        const moving=!!p.moving, dash=n.DASH;
        const dashCd=Number(p.cd&&p.cd.dash)||0;
        if(moving && dash && typeof dash.press==='function' && dashCd<=0 && !dash.want && Date.now()-lastDashPress>1200) {
          try { dash.press(); lastDashPress=Date.now(); dashRequestedByBot=true; log('dash_requested','native DASH.press during native Travel'); }
          catch(e) { log('dash_request_error',String(e)); }
        }
        show('กำลังเดินตามคำสั่งเกม', 'Dash ช่วยระหว่างเดิน · คูลดาวน์ '+(dashCd>0?dashCd.toFixed(1)+' วิ':'พร้อม'));
      } else {
        if(travelWasOn) {
          travelWasOn=false;
          if(active && $('.auto').checked) {
            const restored=setAuto(true);
            log('travel_finished',restored?'AUTO restored':'AUTO restore failed');
          }
          if(dashRequestedByBot && n.DASH) { n.DASH.want=false; dashRequestedByBot=false; }
        }
        if(on) { autoOffSince=0; show('AUTO กำลังทำงาน','ปล่อยให้เกมต่อสู้และเก็บไอเทมตามระบบของเกม'); }
        else { if(!autoOffSince) autoOffSince=Date.now(); const sec=Math.floor((Date.now()-autoOffSince)/1000); show('AUTO หยุดทำงาน',sec>5?'หยุดมา '+sec+' วินาที · ตรวจสอบสถานะเกม':'กำลังตรวจสอบการเปลี่ยนสถานะ'); }
      }
    };
    $('.run').addEventListener('click',()=>{
      if(active)return;
      if(!gameReady())return show('เกมยังไม่พร้อม','รอข้อมูลผู้เล่นและ Online snapshot');
      if($('.auto').checked&&!setAuto(true))return show('เปิด AUTO ไม่สำเร็จ','เกมไม่ยืนยันสถานะ AUTO');
      active=true; lastAuto=!!(N().Auto&&N().Auto.on); autoOffSince=0;
      $('.run').disabled=true; $('.stop').disabled=false; log('started','AUTO assistant');
      show(lastAuto?'AUTO กำลังทำงาน':'เริ่มตรวจสอบแล้ว','บอทเฝ้าดูสถานะเท่านั้น · เกมจัดการต่อสู้และเก็บของ');
      timer=setInterval(tick,1000); tick();
    });
    $('.stop').addEventListener('click',()=>stop('หยุดตามคำสั่งผู้เล่น'));
    $('.report').addEventListener('click',async()=>{
      const data=JSON.stringify(report(),null,2);
      try { if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(data);show('คัดลอกรายงานแล้ว','นำรายงานไปวางในแชตได้เลย');}
        else {const box=document.createElement('textarea');box.value=data;box.style.cssText='position:fixed;z-index:2147483647;left:5%;top:5%;width:90%;height:80%;background:#101722;color:#dce8f5';document.body.appendChild(box);box.select();show('เลือกข้อความรายงานแล้ว','กด Ctrl+C เพื่อคัดลอก');}}
      catch(e){show('คัดลอกไม่สำเร็จ',String(e));}
    });
    show('พร้อมทำงาน','RUN เพื่อเปิด AUTO · STOP เพื่อปิด AUTO และหยุดการเดิน');
    console.info('[NIGHTCAMP FARM BOT] v0.4.4 ready; native Travel Dash assist enabled only while native Travel is active.');
  }

  const poll=setInterval(()=>{
    if(gameReady()){clearInterval(poll);setTimeout(init,4000);}
    else if(Date.now()-bootAt>120000){clearInterval(poll);delete window[GUARD];console.warn('[NIGHTCAMP FARM BOT] readiness timeout; HUD not created.');}
  },300);
})();
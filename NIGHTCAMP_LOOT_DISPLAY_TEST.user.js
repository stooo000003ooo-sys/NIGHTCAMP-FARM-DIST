// ==UserScript==
// @name         NIGHTCAMP LOOT DISPLAY TEST
// @namespace    nightcamp.bot.loot.readonly.test
// @version      0.1.0
// @description  Read-only ground-loot visibility test; no movement or pickup actions.
// @match        https://play.nightcamp.app/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
  'use strict';
  const GUARD='__NC_LOOT_DISPLAY_READONLY_TEST__';
  if (window.top!==window.self || window[GUARD]) return;
  window[GUARD]=true;
  const PANEL='nc-loot-display-readonly-test';
  const ready=()=>!!(window.NC&&NC.game&&NC.game.player);
  const boot=Date.now();
  const poll=setInterval(()=>{
    if(!ready()){
      if(Date.now()-boot>120000){clearInterval(poll);delete window[GUARD];}
      return;
    }
    clearInterval(poll);
    if(document.getElementById(PANEL)) return;
    const box=document.createElement('section');
    box.id=PANEL;
    box.innerHTML='<header><b>NIGHTCAMP · LOOT TEST</b><button type="button" aria-label="ย่อ">−</button></header><div class="state">กำลังอ่านข้อมูล…</div><div class="count">—</div><ul></ul><small>READ ONLY · ไม่สั่งเดิน / ไม่สั่งเก็บของ</small>';
    const css=document.createElement('style');
    css.textContent='#'+PANEL+'{position:fixed;z-index:2147483646;left:16px;bottom:16px;width:260px;box-sizing:border-box;padding:10px 12px;border:1px solid #ffffff30;border-radius:10px;background:#111d2beF;color:#e7eff6;box-shadow:0 8px 28px #0008;font:12px/1.45 system-ui,sans-serif}#'+PANEL+' header{display:flex;justify-content:space-between;align-items:center;color:#b9d9d1;font-size:11px}#'+PANEL+' button{border:0;border-radius:5px;background:#34485c;color:white;font-size:15px}#'+PANEL+' .state{margin-top:8px;color:#d9e4ed}#'+PANEL+' .count{margin-top:3px;color:#9fd0b8;font-weight:700}#'+PANEL+' ul{margin:5px 0;padding-left:16px;max-height:105px;overflow:auto;color:#b4c3d1;font-size:10px}#'+PANEL+' small{color:#8094a7;font-size:9px}#'+PANEL+'.mini{width:210px}#'+PANEL+'.mini .state,#'+PANEL+'.mini .count,#'+PANEL+'.mini ul,#'+PANEL+'.mini small{display:none}';
    document.head.appendChild(css);document.body.appendChild(box);
    box.querySelector('button').addEventListener('click',()=>{box.classList.toggle('mini');box.querySelector('button').textContent=box.classList.contains('mini')?'+':'−';});
    const textValue=v=>typeof v==='string'?v.slice(0,40):(typeof v==='number'||typeof v==='boolean'?String(v):'ไม่ทราบ');
    const refresh=()=>{
      const state=box.querySelector('.state'),count=box.querySelector('.count'),list=box.querySelector('ul');
      list.replaceChildren();
      const n=window.NC;
      if(!n||!n.game||!n.game.player){count.textContent='—';state.textContent='เกมยังไม่พร้อม';return;}
      const loot=n.game.loot;
      if(!Array.isArray(loot)){count.textContent='—';state.textContent='ไม่พบ NC.game.loot';return;}
      count.textContent='พบ '+loot.length+' รายการ';
      if(!loot.length){state.textContent='ไม่มีไอเทมบนพื้นในขณะนี้';return;}
      state.textContent='ตัวอย่างข้อมูล '+Math.min(loot.length,5)+' รายการ';
      loot.slice(0,5).forEach((item,i)=>{
        const li=document.createElement('li');
        if(!item||typeof item!=='object'){li.textContent='#'+(i+1)+' · ข้อมูลไม่ทราบ';}
        else{
          const kind=item.mat?'วัสดุ '+textValue(item.mat):(item.kind?'ชนิด '+textValue(item.kind):(item.potion?'ยา '+textValue(item.potion):'ชนิดไม่ทราบ'));
          const xy=Number.isFinite(item.x)&&Number.isFinite(item.y)?' · ('+Math.round(item.x)+', '+Math.round(item.y)+')':'';
          li.textContent=kind+xy;
        }
        list.appendChild(li);
      });
    };
    refresh();
    setInterval(refresh,1000);
    console.info('[NIGHTCAMP LOOT DISPLAY TEST] Read-only panel ready.');
  },500);
})();

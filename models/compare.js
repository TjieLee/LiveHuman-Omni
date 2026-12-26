'use strict';

function createGenerationRadar(){
 const svg=$('generationRadar');
 const series=['h3','s20','s25','kling','wan','ours'];
 const names=series.map(id=>document.querySelector('.mc-legend .mc-'+id).textContent);
 const compactNames=['H3','S 2.0','S 2.5','Kling','Wan','Omni'];
 const tasks={
  appearance:['Appearance','外观控制'],performance:['Motion transfer','动作迁移'],
  voice:['Voice control','音色控制'],joint:['Joint control','联合控制']
 };
 const taskGuide={
  appearance:['Match the face and clothing in the photo.','还原参考图里的<br>人物长相和服装。'],
  performance:['Match the face in the photo and the motion in the video.','让图中人物复现<br>参考视频里的动作。'],
  voice:['Speak the given text in the reference voice.','用参考录音的音色<br>说出指定台词。'],
  joint:['Match each person’s face, motion, voice and dialogue.','让每个角色都匹配指定的<br>长相、动作、音色和台词。']
 };
 const metrics={
  person:['Person DINO','人物 DINO'],garment:['Garment DINO','服装 DINO'],
  identity:['Target identity','人脸相似度'],pose:['Endpoint pose','端点姿态'],
  timbre:['Timbre cosine','音色相似度'],cer:['CER','字错率']
 };
 const short={identity:'Identity',pose:'End pose',timbre:'Timbre',performance:'Motion',voice:'Voice',joint:'Joint'};
 const rows=[
  ['appearance','identity',0.689,0.753,0.778,0.708,0.825,0.806],
  ['appearance','person',0.836,0.836,0.827,0.834,0.887,0.892],
  ['appearance','garment',0.747,0.748,0.719,0.720,0.803,0.828],
  ['performance','identity',0.338,0.780,0.774,0.740,0.823,0.608],
  ['performance','pose',53.253,40.904,53.477,46.035,48.155,70.864],
  ['voice','timbre',0.612,0.560,0.514,0.323,0.631,0.610],
  ['voice','cer',4.618,4.070,2.488,2.017,6.242,8.925],
  ['joint','identity',0.336,0.787,0.813,0.762,0.834,0.636],
  ['joint','pose',44.327,24.296,23.423,43.898,27.463,59.864],
  ['joint','timbre',0.577,0.550,0.492,0.281,0.589,0.577],
  ['joint','cer',6.235,4.078,5.566,5.547,8.814,8.230]
 ];

 const meanRank=[4.750,3.562,3.438,5.000,1.250,3.000];
 function renderTable(){
  const cells=(values,lower)=>{
   const [first,second]=[...new Set(values)].sort((a,b)=>lower?a-b:b-a);
   return values.map(v=>{
    const n=v.toFixed(3);
    return '<td>'+(v===first?'<strong>'+n+'</strong>':v===second?'<u>'+n+'</u>':n)+'</td>';
   }).join('');
  };
  const fit=(full,brief)=>'<span class="mc-full">'+full+'</span><span class="mc-brief">'+brief+'</span>';
  const heads=series.map((id,i)=>
   '<th scope="col" class="mc-'+id+'" aria-label="'+names[i]+'"><span class="mc-line" aria-hidden="true"></span>'+
   fit(names[i].replace(/[- ]/,'$&<br>'),compactNames[i])+'</th>');
  let html='<thead><tr><th scope="col" class="mc-task">'+(lang?'任务':'Task')+'</th><th scope="col">'+
   (lang?'指标':'Metric')+'</th>'+heads.join('')+'</tr></thead>';
  for(const task of Object.keys(tasks)){
   const group=rows.filter(r=>r[0]===task);
   const title=lang?tasks[task][1]:short[task]||tasks[task][0];
   const heading=title+'<span class="mc-task-guide">'+taskGuide[task][lang]+'</span>';
   html+='<tbody><tr class="mc-task-band"><th scope="rowgroup" colspan="7"><span>'+heading+'</span></th></tr>';
   group.forEach(([,metric,...values],i)=>{
    const lower=metric==='cer';
    const label=metrics[metric][lang];
    const metricName=!lang&&short[metric]?fit(label,short[metric]):label;
    html+='<tr>';
    if(!i)html+='<th class="mc-task" scope="rowgroup" rowspan="'+group.length+'">'+heading+'</th>';
    html+='<th scope="row">'+metricName+(lower?' (%) ↓':' ↑')+'</th>'+
     cells(values,lower)+'</tr>';
   });
   html+='</tbody>';
  }
  $('generationTable').innerHTML=html+'<tfoot><tr><th class="mc-task" scope="row">'+tr('benchmarkTask')+
   '</th><th scope="row">'+(lang?'平均排名':'Mean rank')+' ↓</th>'+cells(meanRank,true)+'</tr></tfoot>';
 }

 const axes=[1,2,4,8,5,9,6,10,7,3,0].map(k=>{
  const [task,metric,...raw]=rows[k];
  const scores=raw.map(v=>metric==='cer'?100-v:v);
  const best=Math.max(...scores);
  return {task,metric,values:scores.map(v=>v/best)};
 });
 let lastWidth=0,lastLang=-1;
 function draw(){
  const width=svg.clientWidth;
  if(!width||(lastWidth===width&&lastLang===lang))return;
  if(lastLang!==lang)renderTable();
  lastWidth=width;lastLang=lang;
  const small=width<420,thin=width<390;
  const mid=width/2,r=Math.min(97,width*.235,mid-(thin?64:small?79:108));
  const cy=r+(small?37:39);
  svg.setAttribute('height',2*cy+3);
  const point=(i,v)=>{
   const t=(i-.5)*Math.PI*2/axes.length-Math.PI/2;
   return [mid+Math.cos(t)*r*v,cy+Math.sin(t)*r*v];
  };
  const polygon=fn=>axes.map((a,i)=>point(i,fn(a)).join(',')).join(' ');
  const label=(x,y,t,size,ink,weight,anchor)=>
   '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" dominant-baseline="central" font-size="'+size+'" font-weight="'+weight+'" fill="'+ink+'">'+t+'</text>';
  let out='<g stroke="#283234" fill="none">';
  for(const v of [.25,.5,.75,1])out+='<polygon points="'+polygon(()=>v)+'"/>';
  axes.forEach((_,i)=>{
   const [x,y]=point(i,1);
   out+='<line x1="'+mid+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'"/>';
  });
  out+='</g><g stroke-linejoin="round" fill="none">';
  for(const id of ['kling','s20','s25','wan','ours','h3']){
   const j=series.indexOf(id);
   const style=id==='ours'?'stroke-width="'+(small?2.55:3.25)+'" fill="var(--series)" fill-opacity=".08"':
    id==='h3'?'stroke-width="'+(small?1.95:2.45)+'" stroke-dasharray="'+(small?'5 3':'7 4')+'"':
    'stroke-width="'+(small?1.15:1.45)+'" stroke-opacity=".78"';
   out+='<polygon class="mc-'+id+'" points="'+polygon(a=>a.values[j])+'" stroke="var(--series)" '+style+'/>';
  }
  out+='</g>';
  axes.forEach((a,i)=>{
   const [x,y]=point(i,a.values[5]),[u,v]=point(i,a.values[0]);
   const close=Math.hypot(x-u,y-v)<(small?4.7:6.6);
   const scale=small ? .74 : 1;

   out+='<circle fill="var(--mint)" cx="'+x+'" cy="'+y+'" r="'+(close?5.35:4.3)*scale+'"/>';
   out+='<path fill="var(--h3)" d="M0 -4L4 0 0 4 -4 0Z" transform="translate('+u+' '+v+') scale('+(close ? .86 : 1.12)*scale+')"/>';
  });
  axes.forEach(({task,metric},i)=>{
   const [x,y]=point(i,1),dist=Math.abs(i-6),side=Math.sign(x-mid);
   let lx=x,ly=y,anchor='middle';
   if(i<2){
    lx=mid+side*(small?46:56);
    ly=small?14:15;
   }else if(i===6){
    ly=y+(small?22:23);
   }else if(dist===1){
    lx=mid+side*(small?Math.min(86,mid-35):100);
    ly=y+(small?19:22);
   }else{
    lx=x+side*(width<260?6:small?9:14);
    ly=y+(dist===4?-10:dist===2?4:0);
    anchor=side>0?'start':'end';
   }
   const title=(key,options)=>(small&&!lang&&short[key])||options[key][lang];
   const step=small?14:16;
   out+=label(lx,ly-step/2,title(metric,metrics),small?11.5:13,'var(--ink)',550,anchor);
   out+=label(lx,ly+step/2,title(task,tasks),small?11:12,'#aab4b6',400,anchor);
  });
  svg.innerHTML=out;
 }
 new ResizeObserver(draw).observe(svg);
 return draw;
}

function createModelWall(cases){
 cases=cases.map(item=>{
  const ref=item.refs.find(r=>r.kind==='video');
  if(!ref)return item;
  const source={id:'reference',file:ref.src,poster:ref.poster,seconds:ref.seconds,gain:ref.gain||1,withAudio:ref.withAudio};
  return {...item,videos:[...item.videos,source]};
 });
 const events={B548:[3.54,4.3],B151:[4.67],B115:[3.74],B525:[4],B170:[2.54],B596:[2.12,4.08]};
 const marks=document.createElement('div');
 marks.className='moments';
 $('modelSeek').after(marks);
 const root=$('models'), tabs=$('modelTabs'), row=$('modelTiles'), inputs=$('modelInputs');
 const examples=$('modelExamples'),drawRadar=createGenerationRadar();
 const prev=$('modelPrev'), next=$('modelNext'), picker=$('modelSelect'), position=$('modelPosition');
 const play=$('modelPlay'), loop=$('modelLoop'), seek=$('modelSeek'), clock=$('modelClock');
 const tx=(en,zh)=>lang?zh:en;
 const copy=$('modelCopy');
 const replay=group('mc-replay',copy);
 replay.setAttribute('role','group');

 let sample=null;
 function stopSample(){
  if(!sample)return;
  const {audio,control}=sample;
  sample=null;
  audio.onended=audio.onerror=null;
  audio.pause();audio.removeAttribute('src');audio.load();audio.remove();
  control.setAttribute('aria-pressed','false');
  control.firstElementChild.innerHTML=icon('play');
 }
 function audition(r,control){
  const active=sample?.control===control;
  pause();
  if(active)return;
  const audio=group('',replay,'audio');
  audio.hidden=true;audio.src=r.src;
  sample={audio,control};
  stopPreview();feature.pause();stopAudio();
  levelFor(audio,r.gain);
  control.setAttribute('aria-pressed','true');
  control.firstElementChild.innerHTML=icon('pause');
  const done=()=>{if(sample?.audio===audio)stopSample()};
  audio.onended=audio.onerror=done;
  audio.play()?.catch(done);
 }
 let preparing=false,warmTimer;
 function prepare(delay=200){
  clearTimeout(warmTimer);
  if(!preparing||!current)return;
  for(const el of root.querySelectorAll('[data-cover]')){
   if(el.tagName==='VIDEO')el.poster=el.dataset.cover;
   else el.src=el.dataset.cover;
   delete el.dataset.cover;
  }
  if(!streaming||loaded||document.hidden||economical())return;
  warmTimer=setTimeout(()=>{
   if(preparing&&!document.hidden&&!economical()&&!viewer.open&&!detail.open)attach();
  },delay);
 }
 const notes={
 "B7": [
  {
   "start": 0,
   "end": null,
   "at": 3.58,
   "focus": [
    "Seating order",
    "前后位置"
   ],
   "match": [
    "ours",
    "seedance_2_0",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "miss": {
    "h3": [
     "Positions swapped",
     "前后人物颠倒"
    ]
   }
  }
 ],
 "B548": [
  {
   "start": 3.13,
   "end": 4.04,
   "at": 3.54,
   "focus": [
    "Head turn",
    "转头"
   ],
   "match": [
    "ours",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "miss": {
    "h3": [
     "Missed head turn",
     "未跟随转头"
    ],
    "seedance_2_0": [
     "Missed head turn",
     "未跟随转头"
    ]
   }
  }
 ],
 "B113": [
  {
   "start": 0,
   "end": 2.25,
   "at": 0.21,
   "focus": [
    "Recasting",
    "人物替换"
   ],
   "match": [
    "ours",
    "seedance_2_0",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "miss": {
    "h3": [
     "Actor kept",
     "主角未替换"
    ]
   }
  },
  {
   "start": 2.25,
   "end": null,
   "at": 2.67,
   "focus": [
    "Cast & gesture",
    "换角与翻掌"
   ],
   "match": [
    "ours",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "partial": {
    "seedance_2_0": [
     "Late lift",
     "翻掌滞后"
    ]
   },
   "miss": {
    "h3": [
     "Actor kept",
     "主角未替换"
    ]
   }
  }
 ],
 "B64": [
  {
   "start": 7.75,
   "end": 9.05,
   "at": 8.38,
   "focus": [
    "Off-screen voice",
    "画外音"
   ],
   "match": [
    "ours",
    "seedance_2_0",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "miss": {
    "h3": [
     "Listener moves lips",
     "听者嘴唇跟动"
    ]
   }
  }
 ],
 "B151": [
  {
   "start": 0,
   "end": null,
   "at": 4.67,
   "focus": [
    "Recasting",
    "双人替换"
   ],
   "match": [
    "ours",
    "seedance_2_0",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "miss": {
    "h3": [
     "Neither replaced",
     "两人均未替换"
    ]
   }
  }
 ],
 "B115": [
  {
   "start": 0,
   "end": null,
   "at": 3.74,
   "focus": [
    "Cast & framing",
    "换角与构图"
   ],
   "match": [
    "ours",
    "kling_v4",
    "wan_3_0"
   ],
   "partial": {
    "seedance_2_0": [
     "View from behind",
     "听者侧脸变背影"
    ],
    "seedance_2_5": [
     "View from behind",
     "听者侧脸变背影"
    ]
   },
   "miss": {
    "h3": [
     "Man on right kept",
     "右侧人物未替换"
    ]
   }
  }
 ],
 "B525": [
  {
   "start": 0,
   "end": 1.5,
   "at": 0.8,
   "focus": [
    "Face direction",
    "开场脸部朝向"
   ],
   "match": [
    "ours",
    "kling_v4",
    "wan_3_0"
   ],
   "miss": {
    "h3": [
     "Not facing right",
     "开场脸未朝右"
    ],
    "seedance_2_0": [
     "Not facing right",
     "开场脸未朝右"
    ],
    "seedance_2_5": [
     "Not facing right",
     "开场脸未朝右"
    ]
   }
  },
  {
   "start": 3.84,
   "end": 5.13,
   "at": 4,
   "focus": [
    "Head dip",
    "低头"
   ],
   "match": [
    "ours",
    "kling_v4",
    "wan_3_0"
   ],
   "miss": {
    "h3": [
     "Missed head dip",
     "未跟随低头"
    ],
    "seedance_2_0": [
     "Missed head dip",
     "未跟随低头"
    ],
    "seedance_2_5": [
     "Missed head dip",
     "未跟随低头"
    ]
   }
  }
 ],
 "B170": [
  {
   "start": 0,
   "end": null,
   "at": 2.54,
   "focus": [
    "Cast & angle",
    "换角与朝向"
   ],
   "match": [
    "ours",
    "seedance_2_5",
    "kling_v4"
   ],
   "partial": {
    "seedance_2_0": [
     "More frontal",
     "侧脸角度偏小"
    ],
    "wan_3_0": [
     "More frontal",
     "脸更朝向镜头"
    ]
   },
   "miss": {
    "h3": [
     "Original man kept",
     "接听者未替换"
    ]
   }
  }
 ],
 "B596": [
  {
   "start": 1.12,
   "end": 2.44,
   "at": 2.12,
   "focus": [
    "Looking down",
    "低头看册子"
   ],
   "match": [
    "ours",
    "seedance_2_0",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "partial": {
    "h3": [
     "Looks down late",
     "低头滞后"
    ]
   }
  },
  {
   "start": 3.78,
   "end": 4.62,
   "at": 4.08,
   "focus": [
    "Pointing",
    "指路手势"
   ],
   "match": [
    "ours",
    "seedance_2_0",
    "seedance_2_5",
    "kling_v4",
    "wan_3_0"
   ],
   "partial": {
    "h3": [
     "One finger only",
     "改为单指"
    ]
   }
  }
 ],
 "B106": [
  {
   "start": 0,
   "end": 1.65,
   "at": 0.33,
   "focus": [
    "Opening profile",
    "开场侧脸"
   ],
   "match": [
    "ours",
    "seedance_2_5",
    "kling_v4"
   ],
   "partial": {
    "seedance_2_0": [
     "Profile cropped at start",
     "开场侧脸不完整"
    ],
    "wan_3_0": [
     "Profile cropped at start",
     "开场侧脸不完整"
    ]
   },
   "miss": {
    "h3": [
     "Face out of frame at start",
     "开场未见侧脸"
    ]
   }
  }
 ]
};
 const glyphs={
  yes:'<path d="m3 8.2 3.2 3.1L13 4.6" stroke-width="2.25"/>',
  partial:'<path d="M7 2.9a1.15 1.15 0 0 1 2 0l5.55 9.5a1.12 1.12 0 0 1-1 1.65H2.45a1.12 1.12 0 0 1-1-1.65Z" stroke-width="1.4"/><path d="M8 6.2v2.9m0 2.2v.1" stroke-width="1.7"/>',
  no:'<path d="m4 4 8 8m0-8-8 8" stroke-width="2.2"/>'
 };
 let highlighted=true, layers=[];
 const toggle=document.createElement('button');
 toggle.type='button';
 toggle.className='mc-toggle';
 toggle.setAttribute('role','switch');
 toggle.setAttribute('aria-controls','modelTiles');
 $('modelMore').before(toggle);
 group('',toggle,'i');
 const toggleText=textNode(toggle,'span','');
 function observation(){
  if(!highlighted)return;
  const list=notes[current.id];
  if(!list)return;
  for(let i=list.length-1;i>=0;i--){
   const n=list[i];
   if(time<n.start)continue;
   const until=current.id==='B106'?n.end:Math.max(n.end,n.start+3);
   if(n.end===null||time<until||max-until<.5)return n;
   break;
  }
 }
 function focusLabel(active){
  const focus=marks.firstElementChild;
  if(!focus)return;
  const list=notes[current.id];
  const heading=active||(highlighted&&list?.length===1?list[0]:null);
  const name=heading?tx(...heading.focus):tx('Inspect','查看');
  if(focus.textContent!==name)focus.textContent=name;
  const exact=events[current.id]?.find(t=>Math.abs(time-t)<.022);
  const pin=exact??(active&&(active.end!==null||active.start>0)?active.at:null);
  for(const b of marks.querySelectorAll('button')){
   const stamp=Number(b.dataset.t);
   b.classList.toggle('at',pin===null?Math.abs(time-stamp)<.022:stamp===pin);
  }
 }
 function tags(){
  const active=observation();
  focusLabel(active);
  for(const layer of layers){
   const {v,frame,tag,id,name}=layer;
   const note=v.error?null:active;
   if(layer.active===note)continue;
   layer.active=note;
   const status=note?.miss?.[id]?'no':note?.partial?.[id]?'partial':note?.match.includes(id)?'yes':null;
   if(!status){
    delete frame.dataset.match;
    tag.hidden=true;
    frame.setAttribute('aria-label',name);
    frame.title=name;
    continue;
   }
   const ok=status==='yes';
   const part=status==='partial';
   const hint=ok?tx('Match','匹配'):part?tx('Partial match','部分匹配'):tx('Mismatch','不匹配');
   const words=ok?tx(...note.focus):tx(...(part?note.partial:note.miss)[id]);
   frame.dataset.match=status;
   tag.hidden=false;
   tag.innerHTML='<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+glyphs[status]+'</svg>';
   if(!ok)textNode(tag,'span',words);
   frame.title=name+' · '+hint+' · '+words;
   frame.setAttribute('aria-label',frame.title);
  }
 }
 function updateToggle(){
  const list=notes[current.id];
  marks.classList.toggle('multiple',list?.length>1);
  toggle.hidden=!list?.length;
  toggleText.textContent=tx('Highlights','对比标注');
  label(toggle,tx('Author annotations for the selected task. Green matches, yellow partly matches, red misses.','作者对所示条件的标注。绿色匹配，黄色部分匹配，红色不匹配。'));
  toggle.setAttribute('aria-checked',String(highlighted));
  tags();
 }
 toggle.onclick=()=>{highlighted=!highlighted;updateToggle()};
 let current, media=[], videos=[], master, max=0, time=0, running=false, looping=false;
 let solo=0, epoch=0, tick=0, resume=false, loaded=false, error=false;
 const streaming=root.hasAttribute('data-stream-preview');
 let waiting=false, primed=false, mutedFallback=false;
 const format=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60))+'.'+Math.floor(10*t%10);
 const button=(node,cls,name,fn)=>{
  const b=group(cls,node,'button');b.type='button';label(b,name);b.onclick=fn;return b;
 };
 function draw(t){
  time=Math.max(0,Math.min(max,t));
  seek.value=time;
  tags();
  seek.style.setProperty('--played',(100*time/max)+'%');
  clock.textContent=format(time)+' / '+format(max);
  seek.setAttribute('aria-valuetext',clock.textContent);
 }
 function labels(){
  const caption=error?tx('Retry','重试'):waiting?tx('Loading','加载中'):running?tx('Pause','暂停'):time>=max-.015?tx('Replay','重播'):tx('Play all','同步播放');
  play.innerHTML=icon(running?'pause':'play');
  textNode(play,'span',caption);
  label(play,waiting?tx('Cancel loading','取消加载'):caption);
  play.setAttribute('aria-busy',String(waiting));
  loop.setAttribute('aria-pressed',String(looping));label(loop,tr('loop'));
  const soundButtons=row.querySelectorAll('.mc-sound');
  for(const [i,b] of soundButtons.entries()){
   if(current.videos[i].id==='reference'&&!current.videos[i].withAudio)continue;
   const on=i===solo, name=current.videos[i].name;
   b.setAttribute('aria-pressed',String(on));
   label(b,(on&&running?tx('Mute ','静音 '):tx('Listen to ','收听 '))+name);
   b.firstElementChild.innerHTML=icon(on?'loud':'mute');
   b.closest('figure').classList.toggle('listening',on);
  }
  const hint=$('modelError');
  hint.hidden=!error&&!mutedFallback;
  hint.textContent=error?tr('modelError'):mutedFallback?tx('Choose a model name to turn on its sound.','点击模型名即可打开声音。'):'';
 }
 function pause(){
  stopSample();
  if(waiting){waiting=false;draw(time)}
  epoch++;running=false;cancelAnimationFrame(tick);
  for(const v of media){
   v.pause();
   if(loaded&&!v.seeking&&Math.abs(v.currentTime-time)>.022)move(v,time);
  }
  if(current)labels();
 }
 function sound(){
  media.forEach((v,i)=>{if(i!==solo)v.muted=true});
  if(solo>=0){
   const v=media[solo];
   levelFor(v,current.videos[solo].gain);v.muted=false;
  }
  labels();
 }

 function move(v,t){
  if(!Number.isFinite(v.duration))return;
  const target=Math.min(t,Math.max(0,v.duration-.002));
  if(Math.abs(v.currentTime-target)>.004)v.currentTime=target;
 }
 function attach(){
  if(loaded)return;
  loaded=true;
  if(!visible)yieldHero();
  for(const v of media){
   v.preload='auto';
   v.onloadedmetadata=()=>{if(time>0)move(v,time)};
   v.src=streaming?v.dataset.file.replace('models/','models/preview/')+(v.dataset.file.includes('-ref')?'?v=motion1':''):v.dataset.file;
  }
 }
 function ready(v,t){
  return !v.seeking&&v.readyState>=3&&Math.abs(v.currentTime-t)<.1;
 }
 function bufferedUntil(v,t){
  const ranges=v.buffered;
  for(let i=0;i<ranges.length;i++){
   if(ranges.start(i)<=t+.08&&ranges.end(i)>=t)return ranges.end(i);
  }
  return t;
 }
 function groupStart(active,ticket,first){
  const cue=time;
  let priming=0,deadline=performance.now()+24000,lastProgress=0;
  let measuredAt=0,initial;
  function enough(now){
   const ahead=active.map(v=>bufferedUntil(v,cue)-cue);
   const buffered=seconds=>ahead.every((length,i)=>length>=Math.min(seconds,active[i].duration-cue-.06));
   if(buffered(max-cue)||(!measuredAt&&buffered(3.5)))return true;
   if(!measuredAt){
    measuredAt=now;initial=ahead;
   }
   const elapsed=(now-measuredAt)/1000;
   if(elapsed<.55)return false;
   const rates=ahead.map((length,i)=>length>=active[i].duration-cue-.06?1:(length-initial[i])/elapsed).sort((a,b)=>a-b);
   const rate=rates[Math.floor(rates.length/2)];
   const lead=Math.max(.95,Math.min(5,(1-rate)*(max-cue)+1.2));
   return buffered(lead)||elapsed>=5;
  }
  waiting=true;labels();
  const launch=v=>{
   move(v,cue);
   return v.play();
  };
  const retryMuted=e=>{
   if(ticket!==epoch)return;
   if(e.name==='NotAllowedError'&&solo>=0){
    pause();solo=-1;mutedFallback=true;primed=true;sound();begin();
   }else failed();
  };
  if(first){
   priming=active.length;
   for(const v of active){
    launch(v).then(()=>{
     if(ticket!==epoch)return;
     v.pause();move(v,cue);priming--;
    }).catch(retryMuted);
   }
  }
  function check(){
   if(ticket!==epoch)return;
   const now=performance.now();
   if(active.some(v=>v.error)){failed();return}
   const count=active.filter(v=>ready(v,cue)).length;
   if(count===active.length&&!priming){
    if(enough(now)){
     primed=true;
     Promise.all(active.map(launch)).then(()=>{
      if(ticket!==epoch)return;
      waiting=false;labels();
      max=Math.max(...videos.map(v=>Number.isFinite(v.duration)?v.duration:Number(v.dataset.length)));
      master=videos.find(v=>v.duration===max)||videos[0];
      seek.max=max;
      frame();
     }).catch(retryMuted);
     return;
    }
   }else{
    const progress=active.reduce((sum,v)=>sum+bufferedUntil(v,cue)-cue,0);
    if(progress>lastProgress+.12){lastProgress=progress;deadline=now+24000}
    if(now>deadline){failed();return}
   }
   clock.textContent=tx('Ready ','就绪 ')+count+' / '+active.length;
   tick=requestAnimationFrame(check);
  }
  check();
 }
 function jump(t){
  attach();draw(t);
  for(const v of media)move(v,time);
 }
 function failed(){
  error=true;pause();
 }
 function frame(){
  if(!running)return;
  const active=videos.filter(v=>time<v.duration-.065&&!v.ended);
  if(active.some(v=>v.readyState<3&&!v.seeking)){
   for(const v of media){v.pause();move(v,time)}
   groupStart(active,epoch,false);
   return;
  }
  const t=master.currentTime;
  draw(t);
  if(master.ended||t>=max-.004){
   draw(max);pause();
   if(looping)begin();
   return;
  }
  for(const v of media){
   if(v===master||v.error||!Number.isFinite(v.duration)||v.seeking||v.ended)continue;
   if(v.readyState<2)continue;
   if(t>=v.duration-.006){if(!v.paused)v.pause();move(v,v.duration);continue}
   if(Math.abs(v.currentTime-t)>.060)move(v,t);
   if(v.paused&&!master.paused)start(v);
  }
  tick=requestAnimationFrame(frame);
 }
 function begin(){
  if(running||!current)return;
  stopSample();

  if(row.getBoundingClientRect().top>innerHeight*.65){
   const target=examples.offsetHeight<=innerHeight+70?examples:play.closest('.mc-tools');
   target.scrollIntoView({behavior:'instant',block:'start'});
  }
  if(error||media.some(v=>v.error)){
   for(const v of media)if(v.error||v.readyState<2)v.load();
   primed=false;
  }
  const ticket=++epoch;
  error=false;running=true;feature.pause();yieldHero();stopPreview();stopAudio();
  attach();
  media.forEach((v,i)=>levelFor(v,current.videos[i].gain));
  sound();
  if(time>=max-.015)jump(0);
  const cue=time;
  const active=videos.filter(v=>cue<(Number.isFinite(v.duration)?v.duration:Number(v.dataset.length))-.004);
  groupStart(active,ticket,!primed&&active.some(v=>!ready(v,cue)));
  for(const v of media.slice(videos.length)){
   if(v.error||!v.muted||cue>=Number(v.dataset.length))continue;
   move(v,cue);
   v.play().then(()=>{
    if(ticket===epoch&&waiting){v.pause();move(v,cue)}
   }).catch(()=>{});
  }
 }
 function listen(i){
  mutedFallback=false;
  if(running&&solo===i){solo=-1;sound();return}
  solo=i;
  if(time>=current.videos[i].seconds-.03){pause();jump(0)}
  if(!running)begin();else sound();
 }
 function showLarge(i){
  const t=time,run=running;
  pause();
  const take=current.videos[i], pane=openDetail(take.name,'modelLarge');
  const v=group('mc-large',pane,'video');v.playsInline=true;v.controls=true;
  v.poster=take.poster;v.src=take.file;levelFor(v,take.gain);
  let last=Math.min(t,take.seconds-.04);
  v.onloadedmetadata=()=>{if(t>0)v.currentTime=last};
  v.ontimeupdate=()=>{if(v.readyState>=1)last=v.currentTime};
  if(run)start(v);
  detail.addEventListener('close',()=>{
   if(Math.abs(t-last)>.05)jump(last);
  },{once:true});
 }
 function references(startIndex){
  pause();
  const pane=openDetail(tr('modelInputs'),'modelInfo');
  const list=group('mc-ref-list',pane);
  list.hidden=!current.refs.length;
  const players=[];
  for(const [i,r]of current.refs.entries()){
   const fig=group('mc-'+r.kind,list,'figure');
   textNode(fig,'figcaption',r.name[lang]);
   if(r.kind==='image'){
    const b=button(fig,'mc-portrait',tx('Enlarge image','放大参考图'),()=>{b.classList.toggle('full');b.setAttribute('aria-pressed',String(b.classList.contains('full')))});
    const im=group('',b,'img');im.alt=r.name[lang];im.src=r.src;
   }else{
    const v=group('',fig,r.kind);
    v.controls=true;v.preload='auto';v.src=r.src;v.setAttribute('aria-label',r.name[lang]);
    if(r.kind==='video'){
     v.muted=!r.withAudio;v.playsInline=true;v.poster=r.poster;

     if(time&&!(i===startIndex&&r.withAudio))v.onloadedmetadata=()=>move(v,time);
    }
    if(r.gain)levelFor(v,r.gain);
    players.push(v);v.onplay=()=>players.forEach(el=>{if(el!==v)el.pause()});
    if(i===startIndex&&(r.kind==='audio'||r.withAudio))start(v);
   }
  }
  detail.addEventListener('close',()=>players.forEach(v=>{v.pause();v.muted=true}),{once:true});
  const ours=current.videos.find(v=>v.id==='ours');
  if(ours?.prompt){
   textNode(pane,'h3',tx('LiveHuman-Omni prompt','LiveHuman-Omni 提示词')).className='mc-prompt-title';
   textNode(pane,'pre',ours.prompt).className='mc-prompt';
  }
  textNode(pane,'p',tx('All clips play at their original speed. Shorter clips hold their last frame.','所有成片按原速播放，较短的成片播完后停在末帧。')).className='mc-fine';
 }
 function video(parent,f,poster,len){
  const v=group('',parent,'video');v.playsInline=true;v.preload='none';v.muted=true;v.defaultMuted=true;
  v.dataset.cover=thumbnail(poster,'models');v.dataset.file=f;v.dataset.length=len;v.disablePictureInPicture=true;
  v.setAttribute('aria-hidden','true');
  return v;
 }

 const columns=cases.length<=5?cases.length:Math.ceil(cases.length/2);
 tabs.style.setProperty('--mc-columns',columns);
 $('modelTotal').textContent=pad(cases.length);
 function choose(index){
  const item=cases[(index+cases.length)%cases.length];
  if(item!==current)render(item);
  setHash('#models/'+item.slug);
 }
 prev.onclick=()=>choose(cases.indexOf(current)-1);
 next.onclick=()=>choose(cases.indexOf(current)+1);
 picker.onchange=()=>choose(picker.selectedIndex);
 cases.forEach((item,i)=>{
  const tab=button(tabs,'mc-tab',item.tab[lang],()=>choose(i));
  tab.setAttribute('aria-controls','modelTiles');
  picker.add(new Option(item.tab[lang],item.slug));
 });
 tabs.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const i=cases.indexOf(current);
  const index={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+columns,ArrowUp:i-columns,Home:0,End:cases.length-1}[e.key];
  if(index===undefined)return;
  e.preventDefault();choose(index);tabs.children[cases.indexOf(current)].focus({preventScroll:true});
 };
 function render(item=current||cases[0]){
  drawRadar();
  pause();
  for(const v of media)if(v.hasAttribute('src'))resetVideo(v);
  primed=mutedFallback=false;
  loaded=error=resume=false;media=[];videos=[];solo=0;current=item;
  row.replaceChildren();inputs.replaceChildren();
  label(prev,tx('Previous example','上一组对比'));label(next,tx('Next example','下一组对比'));
  for(const [i,s] of cases.entries()){
   const b=tabs.children[i];
   const type=s.focus[lang];
   const hasVoice=s.cue?.[0]==='cross'&&s.refs.some(r=>r.kind==='audio');
   b.textContent=s.tab[lang];b.dataset.type=type;
   b.classList.toggle('mc-cross',hasVoice);
   if(hasVoice){
    const title=group('mc-voice-title',b,'span');
    title.innerHTML=icon('waveform');
    title.append(b.firstChild);
   }
   label(b,s.tab[lang]+' · '+type);
   b.setAttribute('aria-pressed',String(item===s));b.tabIndex=item===s?0:-1;

   picker.options[i].text=s.tab[lang]+(s===item?'':' · '+type);
  }
  picker.value=item.slug;
  position.textContent=pad(cases.indexOf(item)+1);
  layers=[];row.classList.toggle('mc-hands',item.id==='B113');
  replay.replaceChildren();replay.hidden=!item.cue;
  if(item.cue){
   const [kind,sec]=item.cue, stamp=format(sec);
   const track=kind==='soundtrack';
   const name=track?tx('Lip sync','口型同步'):kind==='cross'?tx('Cross-pair','音色跨配'):tx('Dialogue','对白对听');
   replay.setAttribute('aria-label',(track?tx('Compare speech timing from ','从以下时间对比口型 '):tx('Compare voices from ','从以下时间对听音色 '))+stamp);
   textNode(replay,'span',name+' · '+stamp);
   const voices=item.refs.filter(r=>r.kind==='audio');
   const refs=group('mc-samples',replay);
   for(const r of voices){
    const caption=track?tx('Soundtrack','指定音轨'):voices.length===1?tx('Reference','参考音色'):r.name[0].endsWith('right')?tx('Right voice','右侧音色'):tx('Left voice','左侧音色');
    const b=button(refs,'mc-sample',caption,()=>audition(r,b));
    b.setAttribute('aria-pressed','false');
    group('',b,'i').innerHTML=icon('play');
    textNode(b,'span',caption);
   }
   const pair=group('mc-cue-pair',replay);
   for(const [i,take] of item.videos.slice(0,2).entries()){
    const b=button(pair,'mc-replay-button',tx('Replay '+take.name+' from '+stamp,'从 '+stamp+' 回放 '+take.name),()=>{
     pause();resume=false;solo=i;jump(sec);begin();
    });
    group('',b,'i').innerHTML=icon('play');
    textNode(b,'span',take.name);
   }
  }
  const ref=item.videos.find(v=>v.id==='reference');
  if(ref)ref.name=tx('Reference video','参考视频');
  row.classList.toggle('motion',!!ref);
  marks.replaceChildren();marks.hidden=!ref&&!notes[item.id];
  if(!marks.hidden){
   textNode(marks,'span',tx('Inspect','查看动作'));
   for(const stamp of [...new Set([...(events[item.id]||[]),...(notes[item.id]||[]).map(n=>n.at)])].sort((a,b)=>a-b)){
    const b=button(marks,'moment',tx('Pause all at ','全部定位到 ')+stamp+tx(' seconds',' 秒'),()=>{
     pause();resume=false;jump(stamp);
    });
    b.dataset.t=stamp;
    b.innerHTML=icon('pause');
    textNode(b,'span',stamp.toFixed(2)+'s');
   }
  }
  inputs.hidden=!item.refs.some(r=>r.kind!=='video');
  for(const [i,r] of item.refs.entries()){
   if(r.kind==='video')continue;
   const b=button(inputs,'mc-thumb '+r.kind,r.name[lang],()=>references(i));
   b.setAttribute('aria-haspopup','dialog');
   if(r.kind==='image'){const im=group('',b,'img');im.dataset.cover=r.thumb||thumbnail(r.src,'models');im.alt=r.name[lang]}
   if(r.kind==='audio'){
    b.innerHTML=icon('waveform');
    const side=r.name[lang].split(' · ').pop().replace('音色','');
    textNode(b,'span',item.cue?.[0]==='soundtrack'?tx('Track','音轨'):item.refs.filter(a=>a.kind==='audio').length===1?tx('Voice','音色'):side);
   }
  }
  for(const [i,m]of item.videos.entries()){
   const tile=group('mc-tile',row,'figure');tile.dataset.model=m.id;
   const frame=button(tile,'mc-frame',tx('Enlarge ','放大 ')+m.name,()=>showLarge(i));
   frame.setAttribute('aria-haspopup','dialog');
   const v=video(frame,m.file,m.poster,m.seconds);
   const source=m.id==='reference';
   if(m.thumb)v.dataset.cover=m.thumb;
   if(source)media.push(v);else videos.push(v);
   if(source){
    v.dataset.cover=m.poster;
    frame.setAttribute('aria-label',tx('Enlarge reference video','放大参考视频'));
   }
   if(!source&&notes[item.id]){
    const tag=group('mc-observation',frame,'span');
    if(item.id==='B106'&&m.id==='h3')tag.style.inset='clamp(5px,.62vw,10px) auto auto clamp(5px,.62vw,10px)';
    tag.hidden=true;tag.setAttribute('aria-hidden','true');
    layers.push({v,frame,tag,id:m.id,name:frame.title});
    v.addEventListener('error',tags);
   }
   const cap=group('',tile,'figcaption');
   if(source&&!m.withAudio){
    const tag=group('mc-sound mc-ref-name',cap,'span');
    group('',tag,'i').innerHTML=icon('film');textNode(tag,'span',m.name);
   }else{
    const b=button(cap,'mc-sound',m.name,()=>listen(i));group('',b,'i');textNode(b,'span',m.name);
   }
   const large=button(cap,'mc-expand',frame.title,()=>showLarge(i));large.innerHTML=icon('expand');large.setAttribute('aria-haspopup','dialog');
  }
  media=[...videos,...media];
  max=Math.max(...item.videos.map(v=>v.seconds));
  seek.max=max;draw(0);updateToggle();labels();
  prepare();
 }
 let initialMark=new URL(location.href).searchParams.get('t');
 function route(){
  const match=location.hash.match(/^#models(?:\/([\w-]+))?$/);
  if(!match){pause();return}
  const aliases={lookup:'recast',lily:'dining',narration:'dining',bedside:'dining',parcel:'dining',timbre:'coast',pause:'coast',cabin:'coast',votes:'dining',timing:'dining',phone:'listener',reaction:'listener',breakfast:'listener',lamplight:'recast',toast:'recast',silk:'recast',dialogue:'window',selfie:'window',desk:'advice',listening:'advice',study:'advice',doubt:'advice',expression:'bridge',sofa:'bridge'};
  if(match[1]==='cabin'||match[1]==='pause'){const url=new URL(location.href);url.searchParams.set('t','0.33');url.hash='models/coast';history.replaceState(history.state,'',url);initialMark='0.33'}
  const slug=aliases[match[1]]||match[1];
  const item=cases.find(s=>s.slug===slug)||cases[0];
  if(match[1]&&match[1]!==item.slug)setHash('#models/'+item.slug);
  if(current!==item)render(item);
  if(initialMark!==null){
   const stamp=Number(initialMark);initialMark=null;
   if(Number.isFinite(stamp)&&stamp>0&&stamp<max)jump(stamp);
  }
  (match[1]?examples:root).scrollIntoView({behavior:'instant'});
 }
 loop.innerHTML=icon('loop');loop.onclick=()=>{looping=!looping;labels()};
 play.onclick=()=>running?pause():begin();
 $('modelMore').onclick=()=>references(-1);
 seek.oninput=()=>{if(running){resume=true;pause()}jump(+seek.value)};
 seek.onchange=()=>{if(resume){resume=false;begin()}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else prepare()});
 new IntersectionObserver(([e])=>{
  preparing=e.isIntersecting;
  prepare(location.hash.startsWith('#models')?0:240);
 },{rootMargin:'0px 0px 280px'}).observe(examples);
 new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)pause();
  else prepare(location.hash.startsWith('#models')?0:180);
 }).observe(examples);
 return {pause,render,route,get running(){return running||!!sample}};
}

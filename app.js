'use strict';
const $=s=>document.getElementById(s),{cards}=window.LIBRARY;
const find=id=>cards.find(c=>c.id===id);
const scenes=cards.filter(c=>!c.variation);

const dialogues=scenes.filter(c=>c.dialogue===true);

const audioLabels={
 '':['All audio','全部声音'],voice:['Voice','音色'],speech:['Speech','对白'],music:['Music','配乐'],
 sfx:['Effects','音效'],full:['Full mix','完整混音'],source:['Video audio','视频原声']
};
const hasVideoAudio=r=>r.kind==='video'&&(r.withAudio===true||!!r.soundtrack?.src);
const audioGroups=new Map(Object.keys(audioLabels).map(role=>[role,[]]));

const trackRoles=Object.keys(audioLabels).filter(Boolean);
const trackSets=new Map(),setFor=new Map();
for(const c of scenes){
 const counts=trackRoles.map(role=>c.refs.filter(r=>role==='source'?hasVideoAudio(r):r.kind==='audio'&&r.role===role).length);
 const roles=trackRoles.filter((_,i)=>counts[i]);
 if(!roles.length)continue;
 audioGroups.get('').push(c);
 for(const role of roles)audioGroups.get(role).push(c);
 const key=trackRoles.map((role,i)=>counts[i]?role+(counts[i]>1?counts[i]:''):'').filter(Boolean).join('-');
 if(!trackSets.has(key))trackSets.set(key,{key,counts,roles,clips:[]});
 const entry=trackSets.get(key);
 entry.clips.push(c);setFor.set(c,entry);
}
const trackIndex=[...trackSets.values()].sort((a,b)=>
 trackRoles.indexOf(a.roles[0])-trackRoles.indexOf(b.roles[0])||
 a.roles.length-b.roles.length||a.key.localeCompare(b.key,'en',{numeric:true}));
function trackName(entry,language=lang){
 const names=[];
 entry.counts.forEach((n,i)=>{
  if(!n)return;
  const role=trackRoles[i];
  if(role==='voice')names.push(n+(language?' 份音色':n===1?' voice sample':' voice samples'));
  else if(role==='speech'&&n<=2)names.push(words[n===1?'speechTrack':'splitSpeech'][language]);
  else names.push(audioLabels[role][language]+(n>1?' × '+n:''));
 });
 return names.join(language?'＋':' + ');
}
let audioRole='',trackKey='';
const audioSelection=()=>trackKey?trackSets.get(trackKey).clips:audioGroups.get(audioRole);
const variants=cards.filter(c=>c.variation&&scenes.includes(find(c.variation.base)));
const bySource=new Map();
for(const c of variants){
 const id=c.variation.base;
 if(!bySource.has(id))bySource.set(id,[]);
 bySource.get(id).push(c);
}
let newest=location.hash==='#latest';
const section=c=>({text:'promptOnly',voice:'sound',audio:'sound'}[c.type]||c.type);
const deckFor=c=>c.variation?[find(c.variation.base),...bySource.get(c.variation.base)]:scenes;
const paths={
 layers:'<path d="m12 2 10 5-10 5L2 7zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 mic:'<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8"/>',
 chevron:'<path d="m5 9 7 7 7-7"/>',
 chat:'<path d="M6 13H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1M6 13l-3 3v-3M10 9h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3l-4-3h-5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z"/>',
 list:'<path d="M9 5H21M9 12H21M9 19H21M3 5h1M3 12h1M3 19h1"/>',
 imageMark:'<rect x="2" y="4" width="20" height="16" rx="3"/><circle cx="9" cy="9" r="1.45"/><path d="M3 17l5-4 4 3 5-6 5 5"/>',
 film:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4"/>',
 musicNote:'<path d="M9 18V5l12-2v13"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',
 waveform:'<path d="M2 10v4m5-9v14m5-16v18m5-14v10m5-8v6" stroke-width="2.1"/>',
 play:'<path fill="currentColor" stroke="none" d="M5 3.7a1.6 1.6 0 0 1 2.4-1.36l14 8.28a1.6 1.6 0 0 1 0 2.76l-14 8.28A1.6 1.6 0 0 1 5 20.3Z"/>',
 pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
 left:'<path d="M20 12H4m7-7-7 7 7 7"/>',right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',upRight:'<path d="M5 19 19 5M6 5h13v13"/>',down:'<path d="M12 3v17m-7-7 7 7 7-7"/>',up:'<path d="M12 21V4m7 7-7-7-7 7"/>',
 mute:'<path d="m11 4-6 5H2v6h3l6 5V4Zm5 6 5 5m0-5-5 5"/>',
 loud:'<path d="m11 4-6 5H2v6h3l6 5V4Zm4.6 4a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
 globe:'<circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.3" ry="9.6"/><path d="M3 12h18"/>',
 x:'<path d="M6 6l12 12M6 18 18 6"/>',loop:'<path d="m15 2 4 4-4 4M5 12V9a3 3 0 0 1 3-3h11M9 22l-4-4 4-4m10-2v3a3 3 0 0 1-3 3H5"/>',
 text:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
 recent:'<path d="M4 16v-8l-3 3M4 8l3 3M10 6h11M10 12h8M10 18h5"/>',
 panels:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M12 4v16"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>'
};
for(const n of [2,3]) paths['grid'+n]=Array.from({length:n*n},(_,i)=>'<rect x="'+(1+i%n*24/n)+'" y="'+(1+Math.floor(i/n)*24/n)+'" width="'+(24/n-3)+'" height="'+(24/n-3)+'" rx="1.3" stroke="none" fill="currentColor"/>').join('');
function icon(k){return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+paths[k]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
const words={
 modelNav:['Models','模型对比'],variantNav:['Input variations','输入对照'],
 modelTitle:['Model comparison','模型对比'],modelExamples:['Comparison examples','选择对比样例'],
 modelSkip:['View videos','看视频'],modelVideos:['Qualitative Comparisons','六模型同屏对比'],
 benchmarkTask:['Generation','生成任务'],benchmarkTable:['Table 1','论文表 1'],
 benchmarkScale:['Each axis is scaled to its best score.\nCER is plotted as 100 − CER.','外圈为单项最佳值。\n字错率按 100 − CER 换算。'],
 benchmarkBest:['Best','第一名'],benchmarkSecond:['Second best','第二名'],
 benchmarkRank:['Mean rank weights single- and multi-person groups equally.','平均排名对各任务的单人组和多人组等权计算。'],
 modelInputs:['Inputs & prompt','输入与提示词'],modelSeek:['Seek all models','同步调整播放进度'],
 modelError:['Playback was interrupted. Press play to retry.','播放中断，请点击播放重试。'],
 inputLabel:['Input','输入'],
 referenceHint:['Click “Input” at the top left of a video to view its references.','点击视频左上角的「输入」查看参考条件。'],
 touchHint:['Tap “Input” at the top left to view references.','轻点视频左上角的「输入」查看参考条件。'],
 viewReferences:['View references','查看参考条件'],viewMore:['View more','查看更多'],showLess:['Show less','收起'],
 playResult:['Play result','播放成片'],
 taskIndex:['Find a task','查找任务'],searchHint:['Search tasks in English or Chinese','中英文搜索任务或输入条件'],noTask:['No matching tasks','没有匹配的任务'],highlights:['Featured demos','精选演示'],listen:['Unmute','打开声音'],moreTask:['More like this','更多同类'],filterTask:['Filter by task','按任务筛选'],allTasks:['All types','全部类型'],
 onePortrait:['One portrait','一张人像'],twoPortraits:['Two portraits','两张人像'],outfit:['Clothing','服饰参考'],
 props:['People & props','人物与物品'],setting:['People & scene','人物与场景'],propsScene:['People, props & scene','人物、物品与场景'],
 recastOne:['Recast one actor','单人换角'],recastPair:['Recast two actors','双人换角'],
 editOne:['Recast one by text','文字换角（单人）'],editPair:['Recast two by text','文字换角（双人）'],
 bgEdit:['Replace background','替换背景'],faceEdit:['Recast from image','参考图换角'],
 originalScene:['Same scene','原场景'],newScene:['New scene','换场景'],largeMotion:['Dynamic motion','大幅动作'],
 soloPose:['Single pose track','单人骨架'],sharedPose:['Shared pose track','双人合并骨架'],splitPose:['Separate pose tracks','双人独立骨架'],
 endpoints:['First & last frames','首帧和尾帧'],oneVoice:['One speaker','单人台词'],twoVoices:['Conversation','双人对话'],noLines:['No dialogue','无台词'],
 audioVoice:['Voice transfer','音色迁移'],audioSpeech:['Recorded dialogue','对白复用'],audioPair:['Split dialogue','双人分轨对白'],audioFX:['Effects','音效'],audioMix:['Full mix','完整混音'],
 ambience:['Soundscape','环境声'],narration:['Voice-over','画外旁白'],cropLabel:['Cropped preview · View original','局部预览 · 查看原图'],
 latest:['Newest first','最新优先'],compareShort:['Compare','对照'],
 variantTitle:['Prompt and Reference Variations','提示词与参考素材对照'],
 variantTip:['Play a row in sync. Select a video to hear its audio.','每行同步播放一组视频，点选画面切换声音。'],
 playRow:['Play together','同步播放'],pauseRow:['Pause','暂停'],originalTake:['Base version','基础版'],
 pairInputs:['Compare inputs','对照输入'],rowError:['Playback failed. Try again.','播放失败，请重试。'],
 group:['group','组'],groups:['groups','组'],version:['variant','个版本'],versions:['variants','个版本'],
 studySources:['Source scenes','原始片段'],prevSource:['Previous group','上一组'],nextSource:['Next group','下一组'],
 chooseVersion:['Choose a variant','选择版本'],change:['What changes','变化条件'],changedInput:['Changed input','变化的参考'],
 mug:['Glass mug','玻璃杯'],blanket:['Blanket','被子'],phone:['Phone','手机'],sourceAudio:['Source soundtrack','视频原声'],scoredRef:['Video with audio','带声视频'],variants:['Compare variants','对照播放'],variations:['Prompt and Reference Variations','提示词与参考素材对照'],singleTrack:['Shared pose video','合并骨架'],twoTracks:['Separate pose videos','独立骨架'],
 scene:['Setting','场景'],skeleton:['Pose inputs','骨架输入'],joint:['Cast and setting','人物与场景'],shaft:['Umbrella shaft','伞杆'],flowers:['Bouquet','花束'],
 sceneNote:['Only the setting and lighting in the prompt change. The reference files, action and seed stay fixed.','只改提示词中的场景和光线，保持参考素材、动作描述和种子不变。'],
 portraitNote:['One portrait changes. Its description in the prompt follows the new picture. The pose tracks and setting stay fixed.','仅替换一张人物图，并更新提示词中对应的人物描述。骨架和场景不变。'],
 jointNote:['The same motion guides two different casts and settings.','同一组骨架驱动两组不同人物，场景随提示词变化。'],
 inspect:['Inputs & prompt','输入与提示词'],listenSide:['Listen to this side','听这侧声音'],scrub:['Seek both videos','同步拖动'],slow:['Toggle half speed','切换半速'],zoom:['Click to toggle original size','点击切换原始尺寸'],
 demos:['Tasks','按任务浏览'],authors:['Authors','作者'],paper:['Paper','论文'],paperStatus:['Soon','即将发布'],
 subtitle:['Towards Unified Control of Human Appearance, Motion and Voice in Audiovisual Generation','面向视听生成的人物外貌、动作与声音统一控制'],
 playdemo:['Demo & inputs','查看演示和参考'],demoPrompt:['Demo & prompt','查看演示和提示词'],gallery:['More Results from LiveHuman-Omni','按任务浏览'],
 resourceLead:['Developed with limited compute and data, ','在算力和数据有限的条件下，'],
 resourceResult:[' performs well across multimodal tasks but still trails leading closed-source models in audiovisual quality.',' 能很好地完成多模态任务，但音画质量与领先的闭源模型相比仍有提升空间。'],
 credit:['* Equal contribution　 † Project leader and corresponding author','* 共同第一作者　 † 项目负责人及通讯作者'],
 top:['Back to top','回到顶部'],projectType:['Research project','研究项目'],
 all:['All scenes','全部场景'],image:['Appearance','外观控制'],motion:['Motion','动作控制'],sound:['Audio & voice','音频与音色'],key:['Keyframes','首尾帧'],dialogue:['Dialogue','多人对话'],promptOnly:['Text only','纯文本'],
 dialogueOnly:['Dialogue across all tasks · Two or more speakers','多人对话 · 跨任务查看至少两人有台词的片段'],
 audioInputs:['Audio inputs','有声音参考'],filterAudio:['Audio inputs across all tasks','有声音参考 · 跨任务查看输入音轨和带原声的视频'],
 voices:['Voices','音色参考'],filterVoice:['Voice references across all tasks','音色参考 · 跨任务查看音色样本'],
 trackSets:['Track sets','音轨组合'],filterTracks:['Choose an exact track combination','按实际输入的音轨组合筛选'],
 speechTrack:['Speech track','单轨对白'],splitSpeech:['Split dialogue','分轨对白'],
 text:['Text to video','文本生成'],transfer:['Motion transfer','动作迁移'],edit:['Video editing','视频编辑'],audio:['Audio control','音频控制'],voice:['Voice reference','音色参考'],pose:['Pose control','骨架控制'],
 prev:['Previous demo','上一条'],next:['Next demo','下一条'],pause:['Pause preview','暂停预览'],play:['Play preview','播放预览'],mute:['Mute','静音'],unmute:['Turn sound on','打开声音'],close:['Close','关闭'],small:['Compact grid','紧凑排列'],large:['Large grid','放大排列'],compare:['Compare motion','同步对比'],loop:['Loop','循环'],prompt:['Full prompt','完整提示词'],inputs:['Reference inputs','参考输入'],lines:['Scripted dialogue','提示词台词'],promptOnlyHeading:['Text prompt','文字提示词'],portrait:['Portrait','人物图'],object:['Object','物品图'],first:['First frame','首帧'],last:['Last frame','尾帧'],speech:['Dialogue track','对白轨'],full:['Full soundtrack','完整混音'],music:['Music','音乐'],sfx:['Sound effects','音效'],motionRef:['Performance','表演视频'],poseRef:['Pose sequence','姿态视频'],output:['Generated video','生成结果'],sync:['The reference follows the generated video. Use the player to pause or scrub both. Only the generated soundtrack plays.','拖动生成视频的进度条或暂停播放，参考画面会同步跟随。仅播放生成视频的声音。'],syncButton:['Play in sync','同步播放'],trackPlay:['Play','播放'],trackPause:['Pause','暂停'],filter:['Filter demos','筛选演示'],videoTitle:['Generated video','生成结果']
};
let lang=0,category='all',task='',slide=0,selected=null,selection=scenes,hoverVideo=null,manualPause=navigator.connection?.saveData||matchMedia('(prefers-reduced-motion: reduce)').matches;
const tr=k=>words[k][lang],pad=n=>String(n).padStart(2,'0'),time=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60)),roundTime=s=>time(Math.round(s));
function label(node,str){node.title=str;node.setAttribute('aria-label',str)}
function icbtn(id,key,s){const el=$(id);el.innerHTML=icon(key);label(el,s)}
const feature=$('feature'),viewer=$('viewer'),detail=$('detail'),player=$('player');
let modelWall,activeRow;
const economical=()=>navigator.connection?.saveData||['slow-2g','2g'].includes(navigator.connection?.effectiveType);
const thumbnail=(file,size)=>'thumbs/'+size+'/'+file.split('/').pop().replace(/\.[^.]+$/,'.webp');
let resumeHeroAt=0;
function yieldHero(){
 if(!feature.hasAttribute('src')||feature.networkState!==HTMLMediaElement.NETWORK_LOADING)return;
 const offset=feature.currentTime;
 feature.pause();
 feature.removeAttribute('src');
 feature.preload='none';feature.load();
 resumeHeroAt=offset;
}
function revealCovers(section){
 for(const img of section.querySelectorAll('img[data-thumb]')){
  img.src=img.dataset.thumb;
  delete img.dataset.thumb;
 }
}
const coverObserver=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting)revealCovers(e.target);
},{rootMargin:'200px 0px'});
function watchCovers(section){
 coverObserver.unobserve(section);
 coverObserver.observe(section);
}
let visible=!location.hash||location.hash==='#showcase';
const start=el=>{const job=el.play();if(job) job.catch(e=>{if(e.name!=='AbortError'&&e.name!=='NotAllowedError')console.warn('Playback',e.message)})};

let mixer;
const gains=new WeakMap();
function levelFor(el,gain){
 if(!gains.has(el)&&gain>1&&/^https?:$/.test(location.protocol)&&window.AudioContext&&navigator.userActivation?.hasBeenActive){
  try{
   mixer=mixer||new AudioContext();
   if(mixer.state==='suspended')mixer.resume().catch(()=>{});
   if(mixer.state==='running'){
    const a=mixer.createGain();
    mixer.createMediaElementSource(el).connect(a).connect(mixer.destination);
    gains.set(el,a)
   }
  }catch(e){}
 }
 if(gains.has(el)){gains.get(el).gain.value=Math.max(1,gain)}
 try{el.volume=Math.min(1,gain)}catch(e){}
}

const spotlight={
 C03:['image','A single portrait guides the girl’s appearance.','一张参考图指定女孩的外貌和服饰。'],
 'NRV-04':['transfer','Two new actors follow the players’ movements.','两位新角色复现棋盘前的起身和后仰。'],
 Z17:['audioVoice','The shopkeeper speaks new words in the reference voice.','店主用参考录音里的音色说出新台词。'],
 B275:['dialogue','Each speaker has a portrait and a voice sample.','两位说话人各有一张人像和一段音色参考。'],
 'F-01':['pose','Each woman follows her own pose track.','两条骨架分别控制两位女子的动作。'],
 'APP-07-1':['first','The opening image sets up the card exchange.','首帧确定递卡前的人物和构图。'],
 Y22:['edit','A new caller follows the motion in the reference video.','文字指定新角色，参考视频控制通话动作。'],
 T01b:['text','The prompt specifies the fisherman, his words and the harbor.','提示词指定渔民、台词和港口场景。']
};
const reel=Object.keys(spotlight).map(find).filter(c=>scenes.includes(c));
if(!reel.length)reel.push(...scenes.slice(0,8));
function syncHero(){
 if(!visible||document.hidden||viewer.open||detail.open||manualPause||hoverVideo||modelWall?.running||activeRow?.playing)feature.pause();
 else if(feature.ended)setSlide(slide+1);
 else{
  if(!feature.hasAttribute('src')){
   feature.src=reel[slide].file;
   if(resumeHeroAt)feature.currentTime=resumeHeroAt;
   resumeHeroAt=0;
  }
  start(feature);
 }
}
function featureLabels(){
 const c=reel[slide],note=spotlight[c.id],sound=$('sound');
 sound.innerHTML=icon(feature.muted?'mute':'loud');
 textNode(sound,'span',tr(feature.muted?'listen':'mute'));
 label(sound,tr(feature.muted?'unmute':'mute'));
 icbtn('heroToggle',feature.paused?'play':'pause',tr(feature.paused?'play':'pause'));
 $('featureName').textContent=c.title[lang];
 const related={dialogue:'dialogue',audioVoice:'audio-inputs/voice',first:'gallery/key/first'}[note?.[0]]||'gallery/'+section(c);
 $('moreTask').href='#'+related;
 label($('moreTask'),tr('moreTask')+' · '+tr(note?.[0]||section(c)));
 $('featureNote').textContent=note?note[lang+1]:taskFor.get(c).name();
 $('playFeatured').querySelector('span').textContent=tr(c.refs.length?'playdemo':'demoPrompt');
}
function progress(){
 const current=$('segments').children[slide];
 if(current)current.style.setProperty('--pos',feature.duration?Math.min(1,feature.currentTime/feature.duration):0);
}
function setSlide(n){
 slide=(n+reel.length)%reel.length;
 const c=reel[slide];
 $('now').textContent=pad(slide+1);$('total').textContent=pad(reel.length);
 if(feature.dataset.shot!==c.id)resumeHeroAt=0;
 feature.dataset.shot=c.id;
 if(visible||feature.hasAttribute('poster'))feature.poster=c.poster;
 if(feature.getAttribute('src')!==c.file&&feature.hasAttribute('src'))feature.src=c.file;
 else if(feature.ended)feature.currentTime=0;
 levelFor(feature,c.gain);
 [...$('segments').children].forEach((b,i)=>{b.setAttribute('aria-pressed',i===slide);b.style.setProperty('--pos',0)});
 syncHero();featureLabels();
}
function chooseSlide(n){

 if($('stage').getBoundingClientRect().top<0)$('showcase').scrollIntoView({block:'start',behavior:'instant'});
 setSlide(n);
}
function renderReel(){
 const row=$('segments');row.replaceChildren();
 reel.forEach((c,i)=>{
  const btn=group('segment',row,'button'),name=tr(spotlight[c.id]?.[0]||section(c));
  const frame=group('still',btn,'span'),img=group('',frame,'img');
  img.decoding='async';img.fetchPriority='low';img.loading='lazy';
  img.dataset.thumb=thumbnail(c.poster,'reel');img.alt='';img.draggable=false;
  textNode(btn,'span',name);label(btn,name+' · '+c.title[lang]);
  btn.setAttribute('aria-pressed',i===slide);
  btn.onclick=()=>chooseSlide(i);
 });
 watchCovers(row);progress();featureLabels();
}
feature.onplay=feature.onpause=featureLabels;
feature.ontimeupdate=progress;
feature.onended=()=>{if(feature.ended&&visible&&!document.hidden&&!viewer.open&&!detail.open&&!manualPause)setSlide(slide+1)};
$('backSlide').onclick=()=>chooseSlide(slide-1);$('nextSlide').onclick=()=>chooseSlide(slide+1);
$('heroToggle').onclick=()=>{manualPause=!feature.paused;syncHero()};
$('sound').onclick=()=>{
 feature.muted=!feature.muted;
 if(!feature.muted){resumeHeroAt=0;manualPause=false;levelFor(feature,reel[slide].gain);feature.currentTime=0;syncHero()}
 featureLabels();
};
new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.24;
 if(visible&&!feature.hasAttribute('poster'))feature.poster=reel[slide].poster;
 syncHero()},{threshold:[0,.24]}).observe($('stage'));
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopPreview();stopAudio();player.pause();if(pair)pair.pause();if(studyCleanup)detail.querySelectorAll('.take').forEach(v=>v.pause())}syncHero()});
$('playFeatured').onclick=()=>openClip(reel[slide],reel);
$('compareNav').onclick=()=>variationView();
for(const link of document.querySelectorAll('a[href="#gallery"],#moreTask')){
 link.addEventListener('click',e=>{
  if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&link.hash===location.hash){
   e.preventDefault();fromHash();
  }
 });
}
function stopPreview(){
 if(!hoverVideo)return;const old=hoverVideo;hoverVideo=null;old.pause();old.removeAttribute('src');old.load();old.remove();syncHero();
}
function preview(el,c){
 stopPreview();if(document.hidden||modelWall?.running||activeRow?.playing||!el.isConnected||el.closest('[hidden]')||viewer.open||detail.open||!matchMedia('(hover:hover)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const v=document.createElement('video');v.muted=true;v.playsInline=true;v.loop=true;v.poster=c.poster;v.src=c.file;v.setAttribute('aria-hidden','true');el.append(v);hoverVideo=v;syncHero();start(v);
}
const filters=['all','image','transfer','pose','edit','sound','key','promptOnly'];

function describeTask(c){
 const count=role=>c.refs.filter(r=>r.role===role).length, portraits=count('portrait');
 const pair=Number(c.people)>1||portraits>1||(!c.people&&/<Subject 2>|\(S2\)/i.test(c.prompt));
 const audio=[];
 if(c.narration)audio.push('narration');
 if(count('voice'))audio.push('audioVoice');
 if(count('speech'))audio.push(count('speech')>1?'audioPair':'audioSpeech');
 if(count('music'))audio.push('music');
 if(count('sfx'))audio.push('audioFX');
 if(count('full'))audio.push('audioMix');
 if(c.refs.some(hasVideoAudio))audio.push('sourceAudio');
 const visual=[],parent=section(c);
 if(parent==='pose'){
  visual.push(count('pose')>1?'splitPose':pair?'sharedPose':'soloPose');
 }else if(parent==='key'){
  visual.push(count('first')&&count('last')?'endpoints':count('first')?'first':'last');
 }else if(parent==='edit'&&c.editType==='background'){
  visual.push('bgEdit');
 }else if(parent==='edit'&&c.editType==='identity'){
  visual.push('faceEdit');
 }else if(parent==='edit'||parent==='transfer'){
  visual.push(parent==='edit'?(pair?'editPair':'editOne'):(pair?'recastPair':'recastOne'));
  if(c.scene==='original')visual.push('originalScene');
  if(c.scene==='new'||c.scene==='high')visual.push('newScene');
  if(c.scene==='high')visual.push('largeMotion');
 }else if(parent==='promptOnly'){
  visual.push(!c.lines.length?'noLines':pair&&c.lines.length>1?'twoVoices':'oneVoice');
 }else if(c.refs.some(r=>r.kind==='image')){
  const props=c.refs.some(r=>r.kind==='image'&&!['portrait','clothing','scene'].includes(r.role));
  if(props)visual.push(count('scene')?'propsScene':'props');
  else if(count('scene'))visual.push('setting');
  else if(count('clothing'))visual.push('outfit');
  else visual.push(portraits>1?'twoPortraits':'onePortrait');
 }
 if(!visual.length&&!audio.length)visual.push(c.type);
 const exact=()=>[c.narration&&tr('narration'),trackName(setFor.get(c))].filter(Boolean).join(' · ');
 return {parent,key:[...visual,...audio].join('-'),name:(withTracks=false)=>[...visual.map(tr),withTracks?exact():audio.map(tr).join(' + ')].filter(Boolean).join(' · ')};
}
const taskFor=new Map(scenes.map(c=>[c,describeTask(c)]));

const taskOrder=['onePortrait','twoPortraits','outfit','props','setting','propsScene',
 'recastOne','recastPair','editOne','editPair','faceEdit','bgEdit','originalScene','newScene','largeMotion',
 'soloPose','splitPose','sharedPose','first','last','endpoints','oneVoice','twoVoices','noLines',
 'audioVoice','audioMix','audioSpeech','audioPair','music','audioFX','sourceAudio','narration'];
function compareTasks(a,b){
 const left=a.key.split('-'),right=b.key.split('-');
 for(let i=0;i<Math.min(left.length,right.length);i++){
  if(left[i]!==right[i])return taskOrder.indexOf(left[i])-taskOrder.indexOf(right[i]);
 }
 return left.length-right.length;
}
const taskGroups=filters.slice(1).map(parent=>{
 const counts=new Map();
 for(const item of taskFor.values()){
  if(item.parent!==parent)continue;
  if(!counts.has(item.key))counts.set(item.key,{...item,n:0});
  counts.get(item.key).n++;
 }
 return {parent,items:[...counts.values()].sort(compareTasks)};
});
const tasks=taskGroups.flatMap(g=>g.items);
function galleryHash(){
 if(task==='audioInputs')return '#audio-inputs'+(newest?'/latest':'')+(audioRole?'/'+audioRole:'')+(trackKey?'/tracks/'+trackKey:'');
 if(task==='dialogue')return newest?'#dialogue/latest':'#dialogue';
 return (newest?'#latest':'#gallery')+(category==='all'?'':'/'+category+(task?'/'+task:''));
}
function showTasks(parent,key='',role='',tracks=''){
 closeMenus(true);category=parent;task=key;audioRole=role;trackKey=tracks;
 setHash(galleryHash());renderGrid();
 if(Math.abs($('gallery').getBoundingClientRect().top)>4)$('gallery').scrollIntoView({behavior:'instant'});
}

let openButton=null;
const panelFor=button=>$(button.getAttribute('aria-controls'));
function closeMenus(restore=false){
 if(!openButton)return;
 const trigger=openButton;
 openButton=null;trigger.setAttribute('aria-expanded','false');panelFor(trigger).hidden=true;
 if(restore)trigger.focus({preventScroll:true});
}
function toggleMenu(button,moveFocus=false){
 const same=openButton===button;
 closeMenus();
 if(same&&!moveFocus)return;
 const panel=panelFor(button);
 panel.hidden=false;openButton=button;button.setAttribute('aria-expanded','true');
 const box=button.getBoundingClientRect(),wall=$('gallery').getBoundingClientRect();
 const below=innerHeight-box.bottom,above=box.top,up=below<260&&above>below;
 panel.classList.toggle('above',up);
 panel.style.maxHeight=Math.max(100,Math.min(520,(up?above:below)-20))+'px';
 panel.style.left='0px';
 const p=panel.getBoundingClientRect();
 panel.style.left=Math.round(Math.max(wall.left-p.left,Math.min(0,wall.right-p.right)))+'px';
 const active=panel.querySelector('[aria-pressed=true]')||panel.querySelector('button');
 panel.scrollTop=0;
 if(active){
  if(moveFocus)active.focus({preventScroll:true});
  const r=active.getBoundingClientRect();
  if(r.bottom>p.bottom)panel.scrollTop+=r.bottom-p.bottom+10;
 }
}
for(const b of document.querySelectorAll('.pick')){
 b.onclick=e=>toggleMenu(b,e.detail===0);
 b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();toggleMenu(b,true)}};
 const panel=panelFor(b);
 panel.onkeydown=e=>{
  if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
  e.preventDefault();
  const choices=[...panel.querySelectorAll('button')],i=choices.indexOf(e.target);
  choices[e.key==='Home'?0:e.key==='End'?choices.length-1:(i+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length].focus();
 };
}
function outsideMenu(e){if(openButton&&!openButton.parentElement.contains(e.target))closeMenus()}
document.addEventListener('pointerdown',outsideMenu);
document.addEventListener('focusin',outsideMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openButton){e.preventDefault();closeMenus(true)}});
window.addEventListener('resize',()=>{if(openButton){const b=openButton;closeMenus();toggleMenu(b)}});
function pickerLabel(id,text,description,active){
 const b=$(id);
 b.querySelector('span').textContent=text;b.classList.toggle('selected',active);
 label(b,description+' · '+text);
}
function taskButton(root,item){
 const b=group('taskOption',root,'button');
 b.dataset.task=item.key;b.dataset.parent=item.parent;
 b.setAttribute('aria-pressed',String(item.key===task&&item.parent===category));
 textNode(b,'span',item.name());textNode(b,'small',item.n);
 b.onclick=()=>{
  const reset=!detail.open&&item.key===task&&item.parent===category;
  if(detail.open)detail.close();
  showTasks(item.parent,reset?'':item.key);
 };
 return b
}
function audioOptions(row){
 row.setAttribute('aria-label',tr('filterAudio'));
 for(const [role,clips] of audioGroups){
  if(!clips.length)continue;
  const b=group('taskOption',row,'button');
  b.dataset.audioRole=role;b.setAttribute('aria-pressed',task==='audioInputs'&&role===audioRole);
  textNode(b,'span',audioLabels[role][lang]);textNode(b,'small',clips.length);
  b.onclick=()=>{
   const reset=!detail.open&&role===audioRole&&!trackKey;
   if(detail.open)detail.close();
   showTasks('all','audioInputs',reset?'':role);
  };
 }
}
function trackButtons(row,entries){
 for(const entry of entries){
  const b=group('taskOption',row,'button');
  b.dataset.trackSet=entry.key;b.setAttribute('aria-pressed',entry.key===trackKey);
  const name=trackName(entry),n=entry.clips.length;
  textNode(b,'span',name);textNode(b,'small',n);
  label(b,name+' · '+n+(lang?' 个场景':n===1?' scene':' scenes'));
  b.onclick=()=>{
   const reset=!detail.open&&entry.key===trackKey;
   if(detail.open)detail.close();
   showTasks('all','audioInputs',entry.roles.includes(audioRole)?audioRole:'',reset?'':entry.key);

  }
 }
}
function renderTracks(){
 const row=$('trackOptions');row.replaceChildren();
 const choices=task!=='audioInputs'?[]:trackIndex.filter(t=>!audioRole||t.roles.includes(audioRole));
 $('trackBar').hidden=choices.length<2&&!trackKey;
 if($('trackBar').hidden)return;
 trackButtons(row,choices);
 pickerLabel('trackMenu',trackKey?trackName(trackSets.get(trackKey)):tr('trackSets'),tr('filterTracks'),!!trackKey);
}
function renderSubfilters(){
 const row=$('subfilters');row.replaceChildren();row.setAttribute('aria-label',tr('filterTask'));
 const audio=task==='audioInputs',active=category!=='all';
 pickerLabel('familyMenu',tr(category),tr('filter'),active);
 $('typeMenu').parentElement.hidden=!audio&&!active;
 if(audio){
  audioOptions(row);
  pickerLabel('typeMenu',audioLabels[audioRole][lang],tr('filterAudio'),!!audioRole);
  return;
 }
 if(!active)return;
 const list=taskGroups.find(g=>g.parent===category).items;
 pickerLabel('typeMenu',task?list.find(t=>t.key===task).name():tr('allTasks'),tr('filterTask'),!!task);
 taskButton(row,{parent:category,key:'',name:()=>tr('allTasks'),n:list.reduce((n,t)=>n+t.n,0)});
 for(const entry of list)taskButton(row,entry);
}
$('browseTasks').onclick=()=>{
 closeMenus(true);
 const pane=openDetail(tr('filterTask'),'taskIndex');
 const head=group('taskSearch',pane);
 head.innerHTML=icon('search');
 const q=group('',head,'input');
 q.type='search';q.autocomplete='off';q.placeholder=tr('searchHint');label(q,tr('searchHint'));
 const empty=textNode(pane,'p',tr('noTask'));empty.hidden=true;
 setHash('#tasks');

 const options=group('audioIndex',pane);options.setAttribute('role','group');
 audioOptions(options);
 const tracks=group('trackIndex',pane,'section');
 textNode(tracks,'h4',tr('filterTracks'));
 trackButtons(group('trackList',tracks),trackIndex);
 tracks.hidden=options.hidden=task!=='audioInputs';
 taskButton(pane,{parent:'all',key:'',name:()=>tr('all'),n:scenes.length});
 const columns=group('taskColumns',pane);

 const wideOrder=['image','edit','transfer','pose','sound','key','promptOnly'];
 const indexGroups=matchMedia('(min-width:981px)').matches
  ?wideOrder.map(name=>taskGroups.find(g=>g.parent===name)):taskGroups;
 for(const {parent,items} of indexGroups){
  if(!items.length)continue;
  const block=group('taskSection',columns,'section');
  taskButton(block,{parent,key:'',name:()=>tr(parent),n:items.reduce((n,t)=>n+t.n,0)});
  for(const entry of items)taskButton(block,entry);
 }
 q.oninput=()=>{
  const query=q.value.toLocaleLowerCase().trim();
  const terms=query.split(/\s+/u),mixedTerms=query.split(/[\s+＋]+/u);
  const voiceOnly=['音色','音色参考','voice','voices','voice sample','voice samples','voice reference','timbre'].includes(query);
  for(const b of pane.querySelectorAll('button')){
   const keys=[b.dataset.parent,...(b.dataset.task||'').split('-')].filter(Boolean);
   const names=keys.flatMap(k=>words[k]||[]);
   if(b.dataset.audioRole!==undefined)names.push(...audioLabels[b.dataset.audioRole]);
   const entry=trackSets.get(b.dataset.trackSet);
   if(entry){
    names.push(trackName(entry,0),trackName(entry,1),...entry.roles.flatMap(role=>audioLabels[role]));
   }

   const voice=keys.includes('audioVoice')||b.dataset.audioRole==='voice'||entry?.roles.includes('voice');
   const voiceMusic=voice&&(keys.includes('music')||entry?.roles.includes('music'));
   if(voiceMusic)names.push(...audioLabels.music,...words.music);
   const name=[b.querySelector('span').textContent,...names].join(' ').toLocaleLowerCase();
   b.hidden=voiceOnly?!voice:!(voiceMusic?mixedTerms:terms).every(t=>name.includes(t));
  }
  for(const block of pane.querySelectorAll('.taskSection,.audioIndex,.trackIndex')){
   const collapsed=!q.value.trim()&&task!=='audioInputs'&&[tracks,options].includes(block);
   block.hidden=collapsed||!block.querySelector('button:not([hidden])');
   if(!block.hidden&&block.classList.contains('taskSection'))block.firstElementChild.hidden=false;
  }
  empty.hidden=!!pane.querySelector('button:not([hidden])');
  detail.scrollTop=0;
 };
 q.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='Escape'&&q.value){e.preventDefault();q.value='';q.oninput()}
  if(e.key==='Enter'&&q.value.trim()){
   const results=pane.querySelectorAll('.taskSection button:not([data-task=""]):not([hidden]),.trackList button:not([hidden]),.audioIndex button:not([hidden])');
   if(results.length===1){e.preventDefault();results[0].click()}
  }
 };
 if(matchMedia('(pointer:fine)').matches)q.focus({preventScroll:true});
};
$('browseTracks').onclick=()=>$('browseTasks').click();

const grid=$('grid'),galleryToggle=$('galleryToggle'),galleryFoot=$('galleryFoot');
const previewRows=2;
let expanded=false,previewCount=0;
function layoutGallery(){
 const total=grid.childElementCount;
 previewCount=previewRows*(Number(getComputedStyle(grid).getPropertyValue('--columns'))||1);
 const foldable=category==='all'&&!task&&total>previewCount;
 const shown=foldable&&!expanded?previewCount:total;
 for(let i=0;i<total;i++){
  const card=grid.children[i];
  const hide=i>=shown;
  if(card.hidden!==hide)card.hidden=hide;
 }
 if(hoverVideo&&hoverVideo.closest('[hidden]'))stopPreview();
 $('referenceHint').hidden=!grid.querySelector('.card:not([hidden]) .marks');
 galleryFoot.hidden=!foldable;
 $('collapseGallery').hidden=!foldable||!expanded;
 galleryToggle.setAttribute('aria-expanded',String(foldable&&expanded));
 galleryToggle.querySelector('span').textContent=tr(expanded?'showLess':'viewMore');
 $('galleryStatus').textContent=lang?'已显示 '+shown+' / '+total+' 个场景':shown+' of '+total+' scenes';
}
function toggleGallery(){
 const wasPastPreview=expanded&&grid.children[previewCount].getBoundingClientRect().top<innerHeight;
 expanded=!expanded;
 layoutGallery();
 if(expanded){

  const next=grid.children[previewCount];
  next.querySelector('.cardPlay').focus({preventScroll:true});
  next.scrollIntoView({block:'start'});
 }else if(wasPastPreview){
  galleryToggle.focus({preventScroll:true});
  galleryFoot.scrollIntoView({block:'end',behavior:'instant'});
 }else{
  $('familyMenu').focus({preventScroll:true});
 }
}
galleryToggle.onclick=$('collapseGallery').onclick=toggleGallery;
let gridWidth=0;
new ResizeObserver(([entry])=>{
 if(entry.contentRect.width!==gridWidth){gridWidth=entry.contentRect.width;layoutGallery()}
}).observe(grid);
function renderGrid(){
 closeMenus();stopPreview();
 const dialogue=task==='dialogue',audio=task==='audioInputs';
 $('dialogueFilter').setAttribute('aria-pressed',String(dialogue));
 $('audioInputFilter').setAttribute('aria-pressed',String(audio));
 $('voiceFilter').hidden=audio||!audioGroups.get('voice').length;
 const filtered=audio?[...audioSelection()]:dialogue?[...dialogues]:scenes.filter(c=>(category==='all'||section(c)===category)&&(!task||taskFor.get(c).key===task));
 if(newest)filtered.sort((a,b)=>b.order-a.order);
 $('recent').setAttribute('aria-pressed',String(newest));
 $('filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===category&&!dialogue&&!audio));
 renderSubfilters();renderTracks();
 grid.replaceChildren();$('count').textContent=filtered.length;
 filtered.forEach((c,i)=>{
  const card=group('card',grid,'article');card.dataset.id=c.id;
  const play=group('cardPlay',card,'button');
  const taskName=taskFor.get(c).name(audio);
  label(play,c.title[lang]+' · '+tr(c.type)+' · '+taskName);
  play.innerHTML='<span class="picture"><img data-thumb="'+thumbnail(c.poster,'cards')+'" alt="" loading="lazy" decoding="async" fetchpriority="low"><span class="playpill">'+icon('play')+'</span><span class="duration">'+roundTime(c.seconds)+'</span></span><span class="cardText"><span class="cardTitle"></span><span class="cardType"></span></span>';
  card.querySelector('.cardTitle').textContent=c.title[lang];card.querySelector('.cardType').textContent=taskName;
  if(c.refs.length){
   const marks=group('marks',card,'button');
   textNode(marks,'span',tr('inputLabel')).className='inputLabel';
   const markKind=z=>c.type==='voice'&&z.role==='music'?'music':z.kind;
   for(const [kind,key] of [['image','imageMark'],['video','film'],['audio','waveform'],['music','musicNote']]){
    const row=c.refs.filter(z=>markKind(z)===kind||(kind==='audio'&&hasVideoAudio(z)));
    if(!row.length)continue;
    const one=group('mark',marks,'span');one.innerHTML=icon(key);if(row.length>1)textNode(one,'span',String(row.length));
   }
   const names=c.refs.map(z=>refName(z,c.refs)).join(' · ');
   label(marks,tr('inputLabel')+' · '+tr('viewReferences')+' · '+c.title[lang]+' · '+names);
   marks.setAttribute('aria-haspopup','dialog');
   marks.onclick=()=>openClip(c,filtered,false,true);
  }
  const takes=bySource.get(c.id);
  if(takes?.length){
   const badge=group('pairCount',card,'button');badge.innerHTML=icon('panels');
   textNode(badge,'b',tr('compareShort'));textNode(badge,'span','+'+takes.length);
   label(badge,tr('variants')+' · '+c.title[lang]+' · '+variantTotal(takes.length));
   badge.setAttribute('aria-haspopup','dialog');
   badge.onclick=()=>variationView(takes[0]);
  }
  let wait;play.onpointerenter=e=>{if(e.pointerType==='mouse'&&!economical())wait=setTimeout(()=>preview(play.firstChild,c),300)};
  play.onpointerleave=()=>{clearTimeout(wait);if(hoverVideo&&play.contains(hoverVideo))stopPreview()};
  play.onclick=()=>{clearTimeout(wait);openClip(c,filtered)};
 });
 layoutGallery();watchCovers(grid);
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',b===x));grid.dataset.size=b.dataset.view;layoutGallery()});
$('dialogueFilter').hidden=!dialogues.length;
$('dialogueCount').textContent=dialogues.length;
$('dialogueFilter').onclick=()=>showTasks('all',task==='dialogue'?'':'dialogue');
$('audioInputFilter').hidden=!audioGroups.get('').length;
$('audioInputCount').textContent=audioGroups.get('').length;
$('audioInputFilter').onclick=()=>showTasks('all',task==='audioInputs'&&!audioRole&&!trackKey?'':'audioInputs');
$('voiceCount').textContent=audioGroups.get('voice').length;
$('voiceFilter').onclick=()=>showTasks('all','audioInputs','voice');
function renderText(){
 document.documentElement.lang=lang?'zh-CN':'en';
 document.title=$('project').textContent+(lang?'：':': ')+tr('subtitle');
 document.querySelectorAll('[data-i]').forEach(n=>n.textContent=tr(n.dataset.i));
 document.querySelectorAll('[data-label]').forEach(n=>label(n,tr(n.dataset.label)));
 $('language').lastElementChild.textContent=lang?'EN':'中文';label($('language'),lang?'English':'切换到中文');
 $('explore').textContent=lang?'浏览 '+scenes.length+' 个场景':'Explore '+scenes.length+' demos';
 if(matchMedia('(pointer:coarse)').matches)$('referenceHint').lastElementChild.textContent=tr('touchHint');
 modelWall?.render();
 renderReel();
 $('filters').replaceChildren();$('filters').setAttribute('aria-label',tr('filter'));
 for(let name of filters){
  let btn=document.createElement('button');textNode(btn,'span',tr(name));
  if(name!=='all')textNode(btn,'small',scenes.filter(c=>section(c)===name).length.toString());
  btn.dataset.type=name;btn.onclick=()=>showTasks(name);$('filters').append(btn)
 }
 $('studies').hidden=$('compareNav').hidden=!bySource.size;
 $('groupCount').textContent=bySource.size;
 $('groupUnit').textContent=tr(bySource.size===1?'group':'groups');
 $('variantCount').textContent=variants.length;
 $('variantUnit').textContent=tr(variants.length===1?'version':'versions');
 renderGrid();
 renderVariants();
}
$('recent').onclick=()=>{
 newest=!newest;
 showTasks(category,task,audioRole,trackKey)
};
$('language').onclick=()=>{lang=1-lang;renderText()};
let sounding=null,pair=null,syncTimer;
const refName=(z,list)=>{
 if(z.speakerSide){
  const side={left:['Left','左侧'],center:['Center','中间'],right:['Right','右侧']}[z.speakerSide][lang];
  const role=z.role==='voice'?(lang?'音色':'Voice'):(lang?'对白':'Dialogue');
  const speakerNumber=list.filter(r=>r.role===z.role && r.num<=z.num).length;
  return role+' '+speakerNumber+' · '+side
 }
 if(z.role==='clothing')return lang?'上身局部':'Upper-body crop';
 if(z.role==='abacus')return lang?'算盘':'Abacus';
 if(z.role==='painting')return lang?'山水画':'Landscape painting';
 if(z.subject)return lang?'骨架 '+z.num+' → 人物 '+z.subject:'Pose '+z.num+' → Person '+z.subject;
 if(z.withAudio)return tr('scoredRef');
 const base=tr(z.kind==='video'?z.role+'Ref':z.role);
 return base+(list.filter(a=>a.role===z.role).length>1?' '+z.num:'')
};
function stopAudio(){if(sounding){sounding.pause();sounding=null}}
const inputAudio=(z,group)=>{
 const audio=new Audio();audio.preload='none';audio.src=z.src;
 const button=document.createElement('button'),name=refName(z,group);
 button.className='audioButton';
 button.innerHTML='<span class="disc"></span><span class="trackName"></span><span class="trackTime"></span><span class="wave" aria-hidden="true">'+z.wave.map(h=>'<span style="--h:'+h+'%"></span>').join('')+'</span>';
 button.querySelector('.trackName').textContent=name;
 const clock=button.querySelector('.trackTime'),bars=button.querySelectorAll('.wave span');
 function progress(){clock.textContent=audio.paused?roundTime(z.seconds):time(audio.currentTime);bars.forEach((b,i)=>b.classList.toggle('active',i<bars.length*audio.currentTime/z.seconds))}
 function refresh(){button.querySelector('.disc').innerHTML=icon(audio.paused?'play':'pause');label(button,tr(audio.paused?'trackPlay':'trackPause')+' · '+name);progress()}
 button.onclick=()=>{
  if(!audio.paused){audio.pause();return}
  player.pause();stopAudio();sounding=audio;levelFor(audio,z.gain);if(audio.ended)audio.currentTime=0;start(audio);
 };
 audio.ontimeupdate=progress;audio.onpause=audio.onplay=refresh;audio.onended=()=>{audio.currentTime=0;refresh()};refresh();
 return button;
};
function group(className,parent,tag='div'){const div=document.createElement(tag);div.className=className;parent.append(div);return div}
function textNode(parent,tag,str){const node=document.createElement(tag);node.textContent=str;parent.append(node);return node}
function resetVideo(v){v.pause();v.removeAttribute('src');v.load()}

function followTime(v,aim,force,tolerance){
 if(!v.seeking&&Math.abs(v.currentTime-aim)>(force ? .02 : tolerance))v.currentTime=aim;
}
function openDetail(title,mode=''){
 activeRow?.pause();
 modelWall?.pause();
 stopAudio();player.pause();detail.className=mode;$('detailTitle').textContent=title;$('detailContent').replaceChildren();
 feature.pause();detail.showModal();detail.scrollTop=0;return $('detailContent')
}
function showPrompt(){textNode(openDetail(tr('prompt')),'pre',selected.prompt)}
function compare(){
 const c=selected,refs=c.refs.filter(z=>z.kind==='video'),t=player.currentTime;
 const pane=openDetail(tr('compare'),'wide'),duo=group('comparison',pane);
 const left=group('',duo,'figure'),right=group('',duo,'figure');
 textNode(left,'figcaption',refs.map(z=>refName(z,refs)).join(' + '));textNode(right,'figcaption',tr('output'));
 const sources=group('sources',left);if(refs.length>1)duo.classList.add('double');
 const followers=refs.map(z=>{const v=group('',sources,'video');v.src=z.src;v.classList.toggle('pose',z.role==='pose');v.poster=z.still;v.muted=true;v.playsInline=true;v.preload='auto';return v});
 pair=group('',right,'video');const master=pair;master.controls=true;master.playsInline=true;master.poster=c.poster;master.src=c.file;master.loop=player.loop;levelFor(master,c.gain);
 textNode(pane,'p',tr('sync')).className='hint';
 function align(force=false){
  for(const v of followers){
   if(!Number.isFinite(v.duration))continue;
   const aim=Math.min(master.currentTime,Math.max(0,v.duration-.04));
   followTime(v,aim,force,.075);
   if(master.paused||master.seeking||master.readyState<3||master.currentTime>=v.duration-.04){v.pause()}
   else {if(v.playbackRate!==master.playbackRate)v.playbackRate=master.playbackRate;if(v.paused)start(v)}
  }
 }
 master.onloadedmetadata=()=>{if(t>0&&t<master.duration-.25)master.currentTime=t};
 master.onplaying=master.onseeked=()=>align(true);
 master.onpause=master.onseeking=master.onended=()=>{followers.forEach(v=>v.pause());align(true)};
 master.onwaiting=()=>followers.forEach(v=>v.pause());
 syncTimer=setInterval(()=>{if(!master.paused&&master.readyState>=3)align()},80);
 start(master);
}

function textExcerpt(root,prompt){
 const el=group('excerpt',root);
 const sections=prompt.replace(/^integrated_multimodal_description:\s*/,'').split(/\n(?:overall_soundscape|non_diegetic_music):\s*/);
 let quotes=0;
 sections.forEach((value,i)=>{
  if(!value.trim()||/^N\/A$/i.test(value.trim()))return;
  if(i)textNode(el,'h4',tr(i===1?'ambience':'music'));
  const p=group('',el,'p');
  let pos=0;
  for(const match of value.matchAll(/<d>(?:\[([^\]]+)\]\s*)?([\s\S]*?)<\/d>/g)){
   p.append(value.slice(pos,match.index));
   const quote=textNode(p,'span','“'+match[2].trim()+'”');
   quote.className='spokenText';
   if(match[1])quote.title=match[1];
   quotes++;pos=match.index+match[0].length;
  }
  p.append(value.slice(pos).trimEnd());
 });
 return quotes;
}

const visibleSources=new WeakSet();
const sourceObserver=new IntersectionObserver(entries=>{
 for(const {target:v,isIntersecting} of entries){
  if(!v.isConnected)continue;
  if(isIntersecting){visibleSources.add(v);v.preload='auto'}
  else visibleSources.delete(v);
 }
 updateSide();
});
function populate(c,referencesFirst){
 sourceObserver.disconnect();
 const root=$('inputs');root.replaceChildren();root.scrollTop=0;
 const byKind=k=>c.refs.filter(z=>z.kind===k),pics=byKind('image'),vids=byKind('video'),tracks=[...byKind('audio'),...vids.filter(z=>z.soundtrack).map(z=>z.soundtrack)];
 const body=root.parentElement;
 if(referencesFirst)body.prepend(root);
 else if(body.firstElementChild===root)body.append(root);
 const heading=group('inputTitle',root);
 textNode(heading,'h3',tr(c.refs.length?'inputs':'promptOnlyHeading')).id='inputHeading';
 if(referencesFirst){
  const play=group('playResult',heading,'button');
  play.innerHTML=icon('play');textNode(play,'span',tr('playResult'));
  play.onclick=()=>{
   stopAudio();
   play.remove();
   body.append(root);
   player.focus({preventScroll:true});
   viewer.scrollTop=0;
   start(player)
  };
 }
 const inlineLines=c.refs.length?0:textExcerpt(root,c.prompt);
 for(const groupRefs of [pics,vids]){
  if(!groupRefs.length)continue;
  const isVideo=groupRefs===vids;
  const row=group(isVideo?'inputMovies':'inputImages',root);
  row.style.setProperty('--cols',groupRefs.length);
  for(const z of groupRefs){
   const name=refName(z,c.refs),b=group('inputItem',row,'button');label(b,name);
   if(isVideo){
    const v=group('sourcePreview',b,'video');v.classList.toggle('pose',z.role==='pose');v.muted=true;v.playsInline=true;v.poster=z.still;v.preload='none';

    v.onloadedmetadata=()=>{if(v.isConnected)updateSide()};
    v.src=z.src;sourceObserver.observe(v);
    b.onclick=compare
   }else{
    const im=new Image();im.alt=name;im.src=z.src;if(z.cutout)im.className='cutout';if(z.portraitPreview)im.classList.add('portraitPreview');b.append(im);
    b.onclick=()=>enlarge(z,name,im);
   }
   const zoom=group('zoom',b,'i');zoom.innerHTML=icon(isVideo?'panels':'expand');
   const caption=z.portraitPreview?name+' · '+tr('cropLabel'):name;
   if(z.portraitPreview)label(b,caption);
   textNode(b,'span',z.portraitPreview&&pics.length>1?name+(lang?'（局部）':' (crop)'):caption)
  }
 }
 if(tracks.length){
  const row=group('referenceSet',root);
  tracks.forEach(z=>row.append(inputAudio(z,tracks)));
 }
 if(c.lines.length>inlineLines){
  const box=group('lines',root);textNode(box,'h3',tr(c.narration?'narration':'lines'));c.lines.forEach(s=>textNode(box,'p',s))
 }
 $('moreLike').hidden=!(c.variation||bySource.has(c.id));
 $('compare').hidden=!vids.length
}
function updateSide(force=false){
 for(const v of $('inputs').querySelectorAll('video')){
  if(!visibleSources.has(v)||document.fullscreenElement===player||player.webkitDisplayingFullscreen){v.pause();continue}
  if(!Number.isFinite(v.duration))continue;
  const aim=Math.min(player.currentTime,Math.max(v.duration-.04,0));
  followTime(v,aim,force,.09);
  if(player.paused||player.seeking||player.readyState<3||player.currentTime>=v.duration-.04)v.pause();
  else{if(v.playbackRate!==player.playbackRate)v.playbackRate=player.playbackRate;if(v.paused)start(v)}
 }
}
document.addEventListener('fullscreenchange',()=>{if(viewer.open)updateSide()});
player.addEventListener('webkitbeginfullscreen',()=>document.querySelectorAll('.sourcePreview').forEach(v=>v.pause()));
player.addEventListener('webkitendfullscreen',()=>updateSide());
player.onplay=()=>{stopAudio();if(player.dataset.wait==='1'){levelFor(player,selected.gain);player.dataset.wait='0'}};
player.onplaying=player.onratechange=()=>updateSide();
player.onpause=player.onseeked=player.onended=()=>updateSide(true);
player.ontimeupdate=()=>updateSide();player.onwaiting=()=>document.querySelectorAll('.sourcePreview').forEach(v=>v.pause());
let returnHash='';
function setHash(hash){try{history.replaceState(null,'',location.pathname+location.search+hash)}catch(e){}}
function openClip(c,deck,autoplay=true,referencesFirst=false){
 activeRow?.pause();
 modelWall?.pause();
 if(!viewer.open)returnHash=location.hash.startsWith('#demo/')?'#gallery':location.hash;
 setHash('#demo/'+c.id);
 selected=c;selection=deck;
 stopAudio();stopPreview();feature.pause();player.pause();$('inputs').querySelectorAll('video').forEach(resetVideo);
 $('position').textContent=pad(deck.indexOf(c)+1)+' / '+pad(deck.length);
 for(const name of ['next','prev'])$(name).disabled=deck.length<2;
 $('clipTitle').textContent=c.title[lang];$('family').textContent=lang&&c.family==='Video + voices'?'视频与音色':c.family;$('caption').textContent=c.desc[lang];
 player.src=c.file;player.poster=c.poster;player.dataset.wait=autoplay?'0':'1';if(autoplay)levelFor(player,c.gain);player.style.setProperty('--ratio',String(c.ratio));player.setAttribute('aria-label',tr('videoTitle')+' · '+c.title[lang]);
 populate(c,referencesFirst);if(!viewer.open)viewer.showModal();viewer.scrollTop=0;
 if(referencesFirst)$('inputs').focus({preventScroll:true});
 if(autoplay)start(player)
}
$('toggleLoop').onclick=()=>{player.loop=!player.loop;$('toggleLoop').setAttribute('aria-pressed',player.loop)};
$('showPrompt').onclick=showPrompt;$('compare').onclick=compare;
function jump(delta){if(selection.length>1)openClip(selection[(selection.indexOf(selected)+delta+selection.length)%selection.length],selection)}
$('next').onclick=()=>jump(1);$('prev').onclick=()=>jump(-1);
$('closeDetail').onclick=()=>detail.close();$('goBack').onclick=()=>viewer.close();
for(const d of [viewer,detail])d.onclick=e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()};
viewer.onclose=()=>{if(viewer.open)return;sourceObserver.disconnect();if(location.hash.startsWith('#demo/'))setHash(returnHash);stopAudio();resetVideo(player);$('inputs').querySelectorAll('video').forEach(resetVideo);$('inputs').replaceChildren();syncHero()};
detail.onclose=()=>{
 if(detail.open)return;
 if(location.hash==='#tasks')setHash(galleryHash());
 if(studyCleanup)studyCleanup();syncHero();
 clearInterval(syncTimer);
 if(pair){if(viewer.open&&Number.isFinite(pair.currentTime))player.currentTime=pair.currentTime;pair=null}
 detail.querySelectorAll('video').forEach(resetVideo);$('detailContent').replaceChildren();
};
window.addEventListener('keydown',e=>{
 if(detail.open||!viewer.open||document.fullscreenElement||e.metaKey||e.altKey||e.ctrlKey||e.target===player)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(e.key==='ArrowLeft'?-1:1)}
});
function fromHash(){
 closeMenus();
 modelWall?.route();
 if(location.hash==='#showcase')$('showcase').scrollIntoView({behavior:'instant'});
 if(location.hash==='#tasks'){
  if(viewer.open)viewer.close();
  if(detail.open)detail.close();
  $('gallery').scrollIntoView({behavior:'instant'});
  $('browseTasks').click();
  return;
 }
 const route=location.hash.match(/^#(latest|gallery)(?:\/([a-zA-Z]+)(?:\/([a-zA-Z0-9-]+))?)?$/);
 const audioRoute=location.hash.match(/^#audio-inputs(?:\/(latest))?(?:\/([a-z]+))?(?:\/tracks\/([a-z0-9-]+))?$/);
 if(audioRoute){
  newest=!!audioRoute[1];
  category='all';task=audioGroups.get('').length?'audioInputs':'';
  audioRole=audioGroups.get(audioRoute[2])?.length?audioRoute[2]:'';
  const tracks=trackSets.get(audioRoute[3]);
  trackKey=tracks&&(!audioRole||tracks.roles.includes(audioRole))?tracks.key:'';
  renderGrid();$('gallery').scrollIntoView({behavior:'instant'})
 }else if(location.hash==='#dialogue'||location.hash==='#dialogue/latest'){
  newest=location.hash==='#dialogue/latest';
  category='all';task=dialogues.length?'dialogue':'';audioRole=trackKey='';
  renderGrid();$('gallery').scrollIntoView({behavior:'instant'})
 }else if(route){
  newest=route[1]==='latest';
  audioRole=trackKey='';
  category=filters.includes(route[2])?route[2]:'all';
  task=tasks.find(i=>i.parent===category&&i.key===route[3])?.key||'';
  renderGrid();
  $('gallery').scrollIntoView({behavior:'instant'})
 }
 const study=location.hash.startsWith('#compare/')&&find(location.hash.slice(9));
 if(study?.variation&&!viewer.open){
  if(detail.open&&detail.classList.contains('study')){
   const menu=detail.querySelector('select');menu.value=study.id;menu.onchange()
  }else variationView(study);
  return
 }
 const c=location.hash.startsWith('#demo/')&&find(location.hash.slice(6));
 if(detail.open)detail.close();
 if(c)openClip(c,deckFor(c),false);
 else if(viewer.open)viewer.close()
}
window.addEventListener('hashchange',fromHash);

let studyCleanup,studyHash;
const dimensionNames={
 story:['Story','剧情'],object:['Object','物件'],language:['Language','语言'],
 scene:['Setting','场景'],setting:['Setting','场景'],portrait:['Portrait','人像'],skeleton:['Pose tracks','骨架轨道'],joint:['Cast & setting','人物与场景'],
 identity:['Identity','人物'],voice:['Voice','音色'],line:['Dialogue','台词'],action:['Action','动作'],style:['Style','风格'],
 foley:['Sound effects','音效'],score:['Music','配乐'],motion:['Motion','动作'],lighting:['Lighting','光线'],camera:['Camera','镜头']
};
const dimensionName=key=>dimensionNames[key]?.[lang]||words[key]?.[lang]||key;
const variantTotal=n=>n+' '+tr(n===1?'version':'versions');

const rowHighlights=[
 {base:'Y08',takes:['DVR03','DVR04'],title:['Vary the Portrait or Setting','更换人像或场景'],
  note:['One reference video guides the glance toward the bell.','三版都跟随同一段参考视频，在铃响时抬眼。'],
  captions:[['Base version','基础版'],['New portrait','换人像'],['New setting','换场景']]},
 {base:'Z17',takes:['CPM01','CPL01'],title:['Vary the Voice or Dialogue','更换音色或台词'],
  note:['The last clip uses the first voice to say something new.','第三版沿用第一版的音色，换了一句台词。'],
  captions:[['Base version','基础版'],['New voice','换音色'],['New dialogue','换台词']]}
];
const rowGroups=[...rowHighlights.map(h=>find(h.base)),find('F-01'),find('V01b'),...scenes]
 .filter((c,i,list)=>c&&bySource.has(c.id)&&list.indexOf(c)===i);
let showAllGroups=false;
const rowObserver=new IntersectionObserver(entries=>{
 for(const entry of entries)if(!entry.isIntersecting&&entry.target===activeRow?.row)activeRow.pause();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)activeRow?.pause()});

function rowPlayer(row,tiles,play,status){
 const videos=tiles.map(({clip,frame})=>{
  const v=group('',frame,'video');
  v.playsInline=true;v.muted=true;v.poster=clip.poster;v.src=clip.file;
  return v;
 });
 let tick,run=0;
 const master=videos[0];
 function controls(on){
  play.innerHTML=icon(on?'pause':'play');
  textNode(play,'span',tr(on?'pauseRow':'playRow'));
  row.classList.toggle('playing',on);
 }
 function pause(){
  run++;clearInterval(tick);
  videos.forEach(v=>v.pause());controls(false);
 }
 function listen(index){
  videos.forEach((v,i)=>{v.muted=i!==index});
  levelFor(videos[index],tiles[index].clip.gain);
 }
 function sync(){
  const t=master.currentTime;
  if(master.ended){pause();return}
  row.style.setProperty('--progress',Math.min(100,100*t/tiles[0].clip.seconds)+'%');
  for(const v of videos.slice(1)){
   if(!v.seeking&&v.readyState>=1&&Math.abs(v.currentTime-t)>.085)v.currentTime=Math.min(t,v.duration);
  }
 }
 function startRow(index){
  stopPreview();modelWall?.pause();stopAudio();feature.pause();status.hidden=true;
  if(master.ended||master.currentTime>=tiles[0].clip.seconds-.06)videos.forEach(v=>v.currentTime=0);
  listen(index);controls(true);
  const token=++run;
  Promise.all(videos.map(v=>v.play())).catch(()=>{
   if(token!==run)return;
   pause();status.hidden=false;
  });
  tick=setInterval(sync,80);
 }
 function release(){
  pause();rowObserver.unobserve(row);
  videos.forEach(v=>{v.onended=null;resetVideo(v);v.remove()});
  row.style.removeProperty('--progress');
  activeRow=null;
 }
 master.onended=()=>{pause();row.style.setProperty('--progress','100%')};
 rowObserver.observe(row);
 return {row,pause,release,listen,startRow,get playing(){return row.classList.contains('playing')}};
}
function appendVariantRow(base){
 const versions=bySource.get(base.id);
 const highlight=rowHighlights.find(h=>h.base===base.id&&h.takes.every(k=>versions.includes(find(k))));
 const clips=[base,...(highlight?highlight.takes.map(find):versions.slice(0,2))];
 const row=group('variantRow',$('variantRows'),'article');
 row.dataset.source=base.id;
 const intro=group('variantIntro',row);
 const title=textNode(intro,'h3',(highlight?.title||base.title)[lang]);
 const changes=[...new Set(versions.map(c=>dimensionName(c.variation.dimension)))];
 textNode(intro,'p',highlight?.note[lang]||tr('change')+' · '+changes.join(' · '));
 const tools=group('variantActions',intro),play=group('rowPlay',tools,'button'),inputs=group('rowInputs',tools,'button');
 play.innerHTML=icon('play');textNode(play,'span',tr('playRow'));
 inputs.innerHTML=icon('panels');textNode(inputs,'span',tr('pairInputs'));
 textNode(inputs,'span',lang?'输入':'Inputs').className='shortInput';
 label(inputs,tr('pairInputs')+' · '+base.title[lang]);
 inputs.setAttribute('aria-haspopup','dialog');inputs.setAttribute('aria-controls','detail');
 const status=textNode(intro,'small',tr('rowError'));status.setAttribute('role','status');status.hidden=true;
 const strip=group('variantStrip',row);
 strip.setAttribute('role','group');strip.setAttribute('aria-label',title.textContent);
 let audible=0;
 function activate(i){
  const same=activeRow?.row===row;
  if(!same){activeRow?.release();activeRow=rowPlayer(row,tiles,play,status)}
  const pause=same&&activeRow.playing&&i===audible;
  audible=i;markAudio();
  if(pause)activeRow.pause();
  else if(activeRow.playing)activeRow.listen(i);
  else activeRow.startRow(i);
 }
 const tiles=clips.map((clip,i)=>{
  const button=group('variantTile',strip,'button'),frame=group('variantFrame',button,'span');
  const poster=group('',frame,'img');poster.alt='';poster.loading='lazy';poster.decoding='async';poster.dataset.thumb=thumbnail(clip.poster,'cards');
  const name=group('variantCaption',button,'span'),speaker=group('',name,'i');
  const caption=highlight?.captions[i][lang]||(i?clip.title[lang]:tr('originalTake'));
  textNode(name,'span',caption);
  button.dataset.clip=clip.id;label(button,caption+' · '+base.title[lang]);
  button.onclick=()=>activate(i);
  return {clip,button,frame,speaker};
 });
 function markAudio(){
  tiles.forEach(({button,speaker},i)=>{
   button.setAttribute('aria-pressed',String(i===audible));
   speaker.innerHTML=icon(i===audible?'loud':'mute');
  });
 }
 markAudio();
 play.onclick=()=>activate(audible);
 inputs.onclick=()=>variationView(clips[audible||1]);
 if(versions.length>2){
  const more=group('rowExtra',intro,'button');
  textNode(more,'span',lang?'查看全部 '+versions.length+' 个变体':'All '+variantTotal(versions.length));
  more.innerHTML+=icon('upRight');more.onclick=()=>variationView(versions[2]);
 }
}
function renderVariants(){
 activeRow?.release();
 $('variants').hidden=!rowGroups.length;
 $('variantIndex').querySelector('span').textContent=lang?'全部 '+rowGroups.length+' 组 · '+variants.length+' 个变体':
   rowGroups.length+' '+tr(rowGroups.length===1?'group':'groups')+' · '+variantTotal(variants.length);
 $('variantRows').replaceChildren();
 rowGroups.slice(0,showAllGroups?rowGroups.length:2).forEach(appendVariantRow);
 watchCovers($('variantRows'));
 const button=$('variantToggle');
 button.parentElement.hidden=rowGroups.length<=2;
 $('variants').classList.toggle('expanded',showAllGroups);
 $('collapseVariants').hidden=!showAllGroups;
 button.setAttribute('aria-expanded',String(showAllGroups));
 button.querySelector('span').textContent=showAllGroups?tr('showLess'):
   lang?'展开全部 '+rowGroups.length+' 组':'View all '+rowGroups.length+' groups';
}
$('variantIndex').onclick=()=>variationView();
$('collapseVariants').onclick=$('variantToggle').onclick=()=>{
 showAllGroups=!showAllGroups;renderVariants();
 const first=showAllGroups?$('variantRows').children[2]:$('variants');
 (showAllGroups?first.querySelector('.rowPlay'):$('variantIndex')).focus({preventScroll:true});
 first.scrollIntoView({block:'start'});
};
function studyDescription(c){
 const v=c.variation,description=lang?v.cn:v.en;

 if(!v.changedRefs&&words[v.dimension+'Note']){
  let value=tr(v.dimension+'Note');
  if(v.dimension==='portrait'&&v.changed?.length)value=value.replace('One portrait','Portrait '+v.changed[0]).replace('一张人物图','人物图 '+v.changed[0]);
  return value;
 }
 return description||c.desc[lang];
}
function revealSelected(row){
 const active=row.querySelector('[aria-pressed=true]');
 if(!active)return;
 const track=row.getBoundingClientRect(),target=active.getBoundingClientRect();
 if(target.left<track.left+15||target.right>track.right-15)row.scrollLeft+=target.left-track.left+(target.width-track.width)/2;
 row.classList.toggle('scrolled',row.scrollLeft>2);
}
function variationView(initial){
 const inside=viewer.open,scope=['dialogue','audioInputs'].includes(task)?task:category;
 const matches=c=>scope==='all'||(scope==='audioInputs'?audioSelection().includes(c):scope==='dialogue'?c.dialogue===true:section(c)===scope);

 const priority=new Map();
 const sources=scenes.filter(c=>bySource.has(c.id)&&(!inside||initial?.variation.base===c.id));
 if(!sources.length)return;
 const rank=new Map();
 for(const c of sources){
  const key=section(c);
  rank.set(c,priority.get(key)||0);priority.set(key,rank.get(c)+1);
 }
 sources.sort((a,b)=>Number(matches(b))-Number(matches(a))||rank.get(a)-rank.get(b)||Number(section(a)==='pose')-Number(section(b)==='pose')||filters.indexOf(section(a))-filters.indexOf(section(b)));
 const choices=sources.flatMap(c=>bySource.get(c.id));
 stopPreview();feature.pause();stopAudio();
 studyHash=location.hash.startsWith('#compare/')?'#gallery':location.hash;
 const pane=openDetail(tr('variations'),'wide study');
 textNode($('detailTitle'),'small',sources.length+' '+tr(sources.length===1?'group':'groups')+' · '+variantTotal(choices.length));
 if(!inside&&!sources.some(matches)){
  const name=scope==='audioInputs'&&trackKey?trackName(trackSets.get(trackKey)):scope==='audioInputs'&&audioRole?tr(scope)+' · '+audioLabels[audioRole][lang]:tr(scope);
  const warning=lang?'「'+name+'」还没有对照版本，可浏览其他任务的对照组。':'No variants yet for '+name+'. Explore groups from other tasks below.';
  textNode(pane,'p',warning).className='studyNotice';
 }
 const nav=group('sourceNav',pane),back=group('plain',nav,'button'),rail=group('sourceRail',nav),next=group('plain',nav,'button');
 nav.hidden=inside||sources.length<2;
 rail.setAttribute('role','group');rail.setAttribute('aria-label',tr('studySources'));
 back.innerHTML=icon('left');next.innerHTML=icon('right');label(back,tr('prevSource'));label(next,tr('nextSource'));
 const bar=group('studyBar',pane),dimensions=group('dimensions',bar),picker=group('versionPicker',bar,'select');
 dimensions.setAttribute('role','group');dimensions.setAttribute('aria-label',tr('change'));
 label(picker,tr('chooseVersion'));
 const lastVariant=new Map(),byDimension=new Map();
 function choose(c){
  if(c.id===picker.value)return;
  picker.value=c.id;draw();
 }
 function openSource(base){
  choose(lastVariant.get(base.id)||bySource.get(base.id)[0]);
 }
 function step(delta){
  const i=sources.findIndex(c=>c.id===find(picker.value).variation.base);
  openSource(sources[(i+delta+sources.length)%sources.length]);
 }
 back.onclick=()=>step(-1);next.onclick=()=>step(1);
 for(const source of sources){
  const versions=bySource.get(source.id),b=group('sourceOption',rail,'button');
  b.dataset.base=source.id;
  const img=group('',b,'img');img.loading='lazy';img.src=thumbnail(source.poster,'cards');img.alt='';
  const name=group('',b,'span');
  textNode(name,'strong',source.title[lang]);textNode(name,'small',[...new Set(versions.map(v=>dimensionName(v.variation.dimension)))].join(' · ')+' · '+variantTotal(versions.length));
  b.title=source.title[lang];b.onclick=()=>openSource(source);
  const options=group('',picker,'optgroup');options.label=source.title[lang];options.dataset.base=source.id;
  const dimensionsForSource=new Map();byDimension.set(source.id,dimensionsForSource);
  for(const c of versions){
   const key=c.variation.dimension;
   if(!dimensionsForSource.has(key))dimensionsForSource.set(key,[]);
   dimensionsForSource.get(key).push(c);
   const opt=textNode(options,'option',c.title[lang]);opt.value=c.id;opt.dataset.dimension=key;
  }
 }
 const lastByDimension=new Map();
 function updateChoices(base,current){
  const key=current.variation.dimension;
  for(const button of rail.children)button.setAttribute('aria-pressed',button.dataset.base===base.id);
  revealSelected(rail);
  if(dimensions.dataset.base!==base.id){
   dimensions.dataset.base=base.id;dimensions.replaceChildren();
   for(const [dim,list] of byDimension.get(base.id)){
    const button=group('dimension',dimensions,'button');
    button.dataset.dimension=dim;textNode(button,'span',dimensionName(dim));
    if(list.length>1)textNode(button,'small',list.length);
    button.onclick=()=>choose(lastByDimension.get(list)||list[0]);
   }
  }
  for(const button of dimensions.children)button.setAttribute('aria-pressed',button.dataset.dimension===key);
  revealSelected(dimensions);
  lastVariant.set(base.id,current);lastByDimension.set(byDimension.get(base.id).get(key),current);

  for(const options of picker.children){
   options.hidden=options.dataset.base!==base.id;
   for(const opt of options.children)opt.hidden=options.hidden||opt.dataset.dimension!==key;
  }
  picker.value=current.id;
 }
 picker.value=initial&&choices.includes(initial)?initial.id:choices[0].id;
 const copy=textNode(pane,'p','');copy.className='studyExplanation';copy.setAttribute('aria-live','polite');
 const content=group('sides',pane);
 const strip=group('timeStrip',pane),btn=group('round',strip,'button'),clock=textNode(strip,'span','0:00');
 const seek=group('',strip,'input');seek.type='range';seek.step='any';seek.min=0;seek.value=0;label(seek,tr('scrub'));
 const end=textNode(strip,'span',''),slow=group('speed',strip,'button');slow.textContent='1×';label(slow,tr('slow'));
 let rate=1,audible=0,live=[],inputs=[],timer;
 function clearTakes(){
  clearInterval(timer);stopAudio();
  for(const v of live){
   v.onended=v.onpause=v.onplay=v.onplaying=v.onwaiting=v.onseeking=v.onseeked=null;
   resetVideo(v);
  }
  inputs.forEach(resetVideo);inputs=[];live=[];content.replaceChildren();
 }
 function draw(){
  const right=find(picker.value),left=find(right.variation.base),change=right.variation;
  if(!inside)setHash('#compare/'+right.id);
  updateChoices(left,right);
  copy.textContent=studyDescription(right);
  clearTakes();
  const sounds=[];
  function soundOn(idx){
   audible=idx;
   sounds.forEach((b,i)=>{
    const on=audible===i;
    live[i].muted=!on;
    b.setAttribute('aria-pressed',on);b.innerHTML=icon(on?'loud':'mute');
    label(b,tr(on?'mute':'listenSide')+' · '+(i?'B':'A'))
   })
  }
  function audioRef(row,z,refs,changed,side){
   const track=new Audio(),b=group('trackBadge',row,'button'),mark=group('',b,'i'),name=refName(z,refs);
   track.preload='none';track.src=z.src;
   textNode(b,'span',name);b.classList.toggle('changedRef',changed);
   function refresh(){
    mark.innerHTML=icon(track.paused?'play':'pause');b.setAttribute('aria-pressed',!track.paused);
    label(b,side+' · '+tr(track.paused?'trackPlay':'trackPause')+' · '+name+(changed?' · '+tr('changedInput'):''));
   }
   track.onplay=track.onpause=refresh;
   track.onended=()=>{track.currentTime=0;refresh()};refresh();
   b.onclick=()=>{
    if(!track.paused){stopAudio();return}
    main.pause();stopAudio();sounding=track;levelFor(track,z.gain);start(track)
   };
  }
  [left,right].forEach((c,i)=>{
   const side=group('side',content);
   const top=group('sideHead',side),tag=textNode(top,'span',i?'B':'A');
   tag.className='letter';
   const heading=change.dimension==='skeleton'?tr(c.refs.filter(z=>z.role==='pose').length===1?'singleTrack':'twoTracks'):c.title[lang];
   textNode(top,'h3',heading);
   const sound=group('plain',top,'button');sounds.push(sound);
   sound.onclick=()=>{
    const listening=sounding&&!sounding.paused;
    stopAudio();soundOn(audible===i&&!listening?-1:i);
    if(listening)start(main);
   };
   const film=group('take',side,'video');film.src=c.file;film.poster=c.poster;film.style.aspectRatio=c.ratio;film.muted=true;film.playsInline=true;film.preload='auto';film.playbackRate=rate;film.onclick=()=>btn.click();
   film.setAttribute('aria-label',heading);live.push(film);levelFor(film,c.gain);
   const row=group('studyRefs',side);
   c.refs.forEach((z,index)=>{
    const changed=change.dimension==='skeleton'?z.role==='pose':(change.changedRefs?.includes(index)??(z.kind==='image'&&change.changed?.includes(z.num)));
    if(z.kind==='audio'){audioRef(row,z,c.refs,changed,tag.textContent);return}
    const e=group('',row,z.kind==='image'?'img':'video');
    e.title=refName(z,c.refs)+(changed?' · '+tr('changedInput'):'');e.classList.toggle('changedRef',!!changed);
    if(z.kind==='video'){
     e.muted=true;e.playsInline=true;e.poster=z.still;e.classList.toggle('pose',z.role==='pose');inputs.push(e);
     if(z.soundtrack)audioRef(row,z.soundtrack,c.refs,changed,tag.textContent);
    }else{
     e.alt=e.title;e.classList.toggle('cutout',!!z.cutout);
    }
    e.src=z.src;
   });
   const more=group('toClip',row,'button');textNode(more,'span',tr(c.refs.length?'inspect':'prompt'));more.insertAdjacentHTML('beforeend',icon('upRight'));
   more.onclick=()=>{
    if(!inside)setHash(studyHash);
    detail.close();openClip(c,inside&&selection.includes(c)?selection:deckFor(c),false)
   }
  });

  const duration=Math.max(left.seconds,right.seconds);
  const [main,other]=left.seconds>=right.seconds?live:[live[1],live[0]];
  soundOn(audible);
  seek.max=duration;seek.value=0;end.textContent=roundTime(duration);
  const followers=[other,...inputs];
  function refresh(){
   const paused=main.paused;
   btn.innerHTML=icon(paused?'play':'pause');label(btn,tr(paused?'play':'pause'));
  }
  function sync(force=false){
   const t=main.currentTime;
   for(const v of followers){
    if(!Number.isFinite(v.duration))continue;
    const aim=Math.min(t,Math.max(0,v.duration-1/30));
    followTime(v,aim,force,.06);
    if(main.paused||main.seeking||main.readyState<3||t>=v.duration-.03)v.pause();
    else{if(v.playbackRate!==rate)v.playbackRate=rate;if(v.paused)start(v)}
   }
   clock.textContent=time(t);seek.value=t;seek.style.setProperty('--at',(100*t/duration)+'%')
  }
  main.onplaying=main.onseeked=()=>sync(true);
  main.onpause=()=>{followers.forEach(v=>v.pause());refresh()};
  main.onplay=()=>{stopAudio();refresh()};
  main.onwaiting=main.onseeking=()=>followers.forEach(v=>v.pause());
  main.onended=()=>{if(detail.open&&live.includes(main)){main.currentTime=0;start(main)}};
  btn.onclick=()=>main.paused?start(main):main.pause();
  seek.oninput=()=>{stopAudio();main.currentTime=Number(seek.value);sync(true)};
  slow.onclick=()=>{rate=rate===1?.5:1;slow.textContent=rate+'×';live.forEach(v=>v.playbackRate=rate)};
  timer=setInterval(()=>sync(),55);refresh();start(main)
 }
 picker.onchange=draw;draw();
 studyCleanup=()=>{if(location.hash.startsWith('#compare/'))setHash(studyHash);clearTakes();studyCleanup=null};
}
$('studies').onclick=()=>variationView();
$('moreLike').onclick=()=>variationView(selected.variation?selected:cards.find(c=>c.variation?.base===selected.id));
function enlarge(z,name,im){
 const pane=openDetail(name,'magnify'),box=group('fullRef',pane,'button');
 const picture=im.cloneNode();box.append(picture);label(box,tr('zoom'));
 box.onclick=()=>{box.classList.toggle('natural');box.setAttribute('aria-pressed',box.classList.contains('natural'))};
 picture.onload=()=>{textNode(pane,'p',picture.naturalWidth+' × '+picture.naturalHeight+'  ·  '+tr('zoom')).className='hint'};
 picture.src=z.src
}

if(window.MODEL_CASES?.length&&typeof createModelWall==='function')modelWall=createModelWall(window.MODEL_CASES);
else{$('models').hidden=true;document.querySelector('a[href="#models"]').hidden=true}
renderText();setSlide(0);fromHash();

if(location.hash==='#variants'||location.hash==='#authors')$(location.hash.slice(1)).scrollIntoView({behavior:'instant'});

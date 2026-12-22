'use strict';
const $ = id => document.getElementById(id);
const art = {
  home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  book:'M12 6C9 4 6 3.5 2 4v15c3.5-.5 7 0 10 2 3-2 6.5-2.5 10-2V4c-4-.5-7 0-10 2v15',
  boxes:'m12 2 5 2.8-5 3-5-3z M7 4.8v5.4l5 3 5-3V4.8M12 8v5.2M7 10.2l-5 3 5 3 5-3 5 3 5-3-5-3M2 13.2v5.5l5 3 5-3 5 3 5-3v-5.5M7 16v5M17 16v5M12 13v5.7',
  cube:'m12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  flask:'M8 3h8M10 3v7L3.8 19q-.8 2 1.8 2h12.8q2.6 0 1.8-2L14 10V3M7 14h10',
  route:'M8 5h8a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h8 M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M21 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  pulse:'M2 12h5l3-8 4 16 3-8h5', storage:'M3 6a9 3 0 0 0 18 0 9 3 0 0 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
  server:'M3 4h18v6H3zM3 14h18v6H3zM6 7h1M6 17h1',
  gpu:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3',
  temp:'M15 13.5a5.5 5.5 0 1 1-6 0V5a3 3 0 0 1 6 0zM12 10v7M18.5 5H21M18.5 9H20',
  mem:'M2 6h20v12H2zM6 10v4M10 10v4M14 10v4M18 10v4M5 18v2M9 18v2M13 18v2M17 18v2',
  disk:'M3 13l2-9h14l2 9v6H3zM3 13h18M6 16h1m3 0h1',
  external:'M6 18 18 6M7 6h11v11', arrow:'M4 12h16m-7-7 7 7-7 7', right:'m9 6 6 6-6 6', back:'m10 5-7 7 7 7M3 12h18',
  search:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0M15 15l6 6',
  refresh:'M20 10a8 8 0 1 0-1.4 7M20 4v6h-6', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  close:'M6 6l12 12M6 18 18 6', menu:'M3 6h18M3 12h18M3 18h18', check:'M4 12l5 5L20 6', plus:'M5 12h14M12 5v14',
  link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  code:'M8 6 2 12l6 6M16 6l6 6-6 6M14 3l-4 18', prompt:'m5 7 5 5-5 5M13 17h6',
  chat:'M20 15a3 3 0 0 1-3 3H9l-5 3v-5a4 4 0 0 1-1-3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6z M8 9h8m-8 4h5',
  screen:'M3 4h18v13H3zM8 21h8m-4-4v4M4 13h16', local:'M4 4h16v12H4z M2 20h20M8 9l2 2 5-4',
  cloud:'M7 18a5 5 0 1 1-.8-10 6 6 0 0 1 11.7 1A4.5 4.5 0 1 1 18 18z',
  file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h4', image:'M3 4h18v16H3zM4 18l6-6 3 3 3-4 5 6M9 8h.2',
  warn:'M12 3 2 21h20zM12 9v5m0 3h.01', info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7.5h.02',
  copy:'M8 8h12v13H8zM16 5V3H4v13h1', undo:'M4 10h10a6 6 0 0 1 0 12M9 5l-5 5 5 5',
  save:'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5', up:'M4 15v5h16v-5M12 15V3m-5 5 5-5 5 5',
  edit:'m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4', bin:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
  flag:'M5 22V4c4-4 9 4 15 0v11c-6 4-11-4-15 0',
  spark:'M12 2Q12 12 2 12q10 0 10 10 0-10 10-10Q12 12 12 2M19 1v5m-2.5-2.5h5'
};
const icon=(name,size=18)=>`<svg width="${size}" height="${size}" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${art[name]||art.book}"/></svg>`;
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ext=(url,txt,cls='')=>`<a class="ext ${cls}" href="${h(url)}" target="_blank" rel="noopener noreferrer">${txt} ${icon('external',15)}</a>`;
const source='https://github.com/NVIDIA/dgx-spark-playbooks/tree/c2de3cef48dad40df22556dec43e08798bcd731e/nvidia/';
const repo='https://github.com/Hanyu-Meng/dgx-spark-lab';
const isLocal=['localhost','127.0.0.1'].includes(location.hostname);
const topics=window.LAB_LESSONS, byKey=new Map(topics.map(t=>[t.key,t]));
const primary=topics.filter(t=>t.kind==='主教程');
const single=primary.filter(t=>t.system==='单台 Spark 可参考');
const starter=['playbook-dgx-dashboard','playbook-open-webui','ollama','playbook-vscode','playbook-cli-coding-agent','playbook-rag-ai-workbench','playbook-txt2kg','playbook-vllm','playbook-live-vlm-webui','playbook-pytorch-fine-tune'];
const reviewed=single.filter(t=>t.review?.answer&&t.review?.question&&t.review?.lines&&t.lab?.check);
const labs=topics.filter(t=>t.lab);
const advanced=single.filter(t=>t.lab&&!starter.includes(t.key));
const intro=single.filter(t=>starter.includes(t.key));
const levels={pass:['核心通过','green'],partial:['局部实操','blue'],checked:['仅检查','orange'],pending:['待核验','']};
const totals=(ts,id)=>ts.filter(t=>t.practice?.stage===id).length;
const practiceDate=single.map(t=>t.practice?.date).filter(Boolean).sort().at(-1);
const reviewDate=reviewed.map(t=>t.review.date).sort().at(-1);
const navs={home:['总览','home'],monitor:['运行监控','pulse'],lessons:['学习中心','book'],roadmap:['学习路线','route'],caps:['能力清单','boxes'],models:['模型库','cube'],logs:['实验记录','flask']};
const storeKey='dgx-spark-lab:workspace:1';
const empty=()=>({version:1,progress:{},checks:{},logs:[]});
let msgTimer, state=empty(), current='home', readOnly=false;
let live=null, pending=false, failure='', historyStats=[];
let query='',scope='single',subject='',stage='',practice='',pageSize=18;
const badge=(text,cls='')=>`<span class="badge ${cls}">${h(text)}</span>`;
const tile=(img,color='mint')=>`<span class="tile ${color}">${icon(img,21)}</span>`;
const act=(a,txt,cls='btn',props='')=>`<button type="button" data-act="${a}" class="${cls}" ${props}>${txt}</button>`;
const head=(title,action='')=>`<div class="between head"><h2>${title}</h2>${action}</div>`;
const jump=(id,label)=>`<a href="#${id}" class="more">${label}${icon('right',14)}</a>`;
const info=(text,ico='info')=>`<div class="info">${icon(ico)}<div>${text}</div></div>`;
function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('toast').hidden=true,3400)}
function normalize(o){
  if(o?.version!==1 || !o.progress || !o.checks || !Array.isArray(o.logs))throw Error();
  const result=empty();const limit=(s,n)=>typeof s==='string'?s.slice(0,n):'';
  for(const t of topics){
    const p=o.progress[t.key];
    if(p && [1,2].includes(p.level))result.progress[t.key]={level:p.level,note:limit(p.note,2000),date:limit(p.date,30)};
  }
  for(const c of caps){const x=o.checks[c[0]];if(x?.proof?.trim())result.checks[c[0]]={proof:limit(x.proof,1000),date:limit(x.date,30)}}
  if(o.logs.length>5000)throw Error();
  for(const x of o.logs){
    const title=limit(x.title,100), day=limit(x.day,10);
    if(!title.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(day))throw Error();
    result.logs.push({title,day,model:limit(x.model,100),result:limit(x.result,4000),topic:byKey.has(x.topic)?x.topic:'',status:['已完成','进行中','待复查'].includes(x.status)?x.status:'待复查'});
  }
  return result;
}
function save(notice){
  try{localStorage.setItem(storeKey,JSON.stringify(state));readOnly=false;toast(notice||'已保存在当前浏览器')}
  catch{readOnly=true;toast('浏览器未能持久保存，请及时导出备份')}
  updateSide(); render();
}
function stamp(){const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const lv=t=>state.progress[t.key]?.level||0;
const count=(ts,n=2)=>ts.filter(t=>lv(t)===n).length;
const tag=(t)=>badge('个人 · '+['未开始','学习中','已完成'][lv(t)],['','blue','green'][lv(t)]);
const bar=(value,cls='')=>`<div class="rail ${cls}"><i style="width:${Math.max(0,Math.min(100,Number(value)||0))}%"></i></div>`;
function dialog(title,html,wide=false){
  $('sheet').innerHTML=`<div class="modalhead between"><h2 id="popupTitle">${h(title)}</h2>${act('close',icon('close',21),'square','aria-label="关闭"')}</div><div class="inside">${html}</div>`;
  $('modal').classList.toggle('wide',wide);
  if(!$('modal').open)$('modal').showModal();
  else $('sheet').querySelector('[data-act=close]').focus();
  $('modal').scrollTop=0;
}
function closeModal(){if($('modal').open)$('modal').close()}
const labKey=k=>k==='ollama'?k:'playbook-'+k;
const caps=[
 ['chat','网页对话','chat','mint','open-webui','同一会话连续提问两次，第二次引用上文，核对回答是否正确。','webui'],
 ['generate','本地文本生成','prompt','blue','ollama','核对模型标签，发送一个简短问题，确认返回正文完整且可读。','ollama'],
 ['api','OpenAI 兼容调用','code','purple','ollama','先检查模型列表，再用同一模型检查聊天完成接口的正文、结束原因与流式返回。','openai'],
 ['tools','工具调用','boxes','amber','cli-coding-agent','先试一个不产生副作用的工具，确认模型能返回合法参数，并能利用工具结果。','tools'],
 ['rag','私有文档问答','book','mint','rag-ai-workbench','用两份公开文档核对引用，再问一个无答案的问题，确认模型不会伪造来源。'],
 ['kg','知识图谱','link','blue','txt2kg','从同一段材料抽取三元组，核对实体、关系方向和出处。'],
 ['vision','图像与视频理解','image','purple','live-vlm-webui','先用非敏感图片验证细节识别，再比较不同抽帧间隔下的延迟和准确率。','vision'],
 ['serve','多请求推理','server','mint','vllm','同一输入长度下分别测量单用户和多用户的首字延迟、总吞吐与内存峰值。'],
 ['tune','LoRA 微调','gpu','amber','pytorch-fine-tune','用固定留出集比较基础模型与适配器，保留损失记录、峰值内存和复现参数。']
];
const readable={'completion':'文本生成','tools':'工具调用','vision':'视觉输入','thinking':'思考','embedding':'向量嵌入','insert':'插入','audio':'音频输入','speech':'语音','image':'图像输出','rerank':'重排'};
function evidence(c){
  if(state.checks[c[0]])return ['手动验证','green'];
  if(!live?.online||!c[6])return ['待验证',''];
  if(live.services?.[c[6]]===true)return [c[6]==='openai'?'模型列表可达':'服务可达','green'];
  if(live.models?.some(m=>m.capabilities?.includes(c[6])))return ['模型声明','blue'];
  return ['待验证',''];
}
const quickStep=t=>act('lesson',`查看教程 ${icon('arrow',16)}`,'btn',`data-id="${t.key}"`);
function side(){
  $('nav').innerHTML=Object.entries(navs).map(([id,[label,ic]])=>(id==='home'?'<small>工作台</small>':id==='lessons'?'<small>学习与开发</small>':'')+`<a data-route="${id}" href="#${id}">${icon(ic,20)}${label}</a>`).join('');
  $('utility').innerHTML=act('backup',icon('storage',19)+' 数据与备份','util')+ext(repo,icon('code',19)+' GitHub 仓库','util')+`<div class="profile"><b>HM</b><div>Hanyu Meng<small>个人实验室</small></div></div>`;
  updateSide();
}
function updateSide(){
  document.querySelectorAll('[data-route]').forEach(a=>{if(a.dataset.route===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('foot').innerHTML=`<span>${readOnly?'当前浏览器无法持久保存，请导出备份':'个人进度与实验记录仅保存在此浏览器'} · ${act('backup','数据与备份','more')}</span>${ext(source,'NVIDIA Playbooks · 2026.12.18')}`;
}
function header(){
  $('heading').innerHTML=`<div class="titlebar">${act('menu',icon('menu',22),'square menu','aria-label="导航"')}<h1>${current==='home'?'实验室总览':navs[current][0]}</h1></div>
    <div class="controls">${act('search',icon('search')+'<span>搜索教程</span><kbd>⌘ K</kbd>','searchbtn','aria-label="搜索教程"')}
    <span class="sep"></span>${act('connection','', 'connect','id="connection"')}</div>`;
  headerState();
}
function headerState(){
  const online=live?.online;
  $('connection').innerHTML=`<i class="dot ${online?'on':isLocal?'warn':''}"></i>${online?'设备在线':!isLocal?'公开版':pending&&!live?'连接中':'设备离线'}${icon('right',14)}`;
}
function render(){
  header();updateSide();
  $('screen').innerHTML=({home,monitor,lessons,roadmap,models,logs,caps:capabilities})[current]();
  if(current==='lessons')listLessons();
}
function route(){
  const key=location.hash.slice(1);current=Object.hasOwn(navs,key)?key:'home';
  closeModal();hideNav();render();window.scrollTo(0,0);
}
function hideNav(){$('side').classList.remove('open');$('shade').hidden=true}
function detail(t){
  const img={ollama:['prompt','purple'],'playbook-dgx-dashboard':['pulse','mint'],'playbook-open-webui':['chat','blue'],'playbook-cli-coding-agent':['code','amber'],'playbook-vscode':['screen','blue'],'playbook-pytorch-fine-tune':['gpu','amber'],'playbook-live-vlm-webui':['image','blue'],'playbook-vllm':['server','mint']}[t.key];
  return img||['book','mint'];
}
function shortLesson(t){
  return act('lesson',`${tile(...detail(t))}<span class="grow"><b>${h(t.title)}</b><small>${h(t.group)}${t.lab?'　·　'+t.lab.minutes+' 分钟':''}</small></span>${tag(t)}${icon('right',16)}`,'record',`data-id="${t.key}"`);
}
function capRow(c){return act('proof',`${icon(c[2],18)}<span class="grow">${c[1]}</span>${badge(...evidence(c))}`,'record slim',`data-id="${c[0]}"`)}
const reviewLink=()=>act('reviews','研读清单 '+icon('right',14),'more');
const practiceLink=()=>act('practice','实机核验 '+icon('right',14),'more');
const practiceTag=t=>t.practice?badge(...(levels[t.practice.stage]||['独立补充','blue'])):'';
function progressBox(){
  const total=single.length,rate=total?Math.round(reviewed.length/total*100):0;
  return `<section class="panel progress">${head('Codex 学习进度',practiceLink())}
    <div class="progressline">
      ${act('reviews',`<span class="ringcore"><b>${reviewed.length}<small> / ${total}</small></b><span>已研读</span></span>`,'ring',`style="--pct:${rate}%" aria-label="已研读 ${reviewed.length} / ${total} 篇，打开研读清单"`)}
      <div class="legend">${Object.entries(levels).map(([id,[label]])=>
        act('filterPractice',`<i></i>${label}<b>${totals(single,id)}</b>`,id,`data-id="${id}"`)).join('')}</div>
    </div>
    <div class="between personal"><span>你的进度 · 已完成 ${count(single)} / ${total} 篇 · 学习中 ${count(single,1)} 篇</span>${jump('lessons','全部教程')}</div>
  </section>`;
}
function practiceSummary(){
  const cols=Object.keys(levels);
  const plan=[['open-webui','验证本地对话','选定模型，检查一条有标准答案的回复。'],
    ['vllm','小批量生成数据','比较单路与多路，统计每分钟合格且不重复的条数。'],
    ['rag-ai-workbench','给文档问答加上出处','用两份公开资料检查引用，再问一道资料没有答案的问题。']];
  dialog('实机核验',`
    <div class="muted">${h(practiceDate)} · 单机主教程 · 阶段记录</div>
    <p>已研读 ${reviewed.length} / ${single.length} 篇。已通过核心任务 ${totals(single,'pass')} 项。点击表中数字查看实际动作和待验证内容。</p>
    <table class="audit"><thead><tr><th>范围</th>${cols.map(k=>`<th>${levels[k][0]}</th>`).join('')}</tr></thead>
    <tbody>${[['intro','入门',intro],['advanced','专题',advanced],['single','总计',single]].map(([key,name,ts])=>
      `<tr><th scope="row">${name} ${ts.length}</th>${cols.map(id=>{
        const n=totals(ts,id);
        return `<td>${n?act('filterPractice',n,'more',`data-id="${id}" data-range="${key}" aria-label="${name} · ${levels[id][0]} ${n} 篇"`):'0'}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table>
    <p class="check">核心通过要求重复跑通主要任务。局部实操只验证了部分步骤。仅检查涵盖配置、依赖或历史证据。待核验表示条件不足或缺少结果。</p>
    <h3>接下来优先验证</h3>
    ${plan.map(([id,title,desc])=>act('lesson',`<span class="grow"><b>${title}</b><small>${desc}</small></span>${icon('right',16)}`,'record',`data-id="playbook-${id}" data-back="practice"`)).join('')}
    <div class="actions">${act('lesson','Ollama 补充练习 · 单独计数','more','data-id="ollama" data-back="practice"')}${reviewLink()}</div>`,true);
}
function reviews(){
  const groups=[...new Set(single.map(t=>t.group))];
  dialog('Codex 研读清单',`
    <div class="muted">更新于 ${h(reviewDate)} · 单机主教程</div>
    <p>已研读 ${reviewed.length} / ${single.length} 篇，每篇附有原文、练习、验收标准和场景自测。选择主题查看笔记。</p>
    <div class="reviewgroups">${groups.map(g=>{
      const ts=single.filter(t=>t.group===g);
      return act('group',`<span class="grow">${h(g)}</span><b>${ts.filter(t=>reviewed.includes(t)).length} / ${ts.length}</b>${icon('right',16)}`,'record',`data-id="${h(g)}"`);
    }).join('')}</div>
    <p class="check">研读统计教程笔记，实机核验记录实际操作。你的个人学习进度由你自己标记。</p>
    <div class="actions">${act('group','查看全部单机教程','btn','data-id=""')}${practiceLink()}</div>`);
}
function hero(){
  return `<section class="hero"><div class="hero-copy"><div class="kicker"><i></i> NVIDIA BLACKWELL</div><h2>DGX Spark</h2><p>GB10 超级芯片<span>·</span>128 GB 统一内存</p>
   ${isLocal?`<a class="btn lime" href="#monitor">查看运行监控 ${icon('arrow')}</a>`:act('connect',icon('local')+' 连接本地监控','btn lime')}</div><img class="device" alt="DGX Spark 主机插画" src="spark.svg"></section>`;
}
function home(){
  const pool=[...starter.map(k=>byKey.get(k)),...topics.filter(t=>lv(t)===1&&!starter.includes(t.key))];
  const todo=pool.filter(t=>lv(t)<2).sort((a,b)=>lv(b)-lv(a));
  const learn=todo.length?todo:single.filter(t=>lv(t)<2);
  return `<div class="split">${hero()}${progressBox()}</div>
    <div id="overviewStats">${isLocal?metrics():''}</div>
    <div class="split below">
      <section class="panel">${head(learn.length?'接下来学什么':'复习入门教程',jump('roadmap','学习路线'))}
      ${(learn.length?learn:starter.map(k=>byKey.get(k))).slice(0,4).map(shortLesson).join('')}</section>
      <section class="panel">${head('能力概览',jump('caps','全部能力'))}
      <div id="quickCaps">${caps.slice(0,5).map(capRow).join('')}</div>
      <p class="caption">${isLocal?'接口可达和实际任务验证分开记录。':'接入本地监控，可查看服务与模型的检测结果。'}</p></section>
    </div>
    <div class="below panel">${head('最近实验',act('newlog',icon('plus',16)+' 添加实验','more'))}${logRows(3)}</div>`;
}


const size=(n,unit=2)=>Number.isFinite(n)?(n/1024**(unit+1)).toFixed(1)+' '+['KiB','MiB','GiB','TiB'][unit]:'—';
const niceTime=at=>new Date(at).toLocaleTimeString('zh-CN',{hour12:false});
function metrics(){
  if(!live?.online)return `<div class="below">${info(failure||live?.error||(pending?'正在读取设备状态…':'正在准备本地监控…'))}</div>`;
  const {gpu,memory,disk}=live;
  const series=(title,ic,color,v,unit,note,pct)=>`<article class="metric panel ${color}"><div>${icon(ic,17)}${title}</div><strong>${Number.isFinite(v)?v:'—'}<small>${Number.isFinite(v)?unit:''}</small></strong>
    ${pct==null?'':bar(pct)}<small>${h(note)}</small></article>`;
  function capacity(n,ic,color,m,u){
    const used=Number.isFinite(m.used)?(m.used/2**30).toFixed(1):null;
    return series(n,ic,color,used===null?null:Number(used),' GiB','共 '+size(m.total,u),m.total&&m.used!==null?100*m.used/m.total:null);
  }
  return `<div class="stats">
   ${series('GPU 利用率','gpu','mint',gpu.util,'%',gpu.name||'GPU',gpu.util)}
   ${series('GPU 温度','temp','amber',gpu.temp,'°C','实时传感器',gpu.temp)}
   ${capacity('统一内存已用','mem','blue',memory,2)}
   ${capacity('根盘已用','disk','purple',disk,3)}</div>
   <div class="metaStats">采样于 ${niceTime(live.at)} · 页面可见时每 20 秒刷新</div>`;
}
function chart(){
  const data=historyStats.filter(x=>Number.isFinite(x.util));
  const points=data.map((x,i)=>`${(i/Math.max(data.length-1,1)*600).toFixed(1)},${100-x.util}`).join(' ');
  return `<section class="panel below">${head('GPU 利用率趋势',badge('本次浏览 · 最近 30 个采样','green'))}
  ${data.length<2?'<p class="muted">等待第二次有效采样后绘制曲线。</p>':`<div class="lineplot"><div><span>100%</span><span>50%</span><span>0%</span></div><svg role="img" aria-label="本次浏览的 GPU 利用率折线图" viewBox="0 -3 600 106" preserveAspectRatio="none"><path d="M0 0H600M0 50H600M0 100H600" stroke="#e0e7e5" stroke-dasharray="4,4" fill="none"/><polyline points="${points}" fill="none" stroke="#218963" vector-effect="non-scaling-stroke" stroke-width="2.5"/></svg></div><div class="between caption"><span>${niceTime(data[0].at)}</span><span>最近峰值 ${Math.max(...data.map(x=>x.util))}%</span><span>${niceTime(data.at(-1).at)}</span></div>`}</section>`;
}
function connectHelp(){
  return `<div class="panel setup"><h2>在自己的 Mac 上查看实时状态</h2><p>公开版只提供学习内容和浏览器记录。运行项目自带的只读监控后，在同一台 Mac 上打开本地版即可查看设备数据。</p>
  <ol><li>在 Mac 上确认现有 SSH 别名 <code>dgx</code> 能免密登录。</li><li>打开本项目目录，双击 <b>打开实验室.command</b>，或在项目根目录运行下面的命令。</li></ol>
  ${codeBlock('python3 -B monitor.py')}<p>浏览器地址为 <code>http://127.0.0.1:8765/</code>。在终端按 Ctrl+C 即可停止服务。</p>
  ${info('公开版与本地版使用不同的浏览器存储。可以通过“数据与备份”导出和导入个人记录。')}
  <div class="actions">${ext(repo,'查看项目与启动说明','btn')}${act('backup','数据与备份','btn secondary')}</div></div>`;
}
function monitor(){
  if(!isLocal)return connectHelp();
  let control=act('refresh',icon('refresh',16)+(pending?'采样中':'刷新状态'),'btn secondary',pending?'disabled':'');
  if(!live?.online)return `<div class="between">${badge('等待连接','orange')}${control}</div>${metrics()}<div class="below">${connectHelp()}</div>`;
  return `<div class="between">${badge(live.gpu?.name||'SSH 已连接','green')}${control}</div>
   ${metrics()}<section class="panel">${head('推理服务与容器',jump('models','模型库'))}
   ${[['ollama','Ollama','已下载模型列表'],['webui','Open WebUI','网页入口'],['openai','OpenAI 兼容接口','模型列表 · /v1/models']].map(([k,label,sub])=>{
     const c=live.containers[k],ok=live.services[k];
     return `<div class="record">${tile(k==='webui'?'screen':'server',k==='webui'?'blue':'mint')}<span class="grow"><b>${label}</b><small>${sub}${c?'　·　容器'+({'running':'运行中','stopped':'已停止','unknown':'状态未知'}[c]||'状态未知'):''}</small></span>${ok?badge('可达','green'):badge(ok===false?'未响应':'未知','orange')}</div>`;
   }).join('')}<p class="caption">以上是 DGX 本机的 HTTP 检查，未生成回复，也未测试外部访问。</p></section>
   ${chart()}<div class="below">${info('统一内存采用系统可用口径，已用量为 MemTotal 减 MemAvailable。系统报告的可用总量会低于标称容量。此次采样不记录进程内容或对话。')}</div>`;
}
function modelAdvice(list){
  if(!list.length)return '';
  const has=k=>list.some(m=>m.capabilities?.includes(k));
  const ideas=[];
  if(has('completion'))ideas.push(['ollama','先建立文本基准','找一篇公开短文，让模型返回 3 条带有原句依据的结论。记录模型标签、响应时间和引用正确数，以后用同一段文字比较。']);
  if(has('thinking'))ideas.push(['playbook-open-webui','留足回答预算','若思考模型返回的正文为空，先查结束原因与输出上限。使用 OpenAI 兼容接口时，可从 max_tokens ≥ 512 开始，再按任务增加。']);
  if(has('tools'))ideas.push(['playbook-cli-coding-agent','从只读工具开始','先让模型生成查询公开资料的工具参数，人工核对后再返回模拟结果。通过后再评估接入真实编程工具。']);
  if(has('vision'))ideas.push(['playbook-live-vlm-webui','先验一张图','使用无隐私内容的图片测试识别，再将相同任务扩展到视频抽帧。']);
  if(!has('vision')&&has('completion'))ideas.push(['playbook-rag-ai-workbench','优先尝试文本检索','已读取的模型元数据没有声明视觉输入。可以从两份公开笔记的检索与引用练习开始，无需先引入视觉模型。']);
  if(!ideas.length)return '';
  return `<section class="panel below">${head('按当前模型选择下一步',jump('logs','记录结果'))}
  ${ideas.map(([k,title,msg])=>`<div class="record"><div class="grow"><b>${title}</b><small>${msg}</small></div>${act('lesson','练习 '+icon('right',14),'more',`data-id="${k}"`)}</div>`).join('')}</section>`;
}
function models(){
  const list=live?.models||[];
  const intro=live?.online&&!live.error?`<div class="between"><b>已发现 ${list.length} 个模型</b><span class="muted">${niceTime(live.at)} 采样</span></div>`:info('在本地版连接 DGX 后，可查看 Ollama 的本地标签、量化、文件大小和加载状态。 '+jump('monitor','运行监控'));
  return intro+`<section class="below panel">${head('Ollama 模型',jump('caps','核对能力'))}
  ${list.length?list.map(m=>`<div class="model">${tile('cube','mint')}<div class="grow"><h3>${h(m.name)}</h3><p class="muted">${size(m.size)} · ${h(m.quant||'未知量化')}</p><div class="chips">${m.capabilities?.map(c=>badge(readable[c]||c,'blue')).join('')||badge('未读取能力声明')}</div></div>${badge(m.loaded===true?'已加载':m.loaded===false?'未加载':'加载状态未知',m.loaded?'green':'')}</div>`).join(''):`<p class="muted">${h(live?.error||(live?.online?'当前列表中没有模型。':'暂无本地采样。'))}</p>`}
   <p class="caption">文件大小不代表推理时的内存用量。最多读取前 4 个本地模型的能力声明，隐藏仓库命名空间。</p></section>
   ${modelAdvice(list)}<section class="below panel">${head('模型使用指南') }${['ollama','playbook-llms','playbook-vllm','playbook-nvfp4-quantization'].map(k=>shortLesson(byKey.get(k))).join('')}</section>`;
}
function capabilities(){
  return info('服务可达表示接口有响应，模型声明来自模型元数据。点击每项能力可记录自己的验证依据。学习进度不会自动改变这些结果。')+`<div class="cards below">${caps.map(c=>`<article class="panel tall"><div class="between">${tile(c[2],c[3])}${badge(...evidence(c))}</div><h3>${c[1]}</h3><p>${c[5]}</p><div class="actions">${act('proof',state.checks[c[0]]?'查看验证':'记录验证','more',`data-id="${c[0]}"`)}${act('lesson','对应教程'+icon('right',14),'more',`data-id="${labKey(c[4])}"`)}</div></article>`).join('')}</div>`;
}
function proof(k){
  const c=caps.find(x=>x[0]===k),entry=state.checks[k];
  dialog(c[1],`<p>${c[5]}</p><form id="proofForm" data-id="${k}"><label>验证依据 ${entry?' · '+h(entry.date):''}<textarea name="proof" maxlength="1000" rows="5" required placeholder="使用的模型、检查方法、实际结果。请勿填写凭据或敏感内容。">${h(entry?.proof)}</textarea></label><div class="actions"><button class="btn">保存验证</button>${entry?act('uncheck','撤销验证','btn secondary',`data-id="${k}"`):''}${quickStep(byKey.get(labKey(c[4])))}</div></form>`);
}
let lastRequest=0;
async function sample(){
  if(!isLocal||pending||document.hidden)return;
  pending=true;lastRequest=Date.now();headerState();
  const ctrl=new AbortController();const timeout=setTimeout(()=>ctrl.abort(),15500);
  try{
    const r=await fetch('/api/status',{cache:'no-store',signal:ctrl.signal,credentials:'omit',redirect:'error'});
    if(!r.ok)throw Error();
    const x=await r.json();
    if(typeof x.online!=='boolean'||!x.gpu||!x.memory||!x.disk||!x.services||!x.containers||!Array.isArray(x.models))throw Error();
    failure=''; live=x;
    if(!x.online)historyStats=[];
    else if(historyStats.at(-1)?.at!==x.at)historyStats=historyStats.concat({at:x.at,util:x.gpu.util}).slice(-30);
  }catch{live=null;historyStats=[];failure='未收到本地只读服务的响应，请检查监控是否已启动。'}
  finally{
    clearTimeout(timeout);pending=false;headerState();
    if(current==='home'){$('overviewStats').innerHTML=metrics();$('quickCaps').innerHTML=caps.slice(0,5).map(capRow).join('')}
    else if(['monitor','models','caps'].includes(current))render();
  }
}
const options=(pairs,value)=>pairs.map(([v,name])=>`<option value="${h(v)}" ${v===value?'selected':''}>${h(name)}</option>`).join('');
function lessons(){
  const groups=[...new Set(topics.map(t=>t.group))];
  return `<div class="between studyintro"><span>Codex 已研读 ${reviewed.length} / ${single.length} 篇单机教程 · 核心通过 ${totals(single,'pass')} 篇</span><div class="chips">${practiceLink()}${reviewLink()}</div></div>
   <div class="filters"><div class="find">${icon('search')}<input id="q" type="search" placeholder="搜索标题、技术词或端口" aria-label="搜索笔记" value="${h(query)}"></div>
   <select aria-label="教程范围" id="scope">${options([['single','单台 Spark · '+single.length],['intro','单机入门 · '+intro.length],['primary','主教程 · '+primary.length],['advanced','专题练习 · '+advanced.length],['labs','全部练习 · '+labs.length],['all','全部笔记 · '+topics.length]],scope)}</select>
   <select id="subject" aria-label="主题">${options([['','所有主题'],...groups.map(x=>[x,x])],subject)}</select>
   <select id="practice" aria-label="实机核验状态">${options([['','实机核验'],...Object.entries(levels).map(([k,[v]])=>[k,v]),['supplement','独立补充']],practice)}</select>
   <select aria-label="进度" id="stage">${options([['','个人进度'],['0','未开始'],['1','学习中'],['2','已完成']],stage)}</select></div>
   <div id="results"></div>`;
}
function listLessons(){
  const arr=scope==='single'?single:scope==='primary'?primary:scope==='intro'?intro:scope==='advanced'?advanced:scope==='labs'?labs:topics;

  const words=query.trim().toLowerCase().split(/\s+/);
  const list=arr.filter(t=>(!practice||t.practice?.stage===practice)&&(!subject||t.group===subject)&&(stage===''||lv(t)===Number(stage))&&words.every(x=>[t.title,t.key,t.method,t.tip,t.system,t.group,t.flags,t.lab?.goal,t.lab?.steps.map(s=>s.title+' '+s.text).join(' '),t.lab?.check,t.review?.question,t.review?.answer,t.practice?.summary,t.practice?.next,state.progress[t.key]?.note].join(' ').toLowerCase().includes(x)));
  $('results').innerHTML=`<div class="between toolbar"><span>找到 ${list.length} 篇 · 你已完成 ${count(list)} / ${list.length}</span>${act('reset','清除筛选','more')}</div>
    <div class="cards">${list.slice(0,pageSize).map(t=>`<article class="panel tall"><div class="between"><span class="eyelabel">${h(t.group)}</span>${tag(t)}</div><h3>${h(t.title)}</h3><p>${h(t.practice?.summary||t.method)}</p>
    <div class="chips">${practiceTag(t)}${t.lab?badge((starter.includes(t.key)?'入门':'专题')+' · 约 '+t.lab.minutes+' 分钟','green'):''}${t.system!=='单台 Spark 可参考'?badge(t.system,'orange'):''}${t.kind!=='主教程'?badge(t.kind):''}${t.flags.map(x=>badge(x,'orange')).join('')}</div>
    <div class="actions">${act('lesson','查看笔记 '+icon('arrow',15),'more',`data-id="${t.key}"`)}${ext(t.url,'原文')}</div></article>`).join('')}</div>
    ${!list.length?info('这个范围没有匹配项。可以清除筛选，再查找全部笔记。'):''}
    ${list.length>pageSize?act('more','继续显示 · 剩余 '+(list.length-pageSize)+' 篇','btn secondary morebtn'):''}`;
}
function codeBlock(code){return `<div class="code"><pre>${h(code)}</pre>${act('copy',icon('copy',16),'square','aria-label="复制命令"')}</div>`}
function lesson(k,back=false){
  const t=byKey.get(k);if(!t)return;
  const p=state.progress[k],lab=t.lab,r=t.review;
  dialog(t.title,`${back?act('practice','返回实机核验','more backto'):''}<div class="chips">${tag(t)}${badge(t.system)}${badge(t.group)}${t.flags.map(f=>badge(f,'orange')).join('')}</div>
    ${t.practice?`<section class="practice-detail"><div class="chips">${practiceTag(t)}<span class="muted">实机记录 · ${h(t.practice.date)}</span></div><p>${h(t.practice.summary)}</p><p><b>${t.practice.stage==='pass'?'适用场景':t.practice.stage==='supplement'?'说明':'下一步'}</b>　${h(t.practice.next)}</p></section><h3>教程要点</h3>`:''}
    <p>${h(t.method)}</p>${info(h(t.tip),t.flags?.length?'warn':'info')}
    ${r?`<section class="quiz"><div class="muted">Codex 场景自测 · ${h(r.date)}</div><h3>${h(r.question)}</h3>
    <details><summary>查看参考答案</summary><p>${h(r.answer)}</p>${ext(t.url.split('#')[0]+'#'+r.lines,'对照 NVIDIA 原文')}</details></section>`:''}
    ${lab?`<h3>${starter.includes(k)?'入门练习':'专题练习'} · 约 ${lab.minutes} 分钟</h3><p>${h(lab.goal)}</p><ol class="steps">${lab.steps.map(s=>`<li><b>${h(s.title)}</b><p>${h(s.text)}</p>${s.code?codeBlock(s.code):''}</li>`).join('')}</ol><p class="check"><b>完成标准</b>　${h(lab.check)}</p>`:''}
    <div class="chips links">${ext(t.url,'NVIDIA 原文段落')}${t.paths.map(f=>ext(source+encodeURIComponent(f),h(f))).join('')}</div>
    <form id="study" data-id="${k}"><label>个人笔记<textarea name="note" maxlength="2000" rows="3" placeholder="记录关键步骤和待验证的问题">${h(p?.note)}</textarea></label>
    <div class="actions"><button class="btn" name="level" value="2">${icon('check',16)}${lv(t)===2?'保存完成记录':'标记完成'}</button>
    <button class="btn secondary" name="level" value="1">${lv(t)===1?'保存笔记':'设为学习中'}</button>
    ${p?act('resetLesson','清除记录','more',`data-id="${k}"`):''}</div></form>`,true);
}
function roadmap(){
 const phases=[['认识设备和现有服务','分清 GPU 利用率、统一内存和模型的加载状态。',0,3],['让开发工具使用本地模型','确认编辑器正在访问哪台设备，并为工具调用设计检查。',3,5],['让回答附带依据','用可追溯的文档片段和关系三元组验证检索结果。',5,7],['衡量性能与探索多模态','明确需要测量的指标，再规划推理、视觉和微调资源。',7,10]];
 return info('10 个入门练习按开发顺序排列，包含 Ollama 补充篇。这里的进度与总览的 44 篇单机主教程分别计数。')+phases.map(([s,desc,a,b],i)=>{
   const ts=starter.slice(a,b).map(k=>byKey.get(k));return `<section class="panel below">${head(`<span class="stepno">0${i+1}</span>${s}`,badge(count(ts)+' / '+ts.length,'green'))}<p class="muted">${desc}</p>${ts.map(shortLesson).join('')}</section>`;
 }).join('');
}


function logRows(n){
  const list=state.logs.slice(0,n);
  if(!list.length)return `<div class="empty">${tile('flask','gray')}<span>还没有实验记录。可以从第一次模型测试开始，记下结果和改进方向。</span></div>`;
  return list.map((x,i)=>act('editlog',`${tile('flask','blue')}<span class="grow"><b>${h(x.title)}</b><small>${h(x.day)}　${h(x.model||'未指定模型')}</small></span>${badge(x.status,x.status==='已完成'?'green':'blue')}${icon('edit',15)}`,'record',`data-id="${i}"`)).join('');
}
function logs(){
  return `<section class="panel">${head('我的实验 · '+state.logs.length,act('newlog',icon('plus',16)+' 添加实验'))}${logRows(state.logs.length)}</section><div class="below">${info('可以手动记录延迟、吞吐、模型配置和评估结论。这里不会启动任务，也不会自动把实验结果标为已验证。')}</div>`;
}
function logForm(i=-1){
  const x=state.logs[i]||{};
  dialog(i===-1?'添加实验':'实验详情',`<form id="experiment" data-id="${i}">
   <label>实验名称<input name="title" required maxlength="100" value="${h(x.title)}" placeholder="例如，短文本首字延迟对比"></label>
   <div class="formpair"><label>日期<input type="date" required name="day" value="${h(x.day||stamp())}"></label><label>状态<select name="status">${options(['进行中','已完成','待复查'].map(s=>[s,s]),x.status)}</select></label></div>
   <label>模型<input name="model" maxlength="100" value="${h(x.model)}" list="modelnames" placeholder="可选"><datalist id="modelnames">${(live?.models||[]).map(m=>`<option value="${h(m.name)}"></option>`).join('')}</datalist></label>
   <label>关联笔记<select name="topic">${options([['','可选'],...topics.map(t=>[t.key,t.title])],x.topic)}</select></label>
   <label>设置与结果<textarea name="result" rows="5" maxlength="4000" placeholder="测试条件、测量结果、结论和下一步。请勿填写凭据。">${h(x.result)}</textarea></label>
   <div class="actions"><button class="btn">保存实验</button>${i>=0?act('delete',icon('bin',15)+' 删除','btn secondary danger',`data-id="${i}"`):''}${x.topic?act('lesson','打开笔记','more',`data-id="${x.topic}"`):''}</div></form>`);
}
function backup(){
  dialog('数据与备份',`<p>当前浏览器记录了 ${Object.keys(state.progress).length} 篇学习进度、${Object.keys(state.checks).length} 项验证和 ${state.logs.length} 条实验。</p>
    ${info('备份仅包含个人记录，不含设备采样。导出的文件为明文，请保存在私人目录。使用不同浏览器或在本地版和公开版间切换时，可手动迁移。')}
    <div class="actions">${act('export',icon('save')+' 导出 JSON') }${act('import',icon('up')+' 从备份导入','btn secondary')}</div>
    <p class="caption">清理浏览器数据会丢失当前记录。请勿在笔记中输入密码、密钥或私人对话。</p>`);
}
function download(){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
  a.download=`spark-lab-${stamp()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('restore').addEventListener('change',async e=>{
 const f=e.target.files?.[0];e.target.value='';if(!f)return;
 try{
  if(f.size>8*1024*1024)throw Error();
  const next=normalize(JSON.parse(await f.text()));
  if(confirm(`即将载入 ${Object.keys(next.progress).length} 篇学习记录、${Object.keys(next.checks).length} 项验证和 ${next.logs.length} 条实验，并覆盖此浏览器已有记录。确认继续？`)){state=next;closeModal();save('备份已导入')}
 }catch{alert('无法导入。请选择本应用导出的有效 JSON 备份（最大 8 MB）。')}
});
document.addEventListener('submit',e=>{
 e.preventDefault();
 const f=e.target, d=Object.fromEntries(new FormData(f)),k=f.dataset.id;
 if(f.id==='study'){
   state.progress[k]={date:stamp(),note:d.note.trim(),level:Number(e.submitter?.value||1)};
 }else if(f.id==='proofForm'){
   if(!d.proof.trim()){f.elements.proof.focus();return}
   state.checks[k]={date:stamp(),proof:d.proof.trim()};
 }else if(f.id==='experiment'){
   if(!d.title.trim()){f.elements.title.focus();return}
   if(k==='-1')state.logs.unshift(d);else state.logs[Number(k)]=d;
 }else return;
 closeModal();save();
});
function clearFilters(){query=subject=stage=practice='';pageSize=18;scope='all'}
function search(){
 closeModal();hideNav();clearFilters();
 if(current!=='lessons')location.hash='lessons';else {render();window.scrollTo(0,0)}
 setTimeout(()=>$('q')?.focus(),75);
}
document.addEventListener('input',e=>{
 const id=e.target.id;
 if(!['q','scope','subject','stage','practice'].includes(id))return;
 query=$('q').value;scope=$('scope').value;subject=$('subject').value;stage=$('stage').value;practice=$('practice').value;
 if(id==='practice'&&practice==='supplement'){$('scope').value=scope='labs';$('subject').value=subject=''}
 if(id==='scope'&&practice==='supplement'&&!['labs','all'].includes(scope))$('practice').value=practice='';
 pageSize=18;listLessons();
});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('modal').open){e.preventDefault();search()}
 if(e.key==='Escape')hideNav();
});
document.addEventListener('click',async e=>{
 if(e.target.closest('.personal a')){clearFilters();scope='single'}
 if(e.target===$('shade')||e.target.closest('#side a'))hideNav();
 if(e.target===$('modal')){const r=$('modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}
 const target=e.target.closest('[data-act]');if(!target)return;
 const {act:a,id}=target.dataset;
 switch(a){
 case 'menu':$('side').classList.add('open');$('shade').hidden=false;break;
 case 'close':closeModal();break;
 case 'connect':dialog('连接本地监控',connectHelp(),true);break;
 case 'connection':if(isLocal){location.hash='monitor';if(!pending)sample()}else dialog('公开版与本地版',connectHelp(),true);break;
 case 'refresh':if(!pending){target.disabled=true;await sample();toast('已重新读取，15 秒内复用最近采样')}break;
 case 'reviews':reviews();break;
 case 'practice':practiceSummary();break;
 case 'filterPractice':
   closeModal();clearFilters();scope=target.dataset.range||'single';practice=id;
   if(current==='lessons'){render();window.scrollTo(0,0);$('practice').focus()}
   else location.hash='lessons';
   break;
 case 'group':
   closeModal();clearFilters();scope='single';subject=id;
   if(current==='lessons'){render();window.scrollTo(0,0);$('subject').focus()}
   else location.hash='lessons';
   break;
 case 'lesson':lesson(id,target.dataset.back==='practice');break;
 case 'proof':proof(id);break;
 case 'uncheck':if(confirm('撤销这条手动验证记录？')){delete state.checks[id];closeModal();save('已撤销验证')}break;
 case 'resetLesson':if(confirm('清除此篇的进度和个人笔记？')){delete state.progress[id];closeModal();save('已清除记录')}break;
 case 'newlog':logForm();break;
 case 'editlog':logForm(Number(id));break;
 case 'delete':if(confirm('删除此条实验记录？')){state.logs.splice(Number(id),1);closeModal();save('实验记录已删除')}break;
 case 'more':pageSize+=18;listLessons();break;
 case 'reset':clearFilters();render();break;
 case 'search':search();break;
 case 'backup':hideNav();backup();break;
 case 'export':download();break;
 case 'import':$('restore').click();break;
 case 'copy':try{await navigator.clipboard.writeText(target.previousElementSibling.textContent);target.innerHTML=icon('check');setTimeout(()=>target.innerHTML=icon('copy'),1600)}catch{alert('请选中文本并手动复制。')}break;
 }
});
try{const cached=localStorage.getItem(storeKey);if(cached)state=normalize(JSON.parse(cached))}catch{readOnly=true}
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{
 if(e.key!==storeKey)return;
 try{state=e.newValue?normalize(JSON.parse(e.newValue)):empty();render();toast('已同步其他标签页中的更新')}catch{toast('无法同步其他标签页中的记录')}
});
side();route();
if(isLocal){
 sample();setInterval(sample,20000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastRequest>15000)sample()});
}

(function(){
'use strict';
const $=s=>document.querySelector(s);
const parseRich=t=>{
  const s=String(t==null?'':t),out=[],re=/\*\*\*([^*\n]+)\*\*\*|\*\*([^*\n]+)\*\*|\*([^*\s][^*\n]*)\*/g;
  let last=0,m;
  const push=x=>{if(x.t)out.push(x);};
  while((m=re.exec(s))){
    const prev=s[m.index-1]||'',next=s[m.index+m[0].length]||'';
    /* In "2*3*4" the stars are multiplication, not italics. */
    if(m[3]!==undefined&&(/\w/.test(prev)||/\w/.test(next)))continue;
    if(m.index>last)push({t:s.slice(last,m.index)});
    last=m.index+m[0].length;
    if(m[1]!==undefined)push({t:m[1],b:1,i:1});else if(m[2]!==undefined)push({t:m[2],b:1});else push({t:m[3],i:1});
  }
  if(last<s.length)push({t:s.slice(last)});
  return out;
};
const stripRich=t=>parseRich(t).map(x=>x.t).join('');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='resume-gen-harvard-ph-v2';
const DIMS={letter:{w:816,h:1056,tw:12240,th:15840},a4:{w:794,h:1123,tw:11906,th:16838}};

const KINDS={
  education:{org:'School / university',loc:'Location',role:'Degree, strand or course',dates:'Dates (e.g., June 2020 – May 2024)',bul:'Details, one per line (honors, GPA, thesis, coursework)'},
  experience:{org:'Company / organization',loc:'Location (City)',role:'Position title',dates:'Dates (e.g., June 2024 – Present)',bul:'Accomplishments, one per line (start with an action verb)'},
  projects:{org:'Project name',loc:'Link or context (optional)',role:'Your role and tech stack',dates:'Dates (optional)',bul:'What you built and the result, one per line (start with an action verb)'},
  leadership:{org:'Organization',loc:'Location',role:'Role',dates:'Dates',bul:'Accomplishments, one per line'},
  trainings:{org:'Organizer / provider',loc:'Venue (or Online)',role:'Seminar / training title',dates:'Date(s)',bul:'Notes, one per line (optional)'},
  licenses:{org:'Issuing body (e.g., Civil Service Commission, PRC)',loc:'Place of exam / issuance',role:'Certification, eligibility or license',dates:'Date',bul:'Details, one per line (rating, license no. if you wish)'},
  refs:{org:'Name',loc:'Contact (mobile / email)',role:'Position & organization',dates:'',bul:''}
};
const blank=k=>k==='skills'?{label:'',items:''}:{org:'',loc:'',title:'',dates:'',bullets:''};
const LISTS=['education','experience','projects','leadership','trainings','licenses','refs','skills'];

const SAMPLE={
  preset:'ph',paper:'letter',order:'edu',refsMode:'list',
  name:'Maria Clara Santos',address:'Blk 5 Lot 12, Mabini Street, Brgy. Poblacion, Makati City, Metro Manila 1210',phone:'+63 917 123 4567',email:'maria.santos@email.com',linkedin:'linkedin.com/in/mariasantos',website:'',
  objective:'Entry-level cybersecurity technician with hands-on SOC monitoring and incident response experience.',
  education:[
    {org:'Metro Manila State University',loc:'Makati City',title:'Bachelor of Science in Information Technology, Major in Network and Information Security',dates:'June 2020 – May 2024',bullets:'Cum Laude; Academic Scholar. Thesis: Anomaly-Based Intrusion Detection for Small-Office Networks'},
    {org:'Poblacion Senior High School',loc:'Makati City',title:'Senior High School, Information and Communications Technology (ICT) Strand, With Honors',dates:'June 2018 – March 2020',bullets:''}],
  experience:[
    {org:'Sample Managed Security Services, Inc.',loc:'Taguig City',title:'Junior SOC Analyst',dates:'June 2024 – Present',bullets:'Triaged 60+ alerts per shift in Splunk, escalating confirmed incidents within a 15-minute SLA\nInvestigated phishing and malware cases with playbooks, cutting containment time by 30%\nTuned 25 SIEM detection rules, reducing false positives by 40%'}],
  projects:[{org:'Home SOC Lab',loc:'github.com/mariasantos/home-soc',title:'Builder; Splunk, Zeek, Suricata, pfSense',dates:'2025',bullets:'Built a virtual SOC lab that ingests firewall and IDS logs and alerts on 15 attack scenarios'}],
  leadershipTitle:'Leadership & Activities',
  leadership:[{org:'Cybersecurity Society',loc:'Metro Manila State University',title:'Vice President, Technical Affairs',dates:'June 2022 – March 2023',bullets:'Led a 6-member Capture the Flag team to 3rd place among 30 university teams'}],
  skills:[{label:'Security Tools',items:'Splunk, Wireshark, Nmap, Nessus, Burp Suite, Microsoft Defender'},{label:'Systems & Networking',items:'Windows, Linux (Kali, Ubuntu), Active Directory, TCP/IP, firewalls, VLANs'},{label:'Frameworks & Scripting',items:'NIST CSF, MITRE ATT&CK, ISO 27001 (basics), Python, Bash, SQL'}],
  trainings:[{org:'Sample Training Institute',loc:'Online',title:'Incident Response and Digital Forensics Workshop',dates:'March 2025',bullets:''}],
  licenses:[{org:'CompTIA',loc:'Online',title:'Security+ (SY0-701)',dates:'Expected January 2027',bullets:''}],
  dob:'March 4, 2002',civil:'Single',citizen:'Filipino',
  refs:[{org:'Engr. Juan Dela Cruz',loc:'+63 900 000 0000',title:'SOC Manager, Sample Managed Security Services, Inc.',dates:'',bullets:''}]
};
const SAMPLE_CV={
  preset:'cv',paper:'letter',order:'edu',refsMode:'list',declaration:'none',
  name:'Maria Clara Santos',address:'Blk 5 Lot 12, Mabini Street, Brgy. Poblacion, Makati City, Metro Manila 1210',phone:'+63 917 123 4567',email:'maria.santos@email.com',linkedin:'linkedin.com/in/mariasantos',website:'',
  objective:'Cybersecurity educator and researcher. Interests: network intrusion detection, security operations, and hands-on cybersecurity education.',
  education:[
    {org:'Metro Manila State University',loc:'Makati City',title:'Master of Science in Information Technology (in progress)',dates:'August 2024 – Present',bullets:'Thesis: Anomaly-Based Intrusion Detection for Small-Office Networks\nAdviser: Dr. Elena Cruz'},
    {org:'Metro Manila State University',loc:'Makati City',title:'Bachelor of Science in Information Technology, Major in Network and Information Security',dates:'June 2020 – May 2024',bullets:'Graduated Cum Laude; Academic Scholar (8 semesters)'}],
  experience:[
    {org:'Metro Manila State University, College of Computing',loc:'Makati City',title:'Part-Time Lecturer, Information Assurance and Security',dates:'June 2025 – Present',bullets:'Teach two sections (80 students) of Network Security and Introduction to Cybersecurity\nDesigned a hands-on lab series using Wireshark and Splunk that raised average lab scores by 12%\nMentor four undergraduate capstone teams on security design and testing'},
    {org:'Sample Managed Security Services, Inc.',loc:'Taguig City',title:'Junior SOC Analyst',dates:'June 2024 – May 2025',bullets:'Triaged 60+ alerts per shift in Splunk, escalating confirmed incidents within a 15-minute SLA\nTuned 25 SIEM detection rules, reducing false positives by 40%'}],
  projects:[{org:'Home SOC Lab',loc:'github.com/mariasantos/home-soc',title:'Builder; Splunk, Zeek, Suricata, pfSense',dates:'2025',bullets:'Built a virtual SOC lab used as a teaching demo for 80 students in Network Security'}],
  leadershipTitle:'Research Experience',
  leadership:[{org:'Network Security Laboratory, Metro Manila State University',loc:'Makati City',title:'Graduate Research Assistant',dates:'August 2024 – Present',bullets:'Built and labeled a dataset of 120,000 network flows for intrusion detection experiments\nEvaluated three anomaly detection models and reported results to a six-member lab group'}],
  publications:'Santos, M. C., & Cruz, E. (2025). Anomaly-based intrusion detection for small-office networks. Proceedings of the Sample National Conference on Computing, 112–119.\nSantos, M. C. (2024). A student guide to security operations center workflows. Sample Journal of Computing Education, 8(2), 41–50.',
  presentations:'Santos, M. C. (2025, February). Lightweight intrusion detection for small offices. Sample Philippine Computing Conference, Manila.\nSantos, M. C. (2024, October). From classroom to SOC: skills gaps for new analysts. Sample Cybersecurity Educators Forum, Online.',
  grants:'Graduate Research Grant, Metro Manila State University (2025)\nAcademic Scholar, College of Computing (2020–2024)\nBest Undergraduate Thesis, Department of Information Technology (2024)',
  service:'Reviewer, Sample Student Research Symposium (2025)\nMember, Sample Computing Society of the Philippines (2022 – Present)',
  skills:[{label:'Teaching',items:'Course and lab design, active learning, rubric-based assessment, Moodle'},{label:'Research',items:'Study design, Python, scikit-learn, Wireshark, Zeek, LaTeX, Zotero'}],
  trainings:[{org:'Sample Teaching Institute',loc:'Online',title:'Outcomes-Based Education Workshop',dates:'July 2025',bullets:''}],
  licenses:[{org:'CompTIA',loc:'Online',title:'Security+ (SY0-701)',dates:'Expected January 2027',bullets:''}],
  dob:'',civil:'',citizen:'',
  refs:[{org:'Dr. Elena Cruz',loc:'elena.cruz@sample.edu.example',title:'Professor, College of Computing, Metro Manila State University',dates:'',bullets:''},{org:'Engr. Juan Dela Cruz',loc:'+63 900 000 0000',title:'SOC Manager, Sample Managed Security Services, Inc.',dates:'',bullets:''}]
};
const EMPTY={preset:'ph',paper:'letter',order:'edu',refsMode:'request',declaration:'none',name:'',address:'',phone:'',email:'',linkedin:'',website:'',font:'times',awards:'',objective:'',dob:'',civil:'',citizen:'',publications:'',presentations:'',grants:'',service:'',leadershipTitle:'Leadership & Activities'};
LISTS.forEach(k=>{EMPTY[k]=[blank(k)];});
const clone=o=>JSON.parse(JSON.stringify(o));

const VK='resume-gen-versions-v1';
const uid=()=>Math.random().toString(36).slice(2,9);
const norm=o=>{const r=Object.assign(clone(EMPTY),o||{});LISTS.forEach(k=>{if(!Array.isArray(r[k]))r[k]=[];});return r;};
let V=null;
try{const raw=localStorage.getItem(VK);if(raw)V=JSON.parse(raw);}catch(e){}
if(!V||!Array.isArray(V.list)||!V.list.length){
  let base=null;try{const raw=localStorage.getItem(KEY);if(raw)base=JSON.parse(raw);}catch(e){}
  V={active:'',list:[{id:uid(),name:'Main',data:norm(base||clone(SAMPLE))}]};V.active=V.list[0].id;
}
let S;
const activeV=()=>V.list.find(v=>v.id===V.active)||V.list[0];
function syncS(){const v=activeV();v.data=norm(v.data);S=v.data;V.active=v.id;}
syncS();
/* When the browser refuses to save (storage full or blocked), say so now and then instead of failing silently. */
let lastSaveWarn=0;
const saveFail=()=>{const n=Date.now();if(n-lastSaveWarn>30000){lastSaveWarn=n;try{toast('Could not save your changes. Browser storage may be full or blocked.');}catch(e){}}};
const saveV=()=>{try{localStorage.setItem(VK,JSON.stringify(V));}catch(e){saveFail();}};
const setStatus=(sel,t)=>{const el=$(sel);if(el)el.textContent=t||'';};

/* ---------- form ---------- */
const F=(label,path,val,o)=>{o=o||{};
  const el=o.area?`<textarea data-p="${path}" rows="${o.rows||3}">${esc(val)}</textarea>`:`<input data-p="${path}" value="${esc(val)}" autocomplete="off">`;
  return `<label class="f ${o.full?'full':''}"><span>${esc(label)}</span>${el}</label>`;};
const SEL=(label,path,val,opts,full)=>`<label class="f ${full?'full':''}"><span>${esc(label)}</span><select data-p="${path}">${opts.map(o=>`<option value="${o[0]}"${o[0]===val?' selected':''}>${esc(o[1])}</option>`).join('')}</select></label>`;
const entryCard=(kind,e,i,n)=>{const K=KINDS[kind],b=kind+'.'+i;
  return `<div class="entry"><div class="ehead"><strong>${esc(e.org||e.title||'Entry '+(i+1))}</strong><span class="mini">
    <button data-act="up" data-k="${kind}" data-i="${i}" ${i===0?'disabled':''} title="Move up" aria-label="Move up">&uarr;</button>
    <button data-act="down" data-k="${kind}" data-i="${i}" ${i===n-1?'disabled':''} title="Move down" aria-label="Move down">&darr;</button>
    <button data-act="del" data-k="${kind}" data-i="${i}" title="Remove" aria-label="Remove">&times;</button></span></div>
    <div class="grid">${F(K.org,b+'.org',e.org)}${F(K.loc,b+'.loc',e.loc)}${F(K.role,b+'.title',e.title)}${K.dates?F(K.dates,b+'.dates',e.dates):''}${K.bul?F(K.bul,b+'.bullets',e.bullets,{area:1,rows:4,full:1}):''}</div></div>`;};
const listCard=(kind,title,hint,extra)=>`<section class="card"><h2>${title}</h2>${hint?`<p class="hint">${hint}</p>`:''}${extra||''}${S[kind].map((e,i)=>entryCard(kind,e,i,S[kind].length)).join('')}<button data-act="add" data-k="${kind}">+ Add entry</button></section>`;

function renderForm(){
  $('#form').innerHTML=`<div class="fmtbar" role="toolbar" aria-label="Text formatting"><span>Format</span><button type="button" id="fmtB" aria-label="Bold (Ctrl+B)" title="Bold (Ctrl+B)"><b>B</b></button><button type="button" id="fmtI" aria-label="Italic (Ctrl+I)" title="Italic (Ctrl+I)"><i>I</i></button><small>Select text in a field, then press B or I.</small></div>`+vCard()+aiCards()+
  `<section class="card"><h2>Contact</h2><div class="grid">
    ${F('Full name','name',S.name,{full:1})}${F('Address (street, barangay, city, province, ZIP)','address',S.address,{full:1})}
    ${F('Mobile (+63 9XX XXX XXXX)','phone',S.phone)}${F('Email','email',S.email)}
    ${F('LinkedIn (plain text, optional)','linkedin',S.linkedin)}${F('Website / portfolio (optional)','website',S.website)}</div></section>`+
  (S.preset==='cv'?`<section class="card"><h2>Research interests</h2><p class="hint">One or two sentences on your research areas and teaching focus.</p>${F('Research interests','objective',S.objective,{area:1,rows:3,full:1}).replace('class="f full"','class="f full" style="display:flex"')}</section>`:'')+
  (S.preset!=='ph'?'':`<section class="card"><h2>Career objective</h2><p class="hint">Optional, common on Philippine resumes. One or two sentences, no pronouns.</p>${F('Objective','objective',S.objective,{area:1,rows:3,full:1}).replace('class="f full"','class="f full" style="display:flex"')}</section>`)+
  listCard('education','Education','Most recent first. Include honors.')+
  listCard('experience','Experience','Most recent first. Bullet = action verb + what you did + result.')+
  listCard('projects','Projects','Labs, capstones, CTFs, personal builds. Name the tools you used.')+
  listCard('leadership',S.preset==='cv'?'Research experience':'Leadership &amp; activities','Optional. Student orgs, volunteering, projects.',F('Section heading','leadershipTitle',S.leadershipTitle,{full:1}).replace('class="f full"','class="f full" style="margin-bottom:10px"'))+
  (S.preset==='cv'?'':`<section class="card"><h2>Awards &amp; honors</h2><p class="hint">One per line, with the year. Example: Dean's Lister, 2023.</p>${F('Entries (one per line)','awards',S.awards,{area:1,rows:4,full:1})}</section>`)+
  (S.preset==='cv'?[['publications','Publications','Most recent first, one citation per line, in the style your field uses (APA, IEEE).'],['presentations','Presentations','Conference talks and posters, one per line.'],['grants','Grants, fellowships &amp; awards','One per line, with the year.'],['service','Professional service &amp; memberships','Reviewing, committees and societies, one per line.']].map(x=>`<section class="card"><h2>${x[1]}</h2><p class="hint">${x[2]}</p>${F('Entries (one per line)',x[0],S[x[0]],{area:1,rows:5,full:1})}</section>`).join(''):'')+
  `<section class="card"><h2>Skills &amp; interests</h2><p class="hint">Label + comma-separated items, e.g. Technical: Excel, SQL.</p>`+
  S.skills.map((k,i)=>`<div class="entry"><div class="ehead"><strong>${esc(k.label||'Row '+(i+1))}</strong><span class="mini">
    <button data-act="up" data-k="skills" data-i="${i}" ${i===0?'disabled':''} aria-label="Move up">&uarr;</button>
    <button data-act="down" data-k="skills" data-i="${i}" ${i===S.skills.length-1?'disabled':''} aria-label="Move down">&darr;</button>
    <button data-act="del" data-k="skills" data-i="${i}" aria-label="Remove">&times;</button></span></div>
    <div class="grid">${F('Label','skills.'+i+'.label',k.label)}${F('Items','skills.'+i+'.items',k.items)}</div></div>`).join('')+
  `<button data-act="add" data-k="skills">+ Add row</button></section>`+
  listCard('trainings','Seminars &amp; trainings','Optional. Relevant seminars, workshops and certifications.')+
  listCard('licenses','Certifications &amp; eligibilities','Optional. Security+, CCNA, Civil Service eligibility, PRC license and similar.')+
  (S.preset!=='ph'?'':`<section class="card"><h2>Personal information</h2><p class="hint">Optional. Common on Philippine resumes; leave blank for US or international applications.</p><div class="grid">
    ${F('Date of birth','dob',S.dob,{full:1})}${F('Civil status','civil',S.civil)}${F('Citizenship','citizen',S.citizen)}</div></section>`)+
  (S.preset==='us'?'':listCard('refs','References','',SEL('References section','refsMode',S.refsMode,[['list','List character references'],['request','"References available upon request."'],['none','Leave out']],1).replace('class="f full"','class="f full" style="margin-bottom:10px"')));
}

function setPath(path,val){const k=path.split('.');let o=S;for(let i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=val;}
const onField=e=>{
  const dd=e.target.dataset&&e.target.dataset.d;
  if(dd){setIn(D,dd,e.target.value);saveDocs();return;}
  const p=e.target.dataset&&e.target.dataset.p;if(!p)return;setPath(p,e.target.value);
  if(p==='preset'){renderForm();if(tab==='ph')renderPhForm();const again=$('#form [data-p="preset"]');if(again)again.focus();}
  refresh();};
$('#form').addEventListener('input',onField);
$('#form').addEventListener('change',onField);
$('#form').addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const act=b.dataset.act,k=b.dataset.k,i=+b.dataset.i,a=S[k];
  /* Deleting an entry that has something typed in it asks first. An empty entry just goes. */
  const filled=x=>!!x&&typeof x==='object'&&Object.keys(x).some(f=>String(x[f]==null?'':x[f]).trim());
  if(act==='del'&&filled(a[i])){
    const gone=a[i];
    askConfirm('Delete this entry?','It will be removed from "'+activeV().name+'".','Delete').then(ok=>{if(!ok)return;const at=a.indexOf(gone);if(at>=0)a.splice(at,1);renderForm();refresh();});
    return;
  }
  if(act==='add')a.push(blank(k));
  else if(act==='del')a.splice(i,1);
  else if(act==='up'&&i>0){const t=a[i-1];a[i-1]=a[i];a[i]=t;}
  else if(act==='down'&&i<a.length-1){const t=a[i+1];a[i+1]=a[i];a[i]=t;}
  renderForm();refresh();
});

/* ---------- model shared by preview, docx, text ---------- */
const bulletsOf=t=>(t||'').split('\n').map(s=>s.replace(/^\s*(?:[-•–]\s*|\*\s+)/,'').trim()).filter(Boolean);
function footerLines(d){
  if(d.preset!=='ph')return[];
  const c='I hereby certify that the above information is true and correct to the best of my knowledge.';
  if(d.declaration==='certify')return[c];
  if(d.declaration==='consent')return[c+' I consent to the collection and processing of my personal data for recruitment purposes in accordance with the Data Privacy Act of 2012 (Republic Act No. 10173).'];
  return[];
}
function model(d){
  const ent=a=>(a||[]).map(e=>({org:(e.org||'').trim(),loc:(e.loc||'').trim(),title:(e.title||'').trim(),dates:(e.dates||'').trim(),bullets:bulletsOf(e.bullets)})).filter(e=>e.org||e.title||e.bullets.length);
  const by={};
  const row=(label,items)=>({label:label,items:(items||'').trim()});
  const cv=d.preset==='cv',us=d.preset!=='ph';
  const txt=(id,title,str)=>{const b=bulletsOf(str);if(b.length)by[id]={id:id,title:title,entries:[{org:'',loc:'',title:'',dates:'',bullets:b}]};};
  if(cv){if((d.objective||'').trim())by.objective={id:'objective',title:'Research Interests',skills:[row('',d.objective)]};}
  else if(!us&&(d.objective||'').trim())by.objective={id:'objective',title:'Career Objective',skills:[row('',d.objective)]};
  const E=ent(d.education);if(E.length)by.education={id:'education',title:'Education',entries:E};
  const X=ent(d.experience);if(X.length)by.experience={id:'experience',title:cv?'Academic & Professional Experience':'Experience',entries:X};
  if(!cv)txt('awards','Awards & Honors',d.awards);
  const PJ=ent(d.projects);if(PJ.length)by.projects={id:'projects',title:'Projects',entries:PJ};
  const L=ent(d.leadership);if(L.length)by.leadership={id:'leadership',title:(d.leadershipTitle||'').trim()||'Leadership & Activities',entries:L};
  const K=(d.skills||[]).map(k=>row((k.label||'').trim(),k.items)).filter(k=>k.items);
  if(K.length)by.skills={id:'skills',title:cv?'Skills':'Skills & Interests',skills:K};
  const T=ent(d.trainings);if(T.length)by.trainings={id:'trainings',title:cv?'Professional Development':'Seminars & Trainings',entries:T};
  const Li=ent(d.licenses);if(Li.length)by.licenses={id:'licenses',title:cv?'Certifications & Licenses':'Certifications & Eligibilities',entries:Li};
  const P=[row('Date of Birth',d.dob),row('Civil Status',d.civil),row('Citizenship',d.citizen)].filter(k=>k.items);
  if(!us&&P.length){const one=P.map(k=>k.label+': '+k.items).join(' | ');
    by.personal={id:'personal',title:'Personal Information',skills:one.length<=95?[row('',one)]:P};}
  if(cv){txt('publications','Publications',d.publications);txt('presentations','Presentations',d.presentations);txt('grants','Grants, Fellowships & Awards',d.grants);txt('service','Professional Service & Memberships',d.service);
    if(d.refsMode==='list'){const R=ent(d.refs);if(R.length)by.refs={id:'refs',title:'References',entries:R};}
    else if(d.refsMode==='request')by.refs={id:'refs',title:'References',skills:[row('','Available upon request.')]};}
  else if(us){/* Harvard format omits references */}
  else if(d.refsMode==='list'){const R=ent(d.refs);if(R.length)by.refs={id:'refs',title:'Character References',entries:R};}
  else if(d.refsMode==='request')by.refs={id:'refs',title:'References',skills:[row('','Available upon request.')]};
  const order=cv?['objective','education','experience','projects','leadership','publications','presentations','grants','trainings','licenses','service','skills','refs']:(d.order==='exp'&&!us)?['objective','experience','projects','education','leadership','awards','skills','trainings','licenses','personal','refs']:['objective','education','experience','projects','leadership','awards','skills','trainings','licenses','personal','refs'];
  return{name:(d.name||'').trim(),contact:[d.address,d.phone,d.email,d.linkedin,d.website].map(s=>(s||'').trim()).filter(Boolean),sections:order.map(id=>by[id]).filter(Boolean),footer:footerLines(d)};
}

/* ---------- preview ---------- */
function resumeHTML(M){
  let h=`<div class="r-name">${esc(M.name||'Your Name')}</div>`;
  if(M.contact.length)h+=`<div class="r-contact">${M.contact.map(esc).join(' &nbsp;|&nbsp; ')}</div>`;
  M.sections.forEach(s=>{
    h+=`<div class="r-h">${esc(s.title.toUpperCase())}</div>`;
    if(s.entries)s.entries.forEach(e=>{
      h+='<div class="r-entry">';
      if(e.org||e.loc)h+=`<div class="r-row"><b>${rh(e.org)}</b><span>${rh(e.loc)}</span></div>`;
      if(e.title||e.dates)h+=`<div class="r-row"><i>${rh(e.title)}</i><span>${rh(e.dates)}</span></div>`;
      if(e.bullets.length)h+='<ul>'+e.bullets.map(b=>`<li>${rh(b)}</li>`).join('')+'</ul>';
      h+='</div>';
    });
    if(s.skills)s.skills.forEach(k=>{h+=`<div class="r-skill">${k.label?`<b>${esc(k.label)}:</b> `:''}${rh(k.items)}</div>`;});
  });
  (M.footer||[]).forEach(t=>{h+=`<div class="r-foot">${esc(t)}</div>`;});
  return h;
}
let contentH=0;
const dims=()=>{document.documentElement.style.setProperty('--rfont',S.font==='arial'?'Arial,Helvetica,"Liberation Sans",sans-serif':'"Times New Roman",Times,"Liberation Serif",serif');return DIMS[S.paper]||DIMS.letter;};
function renderPreview(M){
  const D=dims();
  $('#resumeDoc').innerHTML=resumeHTML(M);
  contentH=$('#resumeDoc').offsetHeight;
  const paper=$('#paper'),stage=$('#stage'),scaler=$('#scaler');
  const s=Math.min(1,(stage.clientWidth-24)/D.w);
  const full=Math.max(D.h,contentH+144);
  paper.style.width=D.w+'px';paper.style.minHeight=D.h+'px';paper.style.height=full+'px';
  paper.style.transform='scale('+s+')';
  scaler.style.width=(D.w*s)+'px';scaler.style.height=(full*s)+'px';
  const pg=$('#pgline');pg.style.top=(D.h-72)+'px';pg.className='pgline'+(contentH>D.h-144&&S.preset!=='cv'?' over':'');
}
window.addEventListener('resize',()=>refreshActive());

/* ---------- checks ---------- */
const WEAK=/^(i|my|we|responsible for|duties|worked on|worked with|helped|tasked|assisted with|participated in|various)\b/i;
const PH_MOBILE=/^(\+?63|0)[\s-]?9\d{2}[\s-]?\d{3}[\s-]?\d{4}$/;
const PH_LAND=/^(\+?63|0)?[\s-]?\(?\d{1,2}\)?[\s-]?\d{3,4}[\s-]?\d{4}$/;
function runChecks(M,d){
  const out=[];const add=(l,t)=>out.push({l,t});
  const ph=d.preset==='ph',cv=d.preset==='cv';
  let c=0;
  if(!M.name){add('bad','Add your name.');c++;}
  if(!(d.email||'').trim()){add('bad','Add an email address.');c++;}
  else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email.trim())){add('bad','Email address looks invalid.');c++;}
  const phn=(d.phone||'').trim();
  if(!phn){add('warn','Add a mobile number; ATS contact fields expect one.');c++;}
  else if(ph&&!(PH_MOBILE.test(phn)||PH_LAND.test(phn))){add('warn','Use +63 9XX XXX XXXX for mobile (or include the area code for a landline).');c++;}
  if(ph&&!(d.address||'').trim()){add('warn','Add your address (barangay, city, province, ZIP). Employers in the Philippines usually expect it.');c++;}
  if(!c)add('ok','Contact details complete (plain text, no icons).');
  const has=id=>M.sections.some(s=>s.id===id);
  if(!has('education'))add('bad','Education is empty.');
  else if(!ph&&!cv){const f=M.sections.find(s=>s.id!=='objective');add(f&&f.id==='education'?'ok':'warn',f&&f.id==='education'?'Education comes first, as in the Harvard format.':'Harvard format puts Education first for students and recent graduates.');}
  if(!has('experience'))add('warn','No Experience entries yet.');
  const work=[];M.sections.forEach(s=>{if(s.id==='experience'||s.id==='leadership'||s.id==='projects')s.entries.forEach(e=>e.bullets.forEach(b=>work.push(stripRich(b))));});
  if(work.length){
    const weak=work.filter(b=>WEAK.test(b)||/^[a-z]/.test(b)).length;
    add(weak?'warn':'ok',weak?`${weak} bullet(s) open weakly (pronouns, "responsible for", "worked on", lowercase). Start with an action verb such as Led, Built, Processed.`:'All bullets open with a strong, capitalized start.');
    const long=work.filter(b=>b.length>240).length;
    add(long?'warn':'ok',long?`${long} bullet(s) are over about two lines. Tighten them.`:'Bullets are a readable length.');
    const num=work.filter(b=>/\d/.test(b)).length;
    const low=work.length>=4&&num/work.length<0.3;
    add(low?'warn':'ok',low?`Only ${num} of ${work.length} bullets include a number. Add figures, percentages, or scale where true.`:`${num} of ${work.length} bullets include measurable detail.`);
  }
  const dated=[];M.sections.forEach(s=>{if(s.id==='education'||s.id==='experience')s.entries.forEach(e=>dated.push(e));});
  const noD=dated.filter(e=>!e.dates).length,badD=dated.filter(e=>e.dates&&!/\b(19|20)\d{2}\b|present|current/i.test(e.dates)).length;
  if(noD)add('warn',`${noD} entry(ies) have no dates. ATS uses dates to read your timeline.`);
  else if(badD)add('warn','Some dates have no 4-digit year. Use "Month YYYY – Month YYYY".');
  else if(dated.length)add('ok','Every education and experience entry is dated.');
  const hasPersonal=!!(d.dob||d.civil||d.citizen);
  if(ph&&!hasPersonal)add('warn','Optional: many Philippine employers expect date of birth, civil status and citizenship.');
  if(!ph&&!cv&&(hasPersonal||(d.objective||'').trim()||(d.refsMode==='list'&&(d.refs||[]).some(r=>(r.org||'').trim()))))add('ok','Harvard mode hides the objective, personal information and references, as Harvard-style resumes omit them.');
  if(ph&&d.refsMode==='none')add('warn','Consider character references or "References available upon request."');
  let pict=false;try{pict=/\p{Extended_Pictographic}/u.test(JSON.stringify(d));}catch(e){}
  if(pict)add('bad','Emoji or pictographs found. ATS parsers can drop or garble them.');
  if(M.name||M.sections.length){
    const lim=dims().h-144;let pf=null;
    if(cv){const n=Math.max(1,Math.ceil(contentH/lim));add('ok',`About ${n} page${n>1?'s':''}. Academic CVs have no page limit; keep the most relevant work first.`);}
    else if((pf=pdfFit(M))?pf.lines>0:contentH>lim)add('bad',`Runs about ${pf?pf.lines:Math.ceil((contentH-lim)/17)} line(s) past one page. One page is the norm for students and early-career applicants: trim older or weaker bullets.`);
    else add('ok','Fits on one page.');
  }
  if(cv){const bl=['publications','presentations','grants'].filter(id=>!has(id));if(bl.length)add('warn','Academic CVs usually list '+bl.join(', ').replace(/,([^,]*)$/,' and$1')+'. Add them if you have any.');}
  return out;
}
/* Put the dashed page line where the exported PDF really breaks, by lining the PDF's section positions up with the preview's. */
function placePageLine(over){
  const pg=$('#pgline'),D=dims(),def=D.h-72;pg.style.top=def+'px';
  const pf=over?pdfFit(model(S)):null,hs=[...document.querySelectorAll('#resumeDoc .r-h')];
  if(!pf||!pf.marks||pf.marks.length!==hs.length||!hs.length)return;
  const pts=[[0,72]].concat(pf.marks.map((a,i)=>[a,hs[i].offsetTop])).concat([[pf.total,72+contentH]]);
  const t=pf.usable;let top=def;
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if(t>=a[0]&&t<=b[0]){top=b[0]===a[0]?a[1]:a[1]+(t-a[0])/(b[0]-a[0])*(b[1]-a[1]);break;}}
  pg.style.top=Math.round(top)+'px';
}
function renderChecks(M){const arr=runChecks(M,S);drawChecks('#checks',arr,'#chipR');const over=S.preset!=='cv'&&arr.some(x=>x.l!=='ok'&&/past one page/i.test(x.t));
  $('#pgline').classList.toggle('over',over);placePageLine(over);
  if(S.preset==='cv'){const n=Math.max(1,Math.ceil(contentH/(dims().h-144))),c=$('#chipR');c.className='chip ok';c.textContent='About '+n+' page'+(n>1?'s':'');}}

/* ---------- exports ---------- */
function toText(M){
  const L=[];L.push((M.name||'').toUpperCase());if(M.contact.length)L.push(M.contact.join(' | '));
  M.sections.forEach(s=>{L.push('',s.title.toUpperCase());
    if(s.entries)s.entries.forEach(e=>{const a=[e.org,e.loc].filter(Boolean).join(', ');if(a)L.push(a);const b=[e.title,e.dates].filter(Boolean).join(' | ');if(b)L.push(b);e.bullets.forEach(x=>L.push('- '+x));});
    if(s.skills)s.skills.forEach(k=>L.push((k.label?k.label+': ':'')+k.items));});
  (M.footer||[]).forEach(t=>L.push('',t));
  return stripRich(L.join('\n'))+'\n';
}
const rh=t=>parseRich(t).map(x=>{let h=esc(x.t);if(x.i)h='<i>'+h+'</i>';if(x.b)h='<b>'+h+'</b>';return h;}).join('');
const X=s=>String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const run=(t,o)=>{o=o||{};return `<w:r><w:rPr>${o.b?'<w:b/>':''}${o.i?'<w:i/>':''}${o.sz?`<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>`:''}</w:rPr><w:t xml:space="preserve">${X(t)}</w:t></w:r>`;};
const rrun=(t,o)=>{o=o||{};return parseRich(t).map(x=>run(x.t,Object.assign({},o,{b:o.b||x.b,i:o.i||x.i}))).join('');};
const FONTNAME=()=>S.font==='arial'?'Arial':'Times New Roman';
const TAB='<w:r><w:tab/></w:r>';
let TABPOS=10080;
const para=(inner,o)=>{o=o||{};return `<w:p><w:pPr>${o.keep?'<w:keepNext/>':''}${o.num?'<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>':''}${o.border?'<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="000000"/></w:pBdr>':''}${o.tabs?`<w:tabs><w:tab w:val="right" w:pos="${TABPOS}"/></w:tabs>`:''}<w:spacing w:before="${o.before||0}" w:after="${o.after||0}"/>${o.jc?`<w:jc w:val="${o.jc}"/>`:''}</w:pPr>${inner}</w:p>`;};
function docBody(M){
  let b=para(rrun(M.name||'Your Name',{b:1,sz:28}),{jc:'center'});
  if(M.contact.length)b+=para(rrun(M.contact.join(' | '),{sz:20}),{jc:'center'});
  M.sections.forEach(s=>{
    b+=para(rrun(s.title.toUpperCase(),{b:1}),{border:1,keep:1,before:160,after:40});
    if(s.entries)s.entries.forEach(e=>{
      const r2=e.title||e.dates;
      if(e.org||e.loc)b+=para(rrun(e.org,{b:1})+TAB+rrun(e.loc),{tabs:1,before:80,keep:!!(r2||e.bullets.length)});
      if(r2)b+=para(rrun(e.title,{i:1})+TAB+rrun(e.dates),{tabs:1,before:(e.org||e.loc)?0:80,keep:!!e.bullets.length});
      e.bullets.forEach(t=>{b+=para(rrun(t),{num:1});});
    });
    if(s.skills)s.skills.forEach(k=>{b+=para((k.label?rrun(k.label+': ',{b:1}):'')+rrun(k.items),{before:20});});
  });
  (M.footer||[]).forEach(t=>{b+=para(rrun(t,{i:1,sz:20}),{before:160});});
  return b;
}
const NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
async function buildDocx(M,bodyXml){
  const D=dims();TABPOS=D.tw-2160;
  const z=new JSZip();
  z.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>');
  z.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  z.file('word/_rels/document.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>');
  z.file('word/styles.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${FONTNAME()}" w:hAnsi="${FONTNAME()}" w:eastAsia="${FONTNAME()}" w:cs="${FONTNAME()}"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>`);
  z.file('word/numbering.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering ${NS}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="360" w:hanging="220"/></w:pPr><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/></w:rPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`);
  z.file('word/document.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}><w:body>${bodyXml!==undefined?bodyXml:docBody(M)}<w:sectPr><w:pgSz w:w="${D.tw}" w:h="${D.th}"/><w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>`);
  return z.generateAsync({type:'blob',compression:'DEFLATE'});
}

let DL=null;
(async()=>{try{DL=(window.claude&&window.claude.use)?await window.claude.use('downloads'):null;}catch(e){DL=null;}})();
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2800);}
const MIME={pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',txt:'text/plain;charset=utf-8',csv:'text/csv;charset=utf-8',ics:'text/calendar;charset=utf-8',json:'application/json'};
function askConfirm(title,msg,okLabel,safe){
  return new Promise(res=>{
    const prev=document.activeElement;
    const o=document.createElement('div');o.className='overlay';o.setAttribute('role','alertdialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','cfT');
    o.innerHTML='<div class="dlg"><h2 id="cfT"></h2><p class="cfm"></p><div class="toolbar" style="justify-content:flex-end"><button id="cfNo">Cancel</button><button id="cfYes" class="danger"></button></div></div>';
    o.querySelector('#cfT').textContent=title;o.querySelector('.cfm').textContent=msg;o.querySelector('#cfYes').textContent=okLabel||'Delete';if(safe)o.querySelector('#cfYes').className='pri';
    const done=v=>{document.removeEventListener('keydown',key,true);o.remove();if(prev&&prev.focus)prev.focus();res(v);};
    const key=e=>{if(e.key==='Escape'){e.stopPropagation();done(false);}};
    document.addEventListener('keydown',key,true);
    o.querySelector('#cfNo').onclick=()=>done(false);o.querySelector('#cfYes').onclick=()=>done(true);
    o.addEventListener('click',e=>{if(e.target===o)done(false);});
    document.body.appendChild(o);o.querySelector('#cfNo').focus();
  });
}
function fallbackSave(name,data){
  const ext=(name.split('.').pop()||'').toLowerCase();
  const blob=data instanceof Blob?data:new Blob([data],{type:MIME[ext]||'application/octet-stream'});
  const url=URL.createObjectURL(blob);
  let o=$('#saveDlg');if(o)o.remove();
  o=document.createElement('div');o.id='saveDlg';o.className='overlay';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Save file');
  o.innerHTML='<div class="dlg"><h2>Your file is ready</h2><p>This view blocks automatic downloads. Use one of these to save <b></b>.</p><div class="toolbar"><a class="btn pri" id="dlA" download target="_blank" rel="noopener">Save file</a><a class="btn" id="dlB" target="_blank" rel="noopener">Open in new tab</a><button id="dlX">Close</button></div><p class="hint">If neither works, open this toolkit in a full browser tab, or use Copy text.</p></div>';
  o.querySelector('b').textContent=name;
  const a=o.querySelector('#dlA');a.href=url;a.setAttribute('download',name);
  o.querySelector('#dlB').href=url;
  const close=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);};
  o.querySelector('#dlX').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close();});
  document.body.appendChild(o);a.focus();
}
async function saveFile(name,data){
  if(!DL){try{DL=(window.claude&&window.claude.use)?await window.claude.use('downloads'):null;}catch(e){DL=null;}}
  if(!DL){fallbackSave(name,data);return;}
  try{await DL.save({filename:name,data:data});toast('Saved '+name);}
  catch(e){if(e&&e.code==='declined')return;toast('Could not save: '+((e&&e.message)||'unknown error'));}
}
const base=()=>((S.name||'').trim().replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'')||'Resume')+'_Resume';

$('#bDocx').onclick=async()=>{
  if(!window.JSZip){toast('The Word export library did not load. Try Download .txt or Copy text.');return;}
  const M=model(S);if(!M.name&&!M.sections.length){toast('Add some content first.');return;}
  try{await saveFile(base()+'.docx',await buildDocx(M));}catch(e){toast('Could not build the .docx file.');}
};
$('#bTxt').onclick=()=>saveFile(base()+'.txt',toText(model(S)));
$('#bCopy').onclick=async()=>{try{await navigator.clipboard.writeText(toText(model(S)));toast('Resume text copied');}catch(e){toast('Copy was blocked in this view.');}};
/* "Load sample" asks first, unless there is nothing to lose: the fields are blank or already hold the sample. */
const SETTINGS=['preset','paper','font','order','refsMode','declaration','leadershipTitle','type','tone','attachCover','date'];
const typed=o=>Object.keys(o||{}).sort().map(k=>SETTINGS.indexOf(k)>=0?'':o[k]&&typeof o[k]==='object'?typed(o[k]):String(o[k]||'').trim()).join('');
const wouldLose=(now,sample)=>!!typed(now)&&typed(now)!==typed(sample);
$('#bSample').onclick=async()=>{if(wouldLose(S,norm(clone(S.preset==='cv'?SAMPLE_CV:SAMPLE)))&&!await askConfirm('Replace this resume with the sample?','What you typed in "'+activeV().name+'" will be replaced. Your other versions are not affected.','Replace'))return;const pk=S.paper,fk=S.font;activeV().data=clone(S.preset==='cv'?SAMPLE_CV:SAMPLE);activeV().data.paper=pk;activeV().data.font=fk;syncS();renderForm();refresh();toast('Sample loaded');};
$('#bClear').onclick=async()=>{if(!await askConfirm('Clear this resume?','Every field in "'+activeV().name+'" will be emptied. Your other versions are not affected.','Clear all'))return;const pk=S.paper,pr=S.preset,fk=S.font;activeV().data=clone(EMPTY);activeV().data.paper=pk;activeV().data.font=fk;activeV().data.preset=pr;if(pr==='cv'){activeV().data.refsMode='list';activeV().data.leadershipTitle='Research Experience';}syncS();renderForm();refresh();};

function refresh(){
  if(tab==='resume'){const M=model(S);renderPreview(M);renderChecks(M);}
  saveV();
}

/* ===== Tabs, cover letter & email ===== */
const DK='resume-gen-harvard-ph-v2-docs';
const todayStr=()=>new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
const DEMPTY=()=>({job:{position:'',company:'',recFull:'',recPos:'',compAddr:'',recEmail:'',source:'',pitch:'',desc:''},cover:{date:todayStr(),tone:'formal',hook:'',roleLine:'',achievements:'',skills:'',cert:'',why:''},email:{type:'apply',date:'',keyPoint:'',ref:'',attachCover:'yes',offer:'',target:'',reason:'',refName:'',refRel:'',deadline:'',startDate:'',lastDay:'',declineReason:'',resignNote:''}});
const DSAMPLE=()=>({
  job:{position:'Junior Security Analyst',company:'Sample Cyber Defense Corp.',recFull:'Ms. Ana Reyes',recPos:'Talent Acquisition Manager',compAddr:'12/F Sample Tower, Bonifacio Global City, Taguig City 1634',recEmail:'careers@samplecyberdefense.example',source:'your company careers page',pitch:'I am an entry-level cybersecurity technician with hands-on SOC experience triaging more than 60 alerts per shift.',desc:'Sample Cyber Defense Corp. is hiring a Junior Security Analyst for its 24/7 Security Operations Center in Taguig. Responsibilities: monitor and triage SIEM alerts (Splunk), investigate phishing and malware incidents, escalate according to playbooks, tune detection rules, and document incidents. Requirements: BS in IT, Computer Science or a related field; knowledge of networking (TCP/IP), Windows and Linux; familiarity with MITRE ATT&CK and NIST frameworks; willingness to work shifting schedules. CompTIA Security+ or an equivalent certification is a plus.'},
  cover:{date:todayStr(),tone:'formal',hook:'With a background in network and information security and hands-on experience in a 24/7 security operations center, I am confident I can contribute from my first week.',roleLine:'Junior SOC Analyst at Sample Managed Security Services, Inc.',achievements:'Triaged 60+ alerts per shift in Splunk, escalating confirmed incidents within a 15-minute SLA\nInvestigated phishing and malware cases with playbooks, cutting containment time by 30%\nTuned 25 SIEM detection rules, reducing false positives by 40%',skills:'Splunk, Wireshark, Nmap, Nessus and the NIST Cybersecurity Framework',cert:'pursuing the CompTIA Security+ (SY0-701) certification',why:'I am drawn to Sample Cyber Defense Corp. because of its 24/7 managed detection and response work for Philippine financial institutions. Protecting banks and payment providers is exactly the kind of high-stakes defensive work I want to build my career on, and I would value the chance to learn from your analysts while contributing to your response times and detection quality.'},
  email:{type:'apply',date:'November 17, 2026',keyPoint:'your 24/7 detection and response operations',ref:'',attachCover:'yes',offer:'PHP 35,000 per month',target:'PHP 42,000 per month',reason:'my hands-on SOC experience, my Security+ certification in progress and the rotating-shift schedule the role requires',refName:'Engr. Juan Dela Cruz',refRel:'when I worked under you at Sample Managed Security Services, Inc.',deadline:'December 5',startDate:'January 5, 2027',lastDay:'December 31, 2026',declineReason:'I have accepted another offer that is closer to my long-term goals',resignNote:'Working with the SOC team has been an important part of my growth.'}
});
let D;
try{const raw=localStorage.getItem(DK);D=raw?JSON.parse(raw):DSAMPLE();}catch(e){D=DSAMPLE();}
{const E0=DEMPTY();Object.keys(E0).forEach(k=>{D[k]=Object.assign(E0[k],D[k]||{});});}
const saveDocs=()=>{try{localStorage.setItem(DK,JSON.stringify(D));}catch(e){saveFail();}};
function setIn(o,path,val){const k=path.split('.');for(let i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=val;}

const GF=(label,path,val,o)=>{o=o||{};const el=o.area?`<textarea data-d="${path}" rows="${o.rows||3}">${esc(val)}</textarea>`:`<input data-d="${path}" value="${esc(val)}" autocomplete="off">`;return `<label class="f ${o.full?'full':''}"><span>${esc(label)}</span>${el}</label>`;};
const GS=(label,path,val,opts,full)=>`<label class="f ${full?'full':''}"><span>${esc(label)}</span><select data-d="${path}">${opts.map(o=>`<option value="${o[0]}"${o[0]===val?' selected':''}>${esc(o[1])}</option>`).join('')}</select></label>`;
const jobFields=()=>`<p class="hint">Shared by the cover letter, email and interview prep. Your contact details come from the Resume tab.</p><div class="grid">
  ${GF('Position applied for','job.position',D.job.position,{full:1})}${GF('Company','job.company',D.job.company,{full:1})}
  ${GF('Hiring manager (e.g., Ms. Ana Reyes)','job.recFull',D.job.recFull)}${GF('Their position','job.recPos',D.job.recPos)}
  ${GF('Company address (optional)','job.compAddr',D.job.compAddr,{full:1})}${GF('Recipient email (optional)','job.recEmail',D.job.recEmail,{full:1})}
  ${GF('Where you found the job','job.source',D.job.source,{full:1})}${GF('One-line pitch (used in the email)','job.pitch',D.job.pitch,{area:1,rows:2,full:1})}${GF('Job description (paste the posting; used by AI tailoring, the AI letter and interview prep)','job.desc',D.job.desc,{area:1,rows:5,full:1})}</div>`;
/* The job target shows as one line, with Edit opening the full form. It starts open while nothing is filled in. */
let jobOpen=null;
const jobLine=()=>[D.job.position,D.job.company].map(x=>(x||'').trim()).filter(Boolean).join(' at ')||'Not set yet';
function jobSummary(){
  if(jobOpen===null&&jobLine()==='Not set yet')jobOpen=true;
  return`<section class="job"><div class="job-sum"><div><b>Job target</b><span>${esc(jobLine())}</span></div><button type="button" class="job-edit" aria-expanded="${!!jobOpen}">${jobOpen?'Done':'Edit'}</button></div><div class="job-fields"${jobOpen?'':' hidden'}>${jobFields()}</div></section>`;
}
function renderCoverForm(){
  const c=D.cover;
  $('#cForm').innerHTML=jobSummary()+`<section class="card"><h2>Letter content</h2><div class="grid">
    ${GF('Date','cover.date',c.date)}${GS('Tone','cover.tone',c.tone,[['formal','Formal'],['warm','Warm and enthusiastic']])}
    ${GF('Opening hook (optional, one sentence)','cover.hook',c.hook,{area:1,rows:2,full:1})}
    ${GF('Most recent role (e.g., Junior SOC Analyst at ABC Corp.)','cover.roleLine',c.roleLine,{full:1})}
    ${GF('Key achievements, one per line (2 to 3, each starting with a past-tense verb)','cover.achievements',c.achievements,{area:1,rows:5,full:1})}
    ${GF('Skills and tools to highlight','cover.skills',c.skills,{full:1})}
    ${GF('Certification or learning in progress (optional)','cover.cert',c.cert,{full:1})}
    ${GF('Why this company (one or two sentences)','cover.why',c.why,{area:1,rows:3,full:1})}</div>${(c.aiText||'').trim()?`<div class="grid" style="margin-top:8px">${GF('AI-written letter body (edit freely; blank lines separate paragraphs)','cover.aiText',c.aiText,{area:1,rows:12,full:1})}</div>`:''}<div class="toolbar" style="margin-top:8px"><button id="cAi" class="pri ai-only">Write with AI</button>${(c.aiText||'').trim()?'<button id="cAiOff">Use template text instead</button>':''}</div><div class="status" id="cStatus"></div></section>`;
}
function renderEmailForm(){
  const e=D.email,t=e.type;
  const TYPES=[['apply','Job application'],['followup','Follow-up on an application'],['thanks','Thank-you after an interview'],['negotiate','Salary negotiation (after an offer)'],['reference','Reference request'],['accept','Accept a job offer'],['decline','Decline a job offer'],['resign','Resignation notice']];
  let f='';
  if(t==='apply')f=GF('Job reference no. (optional)','email.ref',e.ref)+GS('Attach cover letter?','email.attachCover',e.attachCover,[['yes','Yes'],['no','No, resume only']]);
  else if(t==='followup')f=GF('Date you applied','email.date',e.date,{full:1});
  else if(t==='thanks')f=GF('Interview date','email.date',e.date)+GF('Something you discussed','email.keyPoint',e.keyPoint);
  else if(t==='negotiate')f=GF('Offered salary (e.g., PHP 35,000 per month)','email.offer',e.offer)+GF('Your target','email.target',e.target)+GF('Why this figure is fair (skills, scope, market)','email.reason',e.reason,{area:1,rows:3,full:1});
  else if(t==='reference')f=GF('Referee (e.g., Engr. Juan Dela Cruz)','email.refName',e.refName)+GF('Needed by (optional)','email.deadline',e.deadline)+GF('How you worked together','email.refRel',e.refRel,{area:1,rows:2,full:1});
  else if(t==='accept')f=GF('Start date','email.startDate',e.startDate)+GF('Confirmed terms (optional)','email.offer',e.offer);
  else if(t==='decline')f=GF('Reason (optional, kept brief)','email.declineReason',e.declineReason,{area:1,rows:2,full:1});
  else if(t==='resign')f=GF('Last working day','email.lastDay',e.lastDay)+GF('Note (optional)','email.resignNote',e.resignNote,{area:1,rows:2,full:1});
  $('#eForm').innerHTML=jobSummary()+`<section class="card"><h2>Email details</h2>${t==='resign'?'<p class="hint">For a resignation, enter your current position and employer in the Job target card, and your manager under Hiring manager.</p>':''}${t==='reference'?'<p class="hint">This email goes to the person you are asking, not to the employer.</p>':''}<div class="grid">${GS('Type of email','email.type',t,TYPES,1)}${f}</div></section>`;
}
function onDocField(e){
  const p=e.target.dataset&&e.target.dataset.d;if(!p)return;
  setIn(D,p,e.target.value);
  if(p.indexOf('job.')===0){jobOpen=true;document.querySelectorAll('.job-sum span').forEach(x=>{x.textContent=jobLine();});}
  if(p==='email.type')renderEmailForm();
  refreshActive();saveDocs();
}
['#cForm','#eForm','#iForm'].forEach(sel=>{$(sel).addEventListener('input',onDocField);$(sel).addEventListener('change',onDocField);
  $(sel).addEventListener('click',e=>{const b=e.target.closest('.job-edit');if(!b)return;jobOpen=!jobOpen;
    b.textContent=jobOpen?'Done':'Edit';b.setAttribute('aria-expanded',String(jobOpen));b.closest('.job').querySelector('.job-fields').hidden=!jobOpen;});});

const lc=t=>t.charAt(0).toLowerCase()+t.slice(1);
const sentence=t=>{t=(t||'').trim();return /[.!?]$/.test(t)?t:t+'.';};
function who(full){const f=(full||'').trim();if(!f)return'';const m=f.match(/^(Mr|Ms|Mrs|Atty|Engr|Dr|Prof)\.?\s/i);const last=f.split(/\s+/).pop();return m?m[1].charAt(0).toUpperCase()+m[1].slice(1).toLowerCase()+'. '+last:f;}
const words=t=>t.split(/\s+/).filter(Boolean).length;
const nm=()=>(S.name||'').trim()||'Your Name';
const contactOr=()=>[S.phone,S.email].map(x=>(x||'').trim()).filter(Boolean).join(' or ');

function coverModel(){
  const j=D.job,c=D.cover,ph=S.preset==='ph',warm=c.tone==='warm';
  const pos=j.position.trim()||'[position]',co=j.company.trim()||'[company]',w=who(j.recFull);
  const paras=[];
  paras.push(`${warm?'I am excited to apply':'I am writing to apply'} for the ${pos} position at ${co}${j.source.trim()?`, which I found through ${j.source.trim()}`:''}. ${c.hook.trim()?sentence(c.hook):''}`.trim());
  const ach=bulletsOf(c.achievements).map(l=>l.replace(/[.\s]+$/,''));
  if(ach.length){const lead=c.roleLine.trim()?`In my role as ${c.roleLine.trim()}, `:'';const conn=['I ','I also ','Additionally, I '];
    paras.push(ach.map((l,i)=>(i===0?lead+'I ':conn[Math.min(i,2)])+lc(l)+'.').join(' '));}
  else if(c.roleLine.trim())paras.push(`I currently serve as ${c.roleLine.trim()}.`);
  const p3=[c.skills.trim()?`I bring hands-on experience with ${c.skills.trim().replace(/[.\s]+$/,'')}.`:'',c.cert.trim()?`I am also ${c.cert.trim().replace(/[.\s]+$/,'')}.`:''].filter(Boolean).join(' ');
  if(p3)paras.push(p3);
  if(c.why.trim())paras.push(sentence(c.why));
  const ct=contactOr();
  paras.push(warm?`Thank you so much for your time. I would love the chance to talk about how I can contribute to ${co}${ct?`, and I can be reached at ${ct}`:''}.`:`Thank you for considering my application. I would welcome the opportunity to discuss how my background can support ${co}${ct?`, and I can be reached at ${ct}`:''}.`);
  const fix=t=>t.replace(/\.\.(?!\.)/g,'.');
  return{sal:ph?`Dear ${w||'Sir/Madam'}:`:`Dear ${w||'Hiring Manager'},`,paras:(((D.cover.aiText||'').trim())?D.cover.aiText.trim().split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean):paras).map(fix),close:ph?'Respectfully yours,':'Sincerely,',rec:[j.recFull,j.recPos,j.company,j.compAddr].map(x=>x.trim()).filter(Boolean),date:c.date.trim()};
}
function coverHTML(L){
  const M=model(S);let h=`<div class="r-name">${esc(nm())}</div>`;
  if(M.contact.length)h+=`<div class="r-contact">${M.contact.map(esc).join(' &nbsp;|&nbsp; ')}</div>`;
  if(L.date)h+=`<div class="l-date">${esc(L.date)}</div>`;
  if(L.rec.length)h+=`<div class="l-rec">${L.rec.map(esc).join('<br>')}</div>`;
  h+=`<div class="l-sal">${esc(L.sal)}</div>`+L.paras.map(t=>`<div class="l-p">${esc(t)}</div>`).join('')+`<div class="l-close">${esc(L.close)}</div><div class="l-sig">${esc(nm())}</div>`;
  return h;
}
function coverText(L){
  const M=model(S);const o=[nm()];if(M.contact.length)o.push(M.contact.join(' | '));
  if(L.date)o.push('',L.date);if(L.rec.length)o.push('',...L.rec);
  o.push('',L.sal);L.paras.forEach(t=>o.push('',t));o.push('',L.close,'',nm());return o.join('\n')+'\n';
}
function coverDoc(L){
  const M=model(S);let b=para(run(nm(),{b:1,sz:28}),{jc:'center'});
  if(M.contact.length)b+=para(run(M.contact.join(' | '),{sz:20}),{jc:'center'});
  if(L.date)b+=para(run(L.date),{before:240});
  L.rec.forEach((t,i)=>{b+=para(run(t),{before:i===0?240:0});});
  b+=para(run(L.sal),{before:240});
  L.paras.forEach(t=>{b+=para(run(t),{before:160});});
  b+=para(run(L.close),{before:240});b+=para(run(nm()),{before:480});return b;
}
function fit(ids){
  const D_=dims(),paper=$(ids.paper),stage=$(ids.stage),scaler=$(ids.scaler),h=$(ids.body).offsetHeight;
  if(!stage.clientWidth)return h;
  const s=Math.min(1,(stage.clientWidth-24)/D_.w),full=Math.max(D_.h,h+144);
  paper.style.width=D_.w+'px';paper.style.minHeight=D_.h+'px';paper.style.height=full+'px';paper.style.transform='scale('+s+')';
  scaler.style.width=(D_.w*s)+'px';scaler.style.height=(full*s)+'px';
  const pg=$(ids.pg);pg.style.top=(D_.h-72)+'px';pg.className='pgline'+(h>D_.h-144?' over':'');
  return h;
}
/* The button that opens each checklist shows how many checks still need attention. */
const CHECK_BUTTONS={'#checks':['#bChecks','ATS checklist'],'#cChecks':['#bCChecks','Checklist'],'#eChecks':['#bEChecks','Checklist']};
function drawChecks(sel,arr,chip){
  const btn=CHECK_BUTTONS[sel],left=arr.filter(x=>x.l!=='ok').length;
  if(btn)$(btn[0]).textContent=btn[1]+(left?' ('+left+' to fix)':' \u2713');
  const li=x=>`<li><span class="dot ${x.l}" aria-hidden="true">${x.l==='ok'?'&#10003;':'!'}</span><span>${esc(x.t)}</span></li>`;
  const bad=arr.filter(x=>x.l!=='ok'),ok=arr.filter(x=>x.l==='ok');
  $(sel).innerHTML=(bad.length?`<ul>${bad.map(li).join('')}</ul>`:`<p class="okline"><span class="dot ok" aria-hidden="true">&#10003;</span><span>All ${ok.length} checks passed.</span></p>`)
    +(ok.length&&bad.length?`<details><summary>${ok.length} passed</summary><ul>${ok.map(li).join('')}</ul></details>`:(ok.length?`<details><summary>Show checks</summary><ul>${ok.map(li).join('')}</ul></details>`:''));
  if(chip&&$(chip)){const pg=arr.find(x=>/one page|past one page/i.test(x.t)),c=$(chip);
    if(!pg){c.className='chip';c.textContent=bad.length?bad.length+' to fix':'Ready';}
    else{const over=pg.l!=='ok';c.className='chip '+(over?'bad':(bad.length?'warn':'ok'));c.textContent=over?(pg.t.match(/about (\d+) line/i)?'Over by '+pg.t.match(/about (\d+) line/i)[1]+' line(s)':'Over one page'):(bad.length?bad.length+' to fix':'Fits one page');}}
}
function coverChecks(L,h){
  const out=[],add=(l,t)=>out.push({l:l,t:t}),j=D.job,all=L.paras.join(' ');
  if(!(S.name||'').trim()||!(S.email||'').trim())add('bad','Add your name and email on the Resume tab; the letter header uses them.');
  if(!j.position.trim()||!j.company.trim())add('bad','Add the position and company so the letter names them.');else add('ok','Position and company are named.');
  if(/\[[^\]]+\]/.test(all))add('bad','Unfilled [placeholders] remain in the letter.');
  const wc=words(all);
  add(wc<200||wc>400?'warn':'ok',wc<200?`About ${wc} words. Aim for 250 to 400 so it reads as a full letter.`:wc>400?`About ${wc} words. Trim toward 400 or fewer so it stays on one page.`:`About ${wc} words, a good length.`);
  add(j.recFull.trim()?'ok':'warn',j.recFull.trim()?'Addressed to a named person.':'No named recipient. Check the job post, LinkedIn or the company site; a named contact is stronger than a generic greeting.');
  const ach=bulletsOf(D.cover.achievements);
  add(ach.length<2?'warn':'ok',ach.length<2?'Add two or three achievements so the letter proves your fit.':(ach.some(a=>/\d/.test(a))?'Achievements include measurable results.':'Add a number or result to at least one achievement.'));
  const lim=dims().h-144;
  add(h>lim?'bad':'ok',h>lim?`Runs about ${Math.ceil((h-lim)/17)} line(s) past one page. Shorten a paragraph.`:'Fits on one page.');
  return out;
}
function refreshCover(){const L=coverModel();$('#cBody').innerHTML=coverHTML(L);const h=fit({paper:'#cPaper',stage:'#cStage',scaler:'#cScaler',body:'#cBody',pg:'#cPg'});drawChecks('#cChecks',coverChecks(L,h),'#chipC');}

function emailModel(){
  const j=D.job,e=D.email,ph=S.preset==='ph',t=e.type,name=nm();
  const pos=j.position.trim()||'[position]',co=j.company.trim()||'[company]';
  const w=who(t==='reference'?e.refName:j.recFull);
  const sal=ph?`Good day, ${w||(t==='reference'?'[referee name]':"Ma'am/Sir")},`:`Dear ${w||(t==='reference'?'[referee name]':'Hiring Manager')},`;
  const ct=[S.phone,S.email].map(x=>(x||'').trim()).filter(Boolean).join(' | ');
  const stem=name.replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'')||'Name';
  const strip=x=>(x||'').trim().replace(/[.\s]+$/,'');
  let subject,mid,att='',to=j.recEmail.trim()||'[recipient email]';
  if(t==='followup'){
    subject=`Following up: ${pos} application - ${name}`;
    mid=`I hope you are well. I am following up on my application for the ${pos} position at ${co}${e.date.trim()?`, which I submitted on ${e.date.trim()}`:''}. I remain very interested in the role and would be glad to provide any additional information you may need.\n\nThank you for your time and consideration.`;
  }else if(t==='thanks'){
    subject=`Thank you for the interview - ${pos}`;
    mid=`Thank you for taking the time to speak with me${e.date.trim()?` on ${e.date.trim()}`:''} about the ${pos} position at ${co}. ${e.keyPoint.trim()?`I especially enjoyed learning about ${strip(e.keyPoint)}. `:''}Our conversation strengthened my interest in the role and in contributing to your team. Please let me know if I can provide any further information.\n\nThank you again for your time and consideration.`;
  }else if(t==='negotiate'){
    subject=`Regarding the ${pos} offer - ${name}`;
    mid=`Thank you again for offering me the ${pos} position at ${co}. I am excited about the opportunity and about contributing to your team.\n\n${e.offer.trim()?`I appreciate the offer of ${strip(e.offer)}. `:''}Based on ${strip(e.reason)||'my skills, experience and the scope of the role'}, I would like to ask whether there is flexibility to adjust the compensation to ${strip(e.target)||'[target amount]'}.\n\nI remain very enthusiastic about joining ${co} and would be glad to discuss this at your convenience.\n\nThank you for your consideration.`;
  }else if(t==='reference'){
    to='[referee email]';subject=`Reference request - ${name}`;
    mid=`I hope you are well. I am applying for the ${pos} position at ${co}, and I would be grateful if you would be willing to serve as a reference for me${e.refRel.trim()?`, given our work together ${strip(e.refRel)}`:''}.\n\nI can send you my updated resume and the job description so you know what the role needs. ${e.deadline.trim()?`The employer may contact you by ${strip(e.deadline)}. `:''}Please let me know if you are comfortable with this, or if you would prefer that I ask someone else.\n\nThank you very much for your time and support.`;
  }else if(t==='accept'){
    subject=`Acceptance of ${pos} offer - ${name}`;
    mid=`Thank you for offering me the ${pos} position at ${co}. I am pleased to formally accept the offer${e.offer.trim()?` on the terms we discussed (${strip(e.offer)})`:''}.\n\n${e.startDate.trim()?`I confirm my start date of ${strip(e.startDate)}. `:''}Please let me know the onboarding requirements and any documents I should prepare before my first day.\n\nI am looking forward to joining the team.`;
  }else if(t==='decline'){
    subject=`Regarding the ${pos} offer - ${name}`;
    mid=`Thank you for offering me the ${pos} position at ${co}, and for the time you and your team invested in me during the process.\n\nAfter careful consideration, I have decided to decline the offer${e.declineReason.trim()?` because ${strip(e.declineReason)}`:''}. This was not an easy decision, as I was impressed by ${co}.\n\nI hope our paths cross again, and I wish you and the team continued success.`;
  }else if(t==='resign'){
    subject=`Resignation - ${name}`;
    mid=`Please accept this email as my formal resignation from my position as ${pos} at ${co}, effective ${strip(e.lastDay)||'[last working day]'}.\n\nI am grateful for the opportunities and support I received during my time here. ${e.resignNote.trim()?sentence(e.resignNote)+' ':''}I will do my best to ensure a smooth handover and am happy to help train my replacement or document my ongoing work before I leave.\n\nThank you for your understanding.`;
  }else{
    subject=`Application for ${pos}${e.ref.trim()?` (Ref: ${e.ref.trim()})`:''} - ${name}`;
    const a=e.attachCover==='yes';
    mid=`I am writing to apply for the ${pos} position at ${co}${j.source.trim()?`, which I found through ${j.source.trim()}`:''}. ${j.pitch.trim()?sentence(j.pitch):''}\n\nI have attached my resume${a?' and cover letter':''} for your review. I would welcome the chance to discuss how I can contribute to ${co}.\n\nThank you for your time and consideration.`.replace(/ \n/g,'\n');
    att=`\n\nAttachments: ${stem}_Resume.docx${a?`, ${stem}_Cover_Letter.docx`:''}`;
  }
  mid=mid.replace(/\.\.(?!\.)/g,'.');
  return{to:to,subject:subject,body:`${sal}\n\n${mid}\n\nBest regards,\n${name}${ct?`\n${ct}`:''}${att}`};
}
function emailText(m){return `To: ${m.to}\nSubject: ${m.subject}\n\n${m.body}\n`;}
function refreshEmail(){
  const m=emailModel();
  $('#eOut').innerHTML=`<div class="mail"><div class="mrow"><b>To:</b> ${esc(m.to)}</div><div class="mrow"><b>Subject:</b> ${esc(m.subject)}</div><div class="mbody">${esc(m.body)}</div></div>`;
  const out=[],add=(l,t)=>out.push({l:l,t:t});
  if(/\[[^\]]+\]/.test(m.subject+m.body))add('bad','Unfilled [placeholders] remain. Fill in the job target fields.');
  if(!(S.name||'').trim()||!(S.email||'').trim())add('bad','Add your name and email on the Resume tab.');
  add(m.subject.length<=80?'ok':'warn',m.subject.length<=80?'Subject is clear and short enough to read in full in an inbox.':'Subject is long and may be cut off. Shorten it.');
  const wc=words(m.body);add(wc>200?'warn':'ok',wc>200?`About ${wc} words. Keep recruiter emails short.`:`About ${wc} words, a good length.`);
  add(D.job.recFull.trim()?'ok':'warn',D.job.recFull.trim()?'Addressed to a named person.':'No named recipient. A named contact is stronger than a generic greeting.');
  const ty=D.email.type;
  if(ty==='apply')add('ok','Remember to attach your files with the names shown at the bottom (PDF or .docx).');
  if(ty==='resign'&&S.preset==='ph')add('warn','Philippine employees usually give 30 days of written notice. Confirm the notice period in your contract before you send this.');
  if(ty==='negotiate')add('warn','Research the market range first and keep the tone appreciative. Send this only after you have a written offer.');
  if(ty==='reference')add('warn','Ask for permission before you list someone as a reference, and give them time to reply.');
  drawChecks('#eChecks',out);
}

async function copyText(t,msg){try{await navigator.clipboard.writeText(t);toast(msg);}catch(e){toast('Copy was blocked in this view.');}}
$('#cCopy').onclick=()=>copyText(coverText(coverModel()),'Cover letter copied');
$('#cTxt').onclick=()=>saveFile(base().replace(/_Resume$/,'')+'_Cover_Letter.txt',coverText(coverModel()));
$('#cDocx').onclick=async()=>{
  if(!window.JSZip){toast('The Word export library did not load. Try Download .txt or Copy text.');return;}
  try{await saveFile(base().replace(/_Resume$/,'')+'_Cover_Letter.docx',await buildDocx(null,coverDoc(coverModel())));}catch(e){toast('Could not build the .docx file.');}
};
$('#eCopySub').onclick=()=>copyText(emailModel().subject,'Subject copied');
$('#eCopyBody').onclick=()=>copyText(emailModel().body,'Body copied');
$('#eCopyAll').onclick=()=>copyText(emailText(emailModel()),'Email copied');
$('#eTxt').onclick=()=>saveFile(base().replace(/_Resume$/,'')+'_Email.txt',emailText(emailModel()));
const loadDocSample=async()=>{if(wouldLose(D,DSAMPLE())&&!await askConfirm('Replace your cover letter and email with the sample?','What you typed in the job target, cover letter and email fields will be replaced.','Replace'))return;D=DSAMPLE();renderCoverForm();renderEmailForm();refreshActive();saveDocs();toast('Sample loaded');};
const clearDocs=async()=>{if(!await askConfirm('Clear the cover letter and email?','The job target and all cover letter and email fields will be emptied.','Clear all'))return;D=DEMPTY();renderCoverForm();renderEmailForm();refreshActive();saveDocs();};
$('#cSample').onclick=loadDocSample;$('#eSample').onclick=loadDocSample;$('#cClear').onclick=clearDocs;$('#eClear').onclick=clearDocs;

/* ===== text formatting: **bold** and *italic* ===== */
let lastF=null;
document.addEventListener('focusin',e=>{const t=e.target;if(t.closest&&t.closest('#form')&&(t.tagName==='TEXTAREA'||(t.tagName==='INPUT'&&(!t.type||t.type==='text'))))lastF=t;});
function wrapSel(mark){
  const t=lastF;if(!t||!document.contains(t)){toast('Click inside a text field first.');return;}
  const a=t.selectionStart,b=t.selectionEnd,v=t.value,sel=v.slice(a,b),L=mark.length;
  let nv,ns,ne;
  const around=v.slice(a-L,a)===mark&&v.slice(b,b+L)===mark&&(L===2||(v[a-2]!=='*'&&v[b+1]!=='*'));
  if(sel.length>2*L&&sel.startsWith(mark)&&sel.endsWith(mark)&&!(mark==='*'&&sel.startsWith('**'))){nv=v.slice(0,a)+sel.slice(L,-L)+v.slice(b);ns=a;ne=b-2*L;}
  else if(around){nv=v.slice(0,a-L)+sel+v.slice(b+L);ns=a-L;ne=b-L;}
  else{nv=v.slice(0,a)+mark+sel+mark+v.slice(b);ns=a+L;ne=b+L;}
  t.value=nv;t.focus();t.setSelectionRange(ns,ne);t.dispatchEvent(new Event('input',{bubbles:true}));
}
document.addEventListener('mousedown',e=>{if(e.target.closest('#fmtB,#fmtI'))e.preventDefault();});
document.addEventListener('click',e=>{if(e.target.closest('#fmtB'))wrapSel('**');else if(e.target.closest('#fmtI'))wrapSel('*');});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key==='b'||e.key==='i')&&e.target.closest&&e.target.closest('#form')&&(e.target.tagName==='TEXTAREA'||e.target.tagName==='INPUT')){e.preventDefault();lastF=e.target;wrapSel(e.key==='b'?'**':'*');}});
/* ===== UI: menus, accordions, mobile view toggle ===== */
function closeMenus(except){document.querySelectorAll('.menu .pop').forEach(p=>{if(p!==except){p.hidden=true;const b=p.previousElementSibling;if(b)b.setAttribute('aria-expanded','false');}});}
document.addEventListener('click',e=>{
  const mb=e.target.closest('[data-menu]');
  if(mb){const pop=mb.nextElementSibling,open=pop.hidden;closeMenus(pop);pop.hidden=!open;mb.setAttribute('aria-expanded',String(open));return;}
  if(e.target.closest('.pop button')){closeMenus();return;}
  if(!e.target.closest('.menu'))closeMenus();
  const vb=e.target.closest('.mtoggle button');
  if(vb){const m=vb.closest('main');m.dataset.view=vb.dataset.view;m.querySelectorAll('.mtoggle button').forEach(b=>b.setAttribute('aria-pressed',String(b===vb)));refreshActive();window.scrollTo(0,0);}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=document.querySelector('.menu .pop:not([hidden])');if(o){const b=o.previousElementSibling;closeMenus();if(b)b.focus();}}});
/* Resume tab: a section menu on the left shows one part of the form at a time. */
const R_SETUP=['Version & format','Tailor & import'];
let rSec='Contact';
const rSections=()=>[...document.querySelectorAll('#form>section.card')];
const secName=s=>s.querySelector(':scope>h2').textContent;
function paginate(){
  const form=$('#form'),secs=rSections();
  if(!secs.length||form.querySelector(':scope>.pager'))return;
  if(!secs.some(s=>secName(s)===rSec))rSec='Contact';
  const item=s=>{const n=s.querySelectorAll(':scope>.entry').length,t=secName(s);return`<button type="button" data-sec="${esc(t)}"><span>${esc(t)}</span>${n?`<small>${n}</small>`:''}</button>`;};
  const group=(label,list)=>`<div class="rgroup"><b>${label}</b>${list.map(item).join('')}</div>`;
  $('#rNav').innerHTML=group('Sections',secs.filter(s=>R_SETUP.indexOf(secName(s))<0))+group('Setup',secs.filter(s=>R_SETUP.indexOf(secName(s))>=0));
  const pager=document.createElement('div');pager.className='pager';form.appendChild(pager);
  showSection(rSec);
}
function showSection(name){
  rSec=name;
  const secs=rSections(),setup=R_SETUP.indexOf(name)>=0;
  secs.forEach(s=>{s.hidden=secName(s)!==name;});
  document.querySelectorAll('#rNav [data-sec]').forEach(b=>{if(b.dataset.sec===name)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
  /* Keeps the chosen section visible when the menu is a sideways-scrolling row. */
  const nav=$('#rNav'),on=nav.querySelector('[aria-current]');
  if(on&&nav.scrollWidth>nav.clientWidth){const a=on.getBoundingClientRect(),b=nav.getBoundingClientRect();if(a.left<b.left||a.right>b.right)nav.scrollLeft+=a.left-b.left-8;}
  const bar=$('#form>.fmtbar');if(bar)bar.hidden=setup;
  const order=secs.map(secName).filter(t=>R_SETUP.indexOf(t)<0),i=order.indexOf(name);
  const step=(t,label,cls)=>t?`<button type="button" class="${cls}" data-sec="${esc(t)}">${label}</button>`:'';
  $('#form>.pager').innerHTML=setup?'':step(order[i-1],'&larr; '+esc(order[i-1]||''),'prev')+step(order[i+1],esc(order[i+1]||'')+' &rarr;','next pri');
}
['#rNav','#form'].forEach(sel=>$(sel).addEventListener('click',e=>{
  const b=e.target.closest('button[data-sec]');if(!b)return;
  showSection(b.dataset.sec);
  if(sel==='#form'){$('#form').scrollIntoView({block:'start'});const n=$('#rNav [aria-current]');if(n)n.focus({preventScroll:true});}
}));
new MutationObserver(paginate).observe($('#form'),{childList:true});

/* Sub-tabs on Interview and PH tools show one task at a time. */
document.addEventListener('click',e=>{
  const b=e.target.closest('.subtabs button');if(!b)return;
  const main=b.closest('main');main.dataset.sub=b.dataset.sub;
  b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  if(main.id==='paneInterview'){stopPractice();drawPractice();}
});

let tab='resume';
const PANES={guide:'#paneGuide',resume:'#paneResume',cover:'#paneCover',email:'#paneEmail',tracker:'#paneTracker',interview:'#paneInterview',ph:'#panePh'};
function refreshActive(){
  if(tab==='guide')return;
  if(tab==='cover')refreshCover();else if(tab==='email')refreshEmail();
  else if(tab==='tracker')renderTracker();else if(tab==='interview')renderInterview();else if(tab==='ph')renderPhSide();
  else{const M=model(S);renderPreview(M);renderChecks(M);}
}
function showTab(t,fromHash){
  if(!PANES[t])t='resume';tab=t;
  stopPractice();
  Object.keys(PANES).forEach(k=>{$(PANES[k]).hidden=k!==t;});
  document.querySelectorAll('#tabs button').forEach(b=>{if(b.dataset.tab===t)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  /* On phones the tab strip scrolls, so bring the open tab into view. */
  {const bar=$('#tabs'),on=bar.querySelector('[aria-current]');if(on){const a=bar.getBoundingClientRect(),b=on.getBoundingClientRect();bar.scrollLeft+=b.left-a.left-(a.width-b.width)/2;}}
  closeMenus();document.body.classList.toggle('landing',t==='guide');
  if(t==='cover')renderCoverForm();if(t==='email')renderEmailForm();if(t==='interview')renderInterviewForm();if(t==='ph')renderPhForm();
  refreshActive();
  if(!fromHash){try{location.hash=t;}catch(e){}}
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b){showTab(b.dataset.tab);window.scrollTo(0,0);}});
window.addEventListener('hashchange',()=>showTab((location.hash||'').replace('#',''),true));
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){e.preventDefault();showTab(g.dataset.go);window.scrollTo(0,0);}});
function initTabs(){const h=(location.hash||'').replace('#','');
  let seen=false;try{seen=!!localStorage.getItem('tk-seen');localStorage.setItem('tk-seen','1');}catch(e){}
  showTab(PANES[h]?h:(!h&&!seen?'guide':'resume'),true);}


/* ===== Versions, AI, PDF, import ===== */
const vCard=()=>`<section class="card"><h2>Version &amp; format</h2><h3 class="subhead">Version</h3><div class="grid">
  <label class="f"><span>Active version</span><select id="vSel">${V.list.map(v=>`<option value="${v.id}"${v.id===V.active?' selected':''}>${esc(v.name)}</option>`).join('')}</select></label>
  <label class="f"><span>Version name</span><input id="vName" value="${esc(activeV().name)}" autocomplete="off"></label></div>
  <div class="vbtns"><button data-v="new">New blank</button><button data-v="cv">Academic CV</button><button data-v="dup">Duplicate</button><button data-v="del" class="del">Delete</button></div>
  <h3 class="subhead">Format</h3>
  <div class="grid">
    ${SEL('Checklist style','preset',S.preset,[['ph','Philippine resume'],['us','Harvard / US'],['cv','Academic CV (multi-page)']],1)}
    ${SEL('Font','font',S.font,[['times','Times New Roman'],['arial','Arial']])}
    ${SEL('Paper size','paper',S.paper,[['letter','Letter (short bond)'],['a4','A4']])}
    ${S.preset!=='ph'?'':SEL('Section order','order',S.order,[['edu','Education first (students, fresh grads)'],['exp','Experience first (experienced)']],1)}${S.preset!=='ph'?'':SEL('Declaration line at the end','declaration',S.declaration,[['none','None'],['certify','"True and correct" statement'],['consent','Statement + data privacy consent']],1)}</div></section>`;
const aiCards=()=>`<section class="card"><h2>Tailor &amp; import</h2>
  <p class="hint">Claude rewrites your bullets to match a job posting without inventing facts, and saves it as a new version.</p>
  ${GF('Job description','job.desc',D.job.desc,{area:1,rows:5,full:1})}
  <div class="toolbar"><button id="bTailor" class="pri ai-only">Tailor to this job</button></div><div class="status" id="tailorStatus"></div>
  <p class="hint">Or import a .docx, text PDF or .txt resume as a new version. Without AI, it is sorted by its headings (Education, Experience and so on).</p>
  <div class="toolbar"><button id="bImportPick">Import file</button></div><div class="status" id="importStatus"></div></section>`;
function addVersion(v){V.list.push(v);V.active=v.id;syncS();renderForm();refresh();saveV();}
let delArm=0;
$('#form').addEventListener('click',e=>{
  const b=e.target.closest('[data-v]');
  if(b){
    const act=b.dataset.v;
    if(act==='new'){const d=norm(clone(EMPTY));d.preset=S.preset;d.paper=S.paper;addVersion({id:uid(),name:'Untitled '+(V.list.length+1),data:d});}
    else if(act==='cv'){const d=norm(clone(EMPTY));d.preset='cv';d.paper=S.paper;d.refsMode='list';d.leadershipTitle='Research Experience';d.name=S.name;d.address=S.address;d.phone=S.phone;d.email=S.email;d.linkedin=S.linkedin;d.website=S.website;addVersion({id:uid(),name:'Academic CV',data:d});}
    else if(act==='dup')addVersion({id:uid(),name:activeV().name+' (copy)',data:clone(S)});
    else if(act==='del'){
      if(V.list.length<2){toast('Keep at least one version.');return;}
      askConfirm('Delete this version?','"'+activeV().name+'" will be removed. Your other versions are not affected.','Delete').then(ok=>{if(!ok)return;V.list=V.list.filter(v=>v.id!==V.active);V.active=V.list[0].id;syncS();renderForm();refresh();saveV();toast('Version deleted');});
    }
    return;
  }
  if(e.target.id==='bTailor')tailor();
  if(e.target.id==='bImportPick')$('#fImport').click();
});
$('#form').addEventListener('change',e=>{if(e.target.id==='vSel'){V.active=e.target.value;syncS();renderForm();refresh();saveV();}});
$('#form').addEventListener('input',e=>{if(e.target.id==='vName'){activeV().name=e.target.value||'Untitled';const o=$('#vSel option:checked');if(o)o.textContent=activeV().name;saveV();}});
/* Theme switch: remembers the choice on this device. */
$('#themeBtn').onclick=()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('tk-theme',next);}catch(e){}
  const meta=document.getElementById('metaTheme');if(meta)meta.content=next==='dark'?'#241b16':'#fffaf4';
  const label='Switch to '+(next==='dark'?'light':'dark')+' theme';
  $('#themeBtn').setAttribute('aria-label',label);$('#themeBtn').title=label;
};
(()=>{const dark=document.documentElement.dataset.theme==='dark',b=$('#themeBtn'),l='Switch to '+(dark?'light':'dark')+' theme',meta=document.getElementById('metaTheme');b.setAttribute('aria-label',l);b.title=l;if(meta)meta.content=dark?'#241b16':'#fffaf4';})();
$('#bImport').onclick=()=>$('#fImport').click();
$('#fImport').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;showSection('Tailor & import');importFile(f);});

/* AI helper */
let AI;
(async()=>{try{AI=(window.claude&&window.claude.use)?await window.claude.use('sample'):null;}catch(e){AI=null;}
  if(!AI)document.body.classList.add('no-ai');})();
function aiErr(e){const c=e&&e.code;
  return c==='not_granted'?'Claude access was not allowed for this page.':c==='rate_limited'?'Too many requests right now. Try again in a minute.':c==='cancelled'?'':c==='invalid_json'?'The AI reply could not be read. Try again.':c==='sampling_disabled'?'Claude is not available for this account.':'The AI request failed ('+(c||'unknown error')+'). Try again.';}
async function askJSON(prompt,statusSel){
  if(!AI){setStatus(statusSel,'AI is not available in this view.');return null;}
  setStatus(statusSel,'Thinking... this can take up to a minute.');
  try{const v=await AI.json(prompt,{cache:false});setStatus(statusSel,'');return v;}
  catch(e){setStatus(statusSel,aiErr(e));return null;}
}
const nums=t=>(String(t).match(/\d[\d,.]*%?/g)||[]).map(x=>x.replace(/[,.]+$/,''));
function tailor(){
  return (async()=>{
    const st='#tailorStatus';
    if(!(D.job.desc||'').trim()){setStatus(st,'Paste the job description first.');return;}
    const entry=e=>({org:e.org,title:e.title,bullets:bulletsOf(e.bullets)});
    const payload={objective:S.objective,experience:S.experience.map(entry),leadership:S.leadership.map(entry),skills:S.skills.map(k=>({label:k.label,items:k.items}))};
    const prompt=`You are an expert resume editor helping a job seeker tailor a resume to a job posting.

RULES (strict):
- Use ONLY facts already in the resume. Never invent employers, titles, tools, certifications, numbers, dates or results. Keep every number exactly as written.
- Rewrite bullets so wording and keywords match the posting where the resume truthfully supports them. Start each bullet with a strong past-tense action verb (present tense for a current role). Keep each bullet under 200 characters. You may reorder bullets so the most relevant come first. Keep the same number of entries in the same order; use the same number of bullets or fewer.
- For skills: keep the same rows and labels. You may reorder items inside a row so the most relevant come first. Do NOT add any skill that is not already in the resume.
- Objective: if the resume has one, rewrite it in at most 20 words for this job. If it is empty, return an empty string.
- Plain text only, no markdown.

Reply with ONLY this JSON:
{"objective":string,"experience":[{"bullets":[string]}],"leadership":[{"bullets":[string]}],"skills":[{"items":string}],"notes":[string]}
"notes" are up to 5 short notes on what you changed and why.

JOB TARGET: ${D.job.position||''} at ${D.job.company||''}
JOB POSTING:
${D.job.desc.slice(0,9000)}

RESUME (JSON):
${JSON.stringify(payload)}`;
    const r=await askJSON(prompt,st);
    if(!r)return;
    const nd=clone(S);let skipped=0;
    if(typeof r.objective==='string'&&r.objective.trim()&&S.objective.trim())nd.objective=r.objective.trim();
    ['experience','leadership'].forEach(k=>{
      if(!Array.isArray(r[k]))return;
      r[k].forEach((x,i)=>{
        if(!nd[k][i]||!x||!Array.isArray(x.bullets)||!x.bullets.length)return;
        const orig=new Set(nums(nd[k][i].bullets)),nb=x.bullets.map(String).filter(t=>t.trim());
        if(nums(nb.join(' ')).every(n=>orig.has(n))&&nb.length<=Math.max(bulletsOf(nd[k][i].bullets).length,1))nd[k][i].bullets=nb.join('\n');else skipped++;
      });
    });
    if(Array.isArray(r.skills)){
      const allowed=new Set();S.skills.forEach(k=>k.items.split(',').forEach(t=>allowed.add(t.trim().toLowerCase())));
      r.skills.forEach((x,i)=>{if(!nd.skills[i]||!x||typeof x.items!=='string')return;
        const toks=x.items.split(',').map(t=>t.trim()).filter(Boolean);
        if(toks.length&&toks.every(t=>allowed.has(t.toLowerCase())))nd.skills[i].items=toks.join(', ');else skipped++;});
    }
    const name='Tailored - '+((D.job.company||D.job.position||'job').trim());
    addVersion({id:uid(),name:name,data:nd});
    const notes=Array.isArray(r.notes)?r.notes.slice(0,5).map(n=>'- '+String(n)).join('\n'):'';
    setStatus('#tailorStatus','Saved as a new version: "'+name+'". Review every line before you send it.'+(skipped?'\n'+skipped+' rewrite(s) were rejected because they changed numbers or skills, so the original wording was kept there.':'')+(notes?'\n'+notes:''));
  })();
}

/* library loader (PDF export, PDF import) */
const LIBS={jspdf:'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',pdfjs:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',pdfworker:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'};
const loadedLibs={};
function loadLib(url){return loadedLibs[url]||(loadedLibs[url]=new Promise((res,rej)=>{const el=document.createElement('script');el.src=url;el.onload=res;el.onerror=()=>{delete loadedLibs[url];rej(new Error('Could not load a required library. Check your connection.'));};document.head.appendChild(el);}));}

/* The PDF uses a standard font with Western European letters only. Anything else is swapped for a plain look-alike instead of printing as garbage. */
const WIN1252='€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ';
const PDF_SWAP={'→':'->','←':'<-','⇒':'=>','≥':'>=','≤':'<=','≠':'!=','−':'-','‐':'-','‑':'-','‒':'-','―':'-',' ':' ',' ':' ',' ':' ',' ':' ',' ':' ',' ':' ','✓':'','✔':'','​':'','‌':'','‍':'','﻿':'','­':''};
const pdfSafe=t=>String(t==null?'':t).replace(/\t/g,' ').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g,'').replace(/[^\x20-\x7E¡-ÿ\n]/gu,c=>c in PDF_SWAP?PDF_SWAP[c]:WIN1252.indexOf(c)>=0?c:'?');
/* PDF writer: real selectable text, standard Times font, one column */
function newPdf(){
  const J=window.jspdf.jsPDF,a4=S.paper==='a4',doc=new J({unit:'pt',format:a4?'a4':'letter'});
  const W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight(),m=54,cw=W-2*m;let y=m;
  const lh=z=>z*1.15,FONT=S.font==='arial'?'helvetica':'times',F=(st,z)=>{doc.setFont(FONT,st);doc.setFontSize(z);},clean=pdfSafe;
  const room=h=>{if(y+h>H-m){doc.addPage();y=m;}};
  const marks=[];
  const styleOf=(base,x)=>{const b=x.b||base==='bold'||base==='bolditalic',i=x.i||base==='italic'||base==='bolditalic';return b&&i?'bolditalic':b?'bold':i?'italic':'normal';};
  /* A word wider than a whole line (a long web address, say) is cut into pieces that fit. */
  const fitWord=(tok,avail)=>{
    F(tok.st,11);if(doc.getTextWidth(tok.t)<=avail)return[tok];
    const parts=[];let cur='';
    for(const ch of tok.t){const test=cur+ch;if(cur&&doc.getTextWidth(test)>avail){parts.push({t:cur,st:tok.st});cur=ch;}else cur=test;}
    if(cur)parts.push({t:cur,st:tok.st});return parts;
  };
  const wrapRich=(text,base,avail,first)=>{
    const words=[];parseRich(clean(text)).forEach(x=>{const st=styleOf(base,x);x.t.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w))words.push({t:w,st:st});else fitWord({t:w,st:st},Math.max(avail,40)).forEach(p=>words.push(p));});});
    const lines=[];let cur=[],wd=0,lim=first==null?avail:first;const sp=t=>/^\s+$/.test(t);
    words.forEach(w=>{F(w.st,11);const ww=doc.getTextWidth(w.t);
      if(sp(w.t)){if(cur.length){cur.push(w);wd+=ww;}return;}
      if(wd+ww>lim&&cur.length){while(cur.length&&sp(cur[cur.length-1].t))cur.pop();lines.push(cur);cur=[];wd=0;lim=avail;}
      cur.push(w);wd+=ww;});
    if(cur.length)lines.push(cur);return lines;
  };
  const drawLine=(line,x,yy)=>{let cx=x;line.forEach(sg=>{F(sg.st,11);doc.text(sg.t,cx,yy);cx+=doc.getTextWidth(sg.t);});};
  return{
    center(t,z,st){F(st,z);doc.splitTextToSize(clean(t),cw).forEach(l=>{room(lh(z));doc.text(l,W/2,y+z*.92,{align:'center'});y+=lh(z);});},
    gap(n){y+=n;},
    need(h){room(h);},
    info(){return{pages:doc.getNumberOfPages(),y:y,H:H,m:m,lh:lh(11),marks:marks};},
    heading(t){y+=8;room(lh(11)+6);marks.push({pg:doc.getNumberOfPages(),y:y});F('bold',11);doc.text(clean(t),m,y+11*.92);y+=lh(11);doc.setLineWidth(.5);doc.line(m,y+.5,W-m,y+.5);y+=3;},
    row(l,r,st){
      const rr=stripRich(clean(r));F('normal',11);const rw=rr?doc.getTextWidth(rr):0;
      const lines=wrapRich(l,st,cw-(rw?rw+12:0));
      if(!lines.length)lines.push([]);
      lines.forEach((ln,i)=>{room(lh(11));drawLine(ln,m,y+11*.92);if(i===0&&rr){F('normal',11);doc.text(rr,W-m,y+11*.92,{align:'right'});}y+=lh(11);});
    },
    bullet(t){wrapRich(t,'normal',cw-18).forEach((ln,i)=>{room(lh(11));if(i===0){F('normal',11);doc.text('•',m+7,y+11*.92);}drawLine(ln,m+18,y+11*.92);y+=lh(11);});},
    labeled(label,items){
      F('bold',11);const lab=label?clean(label)+': ':'',lw=lab?doc.getTextWidth(lab):0;
      wrapRich(items,'normal',cw,cw-lw).forEach((ln,i)=>{room(lh(11));if(i===0&&lab){F('bold',11);doc.text(lab,m,y+11*.92);drawLine(ln,m+lw,y+11*.92);}else drawLine(ln,m,y+11*.92);y+=lh(11);});
      y+=1;
    },
    para(t,o){o=o||{};const z=o.sz||11;y+=o.before||0;F(o.st||'normal',z);doc.splitTextToSize(clean(t),cw).forEach(ln=>{room(lh(z));doc.text(ln,m,y+z*.92);y+=lh(z);});},
    finish(title){doc.setProperties({title:pdfSafe(title)});return doc.output('blob');}
  };
}
function buildResume(M){
  const w=newPdf();w.center(M.name||'Your Name',14,'bold');if(M.contact.length)w.center(M.contact.join(' | '),10,'normal');
  const L=12.65;
  M.sections.forEach(s=>{
    const first=s.entries&&s.entries[0];
    w.need(first?8+L+3+4+L*((first.org||first.loc?1:0)+(first.title||first.dates?1:0)+(first.bullets.length?1:0)):8+L*2);
    w.heading(s.title.toUpperCase());
    if(s.entries)s.entries.forEach(e=>{const n=(e.org||e.loc?1:0)+(e.title||e.dates?1:0)+(e.bullets.length?1:0);w.need(4+L*n);w.gap(4);if(e.org||e.loc)w.row(e.org,e.loc,'bold');if(e.title||e.dates)w.row(e.title,e.dates,'italic');e.bullets.forEach(b=>w.bullet(b));});
    if(s.skills)s.skills.forEach(k=>w.labeled(k.label,k.items));});
  (M.footer||[]).forEach(t=>w.para(t,{sz:10,st:'italic',before:8}));
  return w;
}
function resumePdf(M){return buildResume(M).finish((M.name||'Resume')+' - Resume');}
/* Dry run of the PDF writer: tells the checklist exactly how far the real PDF runs past one page. */
let pdfFitKey='',pdfFitVal=null;
function pdfFit(M){
  if(!window.jspdf)return null;
  const key=S.paper+'|'+S.font+'|'+JSON.stringify(M);if(key===pdfFitKey)return pdfFitVal;
  try{const i=buildResume(M).info(),usable=i.H-2*i.m,over=(i.pages-1)*usable+(i.y-i.m)-usable;
    pdfFitVal={pages:i.pages,over:Math.max(0,over),lines:Math.max(0,Math.ceil(over/i.lh)),usable:usable,total:(i.pages-1)*usable+(i.y-i.m),marks:i.marks.map(k=>(k.pg-1)*usable+(k.y-i.m))};}catch(e){pdfFitVal=null;}
  pdfFitKey=key;return pdfFitVal;
}
async function pdfDownload(kind){
  if(!window.jspdf){try{await loadLib(LIBS.jspdf);}catch(e){toast(e.message);return;}}
  const stem=base().replace(/_Resume$/,'');
  try{
    if(kind==='cover')await saveFile(stem+'_Cover_Letter.pdf',coverPdf(coverModel()));
    else{const M=model(S);if(!M.name&&!M.sections.length){toast('Add some content first.');return;}await saveFile(stem+'_Resume.pdf',resumePdf(M));}
  }catch(e){toast('Could not build the PDF.');}
}
$('#bPdf').onclick=()=>pdfDownload('resume');

/* resume import */
function docxXmlToText(xml){
  const d=new DOMParser().parseFromString(xml,'application/xml'),out=[];
  Array.from(d.getElementsByTagNameNS('*','p')).forEach(p=>{let t='';
    Array.from(p.getElementsByTagNameNS('*','*')).forEach(n=>{const ln=n.localName;if(ln==='t')t+=n.textContent;else if(ln==='tab')t+='\t';else if(ln==='br')t+='\n';});
    out.push(t);});
  return out.join('\n');
}
async function extractText(f){
  const n=f.name.toLowerCase();
  if(n.endsWith('.txt'))return await f.text();
  if(n.endsWith('.docx')){
    if(!window.JSZip)throw new Error('The Word reader library did not load.');
    const z=await JSZip.loadAsync(await f.arrayBuffer()),part=z.file('word/document.xml');
    if(!part)throw new Error('That does not look like a .docx file.');
    return docxXmlToText(await part.async('string'));
  }
  if(n.endsWith('.pdf')){
    await loadLib(LIBS.pdfworker);await loadLib(LIBS.pdfjs);
    const lib=window.pdfjsLib;lib.GlobalWorkerOptions.workerSrc=LIBS.pdfworker;
    const pdf=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise,pages=[];
    for(let i=1;i<=pdf.numPages;i++){
      const c=await (await pdf.getPage(i)).getTextContent(),rows={};
      c.items.forEach(it=>{const y=Math.round(it.transform[5]/3);(rows[y]=rows[y]||[]).push({x:it.transform[4],t:it.str});});
      pages.push(Object.keys(rows).map(Number).sort((a,b)=>b-a).map(y=>rows[y].sort((a,b)=>a.x-b.x).map(o=>o.t).join(' ').replace(/\s+/g,' ').trim()).filter(Boolean).join('\n'));
    }
    return pages.join('\n');
  }
  throw new Error('Use a .docx, .pdf or .txt file.');
}
function coerceResume(o){
  const r=norm(clone(EMPTY)),sv=v=>typeof v==='string'?v.trim():(v==null?'':String(v));
  ['name','address','phone','email','linkedin','website','objective','dob','civil','citizen','awards'].forEach(k=>{if(o[k]!=null)r[k]=sv(o[k]);});
  ['education','experience','projects','leadership','trainings','licenses'].forEach(k=>{
    if(Array.isArray(o[k]))r[k]=o[k].filter(e=>e&&typeof e==='object').map(e=>({org:sv(e.org),loc:sv(e.loc),title:sv(e.title),dates:sv(e.dates),bullets:Array.isArray(e.bullets)?e.bullets.map(sv).filter(Boolean).join('\n'):sv(e.bullets)}));
    if(!r[k].length)r[k]=[blank(k)];
  });
  if(Array.isArray(o.skills)){r.skills=o.skills.filter(k=>k&&typeof k==='object').map(k=>({label:sv(k.label),items:sv(k.items)}));}
  if(!r.skills.length)r.skills=[blank('skills')];
  r.preset=S.preset;r.paper=S.paper;r.order=S.order;r.refsMode='request';
  return r;
}
/* Sorts plain resume text into sections without AI. It looks for headings such as "Education" and "Experience", then splits each section into entries by dates, bullets and blank lines. Returns null when it finds fewer than two headings. */
const MON='(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const DT='(?:'+MON+'\\.?\\s+(?:19|20)\\d{2}|\\d{1,2}/(?:19|20)\\d{2}|(?:19|20)\\d{2})';
const PRE='(?:(?:expected|exp\\.?|anticipated)\\s*:?\\s*)?';
const DATE_RANGE=new RegExp(PRE+DT+'\\s*(?:-|\u2013|\u2014|to)\\s*(?:'+DT+'|present|current|now|ongoing)','i');
const DATE_ONE=new RegExp('\\b'+PRE+DT+'\\b','i');
const BULLET=/^\s*[\u2022\u25CF\u25AA\u25A0\u25E6\u00B7*\-\u2013\u2014\u27A2\u27A4\u2713\u25BA]\s+/;
const SECTION_KINDS=[
  ['personal',/^personal (information|details|data|profile)$/],
  ['refs',/^(character )?references?$/],
  ['education',/^(education(al)?( background| attainment)?( and training)?|academic (background|qualifications?))$/],
  ['leadership',/^(leadership( (and|,) ?(activities|involvement|service))?|leadership experience|(extracurricular )?activities|extracurricular( activities)?|organi[sz]ations?|affiliations?|involvement|(community|volunteer)( (service|work|involvement|experience))?)$/],
  ['projects',/^((academic|personal|technical|selected|capstone|key|research) )?projects?( and (labs?|research))?$/],
  ['trainings',/^(?:seminars?|trainings?|workshops?|courses?|conferences?|professional development)(?:[ ,]+(?:and[ ,]+)?(?:seminars?|trainings?|workshops?|courses?|conferences?|certifications?|attended|completed))*$/],
  ['licenses',/^(?:(?:professional |civil service )?(?:certifications?|licen[sc]es?|eligibilit(?:y|ies)))(?:[ ,]+(?:and[ ,]+)?(?:professional |civil service )?(?:certifications?|licen[sc]es?|eligibilit(?:y|ies)))*$/],
  ['experience',/^(((work|professional|relevant|employment|internship|work related) )?(experience|history)|employment( history| record)?|internships?( experience)?)$/],
  ['awards',/^(?:awards?|honou?rs?|achievements?|recognitions?|scholarships?)(?:[ ,]+(?:and[ ,]+)?(?:awards?|honou?rs?|achievements?|recognitions?|scholarships?|activities))*$/],
  ['objective',/^(((career|professional|job) )?(objectives?|summary|profile)|(professional|executive|career) summary|about me|research interests?)$/],
  ['skills',/^(?:(?:(?:technical|core|key|relevant|professional|computer|soft|hard) )?skills(?:[ ,]+(?:and[ ,]+)?(?:interests?|abilities|summary|tools|knowledge))*|skills? (?:set|summary)|core competenc(?:y|ies)|technologies|tools|interests?)$/]
];
function headingKind(line){
  if(BULLET.test(line))return'';
  const n=line.replace(/[:\uFF1A]\s*$/,'').replace(/&/g,'and').replace(/[^\w\s,/]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
  if(!n||n.length>40||/\d/.test(n)||n.split(' ').length>5)return'';
  const hit=SECTION_KINDS.find(k=>k[1].test(n));
  return hit?hit[0]:'';
}
function takeDates(s){
  const m=s.match(DATE_RANGE)||s.match(DATE_ONE);
  if(!m)return[s,''];
  const dates=m[0].replace(/\s*(?:-|\u2013|\u2014|\bto\b)\s*/i,' \u2013 ').replace(/\s{2,}/g,' ').trim();
  const rest=s.replace(m[0],' ').replace(/\(\s*\)/g,' ').replace(/\s{2,}/g,' ').replace(/^[\s|,;)\-\u2013\u2014]+|[\s|,;(\-\u2013\u2014]+$/g,'').trim();
  return[rest,dates];
}
function splitEntries(kind,lines){
  const out=[],list=kind==='trainings'||kind==='licenses';
  let cur=null,gap=false;
  const start=()=>{cur={head:[],bullets:[]};out.push(cur);};
  lines.forEach(raw=>{
    const l=raw.trim();
    if(!l){gap=true;return;}
    const b=l.match(BULLET);
    if(b){
      const t=l.slice(b[0].length).trim();
      if(list){start();cur.head.push(t);}else{if(!cur)start();cur.bullets.push(t);}
      gap=false;return;
    }
    /* A line that begins in lower case continues the line above, as in wrapped bullets. */
    if(cur&&!gap&&/^[a-z(]/.test(l)){if(cur.bullets.length)cur.bullets[cur.bullets.length-1]+=' '+l;else cur.head[cur.head.length-1]+=' '+l;return;}
    const dated=DATE_RANGE.test(l)||DATE_ONE.test(l),curDated=!!cur&&cur.head.some(h=>DATE_RANGE.test(h)||DATE_ONE.test(h));
    /* In a list of courses, a dated line right under one undated line belongs to it (organizer, then title and date). */
    const merge=list&&!!cur&&!gap&&!cur.bullets.length&&cur.head.length===1&&!curDated&&dated;
    /* A school name after a finished entry starts the next school. */
    const school=kind==='education'&&curDated&&ORG_WORDS.test(l);
    if(!merge&&(list||!cur||cur.bullets.length||(gap&&cur.head.length)||(dated&&curDated)||school||cur.head.length>=4))start();
    cur.head.push(l);gap=false;
  });
  return out;
}
const TITLE_WORDS=/\b(analyst|engineer|intern|manager|officer|developer|technician|assistant|specialist|administrator|consultant|lead|director|associate|coordinator|president|vice|secretary|treasurer|member|volunteer|head|researcher|teacher|instructor|professor|supervisor|representative|agent|trainee|scholar|captain|chair|editor|writer|designer|tutor)\b/i;
const ORG_WORDS=/\b(university|college|school|institute|academy|inc|corp|corporation|company|ltd|llc|bank|systems|services|solutions|technologies|group|foundation|department|agency|office|association|society|club|organization)\b/i;
const splitLoc=o=>{
  const i=o.lastIndexOf(',');if(i<0)return[o,''];
  const tail=o.slice(i+1).trim();
  if(tail&&tail.split(/\s+/).length<=3&&!/\d/.test(tail)&&!/^(inc|ltd|llc|corp|co|jr|sr|phd)\.?$/i.test(tail))return[o.slice(0,i).trim(),tail];
  return[o,''];
};
function toEntry(kind,e){
  let dates='';const parts=[];
  e.head.forEach(h=>{
    const[t,d]=takeDates(h);if(d&&!dates)dates=d;
    t.split(/\s[|\u2013\u2014-]\s|\t+|\s{3,}/).map(x=>x.trim()).filter(Boolean).forEach(p=>parts.push(p));
  });
  const bullets=e.bullets.slice();
  /* One line such as "President, Computer Society, PUP" is split at its commas. */
  if((kind==='experience'||kind==='leadership')&&parts.length===1&&parts[0].indexOf(',')>0){parts.pop().split(/,\s*/).filter(Boolean).forEach(x=>parts.push(x));}
  const rest=parts.slice(),take=fn=>{const i=rest.findIndex(fn);return i<0?'':rest.splice(i,1)[0];};
  let org='',title='',loc='';
  if(kind==='education'){org=take(p=>ORG_WORDS.test(p))||rest.shift()||'';title=rest.shift()||'';bullets.unshift(...rest.splice(0));}
  else if((kind==='trainings'||kind==='licenses')&&e.head.length>=2){
    /* Organizer on the first line, name and date on the second. */
    const first=takeDates(e.head[0])[0],second=takeDates(e.head[1])[0],s=splitLoc(first);
    org=s[0];loc=s[1];title=second.split(/\s[|\u2013\u2014-]\s|\t+|\s{3,}/)[0].trim();rest.length=0;
  }
  else if(kind==='projects'||kind==='trainings'||kind==='licenses'){title=rest.shift()||'';org=rest.shift()||'';loc=rest.shift()||'';}
  else{
    title=take(p=>TITLE_WORDS.test(p)&&!ORG_WORDS.test(p));
    org=take(p=>ORG_WORDS.test(p))||rest.shift()||'';
    if(!title)title=rest.shift()||'';
    loc=rest.shift()||'';
  }
  if(!loc&&org&&kind!=='projects'&&kind!=='trainings'&&kind!=='licenses'){const s=splitLoc(org);org=s[0];loc=s[1];}
  return{org:org,loc:loc,title:title,dates:dates,bullets:bullets};
}
function parseSkillLines(lines){
  const rows=[],loose=[];
  lines.forEach(raw=>{
    const l=raw.trim().replace(BULLET,'');if(!l)return;
    const m=l.match(/^([^:]{2,40}):\s*(.+)$/);
    if(m)rows.push({label:m[1].trim(),items:m[2].trim()});
    else if(rows.length&&/^[a-z]/.test(l))rows[rows.length-1].items+=' '+l;
    else loose.push(l);
  });
  if(loose.length)rows.push({label:rows.length?'Other':'Skills',items:loose.join(', ')});
  return rows;
}
function smartParse(text){
  const sections=[],head=[];let cur=null;
  text.split('\n').forEach(raw=>{
    const l=raw.trim(),k=l&&headingKind(l);
    if(k){cur={kind:k,lines:[]};sections.push(cur);}
    else if(cur)cur.lines.push(raw);
    else if(l)head.push(l);
  });
  if(sections.length<2)return null;
  const o={name:'',address:'',phone:'',email:'',linkedin:'',website:'',objective:'',dob:'',civil:'',citizen:'',awards:'',education:[],experience:[],projects:[],leadership:[],trainings:[],licenses:[],skills:[]};
  /* Contact details come from the lines above the first heading. */
  const EMAIL=/[^\s@|]+@[^\s@|]+\.[A-Za-z]{2,}/,PHONE=/(\+?\d[\d\s().-]{7,}\d)/,URL=/(?:https?:\/\/|www\.)[^\s|]+|(?:linkedin|github)\.com\/[^\s|]+/i;
  const segs=[];head.forEach(l=>l.split(/\s*[|\u2022\u00B7]\s*|\t+|\s{3,}/).map(x=>x.trim()).filter(Boolean).forEach(x=>segs.push(x)));
  const plain=s=>!EMAIL.test(s)&&!URL.test(s)&&!(PHONE.test(s)&&s.replace(/\D/g,'').length>=9);
  const nameSeg=segs.find(s=>plain(s)&&s.length<=60&&!/\d/.test(s));
  if(nameSeg){o.name=nameSeg===nameSeg.toUpperCase()?nameSeg.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()):nameSeg;}
  const em=head.join(' ').match(EMAIL);if(em)o.email=em[0];
  segs.forEach(s=>{
    const u=s.match(URL);
    if(u){if(/linkedin\.com/i.test(u[0])){if(!o.linkedin)o.linkedin=u[0];}else if(!o.website)o.website=u[0];}
    if(!o.phone&&!EMAIL.test(s)&&!URL.test(s)){const p=s.match(PHONE);if(p&&p[1].replace(/\D/g,'').length>=9)o.phone=p[1].trim();}
  });
  o.address=segs.find(s=>s!==nameSeg&&plain(s)&&!(PHONE.test(s)&&s.replace(/\D/g,'').length>=9)&&(/\d/.test(s)||s.indexOf(',')>=0||/\b(street|st\.|city|avenue|ave|road|rd\.|brgy|barangay|philippines|manila)\b/i.test(s)))||'';
  /* Personal details can be anywhere in the text. */
  const grab=re=>{const m=text.match(re);return m?m[1].trim():'';};
  o.dob=grab(/(?:date of birth|birth ?date|dob)\s*[:\-]\s*([^\n|]+)/i);
  o.civil=grab(/civil status\s*[:\-]\s*([^\n|;,]+)/i);
  o.citizen=grab(/citizenship\s*[:\-]\s*([^\n|;,]+)/i);
  sections.forEach(s=>{
    const lines=s.lines;
    if(s.kind==='objective')o.objective=(o.objective+' '+lines.map(x=>x.trim()).filter(Boolean).join(' ')).trim();
    else if(s.kind==='awards')o.awards=(o.awards?o.awards+'\n':'')+lines.map(x=>x.trim().replace(BULLET,'')).filter(Boolean).join('\n');
    else if(s.kind==='skills')o.skills=o.skills.concat(parseSkillLines(lines));
    else if(o[s.kind]&&Array.isArray(o[s.kind]))o[s.kind]=o[s.kind].concat(splitEntries(s.kind,lines).map(e=>toEntry(s.kind,e)).filter(e=>e.org||e.title||e.dates||e.bullets.length));
  });
  return o;
}
function basicParse(text){
  const r=norm(clone(EMPTY)),lines=text.split('\n').map(l=>l.trim()).filter(Boolean);
  r.preset=S.preset;r.paper=S.paper;r.order=S.order;
  r.name=(lines[0]||'').slice(0,80);
  const em=text.match(/[^\s@|]+@[^\s@|]+\.[A-Za-z]{2,}/);if(em)r.email=em[0];
  const ph=text.match(/(\+?\d[\d\s().-]{7,}\d)/);if(ph)r.phone=ph[1].trim();
  const li=text.match(/linkedin\.com\/[^\s|]+/i);if(li)r.linkedin=li[0];
  r.experience=[{org:'',loc:'',title:'Imported text (organize this into entries)',dates:'',bullets:lines.slice(1,70).join('\n')}];
  return r;
}
async function importFile(f){
  const st='#importStatus';setStatus(st,'Reading '+f.name+'...');
  let text='';
  try{text=await extractText(f);}catch(e){setStatus(st,'Could not read that file: '+(e.message||'unknown error'));return;}
  text=text.replace(/\r/g,'').trim();
  if(text.length<40){setStatus(st,'No readable text found. Scanned PDFs need OCR: upload a .docx or a text-based PDF instead.');return;}
  let r=null;
  if(AI){
    r=await askJSON(`Convert this resume text into structured JSON. Copy the person's own words faithfully. Do NOT invent or embellish anything; use empty strings for anything missing.
Rules: dates as "Month YYYY – Month YYYY" (or "Present"). Bullets are plain strings. Put school entries in "education" (most recent first), jobs in "experience", clubs/volunteering in "leadership", personal, academic and tech projects in "projects", seminars/courses in "trainings", licenses/eligibilities/certifications in "licenses". "skills" rows are {label, items} with comma-separated items. "objective" is a career objective or summary if present.
Reply with ONLY this JSON:
{"name":string,"address":string,"phone":string,"email":string,"linkedin":string,"website":string,"objective":string,"dob":string,"civil":string,"citizen":string,
"education":[{"org":string,"loc":string,"title":string,"dates":string,"bullets":[string]}],
"experience":[same shape],"projects":[same shape],"leadership":[same shape],"trainings":[same shape],"licenses":[same shape],
"skills":[{"label":string,"items":string}]}

RESUME TEXT:
${text.slice(0,40000)}`,st);
  }
  const sorted=r?null:smartParse(text);
  const data=r&&typeof r==='object'&&!Array.isArray(r)?coerceResume(r):sorted?coerceResume(sorted):basicParse(text);
  addVersion({id:uid(),name:'Imported - '+f.name.replace(/\.[^.]+$/,''),data:data});
  toast('Resume imported as a new version');
  setStatus('#importStatus',r?'Imported as a new version. Check every field, especially dates and bullets.':sorted?'Imported without AI. Sections were sorted by their headings, so check every entry, especially titles, dates and which line is the company.':'AI was unavailable and no section headings were found, so only your contact details were filled and the rest was copied into one Experience entry. Organize it by hand.');
}


/* cover letter: AI + PDF */
async function coverAI(){
  const st='#cStatus',j=D.job;
  if(!j.position.trim()||!j.company.trim()){setStatus(st,'Add the position and company first.');return;}
  const r=await askJSON(`Write the body paragraphs of a cover letter for this job seeker.

RULES (strict):
- Use ONLY facts in the resume below. Never invent employers, tools, numbers, certifications or results.
- 3 to 5 paragraphs, 220 to 330 words in total, first person, ${D.cover.tone==='warm'?'warm and enthusiastic but professional':'formal and professional'} tone.
- Paragraph 1 names the position and company${j.source.trim()?' and says the job was found through '+j.source.trim():''}. Include at least two measurable achievements from the resume, connect them to the main requirements in the job posting, and name the company when explaining why the candidate wants this job. End with a short call to action.
- Do not copy sentences from the posting. No salutation, no closing line, no signature, no placeholders, no markdown.

Reply with ONLY this JSON: {"paragraphs":[string]}

JOB: ${j.position} at ${j.company}
JOB POSTING:
${(j.desc||'(not provided)').slice(0,8000)}

CANDIDATE NOTES ON WHY THIS COMPANY: ${D.cover.why||'(none)'}

RESUME:
${toText(model(S)).slice(0,9000)}`,st);
  if(!r||!Array.isArray(r.paragraphs)||!r.paragraphs.length){if(r)setStatus(st,'The AI reply was empty. Try again.');return;}
  D.cover.aiText=r.paragraphs.map(x=>String(x).trim()).filter(Boolean).join('\n\n');
  saveDocs();renderCoverForm();refreshCover();
  setStatus('#cStatus','AI-written text is in use. Read it closely and edit anything that is not exactly true before you send it.');
}
$('#cForm').addEventListener('click',e=>{
  if(e.target.id==='cAi')coverAI();
  if(e.target.id==='cAiOff'){D.cover.aiText='';saveDocs();renderCoverForm();refreshCover();}
});
$('#cPdf').onclick=()=>pdfDownload('cover');
function coverPdf(L){
  const M=model(S),w=newPdf();w.center(nm(),14,'bold');if(M.contact.length)w.center(M.contact.join(' | '),10,'normal');
  if(L.date)w.para(L.date,{before:12});
  L.rec.forEach((t,i)=>w.para(t,{before:i===0?12:0}));
  w.para(L.sal,{before:12});L.paras.forEach(t=>w.para(t,{before:8}));w.para(L.close,{before:12});w.para(nm(),{before:24});
  return w.finish(nm()+' - Cover Letter');
}


/* ===== Tracker ===== */
const TK='resume-gen-tracker-v1';
const isoLocal=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const todayISO=()=>isoLocal(new Date());
const addDays=(iso,n)=>{const d=new Date(iso+'T00:00:00');d.setDate(d.getDate()+n);return isoLocal(d);};
const longDate=iso=>iso?new Date(iso+'T00:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}):'';
const STAT=['Wishlist','Applied','Assessment','Interview','Final interview','Offer','Rejected','Withdrawn'];
function tSample(){const t=todayISO();return[
  {id:uid(),company:'Sample Cyber Defense Corp.',role:'Junior Security Analyst',applied:addDays(t,-9),status:'Applied',follow:addDays(t,-2),notes:'Applied through the careers page',source:'Company careers page',location:'Makati City',setup:'Hybrid',benefits:'HMO, 13th month pay'},
  {id:uid(),company:'Sample Bank Inc.',role:'SOC Analyst (L1)',applied:addDays(t,-4),status:'Interview',follow:addDays(t,3),interview:addDays(t,2)+'T10:00',source:'JobStreet',notes:'Technical interview scheduled'},
  {id:uid(),company:'Sample IT Services',role:'IT Security Technician',applied:addDays(t,-1),status:'Applied',follow:addDays(t,6),notes:'',source:'LinkedIn'}];}
let T=null;try{T=JSON.parse(localStorage.getItem(TK)||'null');}catch(e){}
if(!Array.isArray(T))T=[];
const saveT=()=>{try{localStorage.setItem(TK,JSON.stringify(T));}catch(e){saveFail();}};
const OPEN_STAT=['Applied','Assessment','Interview','Final interview'];
const isDue=r=>OPEN_STAT.indexOf(r.status)>=0&&!!r.follow&&r.follow<=todayISO();
const SETUPS=['','On-site','Hybrid','Remote'];
/* Only web addresses become clickable. "example.com/job" is treated as https. */
const jobHref=v=>{v=String(v||'').trim();if(/^https?:\/\/\S+$/i.test(v))return v;return /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v)?'https://'+v:'';};
const linkHtml=r=>{const h=jobHref(r.jobUrl);return h?`<a class="btn" href="${esc(h)}" target="_blank" rel="noopener noreferrer">Open job link</a>`:'';};
const hasDetails=r=>['jobUrl','source','salary','benefits','resumeId','resumeName','location','setup','contact','contactInfo','posting'].some(k=>String(r[k]||'').trim());
/* The name is stored too, so it still shows if that version is later deleted. */
const resumeName=r=>{const v=V.list.find(x=>x.id===r.resumeId);return v?v.name:r.resumeName||'';};
function resumeOptions(r){
  const gone=resumeName(r)&&!V.list.some(v=>v.id===r.resumeId);
  const opt=(val,label,on)=>`<option value="${esc(val)}"${on?' selected':''}>${esc(label)}</option>`;
  return opt('','Not recorded',!r.resumeId&&!gone)+(gone?opt(r.resumeId||'gone',r.resumeName+' (not in your versions)',true):'')+V.list.map(v=>opt(v.id,v.name,v.id===r.resumeId)).join('');
}
/* Editing happens in a pop-up, so the list stays a clean table. */
let tEditId=null;
const tEditing=()=>T.find(x=>x.id===tEditId)||null;
/* The stage after this one, for the "Move to" button. Offers and closed applications have none. */
const nextStatus=r=>{const i=STAGES.indexOf(r.status);return i>=0&&i<STAGES.length-1?STAGES[i+1]:'';};
function advance(r){
  const next=nextStatus(r),today=todayISO();if(!next)return;
  r.status=next;
  if(next==='Applied'&&!r.applied)r.applied=today;
  if(next==='Applied'||!r.follow||r.follow<today)r.follow=addDays(today,7);
  if(next==='Offer')r.follow='';
  settleStage(r);saveT();renderOffers();
}
function editHtml(r){
  const inp=(label,key,cls,type)=>`<label class="f${cls?' '+cls:''}"><span>${label}</span><input${type?' type="'+type+'"':''} data-t="${key}" value="${esc(r[key])}" autocomplete="off"></label>`;
  return `<div class="t-grid">
    ${inp('Company','company')}${inp('Role','role')}
    <label class="f"><span>Status</span><select data-t="status" data-status="${esc(r.status)}">${STAT.map(x=>`<option${x===r.status?' selected':''}>${x}</option>`).join('')}</select></label>
    ${inp('Applied','applied','','date')}${inp('Follow up','follow',showsInterview(r)?'':'full','date')}
    ${showsInterview(r)?inp('Interview date and time','interview','','datetime-local'):''}
    ${inp('Notes','notes','full')}
    <h3 class="full">Details</h3>
    ${inp('Job link','jobUrl','full')}<div class="full t-link">${linkHtml(r)}</div>
    ${inp('Where you found the job','source')}${inp('Salary or range','salary')}${inp('Location','location')}
    <label class="f"><span>Work setup</span><select data-t="setup">${SETUPS.map(x=>`<option value="${x}"${x===(r.setup||'')?' selected':''}>${x||'Not set'}</option>`).join('')}</select></label>
    ${inp('Contact person','contact')}${inp('Contact email or phone','contactInfo')}
    ${inp('Benefits','benefits','full')}
    <label class="f full"><span>Resume version sent</span><select data-t="resumeId">${resumeOptions(r)}</select></label>
    ${STAGES.indexOf(r.status)<0?`<label class="f full"><span>Furthest stage reached (used in stats; correct it if needed)</span><select data-t="reached">${STAGES.map((x,i)=>`<option value="${i}"${i===furthest(r)?' selected':''}>${i?x:'Not sent'}</option>`).join('')}</select></label>`:''}
    <label class="f full"><span>Job posting (paste it here, since postings get taken down)</span><textarea data-t="posting" rows="6">${esc(r.posting)}</textarea></label>
  </div>
  <div class="t-foot"><button data-ta="mail"${isDue(r)?'':' class="full"'}>Follow-up email</button>${isDue(r)?'<button data-ta="done" title="Set the next follow-up one week from today">Followed up</button>':''}<button data-ta="del" class="del full">Delete</button></div>`;
}
/* Search and status filter. Not saved: the full list shows again after a reload. */
let tFilter='all',tQuery='';
const matches=r=>(tFilter==='all'||(tFilter==='due'?isDue(r):r.status===tFilter))&&
  (!tQuery||[r.company,r.role,r.notes,r.source,r.location,r.contact,resumeName(r)].join(' ').toLowerCase().indexOf(tQuery)>=0);
function resetFilters(){tFilter='all';tQuery='';$('#tSearch').value='';}
/* Interviews from today onward for applications that are still open, soonest first. */
const upcoming=()=>T.filter(r=>r.interview&&r.interview.slice(0,10)>=todayISO()&&['Rejected','Withdrawn'].indexOf(r.status)<0).sort((a,b)=>a.interview.localeCompare(b.interview));
const whenText=v=>new Date(v).toLocaleString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
const showsInterview=r=>/interview/i.test(r.status)||!!r.interview;
/* Stats. Each application keeps the furthest stage it reached, so a rejection after an interview still counts as an interview. */
const STAGES=['Wishlist','Applied','Assessment','Interview','Final interview','Offer'];
/* Status changes waiting to settle. Arrow keys on a dropdown pass through other stages, which must not be remembered. */
const tPending={};
function furthest(r){
  const now=STAGES.indexOf(r.status);
  const base=now>=0?now:r.reached!=null?Number(r.reached):r.applied?1:0;
  return Math.max(base,r.interview?3:0);
}
function keepStages(){
  let changed=false;
  T.forEach(r=>{const now=STAGES.indexOf(r.status);if(now>=0&&!tPending[r.id]&&r.reached!==now){r.reached=now;changed=true;}});
  if(changed)saveT();
}
function settleStage(r){
  clearTimeout(tPending[r.id]);delete tPending[r.id];
  if(STAGES.indexOf(r.status)>=0)tPending[r.id]=setTimeout(()=>{delete tPending[r.id];keepStages();},1500);
}
function tStats(list){
  const make=name=>({name:name,sent:0,moved:0,interview:0,offer:0});
  const all=make('All'),by={};
  list.forEach(r=>{
    const n=furthest(r);if(n<1)return;
    const name=String(r.source||'').trim(),key=name.toLowerCase();
    const g=by[key]||(by[key]=make(name||'Not recorded'));
    [all,g].forEach(x=>{x.sent++;if(n>=2)x.moved++;if(n>=3)x.interview++;if(n>=5)x.offer++;});
  });
  return{all:all,sources:Object.values(by).sort((a,b)=>b.sent-a.sent||a.name.localeCompare(b.name))};
}
function renderStats(){
  const s=tStats(T),cell=(n,of)=>`<td>${n} <small>(${Math.round(n/of*100)}%)</small></td>`;
  const row=x=>`<tr><th scope="row">${esc(x.name)}</th><td>${x.sent}</td>${cell(x.moved,x.sent)}${cell(x.interview,x.sent)}${cell(x.offer,x.sent)}</tr>`;
  $('#tStats').innerHTML=s.all.sent?`<div class="stats-wrap"><table class="stats"><thead><tr><th scope="col">Source</th><th scope="col">Sent</th><th scope="col">Moved forward</th><th scope="col">Interview</th><th scope="col">Offer</th></tr></thead><tbody>${s.sources.map(row).join('')}</tbody><tfoot>${row(s.all)}</tfoot></table></div><p class="hint" style="margin:8px 0 0">Counts every application you sent, whatever the filter. "Moved forward" means it reached Assessment or later. Add "Where you found the job" when you edit an application to compare sources. With only a few applications, treat percentages as a rough guide.</p>`:'<p class="hint" style="margin:0">Stats appear once you have sent an application.</p>';
}
/* Offers side by side: one column for each application whose status is Offer. */
function renderOffers(){
  const list=T.filter(r=>r.status==='Offer');
  $('#tOffersBtn').textContent='Compare offers'+(list.length?' ('+list.length+')':'');
  const lines=[['Role',r=>r.role],['Salary',r=>r.salary],['Benefits',r=>r.benefits],['Location',r=>r.location],['Work setup',r=>r.setup],['Resume sent',resumeName],['Notes',r=>r.notes]];
  $('#tOffers').innerHTML=list.length?`<div class="offers-wrap"><table class="offers" style="--offer-min:${list.length*160}px"><thead><tr><td></td>${list.map(r=>`<th scope="col">${esc(r.company||'[company]')}</th>`).join('')}</tr></thead><tbody>${lines.map(l=>`<tr><th scope="row">${l[0]}</th>${list.map(r=>{const v=String(l[1](r)||'').trim();return v?`<td>${esc(v)}</td>`:'<td class="none">Not recorded</td>';}).join('')}</tr>`).join('')}</tbody></table></div><p class="hint">${list.length<2?'Mark another application as Offer to compare them. ':''}Fill in salary, benefits, location and work setup when you edit an application.</p>`:'<p class="hint">Offers appear here when you set an application\'s status to Offer.</p>';
}
function renderSummary(){
  keepStages();renderStats();renderOffers();
  /* A friendly line at the top of the page. */
  const hello=$('#tHello');
  if(hello){const h=new Date().getHours(),n=T.filter(isDue).length;hello.textContent=(h<12?'Good morning':h<18?'Good afternoon':'Good evening')+'. '+(n?n+(n>1?' follow-ups are':' follow-up is')+' waiting for you.':T.length?'Nothing is due today.':'Add your first application when you are ready.')+(T.length?' Click a row to edit it.':'');}
  const counts={};STAT.forEach(x=>{counts[x]=0;});T.forEach(r=>{counts[r.status]=(counts[r.status]||0)+1;});
  const due=T.filter(isDue).length;
  /* Only stages that have applications get a button, so the row stays short. */
  const chip=(key,label,n,cls)=>`<button type="button" class="badge ${cls||''}" data-tf="${key}" aria-pressed="${tFilter===key}">${label} ${n}</button>`;
  const items=[chip('all','All',T.length)].concat(STAT.filter(x=>counts[x]||tFilter===x).map(x=>chip(x,x,counts[x])),due||tFilter==='due'?[chip('due','Follow-ups due',due,'due')]:[]);
  $('#tSummary').innerHTML=T.length?`<div class="chips" role="group" aria-label="Filter by status">${items.join('')}</div>`:'';
}
const shortDate=iso=>{if(!iso)return'';const d=new Date(iso+'T00:00:00');return d.toLocaleDateString('en-US',d.getFullYear()===new Date().getFullYear()?{month:'short',day:'numeric'}:{month:'short',day:'numeric',year:'numeric'});};
/* The one thing to do next for each application. */
function nextStep(r){
  if(['Rejected','Withdrawn'].indexOf(r.status)>=0)return{t:'Closed'};
  if(isDue(r))return{t:'Follow up now',due:true};
  if(r.status==='Offer')return{t:r.salary||'Decide on the offer'};
  if(r.status==='Wishlist')return{t:'Apply when ready'};
  if(r.interview&&r.interview.slice(0,10)>=todayISO())return{t:'Interview '+new Date(r.interview).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})};
  if(r.follow)return{t:'Follow up '+shortDate(r.follow)};
  return{t:'No next step'};
}
/* A short line of extra details under the role: where, how and how much. */
const metaLine=r=>[r.location,r.setup,r.status==='Offer'?'':r.salary,r.source?'via '+r.source:''].map(x=>String(x||'').trim()).filter(Boolean).join(' · ');
function renderTracker(){
  renderSummary();
  const list=T.filter(matches);
  $('#tTable').innerHTML=list.length?`<div class="sheet"><div class="arow th" aria-hidden="true"><span></span><span>Company and role</span><span>Status</span><span class="ad">Applied</span><span>Next step</span><span></span></div>${list.map(r=>{const n=nextStep(r);return`<div class="arow${isDue(r)?' due':''}" data-id="${r.id}"><span class="av" data-status="${esc(r.status)}" aria-hidden="true">${esc((r.company||"?").trim().charAt(0).toUpperCase()||"?")}</span><div class="a-name"><button type="button" class="a-open" aria-label="Edit ${esc(r.company||'application')}"><span class="a-co">${esc(r.company||'[company]')}</span><span class="a-ro">${esc(r.role||'[role]')}</span>${metaLine(r)?`<span class="a-meta">${esc(metaLine(r))}</span>`:''}</button></div><span class="stag" data-status="${esc(r.status)}">${esc(r.status)}</span><span class="ad">${r.applied?esc(shortDate(r.applied)):'Not yet'}</span><div class="nx"><div class="nx-t${n.due?' due':''}">${esc(n.t)}</div>${r.notes?`<div class="nx-n" title="${esc(r.notes)}">${esc(r.notes)}</div>`:''}</div>${nextStatus(r)?`<button type="button" class="mv nxt" data-status="${nextStatus(r)}" data-mv="${r.id}" title="Move to ${nextStatus(r)}" aria-label="Move ${esc(r.company||'this application')} to ${nextStatus(r)}">${nextStatus(r)} &rarr;</button>`:'<span></span>'}</div>`;}).join('')}</div>`:T.length?'<p class="hint">No applications match this search or filter.</p>':'<div class="empty"><svg viewBox="0 0 200 144" aria-hidden="true" focusable="false"><ellipse class="e-blob" cx="100" cy="74" rx="94" ry="66"/><rect class="e-card" x="40" y="22" width="124" height="28" rx="8"/><circle cx="56" cy="36" r="5" fill="#9cc9f5"/><rect class="e-line" x="69" y="30" width="62" height="4" rx="2"/><rect class="e-line" x="69" y="39" width="40" height="3" rx="1.5"/><rect class="e-card" x="40" y="58" width="124" height="28" rx="8"/><circle cx="56" cy="72" r="5" fill="#ffd966"/><rect class="e-line" x="69" y="66" width="50" height="4" rx="2"/><rect class="e-line" x="69" y="75" width="56" height="3" rx="1.5"/><rect class="e-card" x="40" y="94" width="124" height="28" rx="8"/><circle cx="56" cy="108" r="5" fill="#9be27a"/><rect class="e-line" x="69" y="102" width="70" height="4" rx="2"/><rect class="e-line" x="69" y="111" width="34" height="3" rx="1.5"/><circle class="e-plus" cx="164" cy="112" r="17"/><path class="e-sign" d="M156 112h16M164 104v16"/></svg><h3>No applications yet</h3><p>Add your first application to follow its stage, interviews and follow-ups.</p><div class="toolbar"><button class="pri" data-te="add">+ Add application</button><button data-te="sample">Load sample</button></div></div>';
}
$('#tTable').addEventListener('click',e=>{
  const b=e.target.closest('[data-te]');if(b){$(b.dataset.te==='add'?'#tAdd':'#tSample').click();return;}
  const mv=e.target.closest('[data-mv]');
  if(mv){
    const r=T.find(x=>x.id===mv.dataset.mv);if(!r)return;
    /* A quick double click should move an application one stage, not two. */
    if(Date.now()-lastMove<450)return;lastMove=Date.now();
    advance(r);renderTracker();toast((r.company||'Application')+' moved to '+r.status);burst(r.id,r.status==='Offer');
    const n=$('#tTable [data-mv="'+r.id+'"]')||$('#tTable [data-id="'+r.id+'"] .a-open');if(n)n.focus();
    return;
  }
  const row=e.target.closest('.arow[data-id]');if(row)openEdit(row.dataset.id,'#tTable [data-id="'+row.dataset.id+'"] .a-open');
});
let lastMove=0;
$('#tSearch').addEventListener('input',e=>{tQuery=e.target.value.trim().toLowerCase();renderTracker();});
$('#tSummary').addEventListener('click',e=>{const b=e.target.closest('[data-tf]');if(!b)return;tFilter=b.dataset.tf;renderTracker();const n=$('#tSummary [data-tf="'+tFilter+'"]');if(n)n.focus();});
/* A small burst of confetti when an application moves forward (bigger for an offer). It is hidden for people who prefer less motion. */
function burst(id,big){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const row=$('#tTable [data-id="'+id+'"]');if(!row)return;
  const box=row.getBoundingClientRect(),cols=['#c8553d','#e9b44c','#8fb98b','#f2a488','#9cc9f5'];
  for(let i=0;i<(big?28:14);i++){
    const d=document.createElement('span');d.className='conf';
    d.style.cssText='left:'+Math.max(box.width-110,10)+'px;top:'+box.height/2+'px;background:'+cols[i%cols.length]+';--x:'+Math.round(Math.random()*260-130)+'px;--y:'+Math.round(Math.random()*-130-10)+'px;--r:'+Math.round(Math.random()*360)+'deg';
    row.appendChild(d);setTimeout(()=>d.remove(),1000);
  }
}
function drawEdit(r,focus){
  $('#tEdit').innerHTML=editHtml(r);
  const n=focus&&$('#tEdit [data-t="'+focus+'"]');if(n)n.focus();
}
function openEdit(id,back){
  tEditId=id;const r=tEditing();if(!r)return;
  drawEdit(r);openDialog('#tEditDlg',back);
  if(!r.company&&!r.role)$('#tEdit [data-t="company"]').focus();
}
$('#tEdit').addEventListener('input',e=>{
  const f=e.target.dataset&&e.target.dataset.t,r=f&&tEditing();if(!r)return;
  r[f]=e.target.value;saveT();
  if(f==='jobUrl')$('#tEdit .t-link').innerHTML=linkHtml(r);
});
$('#tEdit').addEventListener('change',e=>{
  const f=e.target.dataset&&e.target.dataset.t,r=f&&tEditing();if(!r)return;
  r[f]=e.target.value;if(f==='applied'&&e.target.value&&!r.follow)r.follow=addDays(e.target.value,7);
  if(f==='resumeId'){const v=V.list.find(x=>x.id===r.resumeId);if(v)r.resumeName=v.name;else if(!r.resumeId)r.resumeName='';}
  saveT();renderOffers();
  /* Date fields fire "change" while a date is still being typed, so only the dropdown redraws the form. */
  if(f==='status'){settleStage(r);drawEdit(r,'status');}
  else if(f==='applied'){const n=$('#tEdit [data-t="follow"]');if(n&&n!==document.activeElement)n.value=r.follow||'';}
  else if(f==='source')renderStats();
});
$('#tEdit').addEventListener('click',e=>{
  const b=e.target.closest('[data-ta]'),r=b&&tEditing();if(!r)return;
  if(b.dataset.ta==='del'){
    askConfirm('Delete this application?',(r.company||'This row')+(r.role?' ('+r.role+')':'')+' will be removed.','Delete').then(ok=>{if(ok){T=T.filter(x=>x!==r);saveT();closeDialog();}});
  }else if(b.dataset.ta==='done'){
    r.follow=addDays(todayISO(),7);saveT();drawEdit(r);$('#tEditDlg [data-close]').focus();toast('Next follow-up: '+longDate(r.follow));
  }else if(b.dataset.ta==='mail'){
    D.job.company=r.company;D.job.position=r.role;D.email.type='followup';D.email.date=longDate(r.applied);saveDocs();closeDialog();showTab('email');
  }
});
$('#tAdd').onclick=()=>{resetFilters();const r={id:uid(),company:'',role:'',applied:todayISO(),status:'Applied',follow:addDays(todayISO(),7),notes:''};T.unshift(r);saveT();renderTracker();openEdit(r.id,'#tAdd');};
$('#tFromJob').onclick=()=>{
  if(!D.job.company.trim()&&!D.job.position.trim()){toast('Fill in the Job target on the Cover letter or Email tab first.');return;}
  resetFilters();T.unshift({id:uid(),company:D.job.company,role:D.job.position,applied:todayISO(),status:'Applied',follow:addDays(todayISO(),7),notes:'',source:D.job.source||'',posting:D.job.desc||'',resumeId:activeV().id,resumeName:activeV().name});saveT();renderTracker();toast('Added');
};
$('#tSort').onclick=()=>{T.sort((a,b)=>(a.follow||'9999').localeCompare(b.follow||'9999'));saveT();renderTracker();};
$('#tSample').onclick=async()=>{
  if(T.length&&!await askConfirm('Replace your applications with the sample?',T.length+' tracked application'+(T.length>1?'s':'')+' will be removed and replaced with fictional ones.','Replace'))return;
  resetFilters();T=tSample();saveT();renderTracker();toast('Sample loaded');
};
let tClearArm=0;
$('#tClear').onclick=async()=>{if(!T.length)return;if(await askConfirm('Delete all applications?',T.length+' tracked application'+(T.length>1?'s':'')+' will be removed. This cannot be undone.','Delete all')){T=[];saveT();renderTracker();}};
/* Calendar file (.ics) with open follow-ups and upcoming interviews. Times are "floating": the calendar shows them in the device's own time zone. */
const icsText=v=>String(v==null?'':v).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r\n|\r|\n/g,'\\n');
/* The format limits lines to 75 bytes. Longer ones continue on the next line after a space. */
function icsFold(line){
  const enc=new TextEncoder();let out='',len=0;
  for(const ch of line){const n=enc.encode(ch).length;if(len+n>75){out+='\r\n ';len=1;}out+=ch;len+=n;}
  return out;
}
function calendarEvents(){
  const today=todayISO(),ymd=v=>v.replace(/[-:]/g,'');
  const name=r=>(r.company||'[company]')+(r.role?' ('+r.role+')':'');
  const about=r=>[['Status',r.status],['Contact',[r.contact,r.contactInfo].filter(Boolean).join(', ')],['Job link',r.jobUrl],['Notes',r.notes]].filter(x=>x[1]).map(x=>x[0]+': '+x[1]).join('\n');
  const alarm=(trigger,text)=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsText(text),'TRIGGER:'+trigger,'END:VALARM'];
  const out=[];
  T.filter(r=>r.follow&&OPEN_STAT.indexOf(r.status)>=0).forEach(r=>{
    /* An overdue follow-up goes on today, where it will still be seen. */
    const day=r.follow<today?today:r.follow,title='Follow up: '+name(r);
    out.push({uid:r.id+'-follow',lines:['SUMMARY:'+icsText(title),'DTSTART;VALUE=DATE:'+ymd(day),'DTEND;VALUE=DATE:'+ymd(addDays(day,1)),'DESCRIPTION:'+icsText(about(r))].concat(alarm('PT9H',title))});
  });
  upcoming().forEach(r=>{
    const title='Interview: '+name(r),start=ymd(r.interview.slice(0,16))+'00';
    out.push({uid:r.id+'-interview',lines:['SUMMARY:'+icsText(title),'DTSTART:'+start,'DURATION:PT1H','DESCRIPTION:'+icsText(about(r))].concat(r.location?['LOCATION:'+icsText(r.location)]:[],alarm('-P1D',title),alarm('-PT1H',title))});
  });
  return out;
}
function calendarFile(events){
  const stamp=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Job Application Toolkit//Tracker//EN','CALSCALE:GREGORIAN'];
  events.forEach(ev=>{L.push('BEGIN:VEVENT','UID:'+ev.uid+'@job-application-toolkit','DTSTAMP:'+stamp,...ev.lines,'END:VEVENT');});
  L.push('END:VCALENDAR');
  return L.map(icsFold).join('\r\n')+'\r\n';
}
$('#tIcs').onclick=()=>{
  const ev=calendarEvents();
  if(!ev.length){toast('No follow-ups or upcoming interviews to add.');return;}
  saveFile('job_reminders.ics',calendarFile(ev));
};
$('#tCsv').onclick=()=>{
  /* A leading =, +, - or @ gets an apostrophe so spreadsheets show it as text instead of running it as a formula. */
  const q=v=>'"'+String(v==null?'':v).replace(/^(?=[=+\-@\t\r])/,"'").replace(/"/g,'""')+'"';
  const cols=[['Company','company'],['Role','role'],['Applied','applied'],['Status','status'],['Follow up','follow'],['Notes','notes'],['Interview','interview'],['Job link','jobUrl'],['Source','source'],['Salary','salary'],['Benefits','benefits'],['Location','location'],['Work setup','setup'],['Contact','contact'],['Contact info','contactInfo'],['Job posting','posting'],['Furthest stage','stage'],['Resume version','resume']];
  const rows=[cols.map(c=>c[0])].concat(T.map(r=>cols.map(c=>c[1]==='stage'?STAGES[furthest(r)]:c[1]==='resume'?resumeName(r):r[c[1]])));
  saveFile('job_applications.csv',rows.map(r=>r.map(q).join(',')).join('\r\n')+'\r\n');
};

/* Insights pop-ups: close with the button, Esc or a click outside. */
let tDlg=null,tBack=null;
function closeDialog(){
  if(!tDlg)return;
  const edit=tDlg.id==='tEditDlg';tDlg.hidden=true;tDlg=null;
  if(edit){tEditId=null;renderTracker();}
  const n=tBack&&$(tBack);if(n)n.focus();
}
function openDialog(sel,back){closeMenus();tDlg=$(sel);tBack=back;tDlg.hidden=false;tDlg.querySelector('[data-close]').focus();}
$('#tStatsBtn').onclick=()=>openDialog('#tStatsDlg','#tInsightsBtn');
$('#tOffersBtn').onclick=()=>openDialog('#tOffersDlg','#tInsightsBtn');
$('#bChecks').onclick=()=>openDialog('#rChecksDlg','#bChecks');
$('#bCChecks').onclick=()=>openDialog('#cChecksDlg','#bCChecks');
$('#bEChecks').onclick=()=>openDialog('#eChecksDlg','#bEChecks');
/* A click that starts inside a pop-up (such as selecting text) and ends outside it does not close it. */
let tDown=null;
document.addEventListener('pointerdown',e=>{tDown=e.target;},true);
['#tStatsDlg','#tOffersDlg','#tEditDlg','#rChecksDlg','#cChecksDlg','#eChecksDlg'].forEach(sel=>$(sel).addEventListener('click',e=>{if((e.target===e.currentTarget&&tDown===e.target)||e.target.closest('[data-close]'))closeDialog();}));
document.addEventListener('keydown',e=>{
  if(!tDlg||document.querySelector('[role="alertdialog"]'))return;
  if(e.key==='Escape')closeDialog();
  /* Tab stays inside the pop-up. */
  else if(e.key==='Tab'){
    const list=[...tDlg.querySelectorAll('button,summary,a[href],input,select,textarea')].filter(x=>x.offsetParent&&!x.disabled),a=document.activeElement,out=!tDlg.contains(a);
    if(!list.length)return;
    if(e.shiftKey&&(out||a===list[0])){e.preventDefault();list[list.length-1].focus();}
    else if(!e.shiftKey&&(out||a===list[list.length-1])){e.preventDefault();list[0].focus();}
  }
});
window.addEventListener('hashchange',closeDialog);

/* CSV import: adds applications from a downloaded list or a spreadsheet. Existing ones are never changed. */
function parseCsv(text){
  const s=String(text).replace(/^﻿/,'');
  const head=s.split(/\r?\n/)[0],count=c=>head.split(c).length;
  const sep=[',',';','\t'].sort((a,b)=>count(b)-count(a))[0];
  const rows=[];let row=[],cell='',quoted=false;
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(quoted){if(c!=='"')cell+=c;else if(s[i+1]==='"'){cell+='"';i++;}else quoted=false;}
    else if(c==='"'&&!cell)quoted=true;
    else if(c===sep){row.push(cell);cell='';}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell='';}
    else cell+=c;
  }
  if(cell||row.length){row.push(cell);rows.push(row);}
  return rows.filter(r=>r.some(x=>x.trim()));
}
const CSV_NAMES={company:['company','employer','companyname'],role:['role','position','jobtitle','title'],applied:['applied','dateapplied','applicationdate'],status:['status'],follow:['followup','followupdate'],notes:['notes','note','remarks'],interview:['interview','interviewdate'],jobUrl:['joblink','link','url'],source:['source','wherefound'],salary:['salary','salaryorrange'],benefits:['benefits'],location:['location'],setup:['worksetup','setup'],contact:['contact','contactperson'],contactInfo:['contactinfo','contactemailorphone'],posting:['jobposting','jobdescription'],stage:['furtheststage'],resume:['resumeversion']};
/* Accepts 2026-11-27 or 11/27/2026 (month first). Returns '' for anything else, including impossible dates. */
function csvDate(v){
  let m=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(v),y,mo,d;
  if(m){y=+m[1];mo=+m[2];d=+m[3];}
  else{m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v);if(!m)return'';mo=+m[1];d=+m[2];y=+m[3];}
  const x=new Date(y,mo-1,d);
  return x.getFullYear()===y&&x.getMonth()===mo-1&&x.getDate()===d?isoLocal(x):'';
}
function csvDateTime(v){
  const m=/^(\S+?)(?:T|\s+)(\d{1,2}):(\d{2})(?::\d{2})?\s*([AaPp][Mm])?$/.exec(v);if(!m)return'';
  const day=csvDate(m[1]);let h=+m[2];
  if(m[4]){if(h<1||h>12)return'';h=h%12+(/p/i.test(m[4])?12:0);}
  return day&&h<24&&+m[3]<60?day+'T'+String(h).padStart(2,'0')+':'+m[3]:'';
}
function csvApplications(text){
  const rows=parseCsv(text);if(rows.length<2)return null;
  const key=h=>h.toLowerCase().replace(/[^a-z]/g,'');
  const at={};rows[0].forEach((h,i)=>{const f=Object.keys(CSV_NAMES).find(k=>CSV_NAMES[k].indexOf(key(h))>=0);if(f&&!(f in at))at[f]=i;});
  if(!('company' in at)&&!('role' in at))return null;
  const find=(list,v)=>list.find(x=>x&&x.toLowerCase()===v.toLowerCase());
  return rows.slice(1).map(cells=>{
    /* Removes the apostrophe the download adds in front of formula-like text. */
    const get=f=>f in at?String(cells[at[f]]||'').trim().replace(/^'(?=[=+\-@\t\r])/,''):'';
    const r={id:uid()},odd=[];
    ['company','role','notes','jobUrl','source','salary','benefits','location','contact','contactInfo','posting'].forEach(f=>{r[f]=get(f);});
    const read=(f,label,convert)=>{const v=get(f),out=v?convert(v):'';if(v&&!out)odd.push(label+' in file: '+v);return out||'';};
    r.applied=read('applied','Applied date',csvDate);r.follow=read('follow','Follow-up date',csvDate);r.interview=read('interview','Interview',csvDateTime);
    r.setup=read('setup','Work setup',v=>find(SETUPS,v));
    r.status=read('status','Status',v=>find(STAT,v))||(r.applied||get('status')?'Applied':'Wishlist');
    const stage=find(STAGES,get('stage'));if(stage&&STAGES.indexOf(r.status)<0)r.reached=STAGES.indexOf(stage);
    const name=get('resume');if(name){const v=V.list.find(x=>x.name===name);r.resumeName=name;if(v)r.resumeId=v.id;}
    if(odd.length)r.notes=[r.notes].concat(odd).filter(Boolean).join(' | ');
    return r;
  }).filter(r=>r.company||r.role);
}
const sameKey=r=>[r.company,r.role,r.applied].map(x=>String(x||'').trim().toLowerCase()).join('|');
async function importCsv(file){
  if(file.size>5e6){toast('That file is too large (over 5 MB).');return;}
  let list=null;try{list=csvApplications(await file.text());}catch(e){}
  if(!list||!list.length){toast('No applications found. The first row needs a Company or Role column.');return;}
  const seen=new Set(T.map(sameKey)),add=list.filter(r=>{const k=sameKey(r);if(seen.has(k))return false;seen.add(k);return true;});
  const skipped=list.length-add.length;
  if(!add.length){toast('Nothing to import: every application in the file is already listed.');return;}
  const ok=await askConfirm('Import '+add.length+' application'+(add.length>1?'s':'')+'?','They are added to your list; nothing is replaced.'+(skipped?' '+skipped+' duplicate'+(skipped>1?'s':'')+' (same company, role and applied date) will be skipped.':''),'Import',true);
  if(!ok)return;
  const next=add.concat(T);
  try{localStorage.setItem(TK,JSON.stringify(next));}catch(e){toast('Could not save. Browser storage may be full or blocked.');return;}
  T=next;resetFilters();renderTracker();toast('Imported '+add.length);
}
$('#tImport').onclick=()=>$('#fCsv').click();
$('#fCsv').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)importCsv(f);});

/* ===== Interview prep ===== */
const IK='resume-gen-interview-v1';
let I=null;try{I=JSON.parse(localStorage.getItem(IK)||'null');}catch(e){}
I=Object.assign({star:{},ai:[]},I||{});
const saveI=()=>{try{localStorage.setItem(IK,JSON.stringify(I));}catch(e){saveFail();}};
const hashStr=t=>{let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return 'b'+(h>>>0).toString(36);};
const BASE_Q=[
 {c:'Opener',q:'Tell me about yourself.',t:'Use a 60 to 90 second arc: your present role or studies, two relevant achievements, and why this job. Do not recite your resume.'},
 {c:'Motivation',q:'Why do you want to work here, and why this role?',t:'Name something specific about the company (its product, clients or mission), then connect it to your skills.'},
 {c:'Fit',q:'Why should we hire you?',t:'Pick your two strongest matches to the posting and back each with a result and a number.'},
 {c:'Strengths',q:'What are your greatest strengths?',t:'Choose strengths the job needs and give one short example for each.'},
 {c:'Weakness',q:'What is a weakness you are working on?',t:'Name a real, non-critical weakness and the concrete steps you are taking to improve it.'},
 {c:'Behavioral',q:'Tell me about a time you handled a tight deadline or a heavy workload.',t:'Use STAR: situation, task, action, result. Quantify the result.'},
 {c:'Behavioral',q:'Describe a time you made a mistake. What did you do?',t:'Own it, explain the fix, and say what you changed so it would not happen again.'},
 {c:'Behavioral',q:'Tell me about a time you disagreed with a teammate or supervisor.',t:'Show respect and problem solving. Focus on the outcome for the team.'},
 {c:'Behavioral',q:'Give an example of when you learned something new quickly.',t:'Pick something recent and relevant to the role, such as a tool or a certification.'},
 {c:'Future',q:'Where do you see yourself in five years?',t:'Show ambition that fits the role, such as growing into senior responsibilities here.'},
 {c:'Closing',q:'Do you have any questions for us?',t:'Ask about the team, how success is measured in the first 90 days, and training or growth.'}];
const PH_Q=[
 {c:'Philippines',q:'What is your expected salary?',t:'Research the market range first. Give a range in PHP per month and say it is open to discussion based on the full package.'},
 {c:'Philippines',q:'Are you open to shifting schedules, onsite or hybrid work?',t:'Be honest about your limits. If you are flexible, say so, and mention any commute or schedule constraints early.'},
 {c:'Philippines',q:'When can you start?',t:'State your notice period (often 30 days for employees; check your contract) or say "immediately" if you are free.'}];
const SEC_Q=[
 {c:'Technical',q:'Walk me through how you would triage a suspected phishing email.',t:'Preserve the message, check headers and links safely, search for other recipients, block indicators, reset affected credentials, document and escalate.'},
 {c:'Technical',q:'What is the difference between an IDS and an IPS?',t:'An IDS detects and alerts; an IPS sits inline and can block. Mention tuning and false positives.'},
 {c:'Technical',q:'Explain the CIA triad and give an example of each part.',t:'Confidentiality, integrity, availability. Use a real example for each, such as encryption, hashing and backups.'},
 {c:'Technical',q:'How do you prioritize several alerts at once?',t:'Severity, asset criticality, threat intelligence and SLA. Escalate quickly and document your reasoning.'},
 {c:'Technical',q:'What happens when you type a URL into a browser?',t:'DNS lookup, TCP handshake, TLS, HTTP request and response. Mention where attackers interfere, such as DNS poisoning or man-in-the-middle.'},
 {c:'Technical',q:'What is MITRE ATT&CK and how have you used it?',t:'A knowledge base of attacker tactics and techniques. Give an example of mapping an alert or detection to a technique.'},
 {c:'Technical',q:'What is the difference between a vulnerability, a threat and a risk?',t:'Weakness, something that can exploit it, and the likelihood and impact of that happening.'},
 {c:'Technical',q:'You find malware on a workstation. What do you do?',t:'Follow the incident response phases: isolate, preserve evidence, scope, eradicate, recover, then lessons learned.'}];
function allQuestions(){
  const ctx=((D.job.position||'')+' '+(D.job.desc||'')).toLowerCase();let q=BASE_Q.slice();
  if(S.preset==='ph')q=q.concat(PH_Q);
  if(/secur|\bsoc\b|cyber|infosec|incident|siem|network/.test(ctx))q=q.concat(SEC_Q);
  return q;
}
function renderInterviewForm(){$('#iForm').innerHTML=jobSummary();}
const aiCoach=()=>`<section class="card${I.ai.length?'':' ai-only'}" data-pane="questions"><h2>AI interview coach</h2><p class="hint">Claude reads your active resume and the job posting, then writes likely questions with STAR answer drafts built only from facts in your resume. Missing details are marked [add detail]. You still need to practice them out loud.</p>
    <div class="toolbar"><button id="iAi" class="pri ai-only">Generate tailored questions</button>${I.ai.length?'<button id="iAiClear">Clear AI questions</button>':''}</div><div class="status" id="iStatus"></div></section>`;
$('#paneInterview').addEventListener('click',e=>{if(e.target.id==='iAi')interviewAI();if(e.target.id==='iAiClear'){I.ai=[];saveI();renderInterview();}});
let pcur=null,ptimer=null,pleft=120;
const mmss=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
function stopPractice(){if(ptimer){clearInterval(ptimer);ptimer=null;}}
function drawPractice(){
  const el=$('#iPractice');if(!el)return;
  el.innerHTML=(pcur?`<div class="qcard"><div class="cat">${esc(pcur.c)}</div><div class="big">${esc(pcur.q)}</div><div class="tip" id="iTipBox" hidden>${esc(pcur.t||'')}</div></div>
    <div class="toolbar"><button id="iRand">Another question</button><button id="iTip">Show tip</button><button id="iStart">${ptimer?'Pause':'Start timer'}</button><button id="iReset">Reset</button><span class="timer" id="iTime">${mmss(pleft)}</span></div>`
    :`<p class="hint">Answer out loud against a two-minute timer, the way a real interview feels.</p><button id="iRand" class="pri">Random question</button>`);
}
function pool(){return allQuestions().concat(I.ai.map(a=>({c:a.category||'AI',q:a.question,t:a.why})));}
function interviewAI(){
  return (async()=>{
    if(!D.job.position.trim()){setStatus('#iStatus','Add the position in the Job target first.');return;}
    const r=await askJSON(`You are an interview coach. Prepare this candidate for this job interview using ONLY facts in the resume. Never invent employers, tools, numbers or results; where a STAR detail is missing, write "[add detail]".

Return ONLY this JSON:
{"questions":[{"category":string,"question":string,"why":string,"star":{"situation":string,"task":string,"action":string,"result":string}}]}
Write 8 questions: about 5 behavioral questions whose STAR drafts come from different resume entries, and 3 role-specific questions. "why" is one sentence on what the interviewer is testing. Each STAR field is under 40 words, first person, plain text. For role-specific technical questions, put a short outline of a strong answer in "action" and leave the other STAR fields empty.

JOB: ${D.job.position} at ${D.job.company||'(company not given)'}
JOB POSTING:
${(D.job.desc||'(not provided)').slice(0,8000)}

RESUME:
${toText(model(S)).slice(0,9000)}`,'#iStatus');
    if(!r||!Array.isArray(r.questions)||!r.questions.length){if(r)setStatus('#iStatus','The AI reply was empty. Try again.');return;}
    const sv=v=>String(v==null?'':v);
    I.ai=r.questions.slice(0,10).map(x=>({category:sv(x.category),question:sv(x.question),why:sv(x.why),star:{situation:sv(x.star&&x.star.situation),task:sv(x.star&&x.star.task),action:sv(x.star&&x.star.action),result:sv(x.star&&x.star.result)}})).filter(x=>x.question);
    saveI();renderInterviewForm();renderInterview();setStatus('#iStatus','Done. Check every draft against what really happened before you rehearse it.');
  })();
}
function starCompose(st){const p=(l,v)=>v&&v.trim()?`${l}: ${v.trim().replace(/[.\s]+$/,'')}.`:'';return[p('Situation',st.s),p('Task',st.t),p('Action',st.a),p('Result',st.r)].filter(Boolean).join(' ');}
function renderInterview(){
  const bank=allQuestions(),groups={};bank.forEach(q=>{(groups[q.c]=groups[q.c]||[]).push(q);});
  const bullets=[];['experience','projects','leadership'].forEach(k=>S[k].forEach(e=>bulletsOf(e.bullets).forEach(b=>bullets.push({b:b,where:[e.title,e.org].filter(Boolean).join(', ')}))));
  $('#iSide').innerHTML=
   `<section class="card" data-pane="practice"><h2>Practice</h2><div id="iPractice"></div></section>`+aiCoach()+
   (I.ai.length?`<section class="card" data-pane="questions"><h2>Tailored questions (AI drafts)</h2>${I.ai.map((a,i)=>`<details ${i===0?'open':''} style="margin:0 0 8px"><summary style="cursor:pointer;color:var(--ink);font-weight:600">${esc(a.question)}</summary>
      <div class="tip" style="margin:6px 0">${esc(a.category)}${a.why?': '+esc(a.why):''}</div>
      ${['situation','task','action','result'].map(k=>a.star[k]?`<div style="margin:3px 0"><b>${k.charAt(0).toUpperCase()+k.slice(1)}:</b> ${esc(a.star[k])}</div>`:'').join('')}
      <button data-copy="${esc(starCompose({s:a.star.situation,t:a.star.task,a:a.star.action,r:a.star.result}))}" style="margin-top:6px">Copy answer</button></details>`).join('')}</section>`:'')+
   `<section class="card" data-pane="questions"><h2>Question bank${S.preset==='ph'?' (with Philippine questions)':''}</h2>${Object.keys(groups).map(g=>`<details class="qgroup"><summary><span>${esc(g)}</span><small>${groups[g].length}</small></summary>${groups[g].map(q=>`<div class="qcard" style="margin:6px 0 0"><div class="q">${esc(q.q)}</div><div class="tip">${esc(q.t)}</div></div>`).join('')}</details>`).join('')}</section>`+
   `<section class="card" data-pane="star"><h2>STAR builder from your resume</h2><p class="hint">Each bullet is the Action. Add the Situation and Task, and finish with the Result (include a number). Your notes are saved in this browser.</p>${bullets.length?bullets.map(x=>{
      const key=hashStr(x.b),st=I.star[key]||{},a=st.a!==undefined?st.a:x.b;
      return `<div class="qcard" data-key="${key}"><div class="cat">${esc(x.where)}</div>
        <div class="grid"><label class="f"><span>Situation</span><input data-star="s" value="${esc(st.s||'')}"></label>
        <label class="f"><span>Task</span><input data-star="t" value="${esc(st.t||'')}"></label>
        <label class="f full"><span>Action</span><input data-star="a" value="${esc(a)}"></label>
        <label class="f full"><span>Result</span><input data-star="r" value="${esc(st.r||'')}"></label></div>
        <div class="tip" style="margin:6px 0" data-comp>${esc(starCompose({s:st.s,t:st.t,a:a,r:st.r}))}</div>
        <button data-copycomp>Copy answer</button></div>`;}).join(''):'<p class="hint">Add experience bullets on the Resume tab to build STAR answers.</p>'}</section>`;
  drawPractice();
}
$('#iSide').addEventListener('input',e=>{
  const f=e.target.dataset&&e.target.dataset.star;if(!f)return;
  const card=e.target.closest('[data-key]'),key=card.dataset.key;
  const st=I.star[key]=I.star[key]||{};st[f]=e.target.value;
  const a=st.a!==undefined?st.a:card.querySelector('[data-star=a]').value;
  card.querySelector('[data-comp]').textContent=starCompose({s:st.s,t:st.t,a:a,r:st.r});saveI();
});
$('#iSide').addEventListener('click',e=>{
  const id=e.target.id;
  if(e.target.dataset&&e.target.dataset.copy!==undefined){copyText(e.target.dataset.copy,'Copied');return;}
  if(e.target.dataset&&e.target.dataset.copycomp!==undefined){copyText(e.target.closest('[data-key]').querySelector('[data-comp]').textContent,'Answer copied');return;}
  if(id==='iRand'){const p=pool();pcur=p[Math.floor(Math.random()*p.length)];stopPractice();pleft=120;drawPractice();}
  else if(id==='iTip'){const b=$('#iTipBox');if(b){b.hidden=!b.hidden;e.target.textContent=b.hidden?'Show tip':'Hide tip';}}
  else if(id==='iStart'){
    if(ptimer){stopPractice();}
    else{if(pleft<=0)pleft=120;ptimer=setInterval(()=>{pleft--;const t=$('#iTime');if(t)t.textContent=mmss(Math.max(pleft,0));if(pleft<=0){stopPractice();drawPractice();toast('Time is up');}},1000);}
    drawPractice();
  }
  else if(id==='iReset'){stopPractice();pleft=120;drawPractice();}
});

/* ===== PH tools ===== */
const DECL='I hereby certify that the above information is true and correct to the best of my knowledge.';
const MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
function fmtMY(t){
  t=(t||'').trim();if(/present|current/i.test(t))return'Present';
  const m=t.match(/([A-Za-z]{3,})\.?\s*(?:\d{1,2},?\s*)?((?:19|20)\d{2})/);
  if(m){const i=MONTHS.indexOf(m[1].slice(0,3).toLowerCase());if(i>=0)return String(i+1).padStart(2,'0')+'/'+m[2];}
  const y=t.match(/\b((?:19|20)\d{2})\b/);return y?y[1]:t;
}
function dateRange(d){
  d=(d||'').trim();if(!d)return'[from] to [to]';
  const parts=d.split(/\s*(?:–|—|-|\bto\b)\s*/i).filter(Boolean);
  return parts.length>=2?fmtMY(parts[0])+' to '+fmtMY(parts[1]):fmtMY(d);
}
const levelOf=t=>/senior high|grade 1[12]|high school|secondary/i.test(t)?'Secondary (Senior High School)':/master|doctor|ph\.?d|graduate (studies|school)/i.test(t)?'Graduate Studies':/vocational|trade|tesda|diploma|certificate/i.test(t)?'Vocational / Trade Course':/bachelor|\bb\.?s\.?\b|\bb\.?a\.?\b|college|associate/i.test(t)?'College':'[level]';
function dobFmt(){const t=(S.dob||'').trim();if(!t)return'[mm/dd/yyyy]';const d=new Date(t);if(isNaN(d))return t;return String(d.getMonth()+1).padStart(2,'0')+'/'+String(d.getDate()).padStart(2,'0')+'/'+d.getFullYear();}
function pdsText(){
  const M=model(clone(Object.assign({},S,{preset:'ph',refsMode:'list'})));
  const L=[],sec=t=>{L.push('','== '+t+' ==');},ent=k=>{const s=M.sections.find(x=>x.id===k);return s&&s.entries?s.entries:[];};
  const tk=(S.name||'').trim().split(/\s+/).filter(Boolean),sur=tk.length>1?tk.pop():'',first=tk.join(' ');
  L.push('PERSONAL DATA SHEET WORKSHEET (for CS Form 212)','Use this to fill in the official CSC form. It is not a substitute for it.');
  sec('I. PERSONAL INFORMATION');
  L.push('Surname: '+(sur||'[surname]'),'First name: '+(first||'[first name]'),'Middle name: [full middle name, usually mother\'s maiden surname]','Date of birth (mm/dd/yyyy): '+dobFmt(),'Civil status: '+((S.civil||'').trim()||'[civil status]'),'Citizenship: '+((S.citizen||'').trim()||'[citizenship]'),'Residential address: '+((S.address||'').trim()||'[address]'),'Mobile no.: '+((S.phone||'').trim()||'[mobile]'),'Email address: '+((S.email||'').trim()||'[email]'));
  sec('III. EDUCATIONAL BACKGROUND (list by level)');
  ent('education').forEach(e=>{
    const hon=e.bullets.filter(b=>/honor|cum laude|scholar|dean|summa|magna/i.test(b));
    L.push('','Level: '+levelOf(e.title+' '+e.org),'Name of school: '+(e.org||'[school]'),'Degree / course (write in full): '+(e.title||'[course]'),'Period of attendance (from to): '+dateRange(e.dates),'Highest level / units earned (if not graduated): [fill in if applicable]','Year graduated: '+(fmtMY((e.dates.split(/\s*(?:–|—|-|\bto\b)\s*/i)[1])||'').split('/').pop()||'[year]'),'Scholarship / academic honors: '+(hon.join('; ')||'[none]'));
  });
  sec('IV. CIVIL SERVICE ELIGIBILITY');
  const EL=/civil service|\bcsc\b|career service|\bprc\b|professional regulation|board exam|\bra\s?1080\b|eligib|licensure|licen[sc]ed|\bbar\b/i;
  const lic=ent('licenses'),el=lic.filter(e=>EL.test(e.org+' '+e.title)),certs=lic.filter(e=>!el.includes(e));
  if(!el.length)L.push('[none to report]');
  el.forEach(e=>{L.push('','Eligibility / license: '+(e.title||'[title]'),'Issued by: '+(e.org||'[body]'),'Rating: '+((e.bullets.join('; ').match(/\d+(\.\d+)?\s*%?/)||['[rating]'])[0]),'Date of examination: '+fmtMY(e.dates),'Place of examination: '+(e.loc||'[place]'),'License number and validity (if applicable): [fill in]');});
  sec('V. WORK EXPERIENCE (start with the most recent)');
  const ex=ent('experience');if(!ex.length)L.push('[none to report]');
  ex.forEach(e=>{L.push('','Inclusive dates (from to): '+dateRange(e.dates),'Position title (write in full): '+(e.title||'[title]'),'Department / agency / office / company: '+(e.org||'[employer]'),'Monthly salary: [fill in]','Salary grade and step (government only): [fill in]','Status of appointment: [fill in]','Government service (Y/N): [fill in]');if(e.bullets.length)L.push('Duties (for the attachment if needed): '+e.bullets.join('; '));});
  sec('VI. VOLUNTARY WORK / CIVIC INVOLVEMENT');
  const lv=ent('leadership');if(!lv.length)L.push('[none to report]');
  lv.forEach(e=>{L.push('','Organization: '+(e.org||'[organization]')+(e.loc?', '+e.loc:''),'Inclusive dates (from to): '+dateRange(e.dates),'Number of hours: [fill in]','Position / nature of work: '+(e.title||'[role]'));});
  sec('VII. LEARNING AND DEVELOPMENT');
  const tr=ent('trainings');if(!tr.length)L.push('[none to report]');
  tr.forEach(e=>{L.push('','Title: '+(e.title||'[title]'),'Inclusive dates (from to): '+dateRange(e.dates),'Number of hours: [fill in]','Type (managerial / supervisory / technical): [fill in]','Conducted / sponsored by: '+(e.org||'[provider]'));});
  sec('VIII. OTHER INFORMATION');
  const sk=M.sections.find(x=>x.id==='skills');L.push('Special skills and hobbies: '+(sk?sk.skills.map(k=>(k.label?k.label+': ':'')+k.items).join('; '):'[fill in]'));
  if(certs.length)L.push('Other certifications (not civil service eligibility; list under Learning and Development or Other Information): '+certs.map(e=>[e.title,e.org,e.dates].filter(Boolean).join(', ')).join('; '));
  sec('REFERENCES (the form asks for three)');
  const rf=ent('refs');if(!rf.length)L.push('[add three references with address and telephone]');
  rf.forEach(e=>{L.push('','Name: '+(e.org||'[name]'),'Address: [fill in]','Telephone / mobile: '+(e.loc||'[fill in]'));});
  return L.join('\n').trim()+'\n';
}
function pdsMissing(){
  const out=[];
  if(!(S.dob||'').trim())out.push('Date of birth');
  if(!(S.civil||'').trim())out.push('Civil status');
  if(!(S.citizen||'').trim())out.push('Citizenship');
  out.push('Place of birth, sex, height, weight and blood type','Government ID numbers the form asks for (GSIS, Pag-IBIG, PhilHealth, SSS, TIN). They are never typed into this tool.','Family background (spouse, children, parents), with the full middle name','For each job: monthly salary, salary grade and step, and status of appointment','For each seminar or volunteer entry: number of hours and the type of learning','Three references with addresses (and character references are not a substitute)','The signature, date and thumbmark on the official form, and a recent ID photo');
  if((S.refs||[]).filter(r=>(r.org||'').trim()).length<3)out.push('You have fewer than three references saved on the Resume tab');
  return out;
}
function renderPhForm(){
  $('#pForm').innerHTML=`<section class="card" data-pane="wording"><h2>Declaration &amp; data privacy</h2>
    <p class="hint">Philippine employers often expect a "true and correct" statement, and many ask for consent under the Data Privacy Act of 2012 (RA 10173). Choose a line to add to the end of your resume, or copy the wording for emails and forms.</p>
    ${SEL('Line at the end of your resume','declaration',S.declaration,[['none','None'],['certify','"True and correct" statement'],['consent','Statement + data privacy consent']],1)}
    <p class="hint" style="margin:8px 0 0">Applies to the active version: <b>${esc(activeV().name)}</b>. It does not appear in Harvard / US mode.</p></section>`;
}
$('#pForm').addEventListener('change',e=>{onField(e);renderPhSide();});
function renderPhSide(){
  const co=(D.job.company||'').trim()||'[company]';
  const block=(t,x)=>`<div style="margin-bottom:12px"><b style="font-size:12px">${esc(t)}</b><div class="pre" style="max-height:none;margin:4px 0 6px">${esc(x)}</div><button data-copy="${esc(x)}">Copy</button></div>`;
  $('#pSide').innerHTML=`<section class="card" data-pane="wording"><h2>Ready-to-paste wording</h2>
    ${block('Resume declaration',DECL)}
    ${block('Data privacy consent (resume or application form)','I consent to the collection, use and processing of my personal data by '+co+' for recruitment purposes, in accordance with the Data Privacy Act of 2012 (Republic Act No. 10173).')}
    ${block('Email footer','By sending this application, I consent to the processing of my personal data for recruitment purposes under the Data Privacy Act of 2012 (RA 10173).')}</section>
    <section class="card" data-pane="pds"><h2>PDS worksheet (CS Form 212)</h2><p class="hint">Government agencies usually require the Civil Service Commission's Personal Data Sheet in addition to a resume. The official form is a fixed template you complete yourself, so this tool builds a worksheet from your active resume, with dates and education levels in the format the form asks for, and lists what you still need to prepare. Always download the current official form from the CSC and check the job posting for what is required.</p><div class="toolbar"><button id="pCopy" class="pri">Copy worksheet</button><button id="pTxt">Download .txt</button></div>
    <div class="pre" id="pPre" style="margin-top:8px">${esc(pdsText())}</div></section>
    <section class="card" data-pane="pds"><h2>Details to prepare</h2><ul style="margin:0;padding-left:18px;font-size:13px">${pdsMissing().map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
}
$('#pSide').addEventListener('click',e=>{
  if(e.target.dataset&&e.target.dataset.copy!==undefined){copyText(e.target.dataset.copy,'Copied');return;}
  if(e.target.id==='pCopy')copyText(pdsText(),'Worksheet copied');
  if(e.target.id==='pTxt')saveFile(base().replace(/_Resume$/,'')+'_PDS_Worksheet.txt',pdsText());
});

/* ===== Backup and restore ===== */
const BACKUP_ID='job-application-toolkit';
const backupData=()=>({app:BACKUP_ID,format:1,created:new Date().toISOString(),data:{versions:V,docs:D,tracker:T,interview:I}});
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const safeId=x=>typeof x==='string'&&/^[\w-]{1,40}$/.test(x);
/* Checks a backup file and returns a clean copy of its data, or null if it is not usable. */
function readBackup(text){
  let b;try{b=JSON.parse(text);}catch(e){return null;}
  if(!isObj(b)||b.app!==BACKUP_ID||b.format!==1||!isObj(b.data))return null;
  const d=b.data,v=d.versions;
  if(!isObj(v)||!Array.isArray(v.list)||!v.list.length||!v.list.every(x=>isObj(x)&&isObj(x.data)))return null;
  if(!Array.isArray(d.tracker)||!d.tracker.every(isObj))return null;
  if(d.docs!=null&&!isObj(d.docs))return null;
  if(d.interview!=null&&!isObj(d.interview))return null;
  /* Ids end up inside the page's markup, so anything unusual is replaced. */
  const renamed={};
  v.list.forEach(x=>{if(!safeId(x.id)){const id=uid();renamed[x.id]=id;x.id=id;}x.name=String(x.name||'Untitled');});
  if(renamed[v.active])v.active=renamed[v.active];
  const used=new Set();
  d.tracker.forEach(r=>{if(!safeId(r.id)||used.has(r.id))r.id=uid();used.add(r.id);if(r.resumeId){if(renamed[r.resumeId])r.resumeId=renamed[r.resumeId];else if(!safeId(r.resumeId))delete r.resumeId;}});
  return{created:String(b.created||''),data:d};
}
/* All or nothing: if one part cannot be saved, the previous data is put back. */
function writeBackup(d){
  const parts=[[VK,d.versions],[TK,d.tracker],[DK,d.docs],[IK,d.interview]].filter(p=>p[1]!=null);
  const old=parts.map(p=>[p[0],localStorage.getItem(p[0])]);
  try{parts.forEach(p=>localStorage.setItem(p[0],JSON.stringify(p[1])));return true;}
  catch(e){try{old.forEach(p=>{if(p[1]==null)localStorage.removeItem(p[0]);else localStorage.setItem(p[0],p[1]);});}catch(x){}return false;}
}
async function restoreBackup(file){
  if(file.size>2e7){toast('That file is too large to be a backup.');return;}
  let b=null;try{b=readBackup(await file.text());}catch(e){}
  if(!b){toast('That is not a Job Application Toolkit backup file.');return;}
  const n=(c,w)=>c+' '+w+(c===1?'':'s'),when=new Date(b.created);
  const ok=await askConfirm('Replace your data with this backup?','Backup'+(isNaN(when)?'':' from '+when.toLocaleString())+' with '+n(b.data.versions.list.length,'resume version')+' and '+n(b.data.tracker.length,'application')+'. What is in this browser now will be replaced and cannot be recovered unless you have downloaded its backup.','Replace my data');
  if(!ok)return;
  if(!writeBackup(b.data)){toast('Could not save. Browser storage may be full or blocked.');return;}
  try{sessionStorage.setItem('tk-restored','1');}catch(e){}
  location.reload();
}
$('#gBackup').onclick=()=>saveFile('job_toolkit_backup_'+todayISO()+'.json',JSON.stringify(backupData(),null,2));
$('#gRestore').onclick=()=>$('#fRestore').click();
$('#fRestore').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)restoreBackup(f);});

renderForm();refresh();initTabs();
try{if(sessionStorage.getItem('tk-restored')){sessionStorage.removeItem('tk-restored');toast('Backup restored');}}catch(e){}
})();

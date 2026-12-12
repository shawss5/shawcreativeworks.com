{
const AREAS=[
 {id:'logins',t:'Logins',lead:'Stolen passwords are how most small-business break-ins start. A second step at login stops most of them.'},
 {id:'admin',t:'Admin access',lead:'"Admin" means the keys to everything: installing software, adding users, changing settings.'},
 {id:'backups',t:'Backups',lead:'If ransomware locks your files, a good backup is the difference between a bad day and closing your doors.'},
 {id:'devices',t:'Computers & phones',lead:'Every laptop and phone that touches business email or files counts, including personal ones.'},
 {id:'people',t:'People & email',lead:'Fake invoices and "urgent" payment emails cost small businesses more than any virus.'},
 {id:'response',t:'If something happens',lead:'Insurers want to know you won’t be figuring it out from scratch in the middle of an incident.'}];
let Q=[
 ['logins','mfa_email','Does everyone need a code or app approval (two-factor) to sign in to business email?','This is the single most asked insurer question. A text code is good; an authenticator app is better.','Turn on two-factor for every email account in Microsoft 365 or Google Workspace admin settings.'],
 ['logins','mfa_money','Is two-factor on for banking, payroll, and any remote access to your office computers?','Banking, payroll and remote-desktop tools are where the money and the keys live.','Turn on two-factor at your bank, payroll provider and any remote-access tool.'],
 ['logins','pw','Does each person have their own login, with no shared passwords written down or reused?','Shared logins mean you can’t tell who did what, or lock out one person.','Give everyone their own account and use a password manager (Bitwarden, 1Password) for anything shared.'],
 ['admin','admin_few','Do only one or two trusted people have admin rights?','Fewer admins means fewer accounts an attacker can use to take over everything.','List every admin account and remove admin rights from anyone who doesn’t need them.'],
 ['admin','admin_sep','Do admins use a normal account for daily work, and admin only when needed?','Browsing and reading email as an admin lets a bad link do admin-level damage.','Create separate everyday accounts for admins and use the admin account only for setup work.'],
 ['admin','offboard','When someone leaves, are their accounts shut off the same day?','Former staff and contractors with live logins are a common gap insurers ask about.','Keep a short leaver checklist: email, banking, software, shared passwords, building codes.'],
 ['backups','bk_have','Are your important files and records backed up automatically?','Think customer records, invoices, bookkeeping, contracts and email.','Set up automatic daily backups of business files and your bookkeeping data.'],
 ['backups','bk_sep','Is at least one copy kept separate, so ransomware on your computers can’t reach it?','Insurers often say "offline" or "immutable". A cloud backup with version history, or a drive you unplug, counts.','Add a backup copy that can’t be changed from your office computers: cloud with version history or an unplugged drive.'],
 ['backups','bk_test','Have you actually restored a file from backup in the last 6 months?','A backup nobody has tested is a hope, not a backup.','Restore a few files from backup this month and put a reminder on the calendar twice a year.'],
 ['devices','updates','Do computers and phones install updates automatically?','Most attacks use holes that already have a fix available.','Turn on automatic updates for Windows/macOS, browsers and phones; replace devices that no longer get updates.'],
 ['devices','av','Is security software (like Microsoft Defender) running on every computer?','Insurers may say "EDR". Built-in Defender, kept on and updated, covers the basics.','Confirm Defender or another security tool is on and up to date on every computer.'],
 ['devices','encrypt','Are laptops encrypted and locked with a password or PIN?','A lost laptop is a nuisance; a lost unencrypted laptop with customer data can be a reportable breach.','Turn on BitLocker (Windows) or FileVault (Mac) and require a screen lock.'],
 ['people','training','Has everyone been shown how to spot phishing emails in the last year?','A 20-minute talk and a few example emails is enough for a small team.','Run a short phishing awareness session once a year and when someone new starts.'],
 ['people','wire','Do you confirm any change to payment or bank details by phone, using a number you already have?','This stops fake-invoice and wire-fraud scams cold.','Make it a rule: any new or changed bank details are confirmed by calling a known number before paying.'],
 ['response','irp','Do you know who to call, and in what order, if you get hacked or locked out?','Usually: your insurer’s hotline first, then your IT help, then your bank.','Fill in the incident contact list below and keep a printed copy away from the computers.'],
 ['response','inventory','Do you have a list of your computers, accounts and where customer data lives?','You can’t protect, or report on, what you don’t know you have.','Make a one-page list of devices, key online accounts and where customer data is stored.']
];
const FORMS={AB:'At-Bay short form (06/2026)',ABF:'At-Bay full application',TR:'Travelers CyberRisk short form',RS:'Ransomware supplementals (Corvus, Admiral, AXIS, Alliant)',IN:'Indiana sample underwriting questions'};
const NEWQ=[
 ['admin','mfa_admin','Do admin accounts, including the backup and email admin screens, also need two-factor?','Ransomware applications ask about this separately from everyday email.','Require two-factor on every admin account, including the backup and email admin consoles.'],
 ['devices','unsupported','Is every computer running a system its maker still supports with security updates?','Old systems that no longer get fixes are a standard underwriting question.','Replace, upgrade or disconnect any computer whose system no longer gets security updates.'],
 ['people','email_filter','Does your email screen incoming mail for bad links and attachments, and flag mail from outside?','Most of this is built into Microsoft 365 and Google Workspace; it just has to be turned on.','Turn on your email provider\u2019s built-in link and attachment scanning and the external-sender warning.']];
for(const n of NEWQ){const i=Q.map(x=>x[0]).lastIndexOf(n[0]);Q.splice(i+1,0,n)}
const ASK={
 mfa_email:[['MFA required for all access to email, including web mail','AB IN'],['MFA required for remote access to email','TR']],
 mfa_money:[['MFA required for all remote access, including VPN and remote desktop','AB RS'],['MFA required for cloud services','IN'],['MFA for remote access to systems holding sensitive data','TR']],
 pw:[['Access limited to only what each job requires','IN']],
 admin_few:[['How many users have standing admin rights to computers','RS'],['How privileged accounts are secured and managed','RS']],
 mfa_admin:[['MFA protects administrator and privileged accounts','RS IN'],['MFA required to reach the backup environment','IN RS']],
 admin_sep:[['How local and domain admin accounts are managed','RS']],
 offboard:[['Access limited to only what each job requires','IN']],
 bk_have:[['Backup and recovery procedures for all important data','TR'],['Regular full and incremental backups','IN']],
 bk_sep:[['Backups kept offline or with a cloud backup provider','AB'],['Backups immutable, air-gapped or segmented from the network','RS'],['Backups encrypted','RS']],
 bk_test:[['Backups tested for restore, and how often','IN RS']],
 updates:[['A process to regularly install patches','TR'],['Critical and high patches installed within 30 days','IN']],
 unsupported:[['Retired or unsupported systems isolated from the internet','IN']],
 av:[['Antivirus and firewall on all computers and mobile devices','TR'],['EDR on all endpoints, and who monitors it','RS IN AB']],
 encrypt:[['Sensitive data encrypted at rest, on mobile and on employee-owned devices','TR'],['Stored personal data encrypted','IN']],
 training:[['Security awareness training for all employees','ABF IN'],['Phishing simulations','IN']],
 email_filter:[['Incoming email pre-screened for malicious links and attachments','RS AB'],['External emails tagged as outside the organization','IN']],
 wire:[['Vendor bank details verified by calling the bank before setup','IN'],['Large transfers verified by two employees','ABF']],
 irp:[['Written incident response plan','TR IN'],['Disaster recovery or continuity plan, tested in the last year','TR ABF IN']],
 inventory:[['Hardware and software assets tracked','IN'],['List of sensitive personal data and where it is stored','IN']]};
Q=Q.map(([a,id,q,why,fix])=>({a,id,q,why,fix,ask:ASK[id]||[]}));
const OPTS=[['y','Yes'],['p','Partly'],['n','No'],['u','Not sure']];
const LBL={y:'In place',p:'Partly in place',n:'Not in place',u:'Not yet confirmed'};
let S={step:0,tab:'sum',prof:{biz:'',owner:'',staff:'',email:'Microsoft 365',it:'',ins:''},ans:{}};
try{const s=JSON.parse(localStorage.getItem('cbsb')||'null');if(s&&s.ans)S={...S,...s,prof:{...S.prof,...s.prof}}}catch(e){}
const save=()=>{try{localStorage.setItem('cbsb',JSON.stringify(S))}catch(e){}};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pts=v=>v==='y'?2:v==='p'?1:0;
const areaScore=id=>{const qs=Q.filter(q=>q.a===id);return Math.round(qs.reduce((s,q)=>s+pts(S.ans[q.id]),0)/(qs.length*2)*100)};
const total=()=>Math.round(Q.reduce((s,q)=>s+pts(S.ans[q.id]),0)/(Q.length*2)*100);
const answered=id=>Q.filter(q=>q.a===id&&S.ans[q.id]).length;
const STEPS=[{t:'Your business'},...AREAS,{t:'Your papers'}];
const rail=document.getElementById('rail'),panel=document.getElementById('panel');
const B=()=>esc(S.prof.biz||'Your business');
const today=()=>{const d=new Date();return d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})};

function drawRail(){
 rail.innerHTML=STEPS.map((s,i)=>{const a=AREAS[i-1];const n=a?`${answered(a.id)}/${Q.filter(q=>q.a===a.id).length}`:'';
  return `<button data-go="${i}" class="${i===S.step?'on':''}" ${i===S.step?'aria-current="step"':''}><span>${esc(s.t)}</span><span class="n">${n}</span></button>`}).join('')+
  `<div class="tally"><span style="font-size:14px">Readiness so far</span><b>${total()}%</b><div class="meter"><i style="width:${total()}%"></i></div></div>`;
}
function drawProfile(){
 const p=S.prof,f=(k,l,ph)=>`<label><span>${l}</span><input data-p="${k}" value="${esc(p[k])}" placeholder="${esc(ph)}"></label>`;
 panel.innerHTML=`<h2>Start with the basics</h2><p class="lead">These details fill in your policies and summary. Nothing leaves this browser.</p>
 <div class="grid2">${f('biz','Business name','e.g. Oconee Lake Dental')}${f('owner','Owner or person responsible','Full name')}
 ${f('staff','Number of people who use business computers','e.g. 6')}
 <label><span>Business email runs on</span><select data-p="email">${['Microsoft 365','Google Workspace','Other / not sure'].map(o=>`<option ${o===p.email?'selected':''}>${o}</option>`).join('')}</select></label>
 ${f('it','IT help (person or company, phone)','e.g. Lake IT, 478-555-0100')}${f('ins','Cyber insurer claims hotline','From your policy paperwork')}</div>
 <div class="nav"><span></span><button class="btn pri" data-go="1">Start the questions</button></div>`;
}
function drawArea(i){
 const a=AREAS[i-1],qs=Q.filter(q=>q.a===a.id);
 panel.innerHTML=`<h2>${a.t}</h2><p class="lead">${a.lead}</p>`+qs.map(q=>`<div class="q"><h3>${q.q}</h3><p class="why">${q.why}</p>${q.ask.length?`<p class="ins">Insurance forms ask: ${q.ask.map(x=>esc(x[0])).join('; ')}</p>`:''}
 <div class="opts" role="group" aria-label="${esc(q.q)}">${OPTS.map(([v,l])=>`<button data-a="${q.id}" data-v="${v}" aria-pressed="${S.ans[q.id]===v}">${l}</button>`).join('')}</div></div>`).join('')+
 `<div class="nav"><button class="btn" data-go="${i-1}">Back</button><button class="btn pri" data-go="${i+1}">${i===AREAS.length?'See my papers':'Next: '+STEPS[i+1].t}</button></div>
 <p class="note">"Not sure" is a fine answer. It shows up as something to check, never as a yes.</p>`;
}
function gaps(){return Q.filter(q=>S.ans[q.id]!=='y').sort((x,y)=>pts(S.ans[x.id])-pts(S.ans[y.id]))}
function summary(){
 const p=S.prof,g=gaps();
 return `<h3>Cybersecurity Practices Summary</h3>${B()}  ·  Prepared ${today()}  ·  Responsible: ${esc(p.owner||'(name)')}\n
Business size: ${esc(p.staff||'(number)')} people using business computers. Email: ${esc(p.email)}.
Overall: ${total()}% of basic practices fully in place.\n
`+AREAS.map(a=>`${a.t.toUpperCase()}\n`+Q.filter(q=>q.a===a.id).map(q=>`  • ${q.q.replace(/^(Does|Do|Is|Are|Has|Have) /,'').replace(/\?$/,'')} — ${LBL[S.ans[q.id]||'u']}`).join('\n')).join('\n\n')+
`\n\nIMPROVEMENTS UNDERWAY\n`+(g.length?g.slice(0,5).map(q=>`  • ${q.fix}`).join('\n'):'  • None. All basic practices reported in place.')+
`\n\nThis summary reflects the owner's own description of current practices. Written policies are attached.`;
}
function policies(){
 const p=S.prof,b=B(),o=esc(p.owner||'the owner'),it=esc(p.it||'(IT help name and phone)'),ins=esc(p.ins||'(insurer hotline)');
 const st=id=>S.ans[id]==='y'?'':'  [Being put in place — target within 90 days of '+today()+']';
 return [
 ['Access and Password Policy',`${b} — Access and Password Policy\nOwner: ${o}   Effective: ${today()}\n
1. Every person has their own login. Accounts are not shared.${st('pw')}
2. Two-factor sign-in is required for business email.${st('mfa_email')}
3. Two-factor sign-in is required for banking, payroll and remote access.${st('mfa_money')}
4. Shared passwords are kept in a password manager, never on paper or in email.
5. Admin rights are limited to the fewest people needed, currently named by ${o}.${st('admin_few')}
6. Admins use a separate, normal account for everyday work.${st('admin_sep')}
7. Every admin account, including email and backup admin screens, requires two-factor sign-in.${st('mfa_admin')}
8. When someone leaves, all of their access is removed the same day.${st('offboard')}
9. ${o} reviews the list of accounts and admins every six months.`],
 ['Backup Policy',`${b} — Backup Policy\nOwner: ${o}   Effective: ${today()}\n
1. Business files, bookkeeping data and email are backed up automatically at least daily.${st('bk_have')}
2. At least one backup copy is kept where ransomware on our computers cannot change or delete it.${st('bk_sep')}
3. A test restore is done at least every six months and the date is written down.${st('bk_test')}
4. Backups are kept for at least 30 days.`],
 ['Device Security Policy',`${b} — Device Security Policy\nOwner: ${o}   Effective: ${today()}\n
1. Computers and phones used for business install updates automatically.${st('updates')}
2. Devices that no longer receive security updates are replaced or disconnected.${st('unsupported')}
3. Security software is on and current on every computer.${st('av')}
4. Laptops are encrypted and every device locks with a password or PIN.${st('encrypt')}
5. A list of business devices and accounts is kept up to date.${st('inventory')}
6. Lost or stolen devices are reported to ${o} the same day.`],
 ['Acceptable Use and Payments Policy',`${b} — Acceptable Use and Payments Policy\nOwner: ${o}   Effective: ${today()}\n
1. Business accounts are used for business. Do not install software without approval.
2. Everyone completes phishing awareness training each year and when they start.${st('training')}
3. Any new or changed bank or payment details are confirmed by phone, using a number already on file, before money is sent.${st('wire')}
4. Incoming email is screened for harmful links and attachments, and mail from outside is flagged.${st('email_filter')}
5. Suspicious emails are reported to ${o}, not forwarded or clicked.
6. I have read and will follow this policy.   Name: ____________   Date: ________`],
 ['Incident Response Plan',`${b} — Incident Response Plan\nOwner: ${o}   Effective: ${today()}${st('irp')}\n
If you think we've been hacked, locked out by ransomware, or tricked into a payment:
1. Don't turn computers off. Unplug them from the network or turn off Wi-Fi.
2. Call our cyber insurer first: ${ins}
3. Call our IT help: ${it}
4. If money was sent, call the bank immediately to try to stop it.
5. Don't pay any ransom or contact the attacker. Let the insurer guide that.
6. Write down what happened and when. Keep emails and screens as they are.
7. ${o} decides who to tell (customers, regulators) with the insurer's advice.\n
Keep a printed copy of this page away from the office computers.`]];
}
const GIVE={y:'Yes',p:'Usually No. Use Partial if offered, and note what is covered',n:'No',u:'Find out before you sign'};
function xwRows(){const r=[];Q.forEach(q=>q.ask.forEach(([w,f])=>r.push({w,f:f.split(' ').map(k=>FORMS[k]).join('; '),v:S.ans[q.id]||'u',q})));return r}
function xwHTML(){return `<h3>Insurer crosswalk</h3><p style="white-space:normal;margin:4px 0 14px">How common cyber insurance forms word each question, matched to your answers. Wording is paraphrased; your own form may differ.</p><table class="xw stack"><thead><tr><th>The form asks</th><th>Seen on</th><th>Your answer</th><th>What to put</th></tr></thead><tbody>`+xwRows().map(x=>`<tr class="v${x.v}"><td data-l="The form asks">${esc(x.w)}</td><td data-l="Seen on">${esc(x.f)}</td><td data-l="Your answer">${LBL[x.v]}</td><td data-l="What to put"><b>${GIVE[x.v]}</b></td></tr>`).join('')+`</tbody></table><p style="white-space:normal;margin-top:14px">Forms also ask about past incidents, losses and claims (usually the last 3 years) and anything you know of that could lead to a claim. Answer those from your own records.</p>`}
function xwText(){return 'INSURER CROSSWALK — '+plain(B())+'\n\n'+xwRows().map(x=>`${x.w}\n  Seen on: ${x.f}\n  Your answer: ${LBL[x.v]}\n  What to put: ${GIVE[x.v]}`).join('\n\n')}
function drawResults(){
 const g=gaps(),pol=policies();
 const tabs=[['sum','One-page summary'],['xw','Insurer crosswalk'],...pol.map((x,i)=>['p'+i,x[0]])];
 const cur=S.tab==='sum'?summary():S.tab==='xw'?'':(pol[+S.tab.slice(1)]||pol[0])[1];
 panel.innerHTML=`<h2>${total()}% of the basics are in place at ${B()}</h2>
 <p class="lead">Your papers are below. Every "Partly", "No" or "Not sure" is written honestly, with a date to fix it. That reads better to an insurer than a "yes" you can't back up.</p>
 <div class="res"><div>${AREAS.map(a=>`<div class="bar"><span>${a.t}</span><div class="meter"><i style="width:${areaScore(a.id)}%"></i></div><em>${areaScore(a.id)}%</em></div>`).join('')}</div>
 <div><h3 style="font-size:20px;margin-bottom:10px">${g.length?'Fix these first':'Nothing urgent'}</h3><ol class="fix">${g.slice(0,3).map(q=>`<li>${q.fix}<small>${LBL[S.ans[q.id]||'u']}</small></li>`).join('')}</ol></div></div>
 <div class="tabs scroll" role="tablist">${tabs.map(([k,l])=>`<button role="tab" data-tab="${k}" class="${k===S.tab?'on':''}" aria-selected="${k===S.tab}">${l}</button>`).join('')}</div>
 <div class="doc${S.tab==='xw'?' wide':''}" id="doc">${S.tab==='xw'?xwHTML():S.tab==='sum'?cur:`<h3>${esc((pol[+S.tab.slice(1)]||pol[0])[0])}</h3>`+cur.split('\n').slice(1).join('\n')}</div>
 <div class="bar2"><button class="btn pri" id="copy">Copy this document</button><button class="btn" id="copyall">Copy everything</button><span id="msg" class="note" style="margin:0"></span></div>
 <div class="warn">Answer real questionnaires the same way you answered here. Saying "yes" to something that isn't in place can give an insurer grounds to deny a claim.</div>
 <div class="nav"><button class="btn" data-go="${AREAS.length}">Back to questions</button><button class="btn" id="reset">Start over</button></div>`;
}
function render(){drawRail();S.step===0?drawProfile():S.step<=AREAS.length?drawArea(S.step):drawResults();save()}
const plain=h=>{const d=document.createElement('div');d.innerHTML=h.replace(/<\/h3>/g,'\n');return d.textContent};
async function copy(t){const m=document.getElementById('msg');try{await navigator.clipboard.writeText(t);m.textContent='Copied.'}catch(e){m.textContent='Copy was blocked. Select the text and copy it instead.'}}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.dataset.go){S.step=+t.dataset.go;render();panel.scrollIntoView?.({block:'start'});return}
 if(t.dataset.a){S.ans[t.dataset.a]=t.dataset.v;render();return}
 if(t.dataset.tab){S.tab=t.dataset.tab;render();return}
 if(t.id==='copy')copy(S.tab==='xw'?xwText():plain(document.getElementById('doc').innerHTML));
 if(t.id==='copyall')copy(plain(summary())+'\n\n\n'+policies().map(p=>plain(p[1])).join('\n\n\n')+'\n\n\n'+xwText());
 if(t.id==='reset'){if(t.dataset.sure){S={step:0,tab:'sum',prof:{biz:'',owner:'',staff:'',email:'Microsoft 365',it:'',ins:''},ans:{}};render()}else{t.dataset.sure=1;t.textContent='Tap again to clear all answers'}}
});
document.addEventListener('input',e=>{const k=e.target.dataset.p;if(k){S.prof[k]=e.target.value;save()}});
render();
}

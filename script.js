const panels={
 commercial:{title:'Commercial performance',crumb:'COMMERCIAL',kpis:['$2.4M','48','3,850','32%'],labels:['Pipeline value','Open opportunities','Space under review','Conversion rate'],sub:['Illustrative total','Sample records','Square metres · sample','Illustrative rate'],bars:[18,14,9,7],barLabels:['New','Qualified','Proposal','Review'],chart:'Pipeline by stage',secondary:'Opportunity mix',mix:[45,30,25],legend:['Exhibitor','Sponsorship','Other']},
 stakeholders:{title:'Stakeholder engagement',crumb:'ENGAGEMENT',kpis:['12','8','21','76%'],labels:['Countries represented','Meetings logged','Follow-up actions','Action closure'],sub:['Sample countries','Illustrative records','Sample action log','Illustrative rate'],bars:[12,8,6,4],barLabels:['Scheduled','Completed','Follow-up','Closed'],chart:'Engagement activity',secondary:'Engagement channels',mix:[50,30,20],legend:['Meetings','Correspondence','Webinars']},
 projects:{title:'Project delivery',crumb:'PROJECTS',kpis:['6','24','18','75%'],labels:['Active workstreams','Tracked tasks','Completed tasks','Progress rate'],sub:['Sample projects','Illustrative records','Sample task log','Illustrative rate'],bars:[6,5,8,5],barLabels:['Planned','In progress','Completed','On hold'],chart:'Tasks by status',secondary:'Workstream mix',mix:[35,40,25],legend:['Planning','Execution','Reporting']}
};
const tabs=[...document.querySelectorAll('.dash-tab')];
function renderPanel(key,period='quarter'){
 const p=panels[key];document.getElementById('dash-title').textContent=p.title;document.getElementById('dash-breadcrumb').textContent=p.crumb;document.getElementById('chart-title').textContent=p.chart;document.getElementById('secondary-title').textContent=p.secondary;
 const multiplier=period==='month'?.42:1;
 document.querySelectorAll('[data-kpi]').forEach((el,i)=>{el.textContent=i===0&&key==='commercial'&&period==='month'?'$0.9M':(period==='month'&&i===1?Math.round(parseInt(p.kpis[i].replace(/\D/g,''))*multiplier):p.kpis[i]);});
 document.querySelectorAll('.kpi-card>span').forEach((el,i)=>el.textContent=p.labels[i]);document.querySelectorAll('.kpi-card small').forEach((el,i)=>el.textContent=p.sub[i]);
 const bars=document.getElementById('bar-chart');bars.innerHTML=p.bars.map((v,i)=>`<div class="bar-col"><div class="bar-value">${period==='month'?Math.max(1,Math.round(v*.42)):v}</div><div class="bar" style="height:${Math.max(18,v/Math.max(...p.bars)*78)}%"></div><small>${p.barLabels[i]}</small></div>`).join('');
 const [a,b,c]=p.mix;document.getElementById('donut').style.background=`conic-gradient(#315f82 0 ${a}%,#83a9c2 ${a}% ${a+b}%,#d5e0e6 ${a+b}% 100%)`;
 document.getElementById('legend').innerHTML=p.legend.map((name,i)=>`<span><i class="l${i+1}"></i> ${name} <b>${p.mix[i]}%</b></span>`).join('');
}
tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(t=>t.classList.toggle('active',t===tab));renderPanel(tab.dataset.panel,document.getElementById('period-filter').value)}));
document.getElementById('period-filter').addEventListener('change',e=>{const active=document.querySelector('.dash-tab.active');renderPanel(active.dataset.panel,e.target.value)});
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false');menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();

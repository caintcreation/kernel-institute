var cur=0,tot=3,timer,dur=6500;
function upd(n){
  document.querySelectorAll('.slide').forEach(function(s,i){s.classList.toggle('active',i===n);});
  document.querySelectorAll('.dot').forEach(function(d,i){d.classList.toggle('on',i===n);});
  document.getElementById('hnum').textContent=String(n+1).padStart(2,'0')+' / 0'+tot;
  cur=n; startPb();
}
function next(){clearInterval(timer);upd((cur+1)%tot);autoPlay();}
function prev(){clearInterval(timer);upd((cur+tot-1)%tot);autoPlay();}
function goTo(i){if(i===cur)return;clearInterval(timer);upd(i);autoPlay();}
function startPb(){
  var b=document.getElementById('pb');
  b.style.transition='none';b.style.width='0%';
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    b.style.transition='width '+dur+'ms linear';b.style.width='100%';
  });});
}
function autoPlay(){timer=setInterval(function(){upd((cur+1)%tot);},dur);}
startPb();autoPlay();

function showPage(id){
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active');});
  var el=document.getElementById('page-'+id);
  if(el){el.classList.add('active');}
  document.querySelectorAll('.nav-links a').forEach(function(a){a.classList.remove('active');});
  var navEl=document.getElementById('nav-'+id);
  if(navEl){navEl.classList.add('active');}
  window.scrollTo(0,0);
  // If navigating to work page, show first tab
  if(id==='work'){switchTab('ai');}
}

// ── EXPERTISE PAGE TABS ──
function switchTab(area){
  document.querySelectorAll('.exp-panel').forEach(function(p){p.style.display='none';});
  document.querySelectorAll('.exp-tab').forEach(function(t){
    t.style.borderBottomColor='transparent';
    t.style.color='var(--mid)';
    t.style.fontWeight='400';
  });
  var panel=document.getElementById('panel-'+area);
  if(panel){panel.style.display='block';}
  var tab=document.getElementById('tab-'+area);
  if(tab){
    tab.style.borderBottomColor='var(--blue)';
    tab.style.color='var(--blue)';
    tab.style.fontWeight='500';
  }
}

// ── LANDING PAGE EXPERTISE PANEL ──
var expertiseData = {
  ai: {
    title: 'AI &amp; Digital Transformation',
    intro: 'We evaluate what AI actually delivers — and build the governance capacity to manage it responsibly. From AI system impact evaluations to safety frameworks to practitioner training, Kernel brings rigorous evidence to AI adoption in developing-country contexts.',
    services: [
      { icon:'🔬', name:'AI Evaluation', desc:'Causal impact evaluation of AI deployments in public services — establishing whether AI systems actually work, for whom, and at what cost.' },
      { icon:'⚖️', name:'AI Governance &amp; Safety', desc:'Risk frameworks, procurement standards, and accountability mechanisms designed for developing-country AI governance realities.' },
      { icon:'🎓', name:'AI Practitioners Programme', desc:'Structured training that equips policymakers and civil servants with the skills to understand, scrutinise, and govern AI systems.' }
    ]
  },
  education: {
    title: 'Education',
    intro: 'From early childhood through workforce pathways, Kernel evaluates which education investments deliver the greatest learning and economic returns — generating the evidence policymakers and funders need to spend smarter.',
    services: [
      { icon:'🧒', name:'Early Childhood Education', desc:'Rigorous evaluation of ECD programmes for developmental outcomes, equity, and cost per child reached — the highest-return investment in development.' },
      { icon:'📚', name:'School Quality &amp; Learning', desc:'We identify which school-level interventions produce measurable gains in literacy and numeracy per dollar invested.' },
      { icon:'🎯', name:'Tertiary to Employment', desc:'Evaluation of the links between higher education, skills training, and employment — what actually converts degrees into jobs.' }
    ]
  },
  behavioural: {
    title: 'Behavioural Science &amp; Nudge Design',
    intro: 'A well-designed nudge can achieve the same outcome as an expensive programme at a fraction of the cost. Kernel diagnoses behavioural barriers, designs interventions, and rigorously tests what produces the greatest change at the lowest cost.',
    services: [
      { icon:'🧠', name:'Behavioural Diagnostics', desc:'Mapping the cognitive barriers and decision-point failures that drive the problem — identifying where a low-cost nudge can produce high-value change.' },
      { icon:'🎲', name:'Nudge Design &amp; A/B Testing', desc:'Design, test, and iterate low-cost interventions using randomised trials to find what works best.' },
      { icon:'🏛️', name:'Choice Architecture &amp; Policy Design', desc:'Redesigning public programmes using choice architecture — guiding citizens toward better outcomes without restricting freedom.' }
    ]
  },
  governance: {
    title: 'Governance',
    intro: 'Strong governance is not only about accountability — it is about performance. Kernel works with governments to strengthen the systems, incentives, and structures that drive effective public service delivery, integrating cost-effectiveness analysis into every reform.',
    services: [
      { icon:'📊', name:'Institutional Performance', desc:'Diagnosing what drives and what blocks effective institutional performance — identifying high-leverage, evidence-based reform opportunities.' },
      { icon:'💰', name:'Public Financial Management', desc:'Helping governments spend better — analysing budget efficiency and building the evidence base for higher-value public investment decisions.' },
      { icon:'🔍', name:'Accountability &amp; Anti-Corruption', desc:'Designing accountability systems and anti-corruption frameworks that create genuine incentives for transparent, performance-oriented governance.' }
    ]
  },
  agriculture: {
    title: 'Agriculture',
    intro: 'Agriculture employs the majority of working people in many developing countries yet generates persistently low returns. Kernel identifies which interventions deliver the highest income gains per resource invested — in the specific contexts where they are deployed.',
    services: [
      { icon:'🌾', name:'Agricultural Intervention Evaluation', desc:'Rigorous causal evaluation of extension services, input subsidies, irrigation schemes — establishing which produce real income and productivity gains.' },
      { icon:'🌍', name:'Climate-Smart Agriculture', desc:'Evaluating which climate-smart practices deliver the strongest combination of income maintenance, resilience, and sustainability.' },
      { icon:'🤝', name:'Market Linkages &amp; Cooperatives', desc:'Assessing which market linkage and cooperative models actually increase farmer income, and by how much.' }
    ]
  },
  jobs: {
    title: 'Quality Jobs',
    intro: 'The developing world does not lack people who want to work — it lacks the infrastructure of opportunity. Kernel evaluates which labour market interventions produce the most durable employment outcomes, at a cost institutions can replicate and scale.',
    services: [
      { icon:'📈', name:'Labour Market Analysis', desc:'Identifying structural barriers and highest-return opportunities for job creation — the evidence base for employment policy decisions.' },
      { icon:'🛠️', name:'Skills &amp; Training Evaluation', desc:'Evaluating whether training programmes produce jobs — measuring placement rates, income gains, and cost per employed graduate.' },
      { icon:'🏢', name:'Enterprise &amp; Entrepreneurship', desc:'Evaluating business development support and access-to-finance programmes for job creation per unit of investment.' }
    ]
  },
  health: {
    title: 'Health',
    intro: 'Health systems face enormous need and constrained budgets. Kernel helps policymakers and funders make smarter resource allocation decisions — identifying which health interventions deliver the greatest health gains per dollar in their specific context.',
    services: [
      { icon:'🏥', name:'Health System Cost-Effectiveness', desc:'Evaluating health interventions — from CHW programmes to UHC benefit packages — for cost per DALY averted in real-world delivery contexts.' },
      { icon:'🤱', name:'Maternal &amp; Child Health', desc:'Impact evaluation of maternal health, nutrition, and child survival programmes — the cost-effectiveness evidence health ministries need to scale.' },
      { icon:'🧬', name:'Mental Health &amp; Social Care', desc:'Rigorous evaluation of mental health and social care interventions — building the evidence base in an underfunded, underevaluated field.' }
    ]
  },
  fragility: {
    title: 'Fragility, Conflict &amp; Violence',
    intro: 'Fragile and conflict-affected settings are where rigorous evidence is most needed and hardest to generate. Kernel has the methodology and field experience to produce decision-ready evidence even where standard research approaches are impossible.',
    services: [
      { icon:'🕊️', name:'Conflict Sensitivity &amp; Programming', desc:'Conflict analysis, do-no-harm assessments, and evaluation frameworks adapted for fragile and conflict-affected operating environments.' },
      { icon:'🏗️', name:'Resilience &amp; Humanitarian Response', desc:'Cost-effectiveness evaluation of resilience programmes and humanitarian response — which interventions produce the most durable recovery outcomes.' },
      { icon:'👁️', name:'Violence Prevention &amp; Social Cohesion', desc:'Evaluating violence prevention, GBV, and social cohesion programmes using methods adapted for sensitive and complex contexts.' }
    ]
  }
};

function showExpertise(area){
  var data = expertiseData[area];
  if(!data) return;
  var panel = document.getElementById('expertise-panel');
  var header = document.getElementById('ep-header');
  var body = document.getElementById('ep-body');
  header.innerHTML = '<div style="font-size:10.5px;letter-spacing:2.5px;text-transform:uppercase;color:var(--red);font-weight:500;margin-bottom:10px;">Our Expertise</div><h2 style="font-family:\'Playfair Display\',serif;font-size:32px;font-weight:900;color:var(--blue-dark);">'+data.title+'</h2>';
  var cards = data.services.map(function(s){
    return '<div style="background:#fff;border:1.5px solid var(--border);padding:28px 24px;border-top:3px solid var(--blue);">'
      +'<div style="font-size:30px;margin-bottom:12px;">'+s.icon+'</div>'
      +'<div style="font-family:\'Playfair Display\',serif;font-size:17px;font-weight:700;color:var(--blue-dark);margin-bottom:10px;">'+s.name+'</div>'
      +'<p style="font-size:13px;color:var(--mid);line-height:1.65;font-weight:300;margin-bottom:18px;">'+s.desc+'</p>'
      +'<button onclick="showPage(\'involved\')" style="background:var(--blue);color:#fff;border:none;padding:9px 16px;font-size:12px;font-weight:500;cursor:pointer;font-family:\'DM Sans\',sans-serif;width:100%;">Request Service →</button>'
      +'</div>';
  }).join('');
  body.innerHTML = '<p style="font-size:15px;color:var(--mid);font-weight:300;max-width:720px;line-height:1.75;margin-bottom:36px;">'+data.intro+'</p>'
    +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;">'+cards+'</div>'
    +'<div style="margin-top:24px;"><button onclick="showPage(\'work\');switchTab(\''+area+'\')" style="background:none;border:1.5px solid var(--blue);color:var(--blue);padding:10px 20px;font-size:13px;font-weight:500;cursor:pointer;font-family:\'DM Sans\',sans-serif;">Explore Full '+data.title+' Expertise →</button></div>';
  panel.style.display='block';
  panel.scrollIntoView({behavior:'smooth',block:'start'});
  // Highlight the clicked tile
  document.querySelectorAll('.fi').forEach(function(f){f.style.background='';});
}

function closeExpertise(){
  document.getElementById('expertise-panel').style.display='none';
}

// ── MOBILE NAV ──
function toggleMobileNav(){
  var nav = document.getElementById('nav-links');
  var btn = document.getElementById('hamburger');
  var isOpen = nav.classList.toggle('open');
  btn.classList.toggle('open', isOpen);
}
function closeMobileNav(){
  document.getElementById('nav-links').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}
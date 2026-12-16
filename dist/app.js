const app = document.querySelector('#app')
const storage = 'claude-cert-studio-v1'
const authorCredit = 'Copyright © Riadh MNASRI'
let data = {}
try { data = JSON.parse(localStorage.getItem(storage)) || {} } catch {}
data = {lang:0, track:'CCDV-F', marks:{}, history:[], drafts:{}, checks:{}, ...data}
const save = () => { try { localStorage.setItem(storage,JSON.stringify(data)) } catch {} }
const t = (fr,en) => data.lang ? en : fr
const loc = pair => pair[data.lang]
const track = () => tracks.find(x=>x.id===data.track) || tracks[0]
const domain = id => domains.find(d=>d.id===id)
const questions = () => questionsForTrack(track())
const objectives = () => objectiveBank.filter(item => item.trackId === track().id)
const objectiveById = id => objectiveBank.find(item => item.id === id)
const practiceQuestions = () => questions().filter(q => objectiveFilter ? q.objective === objectiveFilter : !filter || q.domain === filter)
const allLabs = [...labs,...professionalLabs]
const marks = () => data.marks[track().id] || {}
const nav = () => ({home:t('Accueil','Home'),study:t('Programme','Curriculum'),practice:t('Entraînement','Practice'),exam:t('Examens blancs','Mock exams'),labs:t('Ateliers','Labs'),news:t('Nouveautés','What’s new'),progress:t('Progression','Progress')})
let page = 'home', filter = '', objectiveFilter = '', review = null
let run = data.run || null
if(run) data.track=run.track
const esc = str => String(str ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn = (label,action,value='',primary=false,extra='') => `<button class="btn ${primary?'primary':''}" data-action="${action}" data-value="${value}" ${extra}>${label}</button>`
const link = (label,url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
const lead = (title,desc) => `<div class="lead"><div class="eyebrow">${track().id} · ${track().level}</div><h1>${title}</h1><p>${desc}</p></div>`
const percent = (a,b) => b ? Math.round(a/b*100) : 0
const coverage = (qs,m) => percent(qs.filter(q=>Object.hasOwn(m,q.id)).length,qs.length)
const bar = (n) => `<div class="bar" role="progressbar" aria-label="${t('Couverture','Coverage')}" aria-valuenow="${n}"><span style="width:${n}%"></span></div>`
function selector() {
  return `<label>${t('Certification','Certification')}<select id="track" ${run?'disabled':''}>${tracks.map(x=>`<option value="${x.id}" ${x.id===track().id?'selected':''}>${x.role} · ${x.level}</option>`).join('')}</select></label>`
}
function home() {
  return `<section class="hero"><div>
    <div class="eyebrow">${t('Associate, Developer et Architect','Associate, Developer, and Architect')}</div>
    <h1>${t('Préparez votre certification Claude.','Study for your Claude certification.')}</h1>
    <p>${t('Choisissez votre parcours, révisez les notions au programme et entraînez-vous sur des cas corrigés.','Choose your track, review the exam topics, and practise with worked examples.')}</p>
    <div class="actions">${btn(t('Commencer à réviser','Start studying'),'nav','study',true)}${btn(t('Voir les examens blancs','Browse mock exams'),'nav','exam')}</div>
    <small class="hero-credit">${authorCredit}</small></div><aside class="study-index"><h2>${t('À travailler','What to study')}</h2><ul>
    <li><button data-action="nav" data-value="study">${t('Fiches et cas commentés','Study notes and worked examples')}</button></li>
    <li><button data-action="nav" data-value="practice">${t('Questions avec corrigés','Questions with explanations')}</button></li>
    <li><button data-action="nav" data-value="labs">${t('Ateliers pratiques','Hands-on labs')}</button></li>
    </ul></aside></section>
    <div class="stats">${[[tracks.length,t('Parcours de certification','Certification tracks')],[bank.length,t('Questions et variantes','Questions and variants')],[allLabs.length,t('Ateliers pratiques','Hands-on labs')],['FR / EN',t('Deux langues','Two languages')]].map(([number,label])=>`<div class="stat"><b>${number}</b><span>${label}</span></div>`).join('')}</div>
    <section><div class="section-head"><div><h2>${t('Choisissez votre parcours','Choose your track')}</h2></div></div>
    <div class="track-grid">${tracks.map(x=>{
      const n=coverage(questionsForTrack(x),data.marks[x.id]||{})
      return `<article class="card" data-track="${x.id}"><div class="card-top"><small class="track-code">${x.id}</small><span class="badge">${x.level}</span></div><h3>Claude ${x.role}</h3><p>${loc(x.desc)}</p><small>${n}% ${t('des questions abordées','of questions attempted')}</small>${bar(n)}${btn(t('Ouvrir le parcours','Open track'),'track',x.id)}</article>`
    }).join('')}</div></section>`
}
function study() {
  const x=track()
  return lead(t('Programme de révision','Study curriculum'),loc(x.desc))+`<div class="toolbar">${selector()}</div>
    <div class="callout">${x.size} ${t('questions à l’examen officiel','official exam questions')} · ${x.time} min · ${link(x.previous?t('Guide à partir du 7 décembre 2026','Guide from December 7, 2026'):t('Guide officiel','Official guide'),x.guide)} ${x.previous?' · '+link(t('Guide avant le 7 décembre 2026','Guide before December 7, 2026'),x.previous):''}</div><br>
    <div class="grid">${Object.entries(x.weights).map(([id,weight])=>{
      const d=domain(id), qs=questions().filter(q=>q.domain===id), n=coverage(qs,marks())
      const skills=objectives().filter(item=>item.domain===id)
      return `<article class="card"><div class="spread"><span class="badge">${weight}% ${t('du référentiel','exam weight')}</span><small class="subtle">${skills.length} ${t('objectifs','objectives')}</small></div><h3>${loc(d.name)}</h3><p>${loc(d.lesson)}</p>
      <div class="objective-list">${skills.map(item=>`<details class="answer"><summary>${loc(item.title)}</summary><p><strong>${t('À retenir','Study note')}</strong> · ${loc(item.rule)}</p><p><strong>${t('Cas','Case')}</strong> · ${loc(item.scenario)}</p><p><strong>${t('Vérification','Check')}</strong> · ${loc(item.evidence)}</p>${btn(t('Tester cette compétence','Practice this objective'),'objective',item.id)}</details>`).join('')}</div>
      ${bar(n)}${link(t('Documentation officielle','Official documentation'),d.doc)}${btn(t('Pratiquer ce domaine','Practice this domain'),'domain',id)}</article>`
    }).join('')}</div>`
}
function practice() {
  const pool=practiceQuestions()
  const errors=pool.filter(q=>marks()[q.id]===false)
  return lead(t('Entraînement ciblé','Focused practice'),t('Répondez à des mises en situation avec un corrigé immédiat.','Answer scenario questions with immediate explanations.'))+
    `<div class="toolbar">${selector()}<label>${t('Domaine','Domain')}<select id="domain"><option value="">${t('Tous les domaines','All domains')}</option>${Object.keys(track().weights).map(id=>`<option value="${id}" ${id===filter?'selected':''}>${loc(domain(id).name)}</option>`).join('')}</select></label></div>
    ${objectiveFilter?`<p class="callout">${t('Compétence ciblée','Selected objective')} · ${loc(objectiveById(objectiveFilter).title)} ${btn(t('Tout le domaine','Whole domain'),'domain',filter)}</p>`:''}
    <div class="grid"><article class="card"><h3>${t('Série d’entraînement','Practice set')}</h3><p>${pool.length} ${t('questions disponibles. Chaque série propose jusqu’à 15 questions en donnant la priorité aux inédites.','available questions. Each set offers up to 15 items and prioritizes unseen questions.')}</p>${btn(t('Commencer la série','Start practice'),'start','practice',true)}</article>
    <article class="card"><h3>${t('Revoir mes erreurs','Review my mistakes')}</h3><p>${errors.length} ${t('questions à retravailler selon votre dernière réponse.','questions to revisit based on your last answer.')}</p>${btn(t('Reprendre les erreurs','Retry mistakes'),'start','errors',false,errors.length?'':'disabled')}</article></div>`
}
function exam() {
  const x=track()
  return lead(t('Examens blancs','Mock exams'),t('Répondez en anglais. Le corrigé et les résultats par domaine s’affichent à la fin.','Answer in English. See explanations and domain results after submission.'))+`<div class="toolbar">${selector()}</div>
    ${x.previous?`<p class="callout">${t('Les sujets longs suivent le guide applicable à partir du 7 décembre 2026.','Full-length mocks use the guide effective December 7, 2026.')} ${link(t('Guide officiel','Official guide'),x.guide)}</p>`:''}
    <div class="grid exam-grid">
      ${['A','B'].map(letter=>`<article class="card"><span class="badge">${x.size} ${t('questions','questions')} · ${x.time} min</span><h3>${t('Sujet','Form')} ${letter}</h3>
      <p>${t('60 questions notées, réparties selon les pondérations du guide.','60 scored questions distributed according to the exam guide weights.')} ${x.size>60?t('10 questions pilotes sont mélangées au sujet.','10 pilot questions are mixed into the form.'):''}</p>
      ${btn(t('Démarrer le sujet','Start form')+' '+letter,'start','form-'+letter,true)}</article>`).join('')}
      <article class="card"><span class="badge">20 ${t('questions','questions')} · 35 min</span><h3>${t('Simulation courte','Short mock exam')}</h3>
      <p>${t('Un tirage aléatoire couvrant les grands domaines du parcours.','A randomized set covering the major domains of the track.')}</p>${btn(t('Lancer la simulation courte','Start short mock'),'start','exam')}</article>
    </div><p class="exam-note">${t('Les sujets A et B utilisent des questions distinctes. Certains cas reviennent sous un autre angle. Le score est un pourcentage brut de préparation.','Forms A and B use distinct items. Some cases return from a different angle. Scores report raw practice accuracy.')}</p>`
}
function labCard(l) {
  return `<article class="card"><small class="eyebrow">${loc(domain(l.domain).name)}${l.trackId?' · '+l.trackId:''}</small><h3>${loc(l.title)}</h3><p>${loc(l.task)}</p>
    ${l.fixture?`<pre class="lab-fixture" tabindex="0" aria-label="${t('Données du dossier','Case data')}">${esc(Array.isArray(l.fixture)?loc(l.fixture):l.fixture)}</pre>`:''}
    <label class="draft-label">${t('Votre solution','Your solution')}<textarea data-draft="${l.id}">${esc(data.drafts[l.id])}</textarea></label>
    <details ${data.checks[l.id]?.some(Boolean)?'open':''}><summary>${t('Grille de correction','Review rubric')}</summary>${l.criteria.map((c,i)=>`<label class="check"><input type="checkbox" data-lab="${l.id}" value="${i}" ${data.checks[l.id]?.[i]?'checked':''}>${loc(c)}</label>`).join('')}</details>
    ${l.solution?`<details><summary>${t('Solution de référence','Reference solution')}</summary><ol>${l.solution.map(step=>`<li>${loc(step)}</li>`).join('')}</ol></details>`:''}
    ${link(t('Documentation officielle','Official documentation'),domain(l.domain).doc)}</article>`
}
function labPage() {
  return lead(t('Ateliers pratiques','Hands-on labs'),t('Rédigez votre solution ou réalisez-la dans un dépôt de test. Les brouillons sont conservés dans ce navigateur.','Draft your solution or implement it in a test repo. Drafts are saved in this browser.'))+
    `<section class="lab-section"><h2>${t('Dossiers Professional','Professional case studies')}</h2><div class="grid">${professionalLabs.map(labCard).join('')}</div></section>
    <section class="lab-section"><h2>${t('Ateliers par domaine','Domain labs')}</h2><div class="grid">${labs.map(labCard).join('')}</div></section>`
}
function newsPage() {
  const items=window.NEWS||[]
  const fmt=(d)=>new Date(d+'T12:00:00').toLocaleDateString(t('fr-FR','en-GB'),{day:'numeric',month:'long',year:'numeric'})
  return lead(t('Nouveautés','What’s new'),t('Les changements récents de Claude qui comptent pour la préparation, datés et vérifiés dans les journaux officiels. Mis à jour chaque semaine.','Recent Claude changes that matter for your preparation, dated and checked against the official changelogs. Updated weekly.'))+
    `<p class="callout">${t('Dernière mise à jour','Last updated')} · ${fmt(window.NEWS_UPDATED)} · ${link(t('Journal Claude','Claude changelog'),'https://claude.com/changelog')} · ${link(t('Journal Claude Code','Claude Code changelog'),'https://code.claude.com/docs/en/changelog')}</p>
    <div class="grid">${items.map(n=>`<article class="card"><div class="card-top"><span class="badge">${esc(n.tag)}</span><small class="subtle">${fmt(n.date)}</small></div><p>${esc(t(n.fr,n.en))}</p></article>`).join('')}</div>
    <p class="exam-note">${t('L’examen évalue les principes plus que les numéros de version : servez-vous de ce journal pour repérer les notions nouvelles, puis révisez le domaine concerné.','The exam tests principles more than version numbers: use this log to spot new concepts, then review the related domain.')}</p>`
}
function progress() {
  const attempts=data.history.filter(h=>h.track===track().id)
  const m=marks()
  return lead(t('Votre progression','Your progress'),t('Retrouvez vos résultats sur cet appareil et repérez les domaines à reprendre.','Review results on this device and identify areas to revisit.'))+`<div class="toolbar">${selector()}</div>
    <div class="stats">${[[coverage(questions(),m)+'%',t('Couverture','Coverage')],[Object.values(m).filter(Boolean).length,t('Questions maîtrisées au dernier essai','Correct on last attempt')],[attempts.filter(a=>a.exam).length,t('Examens blancs terminés','Mocks completed')],[allLabs.filter(l=>l.criteria.every((_,i)=>data.checks[l.id]?.[i])).length,t('Ateliers autoévalués','Self-assessed labs')]].map(([v,l])=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
    <div class="grid"><section class="card"><h3>${t('Maîtrise par domaine','Domain performance')}</h3>${Object.keys(track().weights).map(id=>{
      const qs=questions().filter(q=>q.domain===id), correct=qs.filter(q=>m[q.id]===true).length
      return `<div class="spread"><span>${loc(domain(id).name)}</span><b>${correct}/${qs.length}</b></div>${bar(percent(correct,qs.length))}`
    }).join('')}</section><section class="card"><h3>${t('Sessions récentes','Recent sessions')}</h3>${attempts.slice(0,12).map(a=>`<div class="spread"><span>${new Date(a.date).toLocaleDateString(t('fr-FR','en-GB'))} · ${a.exam?t('Examen blanc','Mock exam'):t('Entraînement','Practice')}</span><b>${a.score}/${a.total}</b></div>`).join('')||`<p>${t('Aucune session terminée.','No completed sessions yet.')}</p>`}${btn(t('Revoir mes erreurs','Review my mistakes'),'errors')}</section></div>
    <section class="card objective-progress"><h3>${t('Résultats par compétence','Performance by objective')}</h3>${Object.keys(track().weights).map(id=>`<details class="answer"><summary>${loc(domain(id).name)}</summary>${objectives().filter(item=>item.domain===id).map(item=>{
      const qs=questions().filter(q=>q.objective===item.id)
      const attempted=qs.filter(q=>Object.hasOwn(m,q.id))
      const hits=attempted.filter(q=>m[q.id]).length
      return `<div class="objective-result"><span>${loc(item.title)}</span><small>${attempted.length?`${hits}/${attempted.length} ${t('correctes','correct')}`:t('À découvrir','Not attempted')}</small>${btn(t('Pratiquer','Practice'),'objective',item.id)}</div>`
    }).join('')}</details>`).join('')}</section>`
}
function shuffle(array) {
  const copy=[...array]
  for(let i=copy.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
const qById=id=>bank.find(q=>q.id===id)
function start(mode) {
  const formIndex=['form-A','form-B'].indexOf(mode)
  const form=formIndex<0?null:mockForms(track())[formIndex]
  const isExam=mode==='exam'||Boolean(form)
  let pool=form?form.ids.map(qById):isExam?questions():practiceQuestions()
  if(mode==='errors') pool=pool.filter(q=>marks()[q.id]===false)
  if(!pool.length) return
  if(mode==='exam') {
    const groups=Object.entries(track().weights).map(([id,weight])=>({weight,items:shuffle(pool.filter(q=>q.domain===id)),count:0}))
    const selected=[]
    for(const group of groups) {
      if(group.items.length) { selected.push(group.items.shift()); group.count++ }
    }
    while(selected.length<Math.min(20,pool.length)) {
      const next=groups.filter(g=>g.items.length).sort((a,b)=>b.weight/(b.count+1)-a.weight/(a.count+1))[0]
      selected.push(next.items.shift()); next.count++
    }
    pool=shuffle(selected)
  } else {
    pool=shuffle(pool)
    if(!isExam && mode!=='errors') pool.sort((a,b)=>Number(Object.hasOwn(marks(),a.id))-Number(Object.hasOwn(marks(),b.id)))
    if(!isExam && mode!=='errors') pool=pool.slice(0,15)
  }
  run={track:track().id,exam:isExam,ids:pool.map(q=>q.id),orders:Object.fromEntries(pool.map(q=>[q.id,shuffle([0,1,2,3])])),answers:{},graded:{},i:0,trialIds:form?.trialIds||[],form:form?mode.at(-1):null,deadline:isExam?Date.now()+60000*(form?track().time:35):null}
  review=null
  sync()
  render(true)
}
const sync=()=>{data.run=run;save()}
const correct=(q,answers)=>answers.length===q.correct.length && q.correct.every(x=>answers.includes(x))
function mark(q,result) {
  data.marks[track().id] ||= {}
  data.marks[track().id][q.id]=result
}
function finish() {
  const session=run
  if(!session) return
  const items=session.ids.map(id=>{
    const q=qById(id), answers=session.answers[id]||[]
    const ok=correct(q,answers)
    if(session.exam || Object.hasOwn(session.graded,id)) mark(q,ok)
    return {q,answers,ok,trial:session.trialIds?.includes(id)||false}
  })
  const scored=items.filter(i=>!i.trial)
  const score=scored.filter(i=>i.ok).length
  data.history.unshift({track:session.track,exam:session.exam,form:session.form,date:Date.now(),score,total:scored.length})
  data.history=data.history.slice(0,80)
  review={items,scored,score,exam:session.exam,form:session.form}
  page=session.exam?'exam':'practice'
  run=null
  sync()
  render(true)
}
function sessionPage() {
  const q=qById(run.ids[run.i])
  const answers=run.answers[q.id]||[], graded=Object.hasOwn(run.graded,q.id)
  const l=run.exam?1:data.lang
  const picker=run.exam?`<nav class="pager" aria-label="${t('Questions de la session','Session questions')}">${run.ids.map((id,i)=>{
    const answered=run.answers[id]?.length===qById(id).correct.length
    const label=t('Question','Question')+' '+(i+1)+(answered?' ✓':'')
    const attrs=`${i===run.i?'aria-current="step"':''} aria-label="${label}"`
    return btn(i+1,'jump',i,i===run.i,attrs).replace('class="btn ','class="btn '+(answered?'answered ':''))
  }).join('')}</nav>`:''
  return `<div class="narrow stack"><div class="session-status" id="session-status"><div class="spread"><div><span class="eyebrow">${track().id}${run.form?' / '+run.form:''}</span> · ${t('Question','Question')} ${run.i+1}/${run.ids.length}</div>${run.exam?'<time class="timer" id="timer"></time>':''}</div>
  ${bar(percent(run.i+1,run.ids.length))}</div><article class="card question"><span class="badge">${loc(domain(q.domain).name)}</span><h2 tabindex="-1" id="question" lang="${run.exam?'en':t('fr','en')}">${q.prompt[l]}</h2>
  <fieldset class="options" lang="${run.exam?'en':t('fr','en')}" ${graded?'disabled':''}><legend>${q.correct.length===1?(run.exam?'Choose one answer':t('Choisissez une réponse','Choose one answer')):(run.exam?'Choose two answers':t('Choisissez deux réponses','Choose two answers'))}</legend>
  ${run.orders[q.id].map(i=>`<label class="option ${graded&&q.correct.includes(i)?'right':graded&&answers.includes(i)?'wrong':''}"><input type="${q.correct.length===1?'radio':'checkbox'}" name="answer" value="${i}" ${answers.includes(i)?'checked':''}><span>${q.options[i][l]}</span></label>`).join('')}</fieldset>
  ${graded?`<div class="feedback ${run.graded[q.id]?'right':'wrong'}" role="status" id="answer-feedback" tabindex="-1"><strong>${run.graded[q.id]?t('Bonne réponse','Correct'):t('À revoir','Needs review')}</strong><p>${q.why[l]}</p></div>`:''}
  <div class="actions">${run.exam?btn(t('Précédente','Previous'),'step','-1',false,run.i?'':'disabled'):''}
  ${run.exam||graded?btn(run.i===run.ids.length-1?t('Terminer','Finish'):t('Suivante','Next'),run.i===run.ids.length-1?'finish':'step','1',true):btn(t('Vérifier','Check answer'),'grade','',true,answers.length===q.correct.length?'':'disabled')}
  ${run.exam&&run.i!==run.ids.length-1?btn(t('Terminer l’examen','Submit exam'),'finish'):''}</div></article>
  ${run.exam?(run.ids.length>20?`<details class="card question-picker"><summary>${t('Accéder à une question','Jump to a question')}</summary>${picker}</details>`:picker):
  btn(t('Quitter la série','Leave practice set'),'leave')}
  </div>`
}
function results() {
  const {score,items,scored,form}=review
  return `<div class="narrow stack">${lead(t('Bilan de la session','Session results'),`${form?t('Sujet','Form')+' '+form+' · ':''}${score}/${scored.length} · ${percent(score,scored.length)}% ${t('de bonnes réponses','correct')}`)}
    <div class="card"><h3>${t('Résultats par domaine','Domain results')}</h3>${[...new Set(scored.map(i=>i.q.domain))].map(id=>{
      const group=scored.filter(i=>i.q.domain===id)
      return `<div class="spread"><span>${loc(domain(id).name)}</span><b>${group.filter(i=>i.ok).length}/${group.length}</b></div>`
    }).join('')}</div>
    <div class="card"><h3>${t('Corrigé détaillé','Answer review')}</h3>${items.map(({q,answers,ok,trial},i)=>`<details class="answer"><summary>${i+1}. ${ok?'✓':'○'} ${loc(q.prompt)}${trial?' · '+t('Pilote','Pilot item'):''}</summary><p><strong>${t('Votre réponse','Your answer')}</strong> · ${answers.map(j=>loc(q.options[j])).join(' / ')||t('Sans réponse','Unanswered')}</p><p><strong>${t('Réponse attendue','Expected answer')}</strong> · ${q.correct.map(j=>loc(q.options[j])).join(' / ')}</p><p>${loc(q.why)}</p>${q.objective?btn(t('Retravailler cette compétence','Practice this objective'),'objective',q.objective):''}</details>`).join('')}</div>
    <div class="actions">${btn(t('Retour à la préparation','Back to preparation'),'nav',page,true)}${btn(t('Voir ma progression','View my progress'),'nav','progress')}</div></div>`
}
const views={home,study,practice,exam,labs:labPage,news:newsPage,progress}
function render(focus=false) {
  document.documentElement.lang=t('fr','en')
  app.innerHTML=`<a class="skip" href="#main">${t('Aller au contenu','Skip to content')}</a><header><div class="top"><a href="#" class="brand" data-action="nav" data-value="home"><i aria-hidden="true">CS</i>Claude Cert Studio</a>
  <nav class="nav" aria-label="${t('Navigation principale','Main navigation')}">${Object.entries(nav()).map(([key,label])=>`<button data-action="nav" data-value="${key}" ${key===page?'aria-current="page"':''}>${label}</button>`).join('')}</nav><div class="langs" aria-label="${t('Langue','Language')}"><button data-action="lang" data-value="0" lang="fr" aria-label="Français" aria-pressed="${data.lang===0}">FR</button><button data-action="lang" data-value="1" lang="en" aria-label="English" aria-pressed="${data.lang===1}">EN</button></div></div></header>
    <main id="main" tabindex="-1">${run?sessionPage():review?results():views[page]()}<footer class="foot"><div class="footer-credit"><small>${authorCredit}</small><span>${t('Préparation indépendante · Questions originales','Independent preparation · Original questions')}</span></div>${link('Anthropic Partner Academy','https://anthropic-partners.skilljar.com/page/partner-certifications')} ${link(t('FAQ des certifications','Certification FAQ'),'https://anthropic-partners.skilljar.com/page/faq-certifications')}</footer></main>`
  tick()
  if(focus) {
    const question=document.querySelector('#question')
    if(question) document.querySelector('#session-status').scrollIntoView({block:'start'})
    else window.scrollTo(0,0)
    const target=question||document.querySelector('#main')
    target.focus({preventScroll:true})
  }
}
function tick() {
  if(!run?.exam) return
  const left=Math.max(0,Math.ceil((run.deadline-Date.now())/1000))
  if(!left) {finish();return}
  const timer=document.querySelector('#timer')
  if(timer) timer.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
app.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]')
  if(!button) return
  event.preventDefault()
  const {action,value}=button.dataset
  if(action==='lang'){data.lang=Number(value);save();render();app.querySelector(`[data-action="lang"][data-value="${value}"]`).focus();return}
  if(action==='nav' || action==='track' || action==='domain' || action==='objective' || action==='errors') {
    if(run && !window.confirm(t('Quitter la session en cours ?','Leave the current session?'))) return
    run=null; review=null
    objectiveFilter=action==='objective'?value:''
    filter=objectiveFilter?objectiveById(objectiveFilter).domain:action==='domain'?value:''
    if(action==='track') data.track=value
    page=action==='nav'?value:action==='track'?'study':'practice'
    sync()
    if(action==='errors' && questions().some(q=>marks()[q.id]===false)) start('errors')
    else render(true)
    return
  }
  if(action==='start') {start(value);return}
  if(!run) return
  if(action==='step') run.i+=Number(value)
  if(action==='jump') run.i=Number(value)
  if(action==='grade') {
    const q=qById(run.ids[run.i]), answers=run.answers[q.id]||[]
    if(answers.length!==q.correct.length) return
    const ok=correct(q,answers)
    run.graded[q.id]=ok; mark(q,ok)
    sync()
    render()
    const feedback=document.querySelector('#answer-feedback')
    feedback.focus({preventScroll:true})
    if(window.matchMedia('(max-width: 680px)').matches) feedback.scrollIntoView({block:'center'})
    return
  }
  if(action==='finish') {
    if(run.exam && run.ids.some(id=>run.answers[id]?.length!==qById(id).correct.length)
      && !window.confirm(t('Certaines réponses sont incomplètes. Terminer quand même ?','Some answers are incomplete. Submit anyway?'))) return
    finish();return
  }
  if(action==='leave') run=null
  sync();render(true)
})
app.addEventListener('change',event=>{
  const el=event.target
  if(el.id==='track'){data.track=el.value;filter='';objectiveFilter='';save();render();document.querySelector('#track').focus();return}
  if(el.id==='domain'){filter=el.value;objectiveFilter='';render();document.querySelector('#domain').focus();return}
  if(el.dataset.lab!==undefined){(data.checks[el.dataset.lab] ||= [false,false,false])[el.value]=el.checked;save();return}
  if(el.name==='answer'&&run){
    const q=qById(run.ids[run.i])
    let selected=[...app.querySelectorAll('[name=answer]:checked')].map(input=>Number(input.value))
    if(selected.length>q.correct.length){el.checked=false;selected=selected.filter(i=>i!==Number(el.value))}
    run.answers[q.id]=selected
    sync()
    const grade=app.querySelector('[data-action=grade]')
    if(grade) grade.disabled=selected.length!==q.correct.length
    const jump=app.querySelector(`[data-action=jump][data-value="${run.i}"]`)
    if(jump) {jump.classList.toggle('answered',selected.length===q.correct.length);jump.setAttribute('aria-label',t('Question','Question')+' '+(run.i+1)+(selected.length===q.correct.length?' ✓':''))}
  }
})
app.addEventListener('input',event=>{
  if(event.target.dataset.draft!==undefined){data.drafts[event.target.dataset.draft]=event.target.value;save()}
})
if(run) page=run.exam?'exam':'practice'
render()
setInterval(tick,500)

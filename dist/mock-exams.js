const coreQuestions = [...bank]

function paired(a, b) {
  return [a[0] + ' ' + b[0], a[1] + ' ' + b[1]]
}

for (const objective of objectiveBank) {
  const {id, domain, trackId, scenario, rule, evidence} = objective
  const domainPeers = objectiveBank.filter(item => item.domain === domain && item.scenario !== scenario)
  const peers = [...domainPeers.filter(item => item.trackId === trackId),
                 ...domainPeers.filter(item => item.trackId !== trackId),
                 ...objectiveBank.filter(item => item.domain !== domain && item.scenario !== scenario)]
  const distinct = [...new Map(peers.map(item => [item.scenario[0], item])).values()]
  const alternatives = distinct.slice(0, 3)
  const context = item => item.scenario.map(value => value.replace(/\.$/, ''))
  const rationale = paired(rule, evidence)
  const templates = [
    {stem:paired(scenario, ['Quelle intervention répond le plus directement au problème ?', 'Which intervention most directly addresses the problem?']),
     options:[rule, ...alternatives.map(item => item.rule)], correct:[0]},
    {stem:paired(scenario, ['Quel résultat vérifier avant de considérer le cas résolu ?', 'Which result should you verify before considering the case resolved?']),
     options:[evidence, ...alternatives.map(item => item.evidence)], correct:[0]},
    {stem:paired(['Vous pouvez mettre en œuvre cette intervention.', 'You can implement this intervention.'], paired(rule, ['Quel cas justifie le mieux de la prioriser ?', 'Which case most directly calls for prioritizing it?'])),
     options:[context(objective), ...alternatives.map(context)], correct:[0]},
    {stem:paired(scenario, ['Quelles deux propositions forment un plan de correction et son test ?', 'Which two statements form a remediation plan and its check?']),
     options:[rule, evidence, alternatives[0].rule, alternatives[1].evidence], correct:[0,1]}
  ]
  templates.forEach(({stem, options, correct}, index) => {
    bank.push({id:id+'-q'+(index+1), domain, trackId, objective:id, prompt:stem, options, why:rationale, correct})
  })
}

const questionsForTrack = track => bank.filter(q => q.trackId ? q.trackId === track.id : q.domain in track.weights)

function distribute(total, weights) {
  const entries = Object.entries(weights).map(([domain, weight]) => {
    const exact = total * weight / 100
    return {domain, count:Math.floor(exact), remainder:exact-Math.floor(exact)}
  })
  let remaining = total - entries.reduce((sum, item) => sum + item.count, 0)
  for (const item of [...entries].sort((a,b) => b.remainder-a.remainder)) {
    if (remaining === 0) break
    item.count++
    remaining--
  }
  return Object.fromEntries(entries.map(({domain,count}) => [domain,count]))
}

function mockForms(track) {
  const scored = distribute(60, track.weights)
  const pilots = distribute(track.size - 60, track.weights)
  const forms = [0,1].map(() => ({ids:[], trialIds:[]}))
  for (const domain of Object.keys(track.weights)) {
    const objectives = objectiveBank.filter(o => o.trackId === track.id && o.domain === domain)
    const core = coreQuestions.filter(q => q.domain === domain)
    const used = new Set()
    for (const form of [0,1]) {
      const pool = [1,3].flatMap(base => objectives.map((o,index) => o.id+'-q'+(base+(index+form)%2)))
      core.forEach((q,i) => { if (i%2 === form) pool.splice(Math.min(objectives.length+i,pool.length),0,q.id) })
      const quota = scored[domain]+pilots[domain]
      const picked = pool.slice(0,quota)
      picked.forEach(id => used.add(id))
      forms[form].ids.push(...picked)
    }
    const reserve = [...core.map(q=>q.id), ...objectives.flatMap(o=>[1,2,3,4].map(v=>o.id+'-q'+v))]
                      .filter(id=>!used.has(id))
    for (const form of forms) {
      const current = form.ids.filter(id=>bank.find(q=>q.id===id).domain===domain)
      const needed = scored[domain]+pilots[domain]-current.length
      if (needed > reserve.length) throw Error(track.id+' '+domain+' needs '+needed+' items')
      const rest = reserve.splice(0,needed)
      form.ids.push(...rest)
      form.trialIds.push(...[...current,...rest].slice(scored[domain]))
    }
  }
  return forms
}

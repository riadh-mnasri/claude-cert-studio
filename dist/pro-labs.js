const professionalLabs = [
  {
    id:'trace-regression', trackId:'CCDV-P', domain:'incident',
    title:split('Incident sur un agent de rapprochement~Reconciliation agent incident'),
    task:split('Identifiez la première divergence, décidez quoi faire dans les cinq prochaines minutes, puis décrivez un test qui éviterait la récidive.~Identify the first divergence, decide what to do in the next five minutes, and design a test to prevent recurrence.'),
    fixture:`10:00 rollout=5% stable=v14 candidate=v15
10:03 control.error=0.8% candidate.error=7.6%
trace=9ab agent=v15 tool_schema=v4 backend_contract=v3
+14ms  tool.read_invoice args={"invoice_ref":"I-640"}
+18ms  backend 400 REQUIRED_FIELD invoice_id
+175ms retry#1 400
+430ms retry#2 400
+535ms fallback model=stable schema=v4 => 400`,
    criteria:[
      split('Je distingue le défaut d’intégration de l’amplification par les relances.~I distinguish the integration defect from retry amplification.'),
      split('Je décris le retour arrière et le test de compatibilité.~I describe rollback and compatibility testing.')
    ],
    solution:[
      split('Arrêter le canari, remettre l’artefact stable v14 avec le contrat v3 et conserver les traces. Le modèle de secours ne corrige rien puisqu’il continue d’émettre le schéma v4.~Halt the canary, restore the stable v14 bundle with contract v3, and keep the traces. Model fallback cannot help because it still uses schema v4.'),
      split('Le premier écart est invoice_ref contre invoice_id. Le 400 est une erreur de contrat. Supprimer les relances pour cette classe réduit la charge mais la correction reste l’alignement du schéma.~The first divergence is invoice_ref versus invoice_id. A 400 is a contract error. Removing retries for this class reduces load, while the actual fix is schema alignment.'),
      split('Tester v3 et v4 contre les consommateurs déployés et rejouer I-640 sur une fixture. Pour le prochain canari, bloquer si le taux d’erreur dépasse le contrôle de 2 points pendant cinq minutes, avec au moins 100 requêtes de canari.~Test v3 and v4 against deployed consumers and replay I-640 using a fixture. For the next canary, halt if errors exceed control by 2 percentage points for five minutes, with at least 100 canary requests.')
    ]
  },
  {
    id:'capacity-and-cost', trackId:'CCDV-P', domain:'model',
    title:split('Capacité, coût et latence sous charge~Capacity, cost, and latency under load'),
    task:split('Calculez le débit de tokens sous le trafic prévu. Choisissez quels travaux isoler et proposez deux métriques de validation qui protègent l’usage interactif.~Calculate token throughput at the expected load. Decide which work to isolate and propose two validation metrics protecting interactive usage.'),
    fixture:[`Plafond : 150 000 tokens d’entrée/min, 200 requêtes/min
Interactif : 80 req/min × 1 200 tokens d’entrée
Fond : 30 req/min × 2 400 tokens d’entrée
p95 interactif : 1,8 s ; plafond : 2,5 s
Fenêtre de livraison du fond : 4 h`,`limit: 150,000 input tokens / minute, 200 requests / minute
interactive: 80 req/min × 1,200 input tokens
background: 30 req/min × 2,400 input tokens
interactive baseline p95: 1.8 s; budget: 2.5 s
background delivery window: 4 h`],
    criteria:[
      split('Je calcule le quota contraignant et la marge disponible.~I calculate the binding quota and remaining headroom.'),
      split('Je sépare le débit de fond et les critères de service interactif.~I separate background throughput and interactive service criteria.')
    ],
    solution:[
      split('80 × 1 200 + 30 × 2 400 = 168 000 tokens/min, soit 18 000 au-dessus du plafond. Les 110 requêtes/min respectent le quota de requêtes. Après le trafic interactif, il reste théoriquement 54 000 tokens/min, soit 22 tâches de fond/min au plus sans marge.~80 × 1,200 + 30 × 2,400 = 168,000 tokens/min, 18,000 above the ceiling. At 110 requests/min the request quota is safe. Interactive traffic leaves 54,000 tokens/min, or at most 22 background jobs/min with no headroom.'),
      split('Isoler le fond dans une file à débit borné ou évaluer le batch dédié en vérifiant les quotas applicables. Pour la file commune, réserver une enveloppe interactive et réduire l’admission selon l’usage mesuré plutôt que le nombre de requêtes.~Isolate background work in a rate-limited queue or evaluate dedicated batch processing after checking its quotas. For shared capacity, reserve an interactive budget and admit work based on measured usage rather than request count.'),
      split('Contrôler le p95 interactif sous 2,5 s et le taux de 429 interactif sous stress. Vérifier aussi la livraison des lots en moins de quatre heures et le coût par résultat exploitable.~Check interactive p95 stays under 2.5 seconds and validate the interactive 429 rate under load. Also verify background delivery within four hours and cost per useful result.')
    ]
  },
  {
    id:'architecture-decision', trackId:'CCAR-P', domain:'design',
    title:split('Décision d’architecture et résidence des données~Architecture decision and data residency'),
    task:split('Rédigez une décision d’architecture avec une option retenue, des compromis et un prototype à exécuter. Considérez demandes, journaux et état de session.~Write an architecture decision with your selected option, trade-offs, and prototype to run. Consider requests, logs, and session state.'),
    fixture:[`Exigences
- Traitement et stockage dans l’UE, y compris journaux et checkpoints
- p95 ≤ 2,5 s ; coût d’exploitation ≤ 2 400 €/mois
- 85 % des opérations sont en lecture seule ; publication sur approbation

A : runtime géré, 1 700 €/mois, p95 = 1,8 s, checkpoints hors UE
B : runtime autogéré sur surface UE autorisée, 2 100 €/mois, p95 = 2,2 s, journaux et checkpoints UE
C : surface UE autogérée, 2 700 €/mois, p95 = 1,7 s, dernières fonctions du modèle`,`Requirements
- EU processing and storage, including logs and checkpoints
- p95 ≤ 2.5 s; operating budget ≤ €2,400/month
- 85% of work is read-only; publication needs explicit approval

A: managed runtime, €1,700/month, p95=1.8 s, checkpoints outside EU
B: self-managed runtime on approved EU platform, €2,100/month, p95=2.2 s, logs/checkpoints EU
C: self-managed EU platform, €2,700/month, p95=1.7 s, latest model features`],
    criteria:[
      split('J’écarte les options qui violent une contrainte explicite.~I exclude options that violate an explicit requirement.'),
      split('Je documente ce que l’équipe doit exploiter et vérifier.~I document what the team must operate and verify.')
    ],
    solution:[
      split('Retenir B pour le prototype. A viole la résidence sur les checkpoints. C dépasse le budget de 300 €/mois. B laisse seulement 0,3 s et 300 €/mois de marge, donc elle ne vaut qu’après mesure à charge représentative.~Choose B for the prototype. A violates checkpoint residency. C exceeds budget by €300/month. B leaves just 0.3 seconds and €300/month of margin, so validate it under representative load.'),
      split('L’équipe garde la responsabilité des checkpoints, de la reprise, des accès et de la rotation des secrets. Limiter le chemin courant à la lecture. Appliquer le contrôle de publication au service d’exécution, sur la version réellement approuvée.~The team owns checkpoints, recovery, access, and secret rotation. Keep the standard path read-only. Enforce publication approval at the execution service for the exact approved version.'),
      split('Tester le p95 et les coûts sous charge, inspecter où transitent et persistent contenus, traces et sauvegardes. Rouvrir la décision si le budget ou la résidence ne peuvent être vérifiés.~Test p95 and cost under load and inspect where content, traces, and backups transit and persist. Reopen the decision if budget or residency cannot be verified.')
    ]
  },
  {
    id:'canary-decision', trackId:'CCAR-P', domain:'eval',
    title:split('Canari, critères de passage et retour arrière~Canary, release criteria, and rollback'),
    task:split('Décidez si le canari doit s’étendre. Calculez le résultat sur le segment critique et rédigez une politique de progression et de retour arrière.~Decide if the canary should expand. Calculate performance on the critical segment and write a rollout and rollback policy.'),
    fixture:[`                             stable       candidat
Réussite globale               925 / 1000   938 / 1000
Documents critiques rares       47 / 50      43 / 50
p95                           2,1 s        2,0 s
Coût par réussite              0,042 €      0,039 €
Seuils : réussite critique ≥ 92 % ; globale ≥ 92 % ; p95 < 2,5 s`,`                             stable       candidate
Global task success          925 / 1000   938 / 1000
Rare critical documents       47 / 50      43 / 50
p95                           2.1 s        2.0 s
Cost / successful task       €0.042       €0.039
Gate: critical success ≥ 92%; global success ≥ 92%; p95 < 2.5 s`],
    criteria:[
      split('Je calcule le score critique et l’impact derrière la moyenne globale.~I calculate critical performance and its impact behind the global average.'),
      split('Je définis des critères par segment et une marche arrière vérifiable.~I define segment gates and a verifiable rollback.')
    ],
    solution:[
      split('Le candidat obtient 86 % sur le critique contre 94 % pour le stable. Il échoue au seuil de 92 % malgré 93,8 % de réussite globale et un p95 acceptable. Arrêter la progression et revenir au stable.~The candidate scores 86% on critical cases versus 94% for stable. It misses the 92% gate despite 93.8% global success and acceptable p95. Halt and return to stable.'),
      split('Rapprocher les 50 dossiers par identifiant, analyser les cas dégradés et rejouer la version candidate avec une seule variable changée. Garder un jeu réservé pour valider la correction.~Match all 50 cases by ID, review degradations, and replay the candidate with one variable changed. Use a holdout to validate the correction.'),
      split('Prévoir un responsable et des étapes 5 %, 25 %, 100 % seulement après seuils vérifiés et volume minimal par segment. Versionner ensemble modèle, consignes et schémas. Après retour arrière, mesurer la restauration du segment critique et vérifier le trafic routé.~Assign an owner and grow from 5% to 25% to 100% only after verified gates and minimum segment volume. Version model, instructions, and schemas together. After rollback, verify critical-segment recovery and traffic routing.')
    ]
  }
]

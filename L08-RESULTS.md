# HRLX Intelligence Lab — L08 engineering decision ledger (31 Dec 2026)
**Scope:** Laboratory-only. Main game not changed or integrated. No mobile FPS, thermal, memory or release-quality claims. Results below use Node/Linux synthetic/headless simulations, not iPhone 11 or iPad mini 5.


## الخلاصة بالعربية
المرشح المعتمد للمختبر هو L08-30 بعد موافقة المالك على تحسين اختيار المخازن؛ والنسخة السابقة L08-25، ويجمع تحسينات الذاكرة والفهرسة والحساب المتكرر مع تعديل الحجر وإصلاح الوصول اللذين وافق عليهما المالك. احتُفظ بـ L08-24 والنسخ السابقة للتراجع. اختبارات الأداء المقارنة على ثلاثة عوالم أثبتت تطابق جميع القرارات والحفظ، مع تحسن زمن تنفيذ الخطوات 4.2–15.3% في L08-25، وزيادة ذاكرة العملية الكلية RSS 2–7.5%، لذلك لم ندّع تحسن حرارة الهاتف. البديل L08-27 أبطأ ولم يُعتمد. نجح التوسع النهائي من 256 عاملاً إلى 270 وحدة و115 مبنى مع 480 قراراً و11 نقطة مطابقة؛ كان زمن التنفيذ أعلى بحوالي 2% من L08-24 في هذا الحجم. اختبار الاستمرارية النهائي لا يزال جارياً؛ لم يمس المستودع مشروع اللعبة الرئيسي ولم تُختبر أجهزة المستخدم. النتائج الاقتصادية المختلفة طبيعية أحياناً، وليست فشلاً تلقائياً للذكاء.

## Candidate and rollback
- Original reference SHA-256: `1e8da354706c9c6c7843166f932ca4a696ceedf50e4f267686b8e7a4bd1f937d`.
- L08-12 pre-rule optimization: `77b84790b8133555d315dcf3c92a7ee882aafc80bc0399d6904fd83cc4ac6f4e`. Preserved as exact-behavior control.
- L08-16 stone fallback approved by owner for laboratory only: `bf72503c8a4a1035412f739a9cd31fad8d44730715e8d17f2a35456311122aee`.
- L08-24 owner-approved combined stone/site candidate: `a70687d551ac6a73f8e8af480b3c8850afb282ede8b6d5a5cc4003faf8b43cb0`. Rollback candidate.
- **Previous nominated candidate L08-25 (rollback)**: `fcab34595625f65a762bc1fb09f13182f974929d3c9c930fe965de6b7a18dfb3`. L08-28 validates the cumulative result. All reconstruction patches retained in versioned workflows; no full game source included here.
- **Owner-approved nominated L08-30 candidate**: `d53a6cf3cc508dc4efcd88f1fd3165dc401bb56ba6e790c260fd36720ea6b881`. Lab-only approval received 09:14 Bahrain; L08-31 validates cumulative result. Preserve L08-25 for rollback.
- L08-27 alternate `ee7b86e34dbba56d357e19f0cc54a5bb7b715400b2681cb9829808c8ed71511d`: HOLD, not adopted.

## Verified results (read actual logs, not just Actions status)
| Stage | Result and decision | Evidence |
|---|---|---|
| L08-03/04 | Dense/chunk representation bench: no overall win established; HOLD. | Existing lab tests |
| L08-05/06/07 | Packed flags + cold pages; 6-hour comparison on three seeds: 25,920 decisions and 219 checkpoints exact. Seed 17/21 heap+arrays −20–25%, seed 42 −29%; timing benefits differ, save cost increased. | [L08-07](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52877613295) |
| L08-08 | Serialization fast path; median save time −56–63% relative to packed L08-07 in the paired tests, still slower than original. | [L08-08](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52892222196) |
| L08-09/10/11/12 | Exact visibility geometry, conservative envelope, row-union mask, one stage read for worker stats; paired improvements in each stage. Do not add percentages across stages. | [09](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52892929702) [10](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52893358498) [11](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52893771759) [12](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52894048648) |
| L08-13 | 548 incremental-load checks, 720 decisions exact; timings mixed (+2%, +0.6%, −2.4%), HOLD. | [L08-13](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52894619663) |
| L08-14 | Direct old vs L08-12 short comparisons: seed 17 −44.7% step time, seed 21 −37.0%; their 6h results each match 8,640 decisions/73 checkpoints. Seed 42 −41.3% paired short; externally compared all 73 long checkpoints with L08-07 original (exact). Total 25,920 decisions/219 checkpoints exact across 3 seeds. Never compare long step time across separate runners as a controlled speed estimate. | [L08-14](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52894938051) |
| L08-15/16 | Distant known stone resources: six kingdoms, delivered stone +14.26%, eligible idle share 41.1%→7.53%, food delivered −2.5%, food-zero time −12.3%. Rule/ability choice owner-approved inside lab only 07:22 Bahrain. Near selection retained; no hidden resource disclosure. | [15](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52895457264) [16](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52896592120) |
| L08-17 | 84 controlled checks: ruler personality changes goal choice; experience changes ranking; blocked outcomes neutral; no hidden stock disclosure; memory persists. Fixed goal vocabulary, not unlimited autonomy. | [L08-17](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52896803458) |
| L08-18/19 | 177 stall samples: 118 rest/schedule, 48 known-slot/path unavailable, remaining transit/carry/etc. Read-only physical probes confirmed disconnected paths, not A* malfunction. | [18](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52897166941) [19](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52898978119) |
| L08-20 | 2×12, 4×12, 8×12, 8×32 workers (120s); 528 decisions/20 checkpoints exact, largest 256 workers/75 buildings, step −15.6%, heap+arrays −16.4%. Pre-rule control. | [L08-20](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52899486966) |
| L08-21 | Known-site access validation for fish/mine only, 30 controls; sampled path-unavailable stalls 48→1 across 3 seeds; independent economic outcomes not forced. Owner-approved inside lab only 07:47 Bahrain. | [L08-21](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52900437661) |
| L08-22 | 24h control, first 6h artifact inspected, 73 exact checkpoints and 8,640 decisions, semantic restore/replay PASS. All four 6h segments PASS, logs and exact boundary hashes inspected: 24h cumulative, 34,560 decisions, 292 sampled records/289 unique timestamps; independent replays exact, final save 5,623,262B, sampled peak heap+arrays 14.21MB. Pre-rule control. | [L08-22](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52900629757) |
| L08-23 | Stone-only validation: 4,320 decisions, 9 semantic restores plus deterministic replays PASS. | [L08-23](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52900890159) |
| L08-24 | Combined validation: 4,320 decisions, 9 semantic restores, 363 non-mutating audits PASS. 106 sampled stalls, 90 normal rest, 2 remaining known-slot/path cases. No forced success. | [L08-24](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52904106342) |
| L08-25 | Boolean work-slot reachability via scoped known graph components, movement A* unchanged. 5,040 decisions and 45 checkpoints exact. Candidate nominated for final validation. | [L08-25](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52904645938) |
| L08-26 | Local read-only audit: 4 worker-time probes for two residual mine samples, seed 21 realm 2, free physical edges present but disconnected, no A*–flood disagreement, 121 save hashes invariant. Initiating cause not established; no new rule. | Local evidence; summary only |
| L08-27 | Lazy alternative: 5,040 decisions/45 checkpoints exact, but +4.1–5.9% step time vs L08-25 and mixed RSS. HOLD; no adoption. | [L08-27](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52905300444) |
| L08-29 | Read-only 4200s audit exact to L25: 61 depots, 38 zero immediate marginal haul-distance improvement, 2280 wood; some later served workers, 5 mature zero-gain unused. No blanket waste. | Local audit |
| L08-30 | Experimental known-active-resource site utility without caps: 189→43 starts, zero immediate gain 122→0, food delivered +3.09%, wood −9.56%, stone −1.45%, food-zero duration +21.45%. Mixed economic outcomes; owner approved lab-only at 09:14 Bahrain; extended validation L08-31 running. | [L08-30](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52909673592) |
| L08-31 | Owner-approved cumulative storage utility candidate. Local 4,200s matches L30 aggregate and then 600s chain continuation + replays PASS; 4×12 scale restore/replay PASS. Hosted 6h segmented continuation plus 8×32 scale in progress. | [L08-31](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52914784764) |
| L08-28 | Nominated candidate: 6h continuation with prior 4200s exact reference + 8 kingdoms/256-worker 300s paired scale. Scale completed: 480 decisions, 11 exact checks, full semantic restore; 270 units and 115 buildings. Step 136080→138836ms (+2.0%), heap+arrays 26.55MB essentially unchanged, RSS 306.14→311.02MB (+1.6%). First 3h verified, first 15 reference points exact, 4,320 decisions and 37 points, semantic restore/replay PASS. Second segment running. | [L08-28](https://github.com/HRLX-1/HRLX-Intelligence-Lab/actions/runs/52905843938) |

## L08-25 paired measurements (4200 simulation seconds, same runner)
| Seed | Baseline step ms | Candidate step ms | Improvement | Heap+array bytes baseline→candidate | RSS MB baseline→candidate |
|---|---:|---:|---:|---:|---:|
|17|36037.57|34529.24|4.2%|11039915→11009723|261.0→266.1|
|21|55395.96|49942.86|9.8%|11773979→12082499|303.3→322.4|
|42|47109.24|39907.94|15.3%|11319059→11316747|287.4→308.9|

RSS tradeoff is real in these runner measurements; it is not evidence of heat or a mobile breach. L08-27 failed to provide a consistently superior alternative. Do not sum reductions or compare timing across separate hosted runners as a controlled measure.

## Fault classification and constraints
A: ruler decision; B: game implementation; C: integration; D: test environment/harness; E: natural outcome. Stone dispatch restriction and disconnected site viability evidence point to B/C, not a blanket A error. Later route disconnection could also reflect changing-world/knowledge uncertainty; objective cause requires observation of selection and execution. Rest, food shortages, failed plans and different ruler outcomes can be natural E. L08-13 initial expression-size failure and L08-24 initial missing regression path argument are D; corrected only harness, keeping failure history. No forced ruler success, no knowledge deletion, no arbitrary gameplay limits, no hidden-information feed.

## Remaining gate
- L08-14 complete: seed 42 independently compared, 73/73 exact (all 3 seeds complete).
- L08-22 complete, all segment boundaries match. Inspect final L08-28 candidate continuation; L08-30 approved, L08-31 validation in progress.
- Reconcile any actual failures, record final decision. Device performance, thermal behavior and integration remain unverified; owner approval is required before modifying the main game.

### L08-30 tradeoff (six realms, 4200 simulated seconds each)
Ranking legal existing candidate sites by estimated known active haul-distance benefit (original score breaks ties, including zero) reduced starts 189→43; wood cost 11,340→2,580; 31→3 mature unused depots. Final units 255→227, buildings 342→200, food stock +1.99%, wood stock +5.09%, stone stock +100.26%. Duration with food empty rose 2,518→3,058 seconds across realms, not a blanket economic improvement. All 36 controlled checks per seed and existing regressions PASS; restore and audit invariants checked, no intended decision parity with a different ranking. Owner approved the L08-30 ranking inside the lab only at 09:14 Bahrain. L08-25 remains the rollback; L08-31 extended validation in progress. Experimental source `d53a6cf3cc508dc4efcd88f1fd3165dc401bb56ba6e790c260fd36720ea6b881`. No change to game rules, no arbitrary cap, no hidden data, no forced survival.

### قرار اعتماد المخازن (09:14 البحرين)
اعتمد المالك اختيار الموقع حسب الفائدة في المختبر فقط، مع بقاء حرية الحاكم وعدم فرض حد على عدد المخازن أو نجاح الممالك. بدأ اختبار L08-31 للمرشح الموحّد بعد الموافقة. لا دمج مع اللعبة ولا ادعاء اختبار على الآيفون أو الآيباد.

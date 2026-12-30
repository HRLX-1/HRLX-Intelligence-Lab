const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
for(const m of fs.readFileSync('l0303/simulation.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g))if(/deterministic island generation|game rules\. Plain serialisable/.test(m[1]))vm.runInThisContext(m[1]);
const S=H.Sim,seed=Number(process.argv[2]),hours=Number(process.argv[3]),scenario=process.argv[4]||'normal';
const g=S.create(seed),stats={},samples=[],start=performance.now();
if(scenario==='scarcity')for(const b of g.bots){b.res.food=40;b.res.wood=80;}
H.Telemetry={enabled:true,record:d=>{const t=stats[d.realm]??={decisions:0,switches:0,goals:{},actions:{},outcomes:{},last:null};t.decisions++;const id=d.goal.id;t.goals[id]=(t.goals[id]||0)+1;if(t.last&&t.last!==id)t.switches++;t.last=id;for(const a of d.attempts||[]){const k=a.type+':'+a.ok;t.actions[k]=(t.actions[k]||0)+1;}for(const o of d.outcomes||[]){const k=o.type+':'+o.result;t.outcomes[k]=(t.outcomes[k]||0)+1;}assert.equal(d.objectivePlan.goal,id);}};
function snap(){return g.bots.map(b=>({realm:b.realm,units:b.units.length,buildings:b.buildings.length,stage:S.stage(b),res:{...b.res},goal:b.ai.goal?.id}));}
samples.push({time:0,realms:snap()});
for(let i=1;i<=hours*14400;i++){S.step(g,.25);if(i%14400===0){const realms=snap();for(const b of realms)for(const v of Object.values(b.res))assert.ok(Number.isFinite(v));samples.push({time:g.time,realms});}}
const result={seed,hours,scenario,stats,samples,ms:performance.now()-start,memory:process.memoryUsage()};fs.mkdirSync('long-results',{recursive:true});fs.writeFileSync('long-results/'+seed+'-'+hours+'-'+scenario+'.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
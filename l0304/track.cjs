const fs=require('fs'),assert=require('assert/strict');const f='l0303/simulation.html';let s=fs.readFileSync(f,'utf8');
function rep(a,b){assert.equal(s.split(a).length,2);s=s.replace(a,b);}
rep("const previousGoal=g.ai.goal?.id||null, goals=aiGoals(g,c,n);",`const previousGoal=g.ai.goal?.id||null, goals=aiGoals(g,c,n);
    const objective=g.ai.goal;
    const oldPlan=g.ai.objectivePlan;
    if(!oldPlan||oldPlan.goal!==objective.id||oldPlan.target!==objective.target){
      g.ai.objectivePlan={goal:objective.id,target:objective.target,started:g.time,stage:stage(g),population:popUsed(g),resources:{...g.res},actions:0,completed:0,failed:0};
    }
    const objectivePlan=g.ai.objectivePlan;
    for(const outcome of outcomes){if(outcome.goalSince===objectivePlan.started){if(outcome.result==='success')objectivePlan.completed++;if(outcome.result==='failure')objectivePlan.failed++;}}
`);
rep("expected:b.type,at:g.time,lastAt:g.time,progress:b.progress","expected:b.type,at:g.time,lastAt:g.time,progress:b.progress,goalSince:g.ai.objectivePlan?.started");
rep("result,elapsed:g.time-p.at});return false;","result,elapsed:g.time-p.at,goalSince:p.goalSince});return false;");
rep("if(recording)H.Telemetry.record({seed:g.root.seed,realm:g.realm,time:g.time,turn:g.ai.turn", "objectivePlan.actions+=attempts.filter(a=>a.ok).length;\n    if(recording)H.Telemetry.record({objectivePlan:{...objectivePlan},seed:g.root.seed,realm:g.realm,time:g.time,turn:g.ai.turn");
fs.writeFileSync(f,s);
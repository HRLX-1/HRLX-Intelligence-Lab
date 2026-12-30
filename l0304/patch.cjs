const fs=require('fs'),assert=require('assert/strict');
const f='l0303/simulation.html';let s=fs.readFileSync(f,'utf8');
function replace(a,b){assert.equal(s.split(a).length,2,'unique patch anchor: '+a);s=s.replace(a,b);}
replace("if(g.ai.goal?.id!=='food'||!g.buildings.some", "if(!['food','development','economy'].includes(g.ai.goal?.id)||!g.buildings.some");
replace("const target=g.ai.goal.target, q=quote(g,'food');if(g.res.food>=target)return [];",`const goal=g.ai.goal.id;
    const center=g.buildings.find(b=>CENTERS.includes(b.type)), required=upgradeCost(g,center)||{};
    const targets=aiResourceTargets(g,center,n);
    if(goal!=='food'){
      const plans=[];
      const desired=goal==='development'?(required.gold||0):quote(g,'food').buy;
      if(g.res.gold<desired)for(const r of ['wood','stone','iron']){
        const reserve=Math.max(targets[r]||0,required[r]||0);
        if(g.res[r]-reserve<PRICE.lot)continue;
        const sale=quote(g,r).sell;if(sale<=0)continue;
        plans.push({type:'sell',res:r,score:65*Math.min(1,(desired-g.res.gold)/sale)/(1+PRICE.lot/(g.res[r]-reserve)),risk:PRICE.lot/g.res[r],steps:[{type:'sell',res:r}]});
      }
      return plans;
    }
    const target=g.ai.goal.target, q=quote(g,'food');if(g.res.food>=target)return [];`);
replace("const surplus=g.res[r];if(surplus<PRICE.lot)continue;","const surplus=g.res[r];if(surplus<PRICE.lot)continue;");
fs.writeFileSync(f,s);

const fs=require('fs'),assert=require('assert/strict');const f='l0303/simulation.html';let s=fs.readFileSync(f,'utf8');
const old="if(u.carry>.001){setTask(u,{t:'return',next:null});continue;}";
const anchor="u.manual=false;\n      "+old;
assert.equal(s.split(anchor).length,2);
s=s.replace(anchor,"u.manual=false;\n      if(u.job==='build'&&u.carry>.001&&!g.buildings.some(b=>!b.ruin&&b.progress>=1&&(CENTERS.includes(b.type)||b.type==='storage'))){for(const b of g.buildings.filter(b=>!b.ruin&&b.progress<1)){const slot=buildWorkSlot(g,b,u);if(slot){setTask(u,{t:'build',id:b.id,slot});break;}}if(u.task)continue;}\n      "+old);
fs.writeFileSync(f,s);
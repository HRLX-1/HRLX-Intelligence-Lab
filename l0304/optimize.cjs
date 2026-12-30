const fs=require('fs'),assert=require('assert/strict');const f='l0303/simulation.html';let s=fs.readFileSync(f,'utf8');function rep(a,b){assert.equal(s.split(a).length,2,a);s=s.replace(a,b);}
rep("const load=id=>w.filter(v=>v.task?.id===id||v.task?.next?.id===id).length;\n      const sorted=(list)=>list.sort((a,b)=>(load(a.id)-load(b.id))*5+distTo(u.x,u.z,a)-distTo(u.x,u.z,b));",`const loads=new Map(), distances=new Map();
      for(const v of w){const a=v.task?.id,b=v.task?.next?.id;if(a!==undefined)loads.set(a,(loads.get(a)||0)+1);if(b!==undefined&&b!==a)loads.set(b,(loads.get(b)||0)+1);}
      const load=id=>loads.get(id)||0;
      const distance=e=>{if(!distances.has(e))distances.set(e,distTo(u.x,u.z,e));return distances.get(e);};
      const sorted=list=>list.sort((a,b)=>(load(a.id)-load(b.id))*5+distance(a)-distance(b));`);
rep("heap.push([f, i]);","const entry=[f,i];heap.push(entry);");
rep("heap[c] = [f, i];","heap[c] = entry;");
rep("push(start, dist(start)*roadH);\n    let best = start, bestD = dist(start);","let best = start, bestD = dist(start);\n    push(start,bestD*roadH);");
fs.writeFileSync(f,s);
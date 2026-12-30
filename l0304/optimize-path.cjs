const fs=require('fs'),assert=require('assert/strict');const f='l0303/simulation.html';let s=fs.readFileSync(f,'utf8');function rep(a,b){assert.equal(s.split(a).length,2,a);s=s.replace(a,b);}
rep("let stampId = 0;","let stampId = 0;\n  const heuristicStamp=new Uint32Array(N*N), heuristicValue=new Float64Array(N*N);");
rep("const dist = i => {\n      const x", "const dist = i => {\n      if(heuristicStamp[i]===stampId)return heuristicValue[i];\n      const x");
rep("return Math.hypot(Math.max(rect.x0 - x, 0, x - rect.x1), Math.max(rect.z0 - z, 0, z - rect.z1));","const d=Math.hypot(Math.max(rect.x0 - x, 0, x - rect.x1), Math.max(rect.z0 - z, 0, z - rect.z1));heuristicStamp[i]=stampId;heuristicValue[i]=d;return d;");
fs.writeFileSync(f,s);
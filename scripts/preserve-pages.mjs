import {cpSync,existsSync} from 'node:fs';
for(const dir of ['consulting','resources'])if(existsSync(dir))cpSync(dir,'dist/'+dir,{recursive:true});
if(existsSync('old-portfolio.html'))cpSync('old-portfolio.html','dist/old-portfolio.html');

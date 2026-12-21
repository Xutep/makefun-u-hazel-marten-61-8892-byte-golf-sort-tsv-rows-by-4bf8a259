import f from'fs'
let{MAKEFUN_INPUT_DIR:i,MAKEFUN_OUTPUT_DIR:o}=process.env,n=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+n.replace(/in$/,'out'),f.readFileSync(i+'/'+n,'utf8').slice(0,-1).split('\n').map((r,j)=>[r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))+'\0',1e5+j,r]).sort().map(x=>x[2]).join('\n')+'\n')

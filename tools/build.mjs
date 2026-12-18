// node tools/build.mjs --examples  同时写出 l01...l15 示范，不改动 p 开头的练习。
import {readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {strict as assert} from 'node:assert';
import {lessons, stages} from '../web/lessons.mjs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const tmp = mkdtempSync(join(tmpdir(),'rust-study-'));
const read = path=>readFileSync(path,'utf8');
function run(program,args,input) {
  const result=spawnSync(program,args,{input, encoding:'utf8'});
  if(result.error) throw result.error;
  return result;
}
function check(file,shouldPass) {
  const exe = join(tmp,'test');
  const build=run('rustc',['--edition=2024','--test',file,'-o',exe]);
  assert.equal(build.status,0,build.stderr);
  const test=run(exe,[]);
  assert.equal(test.status,shouldPass?0:101,file+'\n'+test.stdout);
  assert(test.stdout.includes('running 1 test'));
}
function compile(source, tag, test) {
  const fmt=run('rustfmt',['--edition','2024','--emit','stdout','--config','max_width=68'],source);
  assert.equal(fmt.status,0,fmt.stderr);
  const code=fmt.stdout.trimEnd(), file=join(tmp,'demo.rs'), exe=join(tmp,'demo');
  writeFileSync(file,code);
  const build=run('rustc',['--edition=2024',...(test?['--test']:[]),file,'-o',exe]);
  if(typeof tag==='string' && tag.startsWith('E')) {
    assert(build.stderr.includes(tag),build.stderr);
    return {code,out:build.stderr.split('\n')[0],error:true};
  }
  assert.equal(build.status,0,build.stderr);
  const res=run(exe,[]);
  assert.equal(res.status,tag==='failed'?101:tag==='missing'?1:0,res.stderr);
  const out=test?res.stdout.split('\n').find(s=>s.startsWith('test at_goal')): (res.stderr||res.stdout).trimEnd();
  assert(out);
  return {code,out,error:res.status!==0};
}
try{
  for (const [i,lesson] of lessons.entries()){
    const n=String(i+1).padStart(2,'0');
    lesson.n=n;
    const answer=read('answers/p'+n+'.rs');
    const [title,task,,,hint]=answer.split('\n');
    lesson.hw={name:title.slice(11).trim(),task:task.slice(3),hint:hint.slice(7),solution:answer.split('// ↓ 参考写法\n')[1].split('// ↑')[0].trimEnd().replace(/^    /gm,'')};
    if(i===13)lesson.hw.solution+='\n\n// 还要在测试函数末尾加上\nassert!(!passed(29));';
    check('answers/p'+n+'.rs',true);
    if(process.argv.includes('--check-starters'))check('examples/p'+n+'.rs',false);
    lesson.cases=lesson.cases.map(([name,change,why,tag])=>{
      const source=Array.isArray(change)?lesson.source.replace(...change):change||lesson.source;
      if(change)assert.notEqual(source,lesson.source);
      const result=compile(source,tag,n==='14');
      return {name,why,...result,values:Array.isArray(tag)?tag:undefined};
    });
    delete lesson.source;
    const file='examples/l'+n+'.rs';
    if(process.argv.includes('--examples'))writeFileSync(file,lesson.cases[0].code+'\n');
    else assert.equal(read(file).trim(),lesson.cases[0].code,file);
    console.log(n,lesson.hw.name,lesson.cases.map(s=>s.out).join(' • '));
  }
  const files=['week','short'].map(f=>read('data/'+f+'.txt').trimEnd());
  if(!process.argv.includes('--only-check')){
    const page=read('web/template.html')
      .replace('/*STYLE*/',()=>read('web/style.css'))
      .replace('/*DATA*/',()=>JSON.stringify({lessons,stages,files}).replaceAll('<','\\u003c'))
      .replace('/*APP*/',()=>read('web/app.js'));
    writeFileSync('index.html',page);
  }
} finally { rmSync(tmp,{recursive:true,force:true}); }

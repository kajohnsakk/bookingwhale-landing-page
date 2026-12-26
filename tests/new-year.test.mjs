import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=path=>readFileSync(new URL('../dist/'+path,import.meta.url),'utf8');
const script=read('index.html').match(/<script>(\(function\(\)\{const ranges[\s\S]*?)<\/script>/)?.[1];
const at=(time,search='')=>{
 const root={dataset:{},classList:{toggle:(name,on)=>{if(on)root.dataset[name]='';}}};
 const Clock=class extends Date{constructor(...args){super(...(args.length?args:[time]));}};
 runInNewContext(script,{document:{documentElement:root},location:{search},URLSearchParams,Date:Clock});
 return {...root.dataset};
};
const inZone=(zone,run)=>{const before=process.env.TZ;process.env.TZ=zone;try{run();}finally{if(before===undefined)delete process.env.TZ;else process.env.TZ=before;}};
for(const zone of ['Asia/Bangkok','UTC','America/Los_Angeles','Pacific/Kiritimati','Pacific/Pago_Pago']){
 test(`New Year switches at Thai midnight for a visitor in ${zone}`,()=>inZone(zone,()=>{
  assert.deepEqual(at('2026-12-26T00:00:00+07:00'),{season:'new-year',seasonPhase:'countdown'});
  assert.deepEqual(at('2026-12-31T23:59:59+07:00'),{season:'new-year',seasonPhase:'countdown','bwx-final-day':''});
  assert.deepEqual(at('2027-01-01T00:00:00+07:00'),{season:'new-year'});
  assert.deepEqual(at('2027-01-06T23:59:59+07:00'),{season:'new-year'});
  assert.deepEqual(at('2027-01-07T00:00:00+07:00'),{});
  assert.deepEqual(at('2027-06-01T00:00:00+07:00'),{});
 }));
}
test('Christmas still runs before New Year and can be previewed',()=>inZone('Asia/Bangkok',()=>{
 assert.deepEqual(at('2026-12-20T10:00:00+07:00'),{season:'christmas',seasonPhase:'countdown'});
 assert.deepEqual(at('2026-12-25T10:00:00+07:00'),{season:'christmas'});
 assert.equal(at('2026-12-28T10:00:00+07:00','?theme=christmas').season,'christmas');
 assert.deepEqual(at('2026-12-28T10:00:00+07:00','?theme=default'),{});
}));
for(const [path,title,greeting] of [['index.html','นับถอยหลังสู่ปีใหม่ 2027','สวัสดีปีใหม่'],['en/index.html','Countdown to 2027','Happy New Year'],['zh/index.html','2027 新年倒计时','新年快乐']]){
 test(`${path} carries the New Year copy`,()=>{
  const html=read(path);
  assert.ok(html.includes(title));
  assert.ok(html.includes(greeting));
 });
}

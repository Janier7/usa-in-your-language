import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const script=html.match(/<img id="seasonal-header-logo"[^>]*><script>(.*?)<\/script>/s)[1];
for(const [date,expected] of [['2026-12-16T23:59:59-05:00','assets/header-logo-loop.gif'],['2026-12-17T00:00:00-05:00','assets/header-logo-christmas-transparent-2026.webp'],['2027-01-06T23:59:59-05:00','assets/header-logo-christmas-transparent-2026.webp'],['2027-01-07T00:00:00-05:00','assets/header-logo-loop.gif']]){let source='assets/header-logo-loop.gif';const logo={style:{},getAttribute:()=>source,setAttribute:(_,value)=>{source=value}};vm.runInNewContext(script,{document:{getElementById:()=>logo,addEventListener:()=>{}},Date:{parse:Date.parse,now:()=>Date.parse(date)}});assert.equal(source,expected);}
console.log('Seasonal header: all 4 date-boundary checks passed.');

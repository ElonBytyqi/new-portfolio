import assert from 'node:assert/strict';
import fs from 'node:fs';
// Load the same contact module in Node, resolving CRA's extensionless import.
const source = fs.readFileSync(new URL('../src/contact.js',import.meta.url),'utf8').replace("'./data'",JSON.stringify(new URL('../src/data.js',import.meta.url).href));
const {gmailUrl,sendContact,contactEndpoint}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const u=new URL(gmailUrl('Hello & welcome','Line 1\nLine 2'));
assert.equal(u.hostname,'mail.google.com');assert.equal(u.searchParams.get('to'),'elonbytyqi.16@gmail.com');assert.equal(u.searchParams.get('su'),'Hello & welcome');assert.equal(u.searchParams.get('body'),'Line 1\nLine 2');
const data={name:'Test',email:'test@example.com',subject:'Hello',message:'A sample message'};
await sendContact(data,async(url,opts)=>{assert.equal(url,contactEndpoint);assert.equal(opts.method,'POST');assert.deepEqual(JSON.parse(opts.body),data);return {ok:true};});
await assert.rejects(sendContact(data,async()=>({ok:false,status:422})),/422/);
console.log('PASS: Gmail address and encoded draft, Formspree request and error handling (mocked).');

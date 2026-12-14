import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fields } from '../security.mjs';
import { sitePage } from '../scripts/site-pages.mjs';
import { servicePages } from '../public-files.mjs';

test('Service contacts must be actionable on the server', () => {
  const request = contact => fields({equipment_type:'Робототехника', model:'СС1', problem:'Щётка', contact});
  for (const contact of ['qa@example.test','+7 (000) 000-00-00','@sample_qa','https://t.me/sample_qa'])
    assert.equal(request(contact).contact,contact);
  for (const contact of ['x','@a','+7 123','text','@sample.test','test@local','a@@example.test','  '])
    assert.throws(()=>request(contact), {status:400});
});

test('Both request templates include contact validation, fallback, private fields and data notice',()=>{
  let checked=0;
  for(const file of servicePages) {
    const html=sitePage(readFileSync(new URL('../'+file,import.meta.url),'utf8'),file);
    if(!html.includes('action="https://api.roseen.ru/api/requests"')) continue;
    const form=html.match(/<form\b[\s\S]*?<\/form>/)[0];
    assert.match(form,/id="contact" pattern=/);
    assert.match(form,/href="request-data.html"/);
    assert.match(form,/class="mail-fallback" hidden/);
    assert.match(form,/id="problem"[^>]+data-private="true"/);
    assert.match(form,/id="file-help"/);
    checked++;
  }
  assert.equal(checked,9);
});

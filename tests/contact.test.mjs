import test from 'node:test';
import assert from 'node:assert/strict';
import { fields } from '../security.mjs';

test('Service contacts must be actionable on the server', () => {
  const request = contact => fields({equipment_type:'Робототехника', model:'СС1', problem:'Щётка', contact});
  for (const contact of ['qa@example.test','+7 (000) 000-00-00','@sample_qa','https://t.me/sample_qa'])
    assert.equal(request(contact).contact,contact);
  for (const contact of ['x','@a','+7 123','text','@sample.test','test@local','a@@example.test','  '])
    assert.throws(()=>request(contact), {status:400});
});

/* Standalone tests for the card with synthetic data. Run with Node.js. */
const assert=require("node:assert/strict");
const vm=require("node:vm");
const fs=require("node:fs");
const path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../custom_components/offalkalinder/kaart.js"),"utf8");
const ctx=vm.createContext({HTMLElement:class{},customElements:{get:()=>true},assert});
vm.runInContext(source+ `
assert.equal(countdown(0),"Vandaag");
assert.equal(countdown(1),"Morgen");
assert.equal(countdown(13),"Over 13 dagen");
assert.equal(full("2030-01-01"),"dinsdag 1 januari 2030");
assert.equal(monthStep("2029-12-01",1),"2030-01-01");
assert.equal(days("2028-02-28","2028-03-01"),2);
assert.equal(days("2027-03-27","2027-03-29"),2);
assert.equal(days("2027-10-30","2027-11-01"),2);
const card=Object.create(OffalCard.prototype);
Object.defineProperty(card,'shadowRoot',{value:{}});
card.today="2029-12-31"; card.month="2029-12-01"; card.code="live";
card.items=normalize([{start:"2030-01-01",summary:"Oud papier"},
 {start:"2030-01-01",summary:"Groene container / Biobak"},
 {start:"2030-01-01",summary:"Oud papier"},
 {start:"2030-02-01",summary:"<img src=x>"}]);
assert.equal(card.items.length,3);
card.render();
const html=()=>card.shadowRoot.innerHTML;
assert.ok(html().includes('Morgen') && html().includes('Groene container + Oud papier'));
assert.ok(!html().includes('<img src=x>'));
card.today='2030-01-01';card.month='2030-01-01';card.render();
assert.ok(html().includes('class="when">Vandaag'));
card.today='2030-01-02';card.code='cache';card.render();
assert.ok(html().includes('Over 30 dagen') && html().includes('laatst bewaarde'));
card.today='2030-03-01';card.code='expired';card.render();
assert.ok(html().includes('verlopen') && !html().includes('class="when"'));
`,ctx);
console.log("OK");

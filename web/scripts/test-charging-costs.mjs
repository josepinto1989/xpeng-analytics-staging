import assert from "node:assert/strict";
import { mock } from "node:test";
import { PDFPage } from "pdf-lib";
import { chargingCosts, costPerHundred } from "../src/charging-costs.js";
import { ownershipMaps } from "../src/ownership-metadata.js";
import { ownershipCostSummary } from "../src/ownership-intelligence.js";
import { ownershipTotals } from "../src/personal-ev-analytics.js";
import { buildMonthlySummaries } from "../src/monthly-summary.js";
import { buildChargingCsv, buildOwnershipCsv } from "../src/ownership-export.js";
import { downloadReportPdf } from "../src/report-pdf.js";
import { translator } from "../src/i18n.js";

const charges = ["home","work"].map((chargeId,i)=>({chargeId,date:"2026-10-0"+(i+1),wallEnergyKwh:20,batteryEnergyKwh:18}));
const tariffs = charges.map(({chargeId:id},i)=>({id,category:id,currency:"EUR",pricePerKwh:i ? .1 : .2}));
const chargeCategories = tariffs.map(({id,category})=>({id,category}));
const daily = charges.map(({date})=>({date,distanceKm:50,wallEnergyKwh:20}));
const ownership = {tariffs,chargeCategories,activeTariffId:"work"};
const data = {daily,charges,ownership};

async function pdfText(data, options = {}) {
  const draw = mock.method(PDFPage.prototype, "drawText").mock;
  try {
    await downloadReportPdf({ data, locale: "en", t: translator("en"), units: {system:"metric"}, ...options });
    return draw.calls.map(call => call.arguments[0]);
  } finally { draw.restore(); }
}

for (const activeTariffId of ["home", "work"]) {
  ownership.activeTariffId = activeTariffId;
  const summary = chargingCosts(charges, ownershipMaps(ownership));
  assert.equal(summary.cost, 6);
  assert.equal(summary.unitRate.amount, 6 / 36);
  assert.equal(costPerHundred(summary, 100), 6);
  assert.equal(ownershipCostSummary(charges, ownership).cost, 6);
  assert.equal(ownershipTotals(data, {}, "EUR", "purchase").amounts.energy, 6);
  assert.equal(buildMonthlySummaries(data)[0].estimatedCost, 6);
  const pdf = await pdfText(data);
  assert(pdf.includes("€6.00") && pdf.includes("€6.00 / 100 km"));
  // Daily, session and location tables.
  for (const price of ["€4.00","€2.00"]) assert.equal(pdf.filter(text => text === price).length, 3);
  assert((await pdfText(data,{startDate:daily[1].date})).includes("€2.00"));
  assert.match(buildOwnershipCsv(data), /"4.00","EUR","flat"/);
  assert.match(buildOwnershipCsv(data), /"2.00","EUR","flat"/);
  assert.match(buildChargingCsv(charges,ownership), /"EUR","flat"/);
}

const simulated = await pdfText(data,{energyPrice:.25});
assert(simulated.includes("€10.00") && simulated.some(text=>text.includes("Flat price simulation")));
assert.match(buildOwnershipCsv(data,{energyPrice:0}), /"0.00","EUR","simulation"/);
const check = (metadata, rows=charges) => chargingCosts(rows,ownershipMaps(metadata));
const mixed = {...ownership,tariffs:[tariffs[0],{...tariffs[1],currency:"THB"}]};
assert.equal(check(mixed).cost,null);
assert.equal(costPerHundred(check(mixed),100),null);
assert.deepEqual([...check(mixed).totals],[["EUR",4],["THB",2]]);
assert((await pdfText({...data,ownership:mixed})).includes("2.00 THB"));
const partial = check(ownership,[charges[0],{...charges[1],wallEnergyKwh:null}]);
assert.equal(partial.cost,4);
assert.equal(partial.priced,1);
assert.equal(costPerHundred(partial,100),null);
assert.equal(check({}).cost,null);
assert.equal(check(ownership,[]).cost,null);
const overrides = [{...chargeCategories[0],free:true,manualCost:8},{...chargeCategories[1],manualCost:"3,50"}];
assert.equal(check({...ownership,chargeCategories:overrides}).cost,3.5);
assert.equal(check({chargeCategories:overrides}).cost,3.5);
assert.equal(check({...ownership,chargeCategories:[{...chargeCategories[0],tariffId:"work"},chargeCategories[1]]}).cost,4);
const time = {tariffs:[{...tariffs[0],category:"all",model:"time",offPeakPricePerKwh:.05}]};
assert.equal(check(time,charges.map((row,i)=>({...row,startedAtUtc:i?"2026-10-01T18:00":"2026-10-01T09:00"}))).cost,5);
assert.equal(check(time).cost,null);
console.log("Session totals, price coverage, overrides, simulations, monthly, ownership, CSV and PDF passed.");

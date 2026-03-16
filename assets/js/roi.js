/**
 * roi.js
 * Brand ROI Calculator — estimates reach, engagements, CPM, CTR
 * based on budget + campaign type + duration.
 *
 * Multipliers are estimates based on Puja's audience size and engagement rate.
 * Update these as her metrics grow.
 */

// Multiplier config per campaign type
// r = reach multiplier per ₹1 budget
// e = engagement rate
// c = click-through rate
const ROI_CONFIG = {
  sponsored: { r: 8,  e: 0.065, c: 0.028 },
  webinar:   { r: 5,  e: 0.09,  c: 0.05  },
  workshop:  { r: 3,  e: 0.12,  c: 0.08  },
  campaign:  { r: 12, e: 0.07,  c: 0.035 },
};

function calculateROI() {
  const budget   = parseFloat(document.getElementById('roi-budget').value) || 0;
  const type     = document.getElementById('roi-type').value;
  const duration = parseInt(document.getElementById('roi-duration').value) || 1;
  const output   = document.getElementById('roi-output');

  if (!budget || budget <= 0) {
    alert('Please enter a valid budget amount.');
    return;
  }

  const m           = ROI_CONFIG[type];
  const reach       = Math.round(budget * m.r * duration);
  const engagements = Math.round(reach * m.e);
  const cpi         = (budget / reach).toFixed(2);
  const ctr         = (m.c * 100).toFixed(1);

  output.innerHTML = `
    <div class="roi-row"><span class="lbl">📊 Estimated Reach</span><span class="val">${reach.toLocaleString()}</span></div>
    <div class="roi-row"><span class="lbl">💬 Estimated Engagements</span><span class="val">${engagements.toLocaleString()}</span></div>
    <div class="roi-row"><span class="lbl">💰 Cost Per Impression</span><span class="val">₹${cpi}</span></div>
    <div class="roi-row"><span class="lbl">🔗 Expected CTR</span><span class="val">${ctr}%</span></div>
    <div class="roi-row"><span class="lbl">📅 Content Pieces</span><span class="val">${duration}</span></div>
    <div class="roi-row"><span class="lbl">🎯 Your Budget</span><span class="val">₹${budget.toLocaleString()}</span></div>
  `;
}

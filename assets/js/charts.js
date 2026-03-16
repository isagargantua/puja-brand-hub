/**
 * charts.js
 * Initializes Chart.js visualizations for the Stats Dashboard.
 *
 * Charts:
 *  1. Audience Breakdown — Doughnut chart (by role/profession)
 *  2. Top Post Reactions — Bar chart (reactions per top post)
 *
 * Called from main.js after stats.json loads: initCharts(data)
 */

function initCharts(data) {

  // Shared tooltip style
  const tooltipStyle = {
    backgroundColor: '#0C1526',
    borderColor:     '#C9A84C',
    borderWidth:     1,
    titleColor:      '#EAE4D8',
    bodyColor:       '#7A8EA8',
  };

  /* -------------------------------------------------------------------------
     Chart 1: Audience Breakdown (Doughnut)
     ------------------------------------------------------------------------- */
  const audCtx = document.getElementById('audience-chart');
  if (audCtx) {
    new Chart(audCtx, {
      type: 'doughnut',
      data: {
        labels: ['Finance Professionals', 'MBA Students', 'Founders / Managers', 'Others'],
        datasets: [{
          data: [55, 25, 12, 8],
          backgroundColor: [
            '#C9A84C',
            'rgba(201, 168, 76, 0.6)',
            'rgba(201, 168, 76, 0.35)',
            'rgba(201, 168, 76, 0.15)',
          ],
          borderColor:  'transparent',
          borderWidth:  0,
          hoverOffset:  6,
        }],
      },
      options: {
        responsive:         true,
        maintainAspectRatio: false,
        cutout:             '68%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color:    '#7A8EA8',
              font:     { family: 'Outfit', size: 11 },
              padding:  12,
              boxWidth: 10,
            },
          },
          tooltip: tooltipStyle,
        },
      },
    });
  }

  /* -------------------------------------------------------------------------
     Chart 2: Top Post Reactions (Bar)
     Uses post data from stats.json
     ------------------------------------------------------------------------- */
  const postCtx = document.getElementById('posts-chart');
  if (postCtx && data.posts) {
    const postsWithReactions = data.posts.filter(p => p.reactions > 0);
    const labels  = postsWithReactions.map(p => p.title.split(' — ')[0].substring(0, 20) + '…');
    const values  = postsWithReactions.map(p => p.reactions);

    new Chart(postCtx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label:           'Reactions',
          data:            values,
          backgroundColor: 'rgba(201, 168, 76, 0.75)',
          borderColor:     '#C9A84C',
          borderWidth:     1,
          borderRadius:    6,
        }],
      },
      options: {
        responsive:         true,
        maintainAspectRatio: false,
        plugins: {
          legend:  { display: false },
          tooltip: tooltipStyle,
        },
        scales: {
          x: {
            ticks:  { color: '#7A8EA8', font: { size: 10 } },
            grid:   { display: false },
            border: { display: false },
          },
          y: {
            ticks:  { color: '#7A8EA8', font: { size: 10 } },
            grid:   { color: 'rgba(201, 168, 76, 0.08)' },
            border: { display: false },
          },
        },
      },
    });
  }
}

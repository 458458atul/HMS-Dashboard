
    const ctx = document.getElementById('dashboardChart').getContext('2d');

    const data = {
      key_metrics: {
        registration: { time: 0 },
        triage_done: { time: 229 },
        cons_done: { time: 1358 },
        in_zone: { time: 5887 },
        treatment: { time: 0 },
        ip_transfers: { completed: { count: 1, time: 0 } }
      },
      zonestats: {
        green: {
          total_visits_count: 11,
          avg_triage_tm: 92,
          avg_zone_tm: 3320,
          avg_visit_tm: 3460
        },
        yellow: {
          total_visits_count: 24,
          avg_triage_tm: 292,
          avg_zone_tm: 7287,
          avg_visit_tm: 7516
        },
        red: {
          total_visits_count: 0,
          avg_triage_tm: 0,
          avg_zone_tm: 0,
          avg_visit_tm: 0
        }
      }
    };

    let chart;

    function renderZoneChart() {
      const labels = ['Green Zone', 'Yellow Zone', 'Red Zone'];
      const visitData = [
        data.zonestats.green.total_visits_count,
        data.zonestats.yellow.total_visits_count,
        data.zonestats.red.total_visits_count
      ];
      const avgTimeData = [
        data.zonestats.green.avg_visit_tm,
        data.zonestats.yellow.avg_visit_tm,
        data.zonestats.red.avg_visit_tm
      ];

      chart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Total Visits',
              data: visitData,
              backgroundColor: '#4caf50'
            },
            {
              label: 'Avg Visit Time (sec)',
              data: avgTimeData,
              backgroundColor: '#2196f3'
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Zone Statistics'
            }
          }
        }
      });
    }

    function renderMetricsChart() {
      const labels = [
        'Registration',
        'Triage',
        'Consultation',
        'Zone',
        'Treatment',
        'IP Transfers'
      ];
      const timeData = [
        data.key_metrics.registration.time,
        data.key_metrics.triage_done.time,
        data.key_metrics.cons_done.time,
        data.key_metrics.in_zone.time,
        data.key_metrics.treatment.time,
        data.key_metrics.ip_transfers.completed.time
      ];

      chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Time (sec)',
            data: timeData,
            borderColor: '#ff9800',
            backgroundColor: 'rgba(255, 152, 0, 0.2)',
            fill: true,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Key Metrics'
            }
          }
        }
      });
    }

    function updateChart(view) {
      if (chart) chart.destroy();
      view === 'zone' ? renderZoneChart() : renderMetricsChart();
    }

    document.getElementById('viewSelect').addEventListener('change', (e) => {
      updateChart(e.target.value);
    });

    updateChart('zone');
  
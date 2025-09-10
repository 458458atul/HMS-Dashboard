//   const dashboardData = {
//         graphs: {
//             TriageByZone: {
//                 zone: {
//                     "barline-1": {
//                         x: ["Red Zone", "Orange Zone", "Yellow Zone", "Green Zone", "Blue Zone"],
//                         y: [
//                             { data: [15, 25, 20, 35, 10] }, 
//                             { data: [300, 250, 200, 150, 100] } 
//                         ]
//                     }
//                 }
//             }
//         }
//     };

//     const chartInfo = dashboardData.graphs.TriageByZone.zone["barline-1"];

//     const ctx = document.getElementById('triageByZoneChart2').getContext('2d');

//     new Chart(ctx, {
//         data: {
//             labels: chartInfo.x,
//             datasets: [
//                 {
//                     type: 'bar',
//                     label: 'Patients',
//                     data: chartInfo.y[0].data,
//                     backgroundColor: [
//                         'rgba(255, 0, 0, 0.6)',
//                         'rgba(255, 165, 0, 0.6)',
//                         'rgba(255, 255, 0, 0.6)',
//                         'rgba(0, 128, 0, 0.6)',
//                         'rgba(0, 0, 255, 0.6)'
//                     ],
//                     borderColor: [
//                         'rgba(255, 0, 0, 1)',
//                         'rgba(255, 165, 0, 1)',
//                         'rgba(255, 255, 0, 1)',
//                         'rgba(0, 128, 0, 1)',
//                         'rgba(0, 0, 255, 1)'
//                     ],
//                     borderWidth: 1,
//                     yAxisID: 'y'
//                 },
//                 {
//                     type: 'line',
//                     label: 'Average Time (sec)',
//                     data: chartInfo.y[1].data,
//                     borderColor: 'rgba(0, 0, 0, 1)',
//                     backgroundColor: 'rgba(0, 0, 0, 0.2)',
//                     fill: false,
//                     yAxisID: 'y1'
//                 }
//             ]
//         },
//         options: {
//             responsive: true,
//             interaction: { mode: 'index', intersect: false },
//             stacked: false,
//             scales: {
//                 y: {
//                     beginAtZero: true,
//                     position: 'left',
//                     title: { display: true, text: 'Patients' }
//                 },
//                 y1: {
//                     beginAtZero: true,
//                     position: 'right',
//                     title: { display: true, text: 'Average Time (sec)' },
//                     grid: { drawOnChartArea: false }
//                 }
//             }
//         }
//     });






const dashboardData = {
        graphs: {
            AccidentEmergency: {
                interval: {
                    "barline-1": {
                        x: ["0-10", "11-20", "21-30", "31-40", "41-50"],
                        y: [
                            { data: [5, 10, 8, 12, 7] }, 
                            { data: [120, 150, 100, 130, 110] } 
                        ]
                    }
                }
            }
        }
    };

    const chartInfo = dashboardData.graphs.AccidentEmergency.interval["barline-1"];
    const ctx = document.getElementById('patientsByIntervalChart1').getContext('2d');

    new Chart(ctx, {
        data: {
            labels: chartInfo.x,
            datasets: [
                {
                    type: 'bar',
                    label: 'Patients',
                    data: chartInfo.y[0].data,
                    backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1,
                    yAxisID: 'y'
                },
                {
                    type: 'line',
                    label: 'Average Time (sec)',
                    data: chartInfo.y[1].data,
                    borderColor: 'rgba(255, 99, 132, 1)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    fill: false,
                    tension: 0.4, 
                    pointRadius: 5, 
                    pointBackgroundColor: 'rgba(255, 99, 132, 1)',
                    pointBorderWidth: 2,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            interaction: { mode: 'index', intersect: false },
            stacked: false,
            scales: {
                y: {
                    beginAtZero: true,
                    position: 'left',
                    title: { display: true, text: 'Patients' }
                },
                y1: {
                    beginAtZero: true,
                    position: 'right',
                    title: { display: true, text: 'Average Time (sec)' },
                    grid: { drawOnChartArea: false }
                }
            }
        }
    });









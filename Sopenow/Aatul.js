
    const dashboardData = {
        graphs: {
            AccidentEmergency: {
                interval: {
                    "barline-1": {
                        x: ["0-10", "11-20", "21-30", "31-40", "41-50"],
                        y: [
                            { data: [5, 10, 8, 12, 7] }, // Patients
                            { data: [120, 150, 100, 130, 110] } // Avg Time
                        ]
                    }
                },
                triagebyinterval: {
                    "barline-1": {
                        x: ["0-10", "11-20", "21-30", "31-40"],
                        y: [
                            { data: [3, 1, 1, 0] },
                            { data: [60, 80, 75, 90] }
                        ]
                    }
                },
                doctor: {
                    "barline-1": {
                        x: ["Dr. A", "Dr. B", "Dr. C"],
                        y: [
                            { data: [5, 8, 3] },
                            { data: [120, 140, 100] }
                        ]
                    }
                }
            }
        }
    };

    function createBarLineChart(canvasId, chartInfo, barLabel, lineLabel, barColor, lineColor) {
        new Chart(document.getElementById(canvasId).getContext('2d'), {
            data: {
                labels: chartInfo.x,
                datasets: [
                    {
                        type: 'bar',
                        label: barLabel,
                        data: chartInfo.y[0].data,
                        backgroundColor: barColor + '99',
                        borderColor: barColor,
                        borderWidth: 1,
                        yAxisID: 'y'
                    },
                    {
                        type: 'line',
                        label: lineLabel,
                        data: chartInfo.y[1].data,
                        borderColor: lineColor,
                        backgroundColor: lineColor + '33',
                        fill: false,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: lineColor,
                        pointBorderWidth: 2,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                stacked: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                        title: { display: true, text: barLabel }
                    },
                    y1: {
                        beginAtZero: true,
                        position: 'right',
                        title: { display: true, text: lineLabel },
                        grid: { drawOnChartArea: false }
                    }
                }
            }
        });
    }


    createBarLineChart(
        'triageByIntervalChart',
        dashboardData.graphs.AccidentEmergency.triagebyinterval["barline-1"],
        'Patients',
        'Average Time (sec)',
        'rgba(75, 192, 192, 1)',
        'rgba(255, 99, 132, 1)'
    );

    createBarLineChart(
        'patientsByIntervalChart',
        dashboardData.graphs.AccidentEmergency.interval["barline-1"],
        'Patients',
        'Average Time (sec)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)'
    );

    createBarLineChart(
        'patientsByDoctorChart',
        dashboardData.graphs.AccidentEmergency.doctor["barline-1"],
        'Patients',
        'Average Time (sec)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
    );
const dashboardData = {
        triagebyinterval: {
            interval: [
                { name: "0-10", count: 3, avg_time: 120 },
                { name: "11-20", count: 1, avg_time: 150 },
                { name: "21-30", count: 1, avg_time: 100 },
                { name: "31-40", count: 0, avg_time: 130 }
            ]
        }
    };

    
    const triageData = dashboardData.triagebyinterval.interval;
    const labels = triageData.map(item => item.name);
    const counts = triageData.map(item => item.count);
    const avgTimes = triageData.map(item => item.avg_time);

    const ctx = document.getElementById('triageByIntervalChart').getContext('2d');

    new Chart(ctx, {
        data: {
            labels: labels,
            datasets: [
                {
                    type: 'bar',
                    label: 'Patients',
                    data: counts,
                    backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1,
                    yAxisID: 'y'
                },
                {
                    type: 'line',
                    label: 'Average Time (sec)',
                    data: avgTimes,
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
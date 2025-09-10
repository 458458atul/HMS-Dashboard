 const dashboardData = {
        patientbydoctor: [
            { doctor: "Dr. A", patients: 5, avg_time: 120 },
            { doctor: "Dr. B", patients: 8, avg_time: 140 },
            { doctor: "Dr. C", patients: 3, avg_time: 100 }
        ]
    };


    const doctorLabels = dashboardData.patientbydoctor.map(item => item.doctor);
    const patientCounts = dashboardData.patientbydoctor.map(item => item.patients);
    const avgTimes = dashboardData.patientbydoctor.map(item => item.avg_time);

    const ctx = document.getElementById('patientsByDoctorChart').getContext('2d');

    new Chart(ctx, {
        data: {
            labels: doctorLabels,
            datasets: [
                {
                    type: 'bar',
                    label: 'Patients',
                    data: patientCounts,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1,
                    yAxisID: 'y'
                },
                {
                    type: 'line',
                    label: 'Average Time (sec)',
                    data: avgTimes,
                    borderColor: 'rgba(255, 206, 86, 1)',
                    backgroundColor: 'rgba(255, 206, 86, 0.2)',
                    fill: false,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: 'rgba(255, 206, 86, 1)',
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
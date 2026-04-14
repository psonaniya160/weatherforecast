const ctx = document.getElementById('weatherChart');

new Chart(ctx, {
type: 'bar',
data: {
labels: ['Temperature', 'Humidity', 'Wind Speed'],
datasets: [{
label: 'Weather Data',
data: [30, 65, 12],
borderWidth: 1
}]
},
options: {
responsive: true
}
});
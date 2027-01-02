import { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip } from 'chart.js';
import { days, totalsByDay } from './orders.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

export function renderSalesChart(canvas) {
  return new Chart(canvas, {
    type: 'bar',
    data: { labels: days, datasets: [{ label: 'Revenue (EUR)', data: totalsByDay(), backgroundColor: '#2f7ea8' }] },
    options: { responsive: true, plugins: { legend: { display: false } } },
  });
}

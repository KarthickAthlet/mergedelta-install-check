import './style.css';
import { orders, totalsByDay } from './orders.js';
import { formatMoney } from './format.js';
import { renderSalesChart } from './chart.js';

const revenue = totalsByDay().reduce((a, b) => a + b, 0);
document.getElementById('totals').innerHTML = `
  <div><span>Orders</span><b>${orders.length}</b></div>
  <div><span>Revenue</span><b>${formatMoney(revenue)}</b></div>
  <div><span>Average order</span><b>${formatMoney(revenue / orders.length)}</b></div>`;

document.querySelector('#orders tbody').innerHTML = orders
  .map((o) => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.day}</td><td>${formatMoney(o.total)}</td></tr>`)
  .join('');

renderSalesChart(document.getElementById('sales-chart'));

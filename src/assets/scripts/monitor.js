/**
 * Monitor Page Scripts
 * Handles chart initialization and real-time data updates
 */

import { Chart, registerables } from 'chart.js';
import { DOM } from './utils/dom';

// Register Chart.js components
Chart.register(...registerables);

class MonitorPage {
  constructor() {
    this.charts = new Map();
    this.init();
  }

  init() {
    DOM.ready(() => {
      this.initCharts();
      this.startRealTimeUpdates();
    });
  }

  initCharts() {
    // CPU Chart
    const cpuChart = this.createChart('cpu-chart', {
      type: 'line',
      data: {
        labels: ['', '', '', '', '', '', '', '', '', ''],
        datasets: [{ data: [0, 5, 6, 10, 9, 12, 4, 9, 7, 11], borderColor: '#4caf50', backgroundColor: 'rgba(76, 175, 80, 0.1)' }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, max: 100 } }
      }
    });
    this.charts.set('cpu', cpuChart);

    // Memory Chart
    const memoryChart = this.createChart('memory-chart', {
      type: 'line',
      data: {
        labels: ['', '', '', '', '', '', '', '', '', ''],
        datasets: [{ data: [0, 15, 20, 25, 30, 35, 40, 45, 50, 55], borderColor: '#9675ce', backgroundColor: 'rgba(150, 117, 206, 0.1)' }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, max: 100 } }
      }
    });
    this.charts.set('memory', memoryChart);

    // Network Chart
    const networkChart = this.createChart('network-chart', {
      type: 'line',
      data: {
        labels: ['', '', '', '', '', '', '', '', '', ''],
        datasets: [
          { label: 'Upload', data: [0, 5, 8, 3, 10, 6, 9, 4, 7, 12], borderColor: '#03a9f3', backgroundColor: 'rgba(3, 169, 243, 0.1)', tension: 0.4 },
          { label: 'Download', data: [0, 10, 15, 12, 20, 18, 25, 15, 22, 30], borderColor: '#f96262', backgroundColor: 'rgba(249, 98, 98, 0.1)', tension: 0.4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } }
      }
    });
    this.charts.set('network', networkChart);
  }

  createChart(containerId, config) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    const canvas = document.createElement('canvas');
    container.appendChild(canvas);

    return new Chart(canvas, config);
  }

  startRealTimeUpdates() {
    setInterval(() => {
      this.updateChartData('cpu');
      this.updateChartData('memory');
      this.updateChartData('network');
    }, 2000);
  }

  updateChartData(chartType) {
    const chart = this.charts.get(chartType);
    if (!chart) return;

    chart.data.datasets.forEach(dataset => {
      dataset.data.shift();
      const newValue = Math.floor(Math.random() * 100);
      dataset.data.push(newValue);
    });

    chart.update('none');
  }
}

// Initialize monitor page when DOM is ready
const monitorPage = new MonitorPage();

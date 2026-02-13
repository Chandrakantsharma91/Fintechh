import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Holdings',
    },
  },
};

export function VerticalGraph({ data }) {   // <-- FIXED DESTRUCTURING
  // Prevent crashes
  if (!data || !data.labels || !data.datasets) {
    return <p>Loading chart...</p>;
  }

  return <Bar options={options} data={data} />;
}

"use client";

import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

Chart.register(ArcElement, Tooltip, Legend);

const CHART_COLORS = [
  "#2D6A4F",
  "#40916C",
  "#52B788",
  "#74C69D",
  "#95D5B2",
  "#B7E4C7",
  "#D8F3DC",
  "#5FA8D3",
  "#1B4332",
  "#A7C957",
];

interface DoughnutDatum {
  name: string;
  value: number;
}

interface DoughnutChartProps {
  data: DoughnutDatum[];
  colorFn?: (d: DoughnutDatum, i: number) => string;
}

export default function DoughnutChart({ data, colorFn }: DoughnutChartProps) {
  const colors = data.map((d, i) =>
    colorFn ? colorFn(d, i) : CHART_COLORS[i % CHART_COLORS.length]
  );

  const chartData = {
    labels: data.map((d) => d.name),
    datasets: [
      {
        data: data.map((d) => d.value),
        backgroundColor: colors,
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "50%",
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          usePointStyle: true,
          pointStyle: "circle" as const,
          font: { size: 11 },
          padding: 12,
        },
      },
      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#374151",
        bodyColor: "#6B7280",
        borderColor: "#E5E7EB",
        borderWidth: 1,
        cornerRadius: 8,
      },
    },
    maintainAspectRatio: true,
  };

  return <Doughnut data={chartData} options={options} />;
}

"use client";

import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import * as math from "mathjs";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface GraphViewProps {
  equation: string; // e.g., "sin(x)", "x^2 + 2x + 1"
  range?: [number, number];
}

export const GraphView: React.FC<GraphViewProps> = ({ equation, range = [-10, 10] }) => {
  const data = useMemo(() => {
    try {
      const node = math.parse(equation);
      const code = node.compile();
      
      const labels: number[] = [];
      const values: number[] = [];
      
      const step = (range[1] - range[0]) / 50;
      
      for (let x = range[0]; x <= range[1]; x += step) {
        try {
          const y = code.evaluate({ x });
          if (typeof y === "number" && !isNaN(y) && isFinite(y)) {
            labels.push(Number(x.toFixed(2)));
            values.push(Number(y.toFixed(2)));
          }
        } catch {
          // Skip invalid points
        }
      }

      return {
        labels,
        datasets: [
          {
            label: `y = ${equation}`,
            data: values,
            borderColor: "rgb(99, 102, 241)",
            backgroundColor: "rgba(99, 102, 241, 0.1)",
            tension: 0.4,
            fill: true,
            pointRadius: 0,
            borderWidth: 3,
          },
        ],
      };
    } catch (err) {
      console.error("Graph evaluation error:", err);
      return null;
    }
  }, [equation, range]);

  if (!data) return null;

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: "index" as const,
        intersect: false,
        backgroundColor: "rgba(0,0,0,0.8)",
        titleFont: { size: 12 },
        bodyFont: { size: 14 },
        padding: 12,
        cornerRadius: 12,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxTicksLimit: 5,
          color: "rgba(150, 150, 150, 0.5)",
        },
      },
      y: {
        grid: {
          color: "rgba(150, 150, 150, 0.1)",
        },
        ticks: {
          color: "rgba(150, 150, 150, 0.5)",
        },
      },
    },
  };

  return (
    <div className="w-full h-[250px] mt-6 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-inner overflow-hidden">
      <Line data={data} options={options} />
      <div className="mt-2 text-center text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
        Visualizing {equation}
      </div>
    </div>
  );
};

import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import streamingPlugin from "chartjs-plugin-streaming";
import "chartjs-adapter-luxon";

Chart.register(streamingPlugin);

export default function HeartRateChart() {
  const ref = useRef(null);

  useEffect(() => {
    const chart = new Chart(ref.current, {
      type: "line",
      data: {
        datasets: [{
          borderColor: "#ff4757",
          fill: true,
          tension: 0.4,
          data: []
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            type: "realtime",
            realtime: {
              duration: 30000,
              refresh: 1000,
              delay: 500,
              onRefresh: chart => {
                chart.data.datasets[0].data.push({
                  x: Date.now(),
                  y: 120 + Math.random() * 30
                });
              }
            }
          },
          y: { min: 40, max: 200 }
        }
      }
    });

    return () => chart.destroy();
  }, []);

  return <canvas ref={ref} className="w-full h-full" />;
}

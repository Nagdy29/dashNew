import { useEffect, useRef } from "react";

export default function AccelGauge() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const maxAccel = 10; // أقصى تسارع ممكن (يمكن تغيره)
    let accel = 0;
    let history = [];

    const drawBars = (min, avg, max) => {
      const barY = 30;
      const barHeight = 14;
      const barMaxWidth = canvas.width * 0.25;

      const bars = [
        { label: "MIN", value: min, x: canvas.width * 0.1, color: "#22c55e" },
        { label: "AVG", value: avg, x: canvas.width * 0.38, color: "#38bdf8" },
        { label: "MAX", value: max, x: canvas.width * 0.65, color: "#ef4444" },
      ];

      bars.forEach(bar => {
        const width = (bar.value / maxAccel) * barMaxWidth;

        // bg
        ctx.fillStyle = "#1f2933";
        ctx.fillRect(bar.x, barY, barMaxWidth, barHeight);

        // value
        ctx.fillStyle = bar.color;
        ctx.fillRect(bar.x, barY, width, barHeight);

        // text
        ctx.fillStyle = "#fff";
        ctx.font = `${Math.round(canvas.height * 0.045)}px Segoe UI`;
        ctx.fillText(`${bar.label}: ${Math.round(bar.value * 100) / 100}`, bar.x, barY - 6);
      });
    };

    const drawNeedle = angle => {
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.75;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle - Math.PI);

      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(0, -cy * 0.35);
      ctx.lineTo(10, 0);
      ctx.fillStyle = "#00e5ff";
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#00e5ff";
      ctx.fill();
    };

    const drawGauge = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height * 0.75;
      const r = Math.min(canvas.width, canvas.height) * 0.3;

      // base arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, Math.PI * 2);
      ctx.lineWidth = 18;
      ctx.strokeStyle = "#2a2a2a";
      ctx.stroke();

      // progress arc
      const angle = Math.PI + (accel / maxAccel) * Math.PI;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, angle);
      ctx.strokeStyle = "#00d4ff";
      ctx.stroke();

      drawNeedle(angle);

      // accel text
      ctx.fillStyle = "#fff";
      ctx.font = `bold ${Math.round(canvas.height * 0.13)}px Segoe UI`;
      ctx.textAlign = "center";
      ctx.fillText(Math.round(accel * 100) / 100, cx, cy - 10);

      ctx.font = `${Math.round(canvas.height * 0.05)}px Segoe UI`;
      ctx.fillStyle = "#9ca3af";
      ctx.fillText("m/s²", cx, cy + 15);
    };

    const update = () => {
      accel = Math.random() * maxAccel; // بيانات عشوائية للتجربة
      history.push(accel);
      if (history.length > 90) history.shift();

      const min = Math.min(...history);
      const max = Math.max(...history);
      const avg = history.reduce((a, b) => a + b, 0) / history.length;

      drawBars(min, avg, max);
      drawGauge();
    };

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
      update();
    };

    window.addEventListener("resize", resize);
    resize();

    const interval = setInterval(update, 2000);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

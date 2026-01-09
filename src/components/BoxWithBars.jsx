import { useEffect, useRef, useState } from "react";

export default function BoxWithBars({ label, maxValue }) {
  const canvasRef = useRef(null);
  const [historyShort, setHistoryShort] = useState([]); // آخر 3 دقائق
  const [historyLong, setHistoryLong] = useState([]);   // كل الماتش

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const update = () => {
      const value = Math.random() * maxValue; // بيانات عشوائية للتجربة

      const newShort = [...historyShort, value];
      if (newShort.length > 90) newShort.shift(); // آخر 3 دقائق

      const newLong = [...historyLong, value];

      setHistoryShort(newShort);
      setHistoryLong(newLong);

      draw(newShort, newLong);
    };

    const draw = (shortData, longData) => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const barWidthShort = width / shortData.length;
      const barWidthLong = width / longData.length;

      const color = "#38bdf8";

      // البار الطويل (history كامل)
      longData.forEach((val, i) => {
        const x = i * barWidthLong;
        const barHeight = (val / maxValue) * height;
        ctx.fillStyle = color + "80"; // شفاف شوي
        ctx.fillRect(x, height - barHeight, barWidthLong, barHeight);
      });

      // البار القصير (آخر 3 دقائق)
      shortData.forEach((val, i) => {
        const x = i * barWidthShort;
        const barHeight = (val / maxValue) * height;
        ctx.fillStyle = color; // لون كامل
        ctx.fillRect(x, height - barHeight, barWidthShort, barHeight);
      });

      // Label
      ctx.fillStyle = "#fff";
      ctx.font = `${Math.round(height * 0.15)}px Segoe UI`;
      ctx.textAlign = "center";
      ctx.fillText(label, width / 2, 20);
    };

    const interval = setInterval(update, 2000);

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
      draw(historyShort, historyLong);
    };

    window.addEventListener("resize", resize);
    resize();

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, [historyShort, historyLong, maxValue, label]);

  return (
    <div className="flex-1 flex justify-center items-center">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

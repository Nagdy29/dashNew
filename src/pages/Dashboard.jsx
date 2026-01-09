import Header from "../components/Header";
import SpeedGauge from "../components/SpeedGauge";
import AccelGauge from "../components/AccelGauge";
import HeartRateChart from "../components/HeartRateChart";

// مكون Box
function Box({ children, title }) {
  return (
    <div className="flex-1 rounded-2xl bg-[#0f3460]/30 shadow-inner p-4 flex flex-col">
      {title && <h3 className="text-cyan-400 text-sm mb-2">{title}</h3>}
      <div className="flex-1">{children}</div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <>
      <Header />

      <div className="pt-[10vh] h-[90vh] p-4 flex flex-col gap-4">
        {/* السرعة */}
        <div className="flex gap-4 flex-1">
          <Box><SpeedGauge /></Box>
          <Box title="Max Speed" />
          <Box title="Min Speed" />
          <Box title="Avg Speed" />
        </div>

        {/* التسارع */}
        <div className="flex gap-4 flex-1">
          <Box><AccelGauge /></Box>
          <Box title="Max Accel" />
          <Box title="Min Accel" />
          <Box title="Avg Accel" />
        </div>

        {/* معدل ضربات القلب */}
        <div className="flex-1">
          <Box><HeartRateChart /></Box>
        </div>
      </div>
    </>
  );
}

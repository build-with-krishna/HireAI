import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const SkillsChart = ({
  statusBreakdown
}) => {
  const data = Object.keys(
    statusBreakdown
  ).map((key) => ({
    name: key,
    value: statusBreakdown[key]
  }));

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">
        Application Status
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={120}
            label
          />

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillsChart;
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const ATSChart = ({ score }) => {
  const data = [
    {
      name: "ATS Score",
      value: score
    },

    {
      name: "Remaining",
      value: 100 - score
    }
  ];

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">
        ATS Score
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            label
          />

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ATSChart;
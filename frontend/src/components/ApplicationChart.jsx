import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const ApplicationChart = ({
  data
}) => {
  const chartData = data.map((item) => ({
    month: `Month ${item._id.month}`,
    applications: item.total
  }));

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">
        Monthly Applications
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={chartData}>
          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="applications" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ApplicationChart;
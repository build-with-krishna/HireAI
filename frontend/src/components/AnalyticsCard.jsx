const AnalyticsCard = ({
  title,
  value
}) => {
  return (
    <div className="bg-white shadow rounded p-6">
      <h3 className="text-lg font-semibold text-gray-500">
        {title}
      </h3>

      <h2 className="text-4xl font-bold mt-3 text-blue-600">
        {value}
      </h2>
    </div>
  );
};

export default AnalyticsCard;
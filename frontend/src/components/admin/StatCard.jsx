const StatCard = ({
  title,
  value
}) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg opacity-90">
        {title}
      </h3>

      <h2 className="text-5xl font-bold mt-4">
        {value}
      </h2>
    </div>
  );
};

export default StatCard;
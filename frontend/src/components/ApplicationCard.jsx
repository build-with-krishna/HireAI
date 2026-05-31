const ApplicationCard = ({ application }) => {
  return (
    <div className="bg-white p-5 rounded shadow">
      <h2 className="text-2xl font-bold">
        {application.job.title}
      </h2>

      <p className="mt-2">
        {application.job.company}
      </p>

      <p>{application.job.location}</p>

      <div className="mt-4">
        <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded">
          {application.status}
        </span>
      </div>
    </div>
  );
};

export default ApplicationCard;
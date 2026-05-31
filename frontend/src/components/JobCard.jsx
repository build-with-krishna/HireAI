import { Link } from "react-router-dom";

const JobCard = ({ job, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded p-5">
      <h2 className="text-2xl font-bold text-blue-600">
        {job.title}
      </h2>

      <p className="mt-2">{job.company}</p>

      <p>{job.location}</p>

      <p>{job.salary}</p>

      <div className="mt-4 flex gap-2 flex-wrap">
        {job.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex gap-3 mt-5">
        <Link
          to={`/jobs/${job._id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Details
        </Link>

        {onDelete && (
          <button
            onClick={() => onDelete(job._id)}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default JobCard;
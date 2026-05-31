const ApplicantCard = ({ applicant }) => {
  return (
    <div className="bg-white p-5 rounded shadow">
      <h2 className="text-xl font-bold">
        {applicant.candidate.name}
      </h2>

      <p>{applicant.candidate.email}</p>

      <a
        href={applicant.resumeUrl}
        target="_blank"
        className="text-blue-600"
      >
        View Resume
      </a>

      <div className="mt-3">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
          {applicant.status}
        </span>
      </div>
    </div>
  );
};

export default ApplicantCard;
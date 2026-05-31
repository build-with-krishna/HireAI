const ATSCard = ({ atsResult }) => {
  return (
    <div className="bg-white shadow rounded p-6">
      <h2 className="text-3xl font-bold mb-6">
        ATS Analysis
      </h2>

      <div className="mb-6">
        <h3 className="text-xl font-bold">
          ATS Score
        </h3>

        <div className="text-5xl text-green-600 font-bold mt-3">
          {atsResult.atsScore}%
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2">
          Matched Skills
        </h3>

        <div className="flex flex-wrap gap-2">
          {atsResult.matchedSkills.map(
            (skill, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-700 px-4 py-2 rounded"
              >
                {skill}
              </span>
            )
          )}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-2">
          Missing Skills
        </h3>

        <div className="flex flex-wrap gap-2">
          {atsResult.missingSkills.map(
            (skill, index) => (
              <span
                key={index}
                className="bg-red-100 text-red-700 px-4 py-2 rounded"
              >
                {skill}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ATSCard;
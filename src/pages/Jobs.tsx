import { jobs } from "../data/jobs";
import JobCard from "../components/JobCard";

function Jobs() {
  return (
    <div>
      <h1>Find your next opportunity.</h1>
      <input type="text" placeholder="Search jobs..." />
      <div>
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
export default Jobs;

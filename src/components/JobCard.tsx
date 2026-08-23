import { type Job } from "../types/job";
import "./JobCard.css";

type JobCardProps = {
  job: Job;
};
function JobCard({ job }: JobCardProps) {
  return (
    <article className="job-card">
      <h2>{job.title}</h2>

      <p>{job.company}</p>

      <p>{job.remote ? "Remote" : "On-site"}</p>
      <p>
        {!job.remote ? job.location + " * " : ""} {job.type}
      </p>

      <div className="job-skills">
        {job.skills.map((skill) => (
          <span className="skill" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default JobCard;

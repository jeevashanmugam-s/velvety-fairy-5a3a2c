import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { formatSalary } from "../../utils/formatters";

function JobCard({ job, onQuickView }) {
  const { isSaved, saveJob } = useAppContext();

  return (
    <article className="job-card">
      <div className="job-top">
        <div className="job-logo">{job.logoText}</div>
        <div>
          <p className="job-company">{job.company}</p>
          <h3>{job.title}</h3>
        </div>
      </div>
      <p className="job-meta">
        {job.location} • {job.type} • {job.experience}
      </p>
      <div className="badge-row">
        <span className={`badge badge-${job.mode.toLowerCase()}`}>{job.mode}</span>
        {job.tags.slice(0, 2).map((tag) => (
          <span className="badge badge-soft" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <p className="salary">
        {formatSalary(job.salaryMin)} - {formatSalary(job.salaryMax)}
      </p>
      <div className="card-actions">
        <Link to={`/jobs/${job.id}`} className="btn btn-primary">
          View Details
        </Link>
        <button className="btn btn-ghost" onClick={() => onQuickView(job)}>
          Quick View
        </button>
      </div>
      <button
        className={`save-chip ${isSaved(job.id) ? "saved" : ""}`}
        onClick={() => saveJob(job.id)}
      >
        {isSaved(job.id) ? "Saved" : "Save"}
      </button>
    </article>
  );
}

export default JobCard;

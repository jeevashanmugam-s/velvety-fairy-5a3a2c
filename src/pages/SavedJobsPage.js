import { Link } from "react-router-dom";
import jobs from "../data/jobs";
import { useAppContext } from "../context/AppContext";
import EmptyState from "../components/ui/EmptyState";

function SavedJobsPage() {
  const { savedJobs, saveJob } = useAppContext();
  const savedList = jobs.filter((job) => savedJobs.includes(job.id));

  return (
    <div className="container page-enter">
      <div className="page-title">
        <h1>Saved Jobs</h1>
        <p>{savedList.length} roles bookmarked</p>
      </div>
      {savedList.length === 0 ? (
        <EmptyState
          title="No saved jobs yet"
          description="Save jobs from the listings page to revisit them quickly."
          action={
            <Link className="btn btn-primary" to="/jobs">
              Explore Jobs
            </Link>
          }
        />
      ) : (
        <div className="stack-list">
          {savedList.map((job) => (
            <article className="stack-card" key={job.id}>
              <div>
                <h3>{job.title}</h3>
                <p className="muted">
                  {job.company} • {job.location}
                </p>
              </div>
              <div className="inline-actions">
                <Link to={`/jobs/${job.id}`} className="btn btn-primary">
                  View
                </Link>
                <button className="btn btn-ghost" onClick={() => saveJob(job.id)}>
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedJobsPage;

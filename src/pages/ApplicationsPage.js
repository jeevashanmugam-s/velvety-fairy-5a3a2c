import EmptyState from "../components/ui/EmptyState";
import { useAppContext } from "../context/AppContext";
import { formatDate } from "../utils/formatters";

const statuses = ["Applied", "Interview", "Offer", "Rejected"];

function ApplicationsPage() {
  const { appliedJobs, updateApplicationStatus } = useAppContext();

  return (
    <div className="container page-enter">
      <div className="page-title">
        <h1>Applications Tracker</h1>
        <p>{appliedJobs.length} applications submitted</p>
      </div>

      {appliedJobs.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Apply to a job and track progress here."
        />
      ) : (
        <div className="stack-list">
          {appliedJobs.map((application) => (
            <article className="stack-card" key={application.jobId}>
              <div>
                <h3>{application.title}</h3>
                <p className="muted">
                  {application.company} • {application.location}
                </p>
                <p className="muted">Applied on {formatDate(application.appliedAt)}</p>
              </div>
              <label className="status-select">
                Status
                <select
                  value={application.status}
                  onChange={(event) =>
                    updateApplicationStatus(application.jobId, event.target.value)
                  }
                >
                  {statuses.map((status) => (
                    <option value={status} key={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ApplicationsPage;

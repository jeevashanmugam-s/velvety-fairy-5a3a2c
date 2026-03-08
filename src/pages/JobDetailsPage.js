import { Link, useNavigate, useParams } from "react-router-dom";
import jobs from "../data/jobs";
import { useAppContext } from "../context/AppContext";
import { formatSalary } from "../utils/formatters";
import Modal from "../components/ui/Modal";
import ApplyForm from "../components/jobs/ApplyForm";
import { useMemo, useState } from "react";

function JobDetailsPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { isSaved, saveJob, applyToJob, isApplied } = useAppContext();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const job = jobs.find((item) => item.id === jobId);

  const similarJobs = useMemo(() => {
    if (!job) return [];
    return jobs
      .filter((item) => item.id !== job.id && item.experience === job.experience)
      .slice(0, 3);
  }, [job]);

  if (!job) {
    return (
      <div className="container page-enter">
        <h1>Job not found</h1>
        <button className="btn btn-primary" onClick={() => navigate("/jobs")}>
          Back to Jobs
        </button>
      </div>
    );
  }

  const onApply = (form) => {
    applyToJob(job.id, form);
    setShowApplyModal(false);
  };

  return (
    <div className="container page-enter details-layout">
      <section className="details-main">
        <div className="details-head">
          <p className="kicker">{job.company}</p>
          <h1>{job.title}</h1>
          <p className="job-meta">
            {job.location} • {job.type} • {job.experience} • {job.mode}
          </p>
          <p className="salary">
            {formatSalary(job.salaryMin)} - {formatSalary(job.salaryMax)}
          </p>
          <div className="detail-actions">
            <button className="btn btn-primary" onClick={() => setShowApplyModal(true)}>
              {isApplied(job.id) ? "Applied" : "Apply Now"}
            </button>
            <button className="btn btn-ghost" onClick={() => saveJob(job.id)}>
              {isSaved(job.id) ? "Saved" : "Save Job"}
            </button>
          </div>
        </div>

        <article>
          <h2>Job Overview</h2>
          <p>{job.description}</p>
        </article>

        <article>
          <h2>Responsibilities</h2>
          <ul className="bullet-list">
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article>
          <h2>Requirements</h2>
          <ul className="bullet-list">
            {job.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <aside className="similar-jobs">
        <h2>Similar Jobs</h2>
        {similarJobs.map((item) => (
          <Link className="similar-item" key={item.id} to={`/jobs/${item.id}`}>
            <strong>{item.title}</strong>
            <span>{item.company}</span>
          </Link>
        ))}
      </aside>

      <Modal title="Apply to this job" isOpen={showApplyModal} onClose={() => setShowApplyModal(false)}>
        <ApplyForm onSubmit={onApply} />
      </Modal>
    </div>
  );
}

export default JobDetailsPage;

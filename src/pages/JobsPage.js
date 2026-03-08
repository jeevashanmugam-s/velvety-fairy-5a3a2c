import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import jobs from "../data/jobs";
import JobCard from "../components/jobs/JobCard";
import FiltersPanel from "../components/jobs/FiltersPanel";
import JobSkeletonList from "../components/jobs/JobSkeletonList";
import Modal from "../components/ui/Modal";
import EmptyState from "../components/ui/EmptyState";
import Pagination from "../components/jobs/Pagination";
import { formatSalary } from "../utils/formatters";

const defaultFilters = {
  keyword: "",
  location: "All",
  type: "All",
  experience: "All",
  salaryRange: "All",
  sortBy: "newest"
};

const PAGE_SIZE = 6;

function JobsPage() {
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [quickViewJob, setQuickViewJob] = useState(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const keyword = searchParams.get("keyword");
    if (keyword) {
      setFilters((prev) => ({ ...prev, keyword }));
    }
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [filters]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const options = useMemo(
    () => ({
      locations: [...new Set(jobs.map((job) => job.location))],
      types: [...new Set(jobs.map((job) => job.type))],
      experience: [...new Set(jobs.map((job) => job.experience))]
    }),
    []
  );

  const filtered = useMemo(() => {
    const keyword = filters.keyword.toLowerCase().trim();

    const list = jobs.filter((job) => {
      const keywordMatch =
        !keyword ||
        job.title.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword);
      const locationMatch = filters.location === "All" || job.location === filters.location;
      const typeMatch = filters.type === "All" || job.type === filters.type;
      const expMatch = filters.experience === "All" || job.experience === filters.experience;
      const salaryMatch = (() => {
        if (filters.salaryRange === "All") return true;
        const [min, max] = filters.salaryRange.split("-").map(Number);
        return job.salaryMax >= min && job.salaryMin <= max;
      })();

      return keywordMatch && locationMatch && typeMatch && expMatch && salaryMatch;
    });

    if (filters.sortBy === "salary-high") {
      return [...list].sort((a, b) => b.salaryMax - a.salaryMax);
    }
    return [...list].sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
  }, [filters]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginatedJobs = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="container page-enter jobs-layout">
      <FiltersPanel filters={filters} setFilters={setFilters} options={options} onClear={setFilters} />

      <section className="jobs-content">
        <div className="jobs-header">
          <h1>Find Your Next Role</h1>
          <p>{filtered.length} jobs available</p>
        </div>
        {loading ? (
          <JobSkeletonList />
        ) : paginatedJobs.length > 0 ? (
          <>
            <div className="job-grid">
              {paginatedJobs.map((job) => (
                <JobCard key={job.id} job={job} onQuickView={setQuickViewJob} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        ) : (
          <EmptyState
            title="No jobs match this filter"
            description="Try changing location, salary, or keyword to discover more opportunities."
            action={
              <button className="btn btn-primary" onClick={() => setFilters(defaultFilters)}>
                Clear Filters
              </button>
            }
          />
        )}
      </section>

      <Modal title="Quick View" isOpen={Boolean(quickViewJob)} onClose={() => setQuickViewJob(null)}>
        {quickViewJob ? (
          <div className="quick-view">
            <h3>{quickViewJob.title}</h3>
            <p className="muted">
              {quickViewJob.company} • {quickViewJob.location}
            </p>
            <p>{quickViewJob.description}</p>
            <p className="salary">
              {formatSalary(quickViewJob.salaryMin)} - {formatSalary(quickViewJob.salaryMax)}
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

export default JobsPage;

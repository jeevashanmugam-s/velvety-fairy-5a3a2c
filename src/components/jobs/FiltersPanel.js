const defaultFilters = {
  keyword: "",
  location: "All",
  type: "All",
  experience: "All",
  salaryRange: "All",
  sortBy: "newest"
};

function FiltersPanel({ filters, setFilters, options, onClear }) {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <aside className="filters-panel">
      <div className="panel-head">
        <h2>Filters</h2>
        <button className="btn btn-link" onClick={() => onClear(defaultFilters)}>
          Reset
        </button>
      </div>
      <label>
        Search
        <input
          type="text"
          placeholder="Role or company"
          value={filters.keyword}
          onChange={(event) => update("keyword", event.target.value)}
        />
      </label>
      <label>
        Location
        <select value={filters.location} onChange={(event) => update("location", event.target.value)}>
          <option value="All">All</option>
          {options.locations.map((location) => (
            <option value={location} key={location}>
              {location}
            </option>
          ))}
        </select>
      </label>
      <label>
        Job Type
        <select value={filters.type} onChange={(event) => update("type", event.target.value)}>
          <option value="All">All</option>
          {options.types.map((type) => (
            <option value={type} key={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label>
        Experience
        <select
          value={filters.experience}
          onChange={(event) => update("experience", event.target.value)}
        >
          <option value="All">All</option>
          {options.experience.map((level) => (
            <option value={level} key={level}>
              {level}
            </option>
          ))}
        </select>
      </label>
      <label>
        Salary Range
        <select
          value={filters.salaryRange}
          onChange={(event) => update("salaryRange", event.target.value)}
        >
          <option value="All">All</option>
          <option value="0-1000000">Up to 10 LPA</option>
          <option value="1000000-2000000">10 - 20 LPA</option>
          <option value="2000000-5000000">20+ LPA</option>
        </select>
      </label>
      <label>
        Sort By
        <select value={filters.sortBy} onChange={(event) => update("sortBy", event.target.value)}>
          <option value="newest">Newest</option>
          <option value="salary-high">Salary (High to Low)</option>
        </select>
      </label>
    </aside>
  );
}

export default FiltersPanel;

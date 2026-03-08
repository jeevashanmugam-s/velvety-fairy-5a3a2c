import { useState } from "react";

function ApplyForm({ onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", portfolio: "" });
  const [errors, setErrors] = useState({});

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = "Valid email required";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit(form);
  };

  return (
    <form className="apply-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input value={form.name} onChange={(event) => update("name", event.target.value)} />
        {errors.name ? <span className="field-error">{errors.name}</span> : null}
      </label>
      <label>
        Email
        <input
          type="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
        />
        {errors.email ? <span className="field-error">{errors.email}</span> : null}
      </label>
      <label>
        Portfolio Link
        <input
          placeholder="https://your-portfolio.com"
          value={form.portfolio}
          onChange={(event) => update("portfolio", event.target.value)}
        />
      </label>
      <button type="submit" className="btn btn-primary full">
        Submit Application
      </button>
    </form>
  );
}

export default ApplyForm;

import { useNavigate } from "react-router-dom";

function Step1({ formData, handleChange }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Personal Details</h2>

      <label>
        Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />
      </label>

      {formData.name.length > 0 && formData.name.length < 2 && (
        <p className="error">Name should contain at least 2 characters.</p>
      )}

      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
      </label>

      <div className="btn-group">
        <button onClick={() => navigate("/step2")}>Next</button>
      </div>
    </div>
  );
}

export default Step1;

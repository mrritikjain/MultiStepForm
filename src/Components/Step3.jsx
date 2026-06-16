import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Step3({ formData, handleChange }) {
  const navigate = useNavigate();

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);

    console.log("Submitted Data:", formData);
  };

  return (
    <div>
      <h2>Interests & Skills</h2>

      <label>
        Hobby
        <input
          type="text"
          name="hobby"
          value={formData.hobby}
          onChange={handleChange}
          placeholder="Enter your hobby"
        />
      </label>

      <label>
        Skill
        <input
          type="text"
          name="skill"
          value={formData.skill}
          onChange={handleChange}
          placeholder="Enter your skill"
        />
      </label>

      <div className="btn-group">
        <button onClick={() => navigate("/step2")}>Back</button>

        <button onClick={handleSubmit}>Submit</button>
      </div>

      {submitted && (
        <div className="summary">
          <h3>Submitted Data</h3>

          <p>
            <strong>Name:</strong> {formData.name}
          </p>
          <p>
            <strong>Email:</strong> {formData.email}
          </p>
          <p>
            <strong>City:</strong> {formData.city}
          </p>
          <p>
            <strong>State:</strong> {formData.state}
          </p>
          <p>
            <strong>Hobby:</strong> {formData.hobby}
          </p>
          <p>
            <strong>Skill:</strong> {formData.skill}
          </p>
        </div>
      )}
    </div>
  );
}

export default Step3;

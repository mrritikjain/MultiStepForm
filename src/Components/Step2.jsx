import { useNavigate } from "react-router-dom";

function Step2({ formData, handleChange }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Address Details</h2>

      <label>
        City
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="Enter your city"
        />
      </label>

      <label>
        State
        <input
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          placeholder="Enter your state"
        />
      </label>

      <div className="btn-group">
        <button onClick={() => navigate("/")}>Back</button>

        <button onClick={() => navigate("/step3")}>Next</button>
      </div>
    </div>
  );
}

export default Step2;

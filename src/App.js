import "./styles.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Step1 from "./Components/Step1";
import Step2 from "./Components/Step2";
import Step3 from "./Components/Step3";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    state: "",
    hobby: "",
    skill: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <BrowserRouter>
      <div className="container">
        <div className="form-card">
          <Routes>
            <Route
              path="/"
              element={
                <Step1 formData={formData} handleChange={handleChange} />
              }
            />

            <Route
              path="/step2"
              element={
                <Step2 formData={formData} handleChange={handleChange} />
              }
            />

            <Route
              path="/step3"
              element={
                <Step3 formData={formData} handleChange={handleChange} />
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

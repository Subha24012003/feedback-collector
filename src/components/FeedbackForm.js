import React, { useState } from "react";
import { saveFeedback } from "../services/FeedbackService";

const FeedbackForm = ({ refreshList }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    saveFeedback(formData);
    refreshList();

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="container mt-4">
      <div className="form-box">
        <h3>✨ Share Your Feedback</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write your feedback..."
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button className="btn-primary">
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;
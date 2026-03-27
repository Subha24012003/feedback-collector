import React, { useState } from "react";
import { deleteFeedback } from "../services/FeedbackService";
import ModalComponent from "./ModalComponent";

const FeedbackList = ({ feedbacks, refreshList }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    deleteFeedback(selectedId);
    refreshList();
    setShowModal(false);
  };

  return (
    <div className="container mt-4">
      <h3>📋 All Feedback</h3>

      {feedbacks.length === 0 ? (
        <p>No feedback yet. Be the first to share!</p>
      ) : (
        feedbacks.map((item) => (
          <div key={item.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{item.name}</strong>
              <small>{new Date(item.date).toLocaleString()}</small>
            </div>

            <p>{item.email}</p>
            <p>{item.message}</p>

            <button
              onClick={() => handleDeleteClick(item.id)}
              style={{
                marginTop: "10px",
                background: "#ff6b6b",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}

      <ModalComponent
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmDelete}
        message="Are you sure you want to delete this feedback?"
      />
    </div>
  );
};

export default FeedbackList;
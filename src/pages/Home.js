import React, { useEffect, useState } from "react";
import FeedbackForm from "../components/FeedbackForm";
import FeedbackList from "../components/FeedbackList";
import { getFeedbacks } from "../services/FeedbackService";

const Home = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const loadFeedbacks = () => {
    const data = getFeedbacks();
    setFeedbacks(data);
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const filteredFeedbacks = feedbacks.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-5">
      

      <FeedbackForm refreshList={loadFeedbacks} />

      <div className="container search-box">
        <input
          type="text"
          placeholder="🔍 Search feedback..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <FeedbackList
        feedbacks={filteredFeedbacks}
        refreshList={loadFeedbacks}
      />
    </div>
  );
};

export default Home;
const STORAGE_KEY = "feedbacks";

// Get all feedback
export const getFeedbacks = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Save new feedback
export const saveFeedback = (feedback) => {
  const feedbacks = getFeedbacks();

  const newFeedback = {
    ...feedback,
    id: Date.now(),
    date: new Date().toISOString()
  };

  feedbacks.push(newFeedback);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
};

// Delete feedback
export const deleteFeedback = (id) => {
  const feedbacks = getFeedbacks().filter(f => f.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
};
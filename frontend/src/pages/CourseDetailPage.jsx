import { useState } from 'react';

export default function CourseDetailPage() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [notification, setNotification] = useState('');

  return (
    <section className="section">
      <h1>Course Detail</h1>
      <div className="video">Video streaming placeholder (supports cloud video URLs)</div>
      <p>Lesson content, downloadable resources, ratings, and comments.</p>
      <button className="btn primary" onClick={() => setShowQuiz(true)}>Take Quiz</button>
      <button className="btn secondary" onClick={() => setNotification('Reminder set for next lesson!')}>Set Reminder</button>
      {showQuiz && (
        <div className="popup">
          <h3>Quick Quiz</h3>
          <p>What is the primary benefit of REST APIs?</p>
          <button onClick={() => setShowQuiz(false)}>Submit Answer</button>
        </div>
      )}
      {notification && <div className="notice">{notification}</div>}
    </section>
  );
}

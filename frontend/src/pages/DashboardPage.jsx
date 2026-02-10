export default function DashboardPage() {
  return (
    <section className="section">
      <h1>Student & Teacher Dashboards</h1>
      <div className="grid">
        <article className="card">
          <h3>Student Panel</h3>
          <ul>
            <li>Track enrollments and progress analytics</li>
            <li>Download lesson materials</li>
            <li>Access notifications and reminders</li>
          </ul>
        </article>
        <article className="card">
          <h3>Teacher Panel</h3>
          <ul>
            <li>Create, edit, and delete courses</li>
            <li>Publish quizzes and assessments</li>
            <li>View popularity and completion reports</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem('userName') || 'Student';

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  return (
    <div className="dashboard-panel">
      <div className="welcome-card">
        <h2>Welcome, {name}!</h2>
        <p>This dashboard is your secure student area.</p>
        <div className="stats-grid">
          <div className="stat-card">
            <p className="stat-value">12</p>
            <p className="stat-label">Courses</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">4.5</p>
            <p className="stat-label">GPA</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">3</p>
            <p className="stat-label">Reminders</p>
          </div>
        </div>
        <button className="secondary-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;

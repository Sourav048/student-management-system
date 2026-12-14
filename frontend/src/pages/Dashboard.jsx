import Topbar from '../components/Topbar';

function Dashboard({ students, loading, error }) {

  const recentStudents = [...students].slice(-5).reverse();

  return (
    <>
      <Topbar
        title="Dashboard"
        subtitle="Welcome back! Here's your student overview."
      />

      {error && <div className="error-message">{error}</div>}

      <section className="stats">

        <div className="stat-card">
          <div className="stat-icon">♙</div>
          <p>Total Students</p>
          <h2>{loading ? '...' : students.length}</h2>
          <span>Registered students</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon">◷</div>
          <p>Recently Added</p>
          <h2>{loading ? '...' : recentStudents.length}</h2>
          <span>Latest 5 records maximum</span>
        </div>

      </section>

      <section className="student-section">

        <div className="section-header">
          <div>
            <h2>Recently Added Students</h2>
            <p>Your latest student records</p>
          </div>
        </div>

        {loading ? (

          <p className="state-message">Loading students...</p>

        ) : students.length === 0 ? (

          <p className="state-message">No students registered yet.</p>

        ) : (

          <div className="table-wrapper">

            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentStudents.map(student => (
                  <tr key={student.id}>
                    <td className="student-id">
                      {student.id}
                    </td>

                    <td className="student-name">
                      {student.name}
                    </td>

                    <td>
                      <span className="status">Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>

        )}

      </section>
    </>
  );
}

export default Dashboard;
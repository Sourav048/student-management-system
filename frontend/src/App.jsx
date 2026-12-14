import { useState, useEffect, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';

import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/students';
function App() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStudents = useCallback(async () => {
    try {
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Failed to fetch students');
      }

      const data = await response.json();
      setStudents(data);

    } catch (err) {
      setError('Unable to connect to the backend. Please check whether Spring Boot is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  return (

    <div className="app">

      <Sidebar />

      <main className="main-content">

        <Routes>

          <Route
            path="/"
            element={
              <Dashboard
                students={students}
                loading={loading}
                error={error}
              />
            }
          />

          <Route
            path="/students"
            element={
              <Students
                students={students}
                setStudents={setStudents}
                fetchStudents={fetchStudents}
                loading={loading}
                error={error}
                setError={setError}
              />
            }
          />

        </Routes>

      </main>

    </div>

  );
}

export default App;
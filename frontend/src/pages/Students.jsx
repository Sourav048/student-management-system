import { useState, useEffect } from "react";
import Topbar from "../components/Topbar";

const API_URL = "http://localhost:8080/students";

const emptyForm = {
  name: "",
  email: "",
  age: "",
  department: "",
  enrollmentDate: "",
};

function Students({ students, fetchStudents, loading, error, setError }) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState(emptyForm);

  const [saving, setSaving] = useState(false);
  const [searchResults, setSearchResults] = useState(students);

  // Backend search with a small debounce
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const url = search.trim()
          ? API_URL + "?keyword=" + encodeURIComponent(search.trim())
          : API_URL;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to search students");
        }

        const data = await response.json();
        setSearchResults(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, students, setError]);

  const handleChange = (e, setter) => {
    const { name, value } = e.target;
    setter((prev) => ({ ...prev, [name]: value }));
  };

  const addStudent = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Object.values(data).join(", ") || "Failed to add student",
        );
      }

      setFormData(emptyForm);
      setShowForm(false);
      await fetchStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(API_URL + "/" + id, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete student");
      }

      await fetchStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEditing = (student) => {
    setEditingId(student.id);

    setEditData({
      name: student.name,
      email: student.email,
      age: String(student.age),
      department: student.department,
      enrollmentDate: student.enrollmentDate,
    });
  };

  const saveEdit = async (id) => {
    try {
      setSaving(true);
      setError("");

      const response = await fetch(API_URL + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editData,
          age: Number(editData.age),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Object.values(data).join(", ") || "Failed to update student",
        );
      }

      setEditingId(null);
      setEditData(emptyForm);
      await fetchStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Topbar
        title="Students"
        subtitle="Manage and organize your student records."
      />

      <section className="student-section">
        <div className="section-header">
          <div>
            <h2>All Students</h2>
            <p>{students.length} registered students</p>
          </div>

          <div className="student-controls">
            <input
              className="search-input"
              type="text"
              placeholder="Search by name or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={() => {
                setShowForm(!showForm);
                setFormData(emptyForm);
              }}
            >
              + Add Student
            </button>
          </div>
        </div>

        {showForm && (
          <form className="add-form" onSubmit={addStudent}>
            <input
              name="name"
              placeholder="Full name"
              value={formData.name}
              onChange={(e) => handleChange(e, setFormData)}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => handleChange(e, setFormData)}
              required
            />

            <input
              name="age"
              type="number"
              placeholder="Age"
              min="16"
              max="100"
              value={formData.age}
              onChange={(e) => handleChange(e, setFormData)}
              required
            />

            <input
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={(e) => handleChange(e, setFormData)}
              required
            />

            <input
              name="enrollmentDate"
              type="date"
              value={formData.enrollmentDate}
              max={new Date().toLocaleDateString("en-CA")}
              onChange={(e) => handleChange(e, setFormData)}
              required
            />

            <div className="form-actions">
              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Student"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <p className="state-message">Loading students...</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Department</th>
                  <th>Enrollment Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {searchResults.map((student) => (
                  <tr key={student.id}>
                    <td className="student-id">{student.id}</td>

                    {editingId === student.id ? (
                      <>
                        <td>
                          <input
                            className="edit-input"
                            name="name"
                            value={editData.name}
                            onChange={(e) => handleChange(e, setEditData)}
                          />
                        </td>

                        <td>
                          <input
                            className="edit-input"
                            name="email"
                            type="email"
                            value={editData.email}
                            onChange={(e) => handleChange(e, setEditData)}
                          />
                        </td>

                        <td>
                          <input
                            className="edit-input"
                            name="age"
                            type="number"
                            min="16"
                            max="100"
                            value={editData.age}
                            onChange={(e) => handleChange(e, setEditData)}
                          />
                        </td>

                        <td>
                          <input
                            className="edit-input"
                            name="department"
                            value={editData.department}
                            onChange={(e) => handleChange(e, setEditData)}
                          />
                        </td>

                        <td>
                          <input
                            className="edit-input"
                            name="enrollmentDate"
                            type="date"
                            value={editData.enrollmentDate || ""}
                            onChange={(e) => handleChange(e, setEditData)}
                          />
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="student-name">{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.age}</td>
                        <td>{student.department}</td>
                        <td>{student.enrollmentDate}</td>
                      </>
                    )}

                    <td className="actions">
                      {editingId === student.id ? (
                        <>
                          <button
                            className="save-btn"
                            onClick={() => saveEdit(student.id)}
                            disabled={saving}
                          >
                            Save
                          </button>

                          <button
                            className="cancel-btn"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="edit-btn"
                            onClick={() => startEditing(student)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteStudent(student.id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}

                {searchResults.length === 0 && (
                  <tr>
                    <td colSpan="7" className="state-message">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export default Students;

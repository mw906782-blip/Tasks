import { useState } from "react";
import Day9task2 from "./Day9task2";

const Task1 = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Mahesh", age: 22 },
    { id: 2, name: "Sam", age: 21 },
  ]);

  const [editId, setEditId] = useState(null);

  const [editedUser, setEditedUser] = useState({});

  const handleEdit = (index) => {
    setEditId(index);
    setEditedUser({ ...users[index] });
  };

  const handleSave = () => {
    setUsers((p) => p.map((e, i) => (i === editId ? { ...editedUser } : e)));

    setEditId(null);
    setEditedUser({});
  };

  const handleCancel = () => {
    setEditId(null);
    setEditedUser({});
  };

  const handleDelete = (index) => {
    setUsers((p) => p.filter((e, i) => i !== index));
    if (editId === index) {
      setEditId(null);
      setEditedUser({});
    }
  };

  const styles = {
    page: {
      padding: "32px 20px 48px",
      boxSizing: "border-box",
      backgroundColor: "#ffffff",
      color: "#1f2937",
      fontFamily: "Arial, sans-serif",
    },
    content: { maxWidth: "760px", margin: "0 auto" },
    heading: { marginBottom: "8px", fontSize: "30px", color: "#111827" },
    subtitle: { marginTop: 0, marginBottom: "28px", color: "#6b7280" },
    form: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
      gap: "12px",
      padding: "20px",
      marginBottom: "28px",
      backgroundColor: "#f8fafc",
      border: "1px solid #e5e7eb",
      borderRadius: "14px",
      boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)",
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "12px 14px",
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      fontSize: "15px",
      backgroundColor: "#ffffff",
    },
    submit: {
      padding: "12px 18px",
      border: 0,
      borderRadius: "8px",
      backgroundColor: "#2563eb",
      color: "#ffffff",
      fontWeight: 700,
      cursor: "pointer",
    },
    card: {
      padding: "18px 20px",
      marginBottom: "14px",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      backgroundColor: "#ffffff",
      boxShadow: "0 4px 14px rgba(15, 23, 42, 0.05)",
    },
    detail: {
      margin: "0 0 8px",
      fontSize: "16px",
      fontWeight: 500,
      overflowWrap: "anywhere",
    },
    button: {
      padding: "8px 13px",
      marginRight: "8px",
      border: "1px solid #d1d5db",
      borderRadius: "7px",
      backgroundColor: "#ffffff",
      color: "#374151",
      cursor: "pointer",
    },
    empty: {
      padding: "24px",
      textAlign: "center",
      border: "1px dashed #cbd5e1",
      borderRadius: "12px",
      color: "#6b7280",
    },
  };

  return (
    <main style={styles.page}>
      <section style={styles.content}>
        <h1 style={styles.heading}>User Details</h1>
        <p style={styles.subtitle}>Add and manage your user records.</p>

        <div>
          {users.length === 0 ? (
            <p style={styles.empty}>No user data yet.</p>
          ) : (
            users.map((e, i) => (
              <article style={styles.card} key={e.id}>
                {editId === i ? (
                  <>
                    <input
                      style={styles.input}
                      type="text"
                      value={editedUser.name}
                      onChange={(e) =>
                        setEditedUser({
                          ...editedUser,
                          name: e.target.value,
                        })
                      }
                      placeholder="Enter the Name"
                    />

                    <input
                      style={styles.input}
                      type="number"
                      value={editedUser.age}
                      onChange={(e) =>
                        setEditedUser({
                          ...editedUser,
                          age: e.target.value,
                        })
                      }
                      placeholder="Enter the Age"
                    />

                    <button style={styles.button} onClick={handleSave}>
                      Save
                    </button>

                    <button style={styles.button} onClick={handleCancel}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <h2 style={styles.detail}>{e.name}</h2>
                    <p style={styles.detail}>Age: {e.age}</p>

                    <button style={styles.button} onClick={() => handleEdit(i)}>
                      Edit
                    </button>

                    <button
                      style={styles.button}
                      onClick={() => handleDelete(i)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
};

const Day9task1 = () => {
  const [activeTask, setActiveTask] = useState(1);

  const tasks = [
    { id: 1, label: "Task 1" },
    { id: 2, label: "Task 2" },
  ];

  const renderTask = () => {
    switch (activeTask) {
      case 1:
        return <Task1 />;
      case 2:
        return <Day9task2 />;
      default:
        return <Task1 />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-3 px-6 py-4 bg-white/95 backdrop-blur border-b border-slate-200">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => setActiveTask(task.id)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold border transition cursor-pointer ${
              activeTask === task.id
                ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {task.label}
          </button>
        ))}
      </nav>

      <div className="flex-1 w-full">
        {renderTask()}
      </div>
    </div>
  );
};

export default Day9task1;

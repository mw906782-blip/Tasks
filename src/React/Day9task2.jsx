
import { useState } from "react";

const Day9task2 = () => {
  const [myFormData, setMyFormData] = useState({
    username: "",
    userage: "",
    useremail: "",
  });

  const [arr, setArr] = useState([]);

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    const updateObject = { ...myFormData, [e.target.name]: e.target.value };

    setMyFormData(updateObject);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setArr((p) => [...p, { ...myFormData, id: Date.now() }]);

    setMyFormData({
      username: "",
      userage: "",
      useremail: "",
    });

    alert("Successfully Updated");
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    setArr((p) =>
      p.map((user) =>
        user.id === editId ? { ...user, ...myFormData } : user,
      ),
    );

    setMyFormData({
      username: "",
      userage: "",
      useremail: "",
    });

    setEditId(null);
  };

  const editDatas = (user) => {
    setMyFormData({
      username: user.username,
      userage: user.userage,
      useremail: user.useremail,
    });

    setEditId(user.id);
  };

  const deleteDatas = (userid) => {
    setArr((p) => p.filter((user) => user.id !== userid));
  };

  const styles = {
    page: { minHeight: "100vh", padding: "48px 20px", boxSizing: "border-box", background: "#fff", color: "#1f2937", fontFamily: "Arial, sans-serif" },
    content: { maxWidth: "760px", margin: "0 auto" },
    title: { margin: "0 0 8px", color: "#111827", fontSize: "30px" },
    intro: { margin: "0 0 28px", color: "#6b7280" },
    form: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "12px", padding: "20px", marginBottom: "28px", background: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: "14px", boxShadow: "0 8px 24px rgba(15, 23, 42, .06)" },
    input: { width: "100%", boxSizing: "border-box", padding: "12px 14px", border: "1px solid #d1d5db", borderRadius: "8px", background: "#fff", fontSize: "15px" },
    submit: { padding: "12px 18px", border: 0, borderRadius: "8px", background: "#2563eb", color: "#fff", fontWeight: 700, cursor: "pointer" },
    card: { padding: "18px 20px", marginBottom: "14px", border: "1px solid #e5e7eb", borderRadius: "12px", background: "#fff", boxShadow: "0 4px 14px rgba(15, 23, 42, .05)" },
    name: { margin: "0 0 10px", color: "#111827", fontSize: "20px" },
    detail: { margin: "6px 0", color: "#4b5563", overflowWrap: "anywhere" },
    button: { padding: "8px 13px", margin: "12px 8px 0 0", border: "1px solid #d1d5db", borderRadius: "7px", background: "#fff", color: "#374151", cursor: "pointer" },
    empty: { padding: "24px", textAlign: "center", border: "1px dashed #cbd5e1", borderRadius: "12px", color: "#6b7280" },
  };

  return (
    <main style={styles.page}>
      <section style={styles.content}>
        <h1 style={styles.title}>User Records</h1>
        <p style={styles.intro}>Add, edit, and manage your user details.</p>

        <form
          style={styles.form}
          onSubmit={editId === null ? handleSubmit : handleUpdate}
        >
          <input
            type="text"
            style={styles.input}
            placeholder="Enter the Name"
            name="username"
            onChange={handleChange}
            value={myFormData.username}
          />

          <input
            type="number"
            style={styles.input}
            placeholder="Enter the Age"
            name="userage"
            onChange={handleChange}
            value={myFormData.userage}
          />

          <input
            type="email"
            style={styles.input}
            placeholder="Enter the Email"
            name="useremail"
            onChange={handleChange}
            value={myFormData.useremail}
          />

          <input
            style={styles.submit}
            type="submit"
            value={editId === null ? "Add user" : "Update user"}
          />
        </form>

        <div>
          {arr.length === 0 ? (
            <p style={styles.empty}>
              No user records yet. Add one above to get started.
            </p>
          ) : (
            arr.map((e) => (
              <article style={styles.card} key={e.id}>
                <h2 style={styles.name}>{e.username}</h2>
                <p style={styles.detail}>{e.useremail}</p>
                <p style={styles.detail}>Age: {e.userage}</p>

                <button
                  style={styles.button}
                  type="button"
                  onClick={() => editDatas(e)}
                >
                  Edit
                </button>

                <button
                  style={styles.button}
                  type="button"
                  onClick={() => deleteDatas(e.id)}
                >
                  Delete
                </button>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
};

export default Day9task2;

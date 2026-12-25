import { Link } from "react-router-dom";

const Reactjs = () => (
  <main className="page-shell lessons-page">
    <div className="color-orb orb-a" aria-hidden="true" />
    <div className="color-orb orb-b" aria-hidden="true" />
    <header className="topbar">
      <Link className="back-link" to="/" aria-label="Back home">&#8592;</Link>
    </header>
    <section className="lessons-content">
      <h1 className="lessons-title">React<br /><span>Backend</span><i>.</i></h1>
      <div className="lesson-grid">
        <Link to="/Day8task1" className="lesson-card">
          <span className="lesson-number">08</span>
          <span className="lesson-title">Day-8 <b>Task-1</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day9task1" className="lesson-card">
          <span className="lesson-number">09</span>
          <span className="lesson-title">Day-9 <b>Task-1</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day9task2" className="lesson-card">
          <span className="lesson-number">09</span>
          <span className="lesson-title">Day-9 <b>Task-2</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day10task1" className="lesson-card">
          <span className="lesson-number">10</span>
          <span className="lesson-title">Day-10 <b>Task-1</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day10task2" className="lesson-card">
          <span className="lesson-number">10</span>
          <span className="lesson-title">Day-10 <b>Task-2</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day11task1" className="lesson-card">
          <span className="lesson-number">11</span>
          <span className="lesson-title">Day-11 <b>Task-1</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day11task2" className="lesson-card">
          <span className="lesson-number">11</span>
          <span className="lesson-title">Day-11 <b>Task-2</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day11task3" className="lesson-card">
          <span className="lesson-number">11</span>
          <span className="lesson-title">Day-11 <b>Task-3</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day11task4" className="lesson-card">
          <span className="lesson-number">11</span>
          <span className="lesson-title">Day-11 <b>Task-4</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
      <div className="lesson-grid">
        <Link to="/Day11task5" className="lesson-card">
          <span className="lesson-number">11</span>
          <span className="lesson-title">Day-11 <b>Task-5</b></span>
          <span className="lesson-action">View <i aria-hidden="true">&#8599;</i></span>
        </Link>
      </div>
    </section>
  </main>
);

export default Reactjs;

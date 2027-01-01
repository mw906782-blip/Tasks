import reactLogo from "../assets/images/reactlogo.png";
import { Link } from "react-router-dom";
import SpaceBackdrop from "./SpaceBackdrop";

const Home = () => (
  <main className="page-shell home-page">
    <SpaceBackdrop />
    <div className="color-orb orb-a" aria-hidden="true" />
    <div className="color-orb orb-b" aria-hidden="true" />
    <section className="home-content">
      <div className="intro-copy">
        <h1>
          Welcome To
          <br />
          My <span>Journey</span>
          <i>.</i>
        </h1>
      </div>
      <div className="journey-grid">
        <Link to="/Reactjs" className="journey-card">
          <span className="card-number">01</span>
          <span className="card-orbit" aria-hidden="true" />
          <img src={reactLogo} alt="React" className="course-icon" />
          <h2>
            React
            <br />
            Revision
          </h2>
          <span className="card-link">
            View Tasks <span aria-hidden="true">&#8599;</span>
          </span>
        </Link>
      </div>
    </section>
  </main>
);

export default Home;

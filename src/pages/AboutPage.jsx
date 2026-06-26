import "./AboutPage.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="about-page">
        <h1>About SkillPath</h1>

        <p>
          SkillPath is an online learning platform designed to help students
          learn modern web development through practical projects and
          interactive lessons.
        </p>

        <h2>Our Mission</h2>

        <p>
          Our mission is to make web development learning simple, practical,
          and accessible for everyone.
        </p>

        <h2>Key Features</h2>

        <ul>
          <li>Interactive Learning</li>
          <li>Project-Based Approach</li>
          <li>Modern Web Technologies</li>
          <li>Responsive Design</li>
        </ul>
      </main>

      <Footer />
    </>
  );
}

export default AboutPage;
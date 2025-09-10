import './App.css';

function App() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <h1>Poorvika G</h1>
        <p>M.Sc. Decision and Computing Sciences | Data Science Enthusiast</p>
        <p>📧 ganesanpoorvika@gmail.com | 📱 +91 9865037189</p>
      </header>

      {/* Navbar */}
      <nav className="navbar">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* About Section */}
      <section id="about">
        <h2>About Me</h2>
        <div className="card">
          <p>
            Hi, I’m <b>Poorvika G</b>, a passionate graduate in Decision and Computing Sciences. 
            I specialize in AI-based systems, predictive analytics, and software development. 
            I enjoy solving real-world problems with data-driven insights and creating impactful applications.
          </p>
        </div>
      </section>

      {/* Education */}
      <section id="education">
        <h2>Education</h2>
        <div className="card">
          <ul>
            <li><b>M.Sc. Decision and Computing Sciences</b> – Coimbatore Institute of Technology (CGPA: 8.58)</li>
            <li><b>12th Grade</b> – Scism Matric Higher Secondary School (79.8%)</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <h2>Projects</h2>
        <div className="card">
          <h3>AI-Based Hospital Resource Management System</h3>
          <p>Optimized hospital operations using algorithms (Merge Sort, Knapsack, Dijkstra, 8 Queens) with real-time dashboards.</p>
        </div>
        <div className="card">
          <h3>Weather Forecasting System</h3>
          <p>Java + MySQL + OpenWeatherMap API based app for real-time and historical weather data visualization.</p>
        </div>
        <div className="card">
          <h3>Predicting Startup Growth Investment</h3>
          <p>Data-driven ML system with clustering, PCA, regression, and classification models for funding predictions.</p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills">
        <h2>Skills</h2>
        <div className="card">
          <ul>
            <li><b>Languages:</b> Python, SQL, HTML</li>
            <li><b>Libraries/Tools:</b> Pandas, Scikit-learn, Seaborn, Matplotlib, Jupyter, VS Code, MS Excel</li>
            <li><b>Concepts:</b> Machine Learning, PCA, Factor Analysis, Predictive Analytics</li>
            <li><b>Soft Skills:</b> Teamwork, Collaboration, Time Management</li>
          </ul>
        </div>
      </section>

      {/* Experience */}
      <section id="experience">
        <h2>Leadership & Experience</h2>
        <div className="card">
          <h3>Director of Finance – 403 Strats Club</h3>
          <p>Managed budgets, sponsorships, and ensured financial planning for events.</p>
        </div>
        <div className="card">
          <h3>Executive Director – Women Empowerment Cell</h3>
          <p>Planned and led gender equality programs, collaborated with NGOs, and organized community events.</p>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications">
        <h2>Certifications & Achievements</h2>
        <div className="card">
          <ul>
            <li>Data Science – Prompt Infotech</li>
            <li>Python Fundamentals – Great Learning</li>
            <li>Workshops: SQL Mastery, Predictive Analytics</li>
            <li>Hackathons: Smart India Hackathon, AIGNITE’25 AI Hackathon</li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2>Contact</h2>
        <div className="card">
          <p>📧 ganesanpoorvika@gmail.com</p>
          <p>📱 +91 9865037189</p>
          <p>🌐 LinkedIn | GitHub (Add links here)</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Poorvika G | Portfolio</p>
      </footer>
    </>
  );
}

export default App;

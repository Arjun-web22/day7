import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Home() {
  return <h3>🏠 Home Page</h3>;
}

function About() {
  return <h3>ℹ️ About Page</h3>;
}

function RouterApp() {
  return (
    <div>
      <h2>🛣️ Router Demo</h2>
      <Router>
        <nav style={{ margin: "10px" }}>
          <Link to="/" style={{ margin: "10px" }}>Home</Link>
          <Link to="/about" style={{ margin: "10px" }}>About</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </div>
  );
}
export default RouterApp;

import { Link } from "react-router-dom"
import NavBar from "../../components/Navbar/Navbar"
import "./Home.css"

function Home() {
  return (
    <>
    <NavBar />
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>Easy Way to Split Money</h1>
        <h2>Calculate Your Own Expenses</h2>
        <p>Split your group expenses easily & keep everyone happy!</p>
        <Link to="/create">
          <button className="start-button">Start Now</button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          👥 <h3>Add Friends</h3>
          <p>Easily add all members of your group.</p>
        </div>
        <div className="feature-card">
          💸 <h3>Track Expenses</h3>
          <p>Keep a record of every shared expense.</p>
        </div>
        <div className="feature-card">
          📊 <h3>View Balances</h3>
          <p>See who owes whom in just one click.</p>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <span className="step-icon">1️⃣</span>
            <h3>Create a Kitty</h3>
            <p>Start by creating a new kitty for your group expenses.</p>
          </div>
          <div className="step">
            <span className="step-icon">2️⃣</span>
            <h3>Add Expenses</h3>
            <p>Add all the expenses made by you and your friends.</p>
          </div>
          <div className="step">
            <span className="step-icon">3️⃣</span>
            <h3>View Balances</h3>
            <p>Get instant calculation of who owes whom.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2025 KittySplit Clone | Made with ❤️
      </footer>
    </div>
    </>
  )
}

export default Home

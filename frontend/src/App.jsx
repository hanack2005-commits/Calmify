
import './App.css'

function App() {
  return (
    <div className="landing-page">

      <header className="navbar">
        <img
          src="/calmify-logo.webp"
          alt="Calmify Logo"
          className="logo"
        />

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="login-btn">Login</button>
      </header>

      <main className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">A SPACE TO FEEL BETTER</p>

          <h1>
            Your feelings matter.
            <br />
            Your wellbeing comes first.
          </h1>

          <p className="description">
            Welcome to Calmify, a supportive space where
            you can express your thoughts, share your concerns
            and connect with a counsellor.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Get Started</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/calmify-logo.webp"
            alt="Calmify"
          />
        </div>
      </main>

      <footer>
        <p>© 2026 Calmify. A little space for a calmer mind.</p>
      </footer>

    </div>
  )
}

export default App

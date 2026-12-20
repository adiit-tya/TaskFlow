import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="dashboard">
        <p className="eyebrow">YOUR WORKSPACE</p>
        <h1>Your day, in focus.</h1>
        <p className="dashboard-copy">
          Your TaskFlow dashboard is ready. Task lists are coming next.
        </p>
        <section className="dashboard-placeholder">
          <span className="placeholder-icon">✓</span>
          <h2>A clear space to get started</h2>
          <p>Once tasks are connected, your priorities will show up here.</p>
        </section>
      </main>
    </div>
  );
}

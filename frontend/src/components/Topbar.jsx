function Topbar({ title, subtitle }) {
  return (
    <header className="topbar">

      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="profile">
        <div className="profile-avatar">A</div>
        <span>Admin</span>
      </div>

    </header>
  );
}

export default Topbar;
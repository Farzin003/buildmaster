import "../Loader.css";

function Loader({ fadeOut }) {
  return (
    <div className={`loader-screen ${fadeOut ? "fade-out" : ""}`}>
      <div className="loader-content">
        <h1 className="loader-logo">🏗️ BuildMaster</h1>

        <div className="loader-spinner"></div>

        <p>Building Your Dream Home...</p>
      </div>
    </div>
  );
}

export default Loader;
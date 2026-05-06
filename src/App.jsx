import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  const getYouTubeVideos = async () => {
    const url = `https://api.freeapi.app/api/v1/public/youtube/videos?page=${page}&limit=12&query=javascript&sortBy=mostLiked`;

    try {
      setError("");
      const response = await fetch(url);
      const fetchVideo = await response.json();

      console.log(fetchVideo);
      setVideos(fetchVideo.data.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load videos");
    }
  };

  useEffect(() => {
    getYouTubeVideos();
  }, [page]);

  return (
    <div className="app-container">
      <header className="header">
        <span className="brand-tag">Chai aur Code</span>
        <h1>Chai & Code Vibes</h1>
        <p className="subtitle">
          Hanji, grab your chai. Let's master JavaScript together.
        </p>
      </header>

      {error && <div className="error-badge">{error}</div>}

      <div className="video-grid">
        {videos.map((video) => (
          <div className="video-card" key={video.items?.id || video._id}>
            <div className="thumbnail-wrapper">
              <img
                src={video.items?.snippet?.thumbnails?.medium?.url || video.thumbnail?.url}
                alt={video.items?.snippet?.title || video.title}
                className="thumbnail"
              />
            </div>
            <div className="card-content">
              <h3 className="video-title">{video.items?.snippet?.title || video.title}</h3>
              <p className="video-desc">
                {video.items?.snippet?.description || video.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          className="btn"
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="page-indicator">Page {page}</span>
        <button className="btn" onClick={() => setPage((prev) => prev + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
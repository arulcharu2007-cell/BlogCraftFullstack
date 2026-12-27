import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const path = window.location.pathname;

  if (path === "/login") {
    return <Login />;
  }

  if (path === "/register") {
    return <Register />;
  }

  return (
    <>
      <Navbar />

      <main
        style={{
          padding: "60px 8%",
          background: "#f8f9ff",
          minHeight: "100vh",
        }}
      >
        <section style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ color: "#6c63ff", fontWeight: "bold" }}>
            WELCOME TO BLOGCRAFT
          </p>

          <h1 style={{ fontSize: "48px", color: "#202044", marginBottom: "15px" }}>
            Share Your Ideas With The World
          </h1>

          <p style={{ fontSize: "18px", color: "#666", marginBottom: "30px" }}>
            Discover stories, ideas and knowledge from creative minds.
          </p>

          <input
            type="text"
            placeholder="Search for blogs..."
            style={{
              padding: "15px",
              width: "300px",
              maxWidth: "80%",
              border: "1px solid #ddd",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          />

          <button
            style={{
              padding: "15px 25px",
              marginLeft: "10px",
              background: "#6c63ff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Search
          </button>
        </section>

        <section id="categories">
          <h2 style={{ color: "#202044" }}>Explore Categories</h2>

          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
              marginTop: "20px",
            }}
          >
            {["Technology", "Programming", "Education", "Lifestyle"].map(
              (category) => (
                <div
                  key={category}
                  style={{
                    background: "white",
                    padding: "20px 30px",
                    borderRadius: "12px",
                    boxShadow: "0 3px 12px #00000010",
                    color: "#5148d9",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  {category}
                </div>
              )
            )}
          </div>
        </section>

        <section id="latest" style={{ marginTop: "50px" }}>
          <h2 style={{ color: "#202044" }}>Latest Blogs</h2>

          <p style={{ color: "#666" }}>
            Amazing stories and articles are coming soon!
          </p>
        </section>
      </main>
    </>
  );
}

export default App;



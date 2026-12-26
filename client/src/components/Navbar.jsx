
import { useEffect, useState } from "react";

function Navbar() {
    const [apiConnected, setApiConnected] = useState(false);

    useEffect(() => {
        fetch("/api/health")
            .then((response) => {
                if (!response.ok) throw new Error("API connection failed");
                return response.json();
            })
            .then((data) => setApiConnected(data.ok === true))
            .catch(() => setApiConnected(false));
    }, []);

    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 8%",
            background: "white",
            boxShadow: "0 2px 12px #00000010",
            flexWrap: "wrap",
            gap: "15px"
        }}>
            <h2 style={{
                color: "#5148d9",
                margin: 0,
                fontSize: "28px"
            }}>
                BlogCraft
            </h2>

            <div style={{
                display: "flex",
                alignItems: "center",
                gap: "25px",
                flexWrap: "wrap"
            }}>
                <a href="/" style={linkStyle}>Home</a>
                <a href="#categories" style={linkStyle}>Explore</a>
                <a href="#latest" style={linkStyle}>Blogs</a>

                <button style={{
                    padding: "11px 22px",
                    background: "#5148d9",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    cursor: "pointer"
                }}>
                    Login
                </button>

                <span style={{
                    fontSize: "12px",
                    color: apiConnected ? "green" : "red"
                }}>
                    {apiConnected ? "● API Connected" : "● API Disconnected"}
                </span>
            </div>
        </nav>
    );
}

const linkStyle = {
    textDecoration: "none",
    color: "#333",
    fontWeight: "600"
};

export default Navbar;

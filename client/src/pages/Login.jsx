function Login() {
    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#f5f5ff"
        }}>
            <div style={{
                background: "white",
                padding: "40px",
                borderRadius: "15px",
                width: "350px",
                boxShadow: "0 5px 25px #00000015"
            }}>
                <h1 style={{ color: "#5148d9", textAlign: "center" }}>
                    BlogCraft
                </h1>

                <h2 style={{ textAlign: "center" }}>Welcome Back!</h2>
                <p style={{ textAlign: "center", color: "#777" }}>
                    Login to your account
                </p>

                <form>
                    <label>Email Address</label>
                    <input type="email" placeholder="Enter your email" required />

                    <br /><br />

                    <label>Password</label>
                    <input type="password" placeholder="Enter your password" required />

                    <br /><br />

                    <button type="submit" style={{
                        width: "100%",
                        padding: "12px",
                        background: "#5148d9",
                        color: "white",
                        border: "none",
                        borderRadius: "8px"
                    }}>
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
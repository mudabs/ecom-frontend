import "./App.css";
import { SignedIn, SignedOut, SignIn, UserButton, useUser } from "@clerk/clerk-react";

function App() {
  const { user } = useUser();

  const sendUserToBackend = async () => {
    if (!user) {
      alert("User data not loaded yet. Please try again.");
      return;
    }

    if (!user) {
      alert("User data not loaded yet. Please try again.");
      return;
    }

    const res = await fetch("http://localhost:8080/api/test/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        clerkId: user.id,
        email: user.primaryEmailAddress.emailAddress,
        name: user.fullName,
      }),
    });

    const data = await res.json();
    console.log("Backend response:", data);
    alert("Data sent to backend! Check console/Postman.");
  };

  return (
    <div style={{ backgroundColor: "white", color: "black", minHeight: "100vh" }}>
      {/* Top Navigation Bar - Only show when signed in */}
      <SignedIn>
        <nav style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 40px",
          backgroundColor: "rgb(36 36 36)",
          borderBottom: "1px solid #e0e0e0",
          zIndex: 1000
        }}>
          <h2 style={{ color: "white" }}>SmartCart</h2>
          <UserButton />
        </nav>
      </SignedIn>

      {/* Main Content - Sign Out */}
    <div style={{ backgroundColor: "white", color: "black", minHeight: "100vh" }}>
      {/* Top Navigation Bar - Only show when signed in */}
      <SignedIn>
        <nav style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 40px",
          backgroundColor: "rgb(36 36 36)",
          borderBottom: "1px solid #e0e0e0",
          zIndex: 1000
        }}>
          <h2 style={{ color: "white" }}>SmartCart</h2>
          <UserButton />
        </nav>
      </SignedIn>

      {/* Main Content - Sign Out */}
      <SignedOut>
        <div style={{ 
          padding: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start"
        }}>
          <div style={{ width: "100%", maxWidth: "600px", margin: "0 auto" }}>
            <SignIn />
          </div>
        </div>
      </SignedOut>

      {/* Main Content - Sign In */}
      {/* Main Content - Sign In */}
      <SignedIn>
        <div style={{ 
          padding: "40px", 
          marginTop: "70px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start"
        }}>
          <div style={{ width: "100%", maxWidth: "600px", margin: "0 auto", paddingLeft: "50px" }}>
            <h1>Welcome to SmartCart</h1>

            <p><strong>User ID:</strong> {user?.id}</p>
            <p><strong>Name:</strong> {user?.fullName}</p>
            <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress}</p>
            <p><strong>User ID:</strong> {user?.id}</p>
            <p><strong>Name:</strong> {user?.fullName}</p>
            <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress}</p>

            <button onClick={sendUserToBackend}>
              Send User Data to Backend
            </button>
          </div>
        </div>
            <button onClick={sendUserToBackend}>
              Send User Data to Backend
            </button>
          </div>
        </div>
      </SignedIn>
    </div>
  );
}

export default App;

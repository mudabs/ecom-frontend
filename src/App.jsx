import "./App.css";
import { SignedIn, SignedOut, SignIn, UserButton, useUser } from "@clerk/clerk-react";

function App() {
  const { user } = useUser();

  const sendUserToBackend = async () => {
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
    <div style={{ padding: "40px" }}>
      <SignedOut>
        <SignIn />
      </SignedOut>

      <SignedIn>
        <h1>Welcome to SmartCart</h1>

        <p><strong>User ID:</strong> {user?.id}</p>
        <p><strong>Name:</strong> {user?.fullName}</p>
        <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress}</p>

        <button onClick={sendUserToBackend}>
          Send User Data to Backend
        </button>

        <UserButton />
      </SignedIn>
    </div>
  );
}

export default App;

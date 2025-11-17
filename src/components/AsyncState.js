/*10. Scenario: Async State Initialization
Question:
The app needs to fetch a user's profile from an API (mocked). The profile should
load after 2 seconds and display the name and email.
*/
import React from "react";
import { useState } from "react";

export default function UserProfile() {
  const [user, setUser] = useState({ name: "", email: ""});

  if (!user.name) {
    setTimeout(() => {
      const data = { name: "Om Naik", email: "omnaik68@gmail.com" };
      setUser(data);
    }, 2000);
  }
  return (
    <>
      <h2>User Profile</h2>
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
    </>
  );
}




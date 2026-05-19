import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Settings() {
  const [profile, setProfile] =
    useState({
      name: "",
      role: "",
      email: "",
    });

  useEffect(() => {
    const saved = localStorage.getItem(
      "profile"
    );

    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  const saveProfile = () => {
    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    alert("Profile Saved");
  };

  return (
    <div className="page">
      <Sidebar />

      <div className="content">
        <Topbar title="Settings" />

        <div
          className="card"
          style={{
            padding: 30,
            maxWidth: 600,
          }}
        >
          <h2>Edit Profile</h2>

          <input
            placeholder="Name"
            value={profile.name}
            onChange={(e) =>
              setProfile({
                ...profile,
                name: e.target.value,
              })
            }
            style={{
              width: "100%",
              padding: 14,
              marginTop: 20,
              borderRadius: 10,
            }}
          />

          <input
            placeholder="Role"
            value={profile.role}
            onChange={(e) =>
              setProfile({
                ...profile,
                role: e.target.value,
              })
            }
            style={{
              width: "100%",
              padding: 14,
              marginTop: 20,
              borderRadius: 10,
            }}
          />

          <input
            placeholder="Email"
            value={profile.email}
            onChange={(e) =>
              setProfile({
                ...profile,
                email: e.target.value,
              })
            }
            style={{
              width: "100%",
              padding: 14,
              marginTop: 20,
              borderRadius: 10,
            }}
          />

          <button
            onClick={saveProfile}
            style={{
              marginTop: 20,
              background: "#3b82f6",
              border: "none",
              padding: "14px 22px",
              borderRadius: 10,
              color: "white",
            }}
          >
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
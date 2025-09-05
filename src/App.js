import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import LoginModal from "./components/LoginModal";
import RegisterModal from "./components/RegisterModal";
import { privateApi } from "./api/privateApi";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to login if no token
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchNotes();
  }, [token]);

  // Show RegisterModal when route is /register
  useEffect(() => {
    setShowRegisterModal(location.pathname === "/register");
  }, [location.pathname]);

  const fetchNotes = async () => {
    console.log("Token sent:", token);
    try {
      console.log("Token in header : ",token);
      const res = await privateApi(token).get("/notes");
      setNotes(res.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
      if (error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        setToken(null);
        navigate("/login");
      }
    }
  };

  const addNote = async (noteData) => {
    try {
      await privateApi(token).post("/notes", noteData);
      fetchNotes();
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  const deleteNote = async (id) => {
    try {
      await privateApi(token).delete(`/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const openLoginModal = () => setShowLoginModal(true);
  const closeLoginModal = () => setShowLoginModal(false);
  const closeRegisterModal = () => {
    setShowRegisterModal(false);
    navigate("/");
  };

  const handleLoginSuccess = () => {
    setToken(localStorage.getItem("token"));
    closeLoginModal();
  };

  return (
    <div className="app-container">
      <h1>Notes App</h1>
      <NoteForm onAdd={addNote} isLoggedIn={!!token} openLoginModal={openLoginModal} />
      <NoteList notes={notes} onDelete={deleteNote} token={token} />
      <LoginModal
        isOpen={showLoginModal}
        onClose={closeLoginModal}
        setToken={setToken}
        onSuccess={handleLoginSuccess}
      />
      <RegisterModal
        isOpen={showRegisterModal}
        onClose={closeRegisterModal}
        onSuccess={closeRegisterModal}
      />
    </div>
  );
}

export default App;


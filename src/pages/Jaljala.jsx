import React from "react";
import Modal from "./Modal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Jaljala.css";

const Jaljala = () => {
  const [artificialJaljala, setArtificialJaljala] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();

    if (artificialJaljala === "Artificial Jaljala") {
      setModalTitle("Access Granted");
      setModalMessage("Welcome! Our beloved Jaljala");
      setShowModal(true);
      
      // Navigate after a short delay to allow the user to read the message
      setTimeout(() => {
        navigate("/3740e50a40194444867d4faf0e2011d0");
      }, 2000);
    } else {
      setModalTitle("Incorrect Phrase");
      setModalMessage("Nikal Lavde. Pahili fursat se nikal");
      setShowModal(true);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="jaljala-container">
      <div className="jaljala-background">
        <div className="stars"></div>
        <div className="twinkling"></div>
      </div>

      <div className="jaljala-content">
        <div className="formContainer">
          <form onSubmit={handleSubmit} className="form">
            <div className="form-header">
              <div className="form-icon">🔮</div>
              <h2>Enter the Sacred Phrase</h2>
              <p>Whisper the words to reveal the hidden path</p>
            </div>

            <div className="input-container">
              <input
                type="text"
                value={artificialJaljala}
                onChange={(e) => setArtificialJaljala(e.target.value)}
                placeholder="Type the magical words..."
                className="jaljalaInput"
              />
            </div>

            <button type="submit" className="submit-button">
              <span>Unlock</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 12H5M12 5l-7 7 7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>

            <Modal 
        isOpen={showModal} 
        onClose={closeModal}
        title={modalTitle}
      >
        <p>{modalMessage}</p>
      </Modal>
    </div>
  );
};

export default Jaljala;

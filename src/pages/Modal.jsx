import React from "react";
import "./Modal.css";

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {title == "Incorrect Phrase" ? (
          <img
            className="imgImg"
            src="https://media1.tenor.com/m/XIz7gqlX_XkAAAAd/nikal-laude.gif"
          />
        ) : (
          <img
            className="imgImg"
            src="https://img.freepik.com/premium-photo/cute-anime-girl-wallpaper_776894-106402.jpg?semt=ais_hybrid&w=740&q=80"
          />
        )}
        <div className="modal-content">{children}</div>

        <div className="modal-footer">
          <button className="modal-button" onClick={onClose}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;

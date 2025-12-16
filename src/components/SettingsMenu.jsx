// src/components/SettingsMenu.jsx
import React from "react";
// import { useUser } from "../context/userContext";

const SettingsMenu = ({ isOpen, onClose }) => {
  // const { logout } = useUser();

  if (!isOpen) return null;

  return (
    <div className="absolute right-4 top-14 w-40 bg-[#1a1a1a] text-white rounded-md shadow-lg border border-[#333] z-50">
      <ul className="flex flex-col">
        <li>
          <button
            onClick={() => {
              // logout();
              onClose();
            }}
            className="w-full text-left px-4 py-2 hover:bg-[#333] rounded-t-md"
          >
            Logout
          </button>
        </li>
        <li>
          <button
            onClick={onClose}
            className="w-full text-left px-4 py-2 hover:bg-[#333] rounded-b-md"
          >
            Cancel
          </button>
        </li>
      </ul>
    </div>
  );
};

export default SettingsMenu;

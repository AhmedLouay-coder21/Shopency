import { createContext, useContext, useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

const ToastContext = createContext(null);
const Duration = 4500;

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  function showToast(message) {
    setToast({ message, id: Date.now() });
  }

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), Duration);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <Region role="status">{toast && <ToastBox key={toast.id}>{toast.message}</ToastBox>}</Region>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

const slide = keyframes`
  0% { transform: translateX(calc(100% + 24px)); }
  12%, 88% { transform: translateX(0); }
  100% { transform: translateX(calc(100% + 24px)); }
`;

const shrink = keyframes`
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
`;

const Region = styled.div`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1100;
  pointer-events: none;
`;

const ToastBox = styled.div`
  position: relative;
  overflow: hidden;
  min-width: 240px;
  max-width: calc(100vw - 48px);
  box-sizing: border-box;
  padding: 1rem 1.25rem;
  border: 1px solid #fb85db;
  border-radius: 8px;
  background: #1f2a4b;
  color: #fb85db;
  font-weight: 600;
  box-shadow: 0 0 14px rgba(247, 57, 197, 0.45);
  animation: ${slide} ${Duration}ms ease forwards;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #f739c5, #f5a284);
    transform-origin: left;
    animation: ${shrink} ${Duration}ms linear forwards;
  }
`;

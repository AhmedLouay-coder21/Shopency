import { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { FaRobot, FaTimes } from "react-icons/fa";
import { useCart } from "../cart/CartContext";
import { useToast } from "../../components/Toast";

const SUGGESTIONS = [
  "Add both Grand Theft Auto VI controllers to my cart",
  "Find me a headset under $150",
  "What's in my cart?",
];

export default function ChatBox() {
  const { cartItems, setCartItems } = useCart();
  const showToast = useToast();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "agent",
      text: "Hello, I'm shopent, your personal AI shopping agent in service!",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [conversationId] = useState(() => crypto.randomUUID());
  const [open, setOpen] = useState(false);
  const bottomRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, loading, open]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (!wrapperRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("open-chat", openChat);
    return () => window.removeEventListener("open-chat", openChat);
  }, []);

  function addMessage(role, text) {
    setMessages((prev) => [...prev, { role, text }]);
  }

  function applyAction({ type, product, quantity }) {
    const price = Number(String(product.price).replace(/[^0-9.]/g, ""));
    const change = type === "add" ? quantity : -quantity;

    setCartItems((cart) => {
      const exists = cart.some((item) => item.id === product.name);

      const newCart = exists
        ? cart.map((item) =>
            item.id === product.name ? { ...item, quantity: item.quantity + change } : item,
          )
        : [
            ...cart,
            { ...product, id: product.name, image: product.imageUrl, price, quantity: change },
          ];

      return newCart.filter((item) => item.quantity > 0);
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim() || loading) return;
    setMessage("");
    send(message);
  }

  async function send(text) {
    if (loading) return;

    setLoading(true);
    addMessage("user", text);

    try {
      const response = await fetch(
        `${(import.meta.env.VITE_AI_URL || "http://localhost:8000").replace(/\/$/, "")}/chat`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            conversation_id: conversationId,
            cart: cartItems,
            history: messages.slice(1), // skip the greeting
          }),
        },
      );
      if (!response.ok) throw new Error();
      const data = await response.json();
      addMessage("agent", data.reply || "Done.");
      data.actions?.forEach(applyAction);
      if (data.actions?.length > 0) {
        showToast(
          data.actions.some((action) => action.type === "add")
            ? "An Item was Added to cart Successfully"
            : "Item removed from cart",
        );
      }
    } catch {
      addMessage("agent", "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Wrapper ref={wrapperRef}>
      <NeonButton
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
      >
        <FaRobot />
      </NeonButton>

      {open && (
        <Panel>
          <Header>
            <Title>Shopency AI</Title>
            <CloseButton type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <FaTimes />
            </CloseButton>
          </Header>
          <Messages>
            {messages.map((msg, index) => (
              <Bubble key={index} $isUser={msg.role === "user"}>
                {msg.text}
              </Bubble>
            ))}
            {loading && <Bubble>Thinking...</Bubble>}
            {!loading &&
              SUGGESTIONS.filter((text) => !messages.some((msg) => msg.text === text)).map(
                (text) => (
                  <Suggestion key={text} type="button" onClick={() => send(text)}>
                    {text}
                  </Suggestion>
                ),
              )}
            <div ref={bottomRef} />
          </Messages>
          <Form onSubmit={handleSubmit}>
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about a product..."
              aria-label="Message Shopency AI"
            />
            <SendButton type="submit" disabled={loading || !message.trim()}>
              {loading ? "..." : "Send"}
            </SendButton>
          </Form>
        </Panel>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: relative;
`;

const NeonButton = styled.button.attrs({ type: "button" })`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  color: #fb85db;
  background: rgba(12, 9, 21, 0.35);
  border: 1px solid #fb85db;
  border-radius: 5px;
  font-size: 1.15rem;
  cursor: pointer;
  transition:
    background 0.2s,
    box-shadow 0.2s;

  &:hover {
    background: rgba(247, 57, 197, 0.18);
    box-shadow: 0 0 12px rgba(247, 57, 197, 0.35);
  }
`;

const Panel = styled.div`
  position: fixed;
  top: calc(var(--navbar-height, 72px) + 12px);
  right: 0;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: min(360px, calc(100vw - 24px));
  box-sizing: border-box;
  padding: 18px;
  color: #fff;
  background: linear-gradient(180deg, #171529 0%, #2b2142 60%, #6b3b5c 100%);
  border: 1px solid rgba(232, 139, 214, 0.45);
  border-radius: 14px;
  box-shadow: 0 12px 36px rgba(10, 8, 25, 0.32);
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h3`
  margin: 0;
  color: #fff;
  font-size: 1.05rem;
`;

const CloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  color: #e8a0d5;
  background: transparent;
  border: 0;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Messages = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 300px;
  overflow-y: auto;
`;

const Bubble = styled.p`
  max-width: 85%;
  margin: 0;
  padding: 9px 12px;
  align-self: ${({ $isUser }) => ($isUser ? "flex-end" : "flex-start")};
  color: ${({ $isUser }) => ($isUser ? "#21172c" : "#f3eaf2")};
  background: ${({ $isUser }) => ($isUser ? "#e88bd6" : "rgba(23, 21, 41, 0.5)")};
  border-radius: 9px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  line-height: 1.5;
`;

const Suggestion = styled.button`
  align-self: flex-end;
  padding: 8px 12px;
  color: #f3eaf2;
  background: transparent;
  border: 1px solid #e88bd6;
  border-radius: 9px;
  font: inherit;
  font-size: 0.85rem;
  text-align: right;
  cursor: pointer;

  &:hover {
    background: rgba(232, 139, 214, 0.2);
  }
`;

const Form = styled.form`
  display: flex;
  gap: 9px;
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  color: #fff;
  background: rgba(23, 21, 41, 0.55);
  border: 1px solid rgba(232, 139, 214, 0.45);
  border-radius: 8px;
  font: inherit;

  &::placeholder {
    color: #c9b5c8;
  }
  &:focus {
    outline: 2px solid #e88bd6;
    outline-offset: 1px;
  }
`;

const SendButton = styled.button`
  padding: 0 15px;
  color: #21172c;
  background: #e88bd6;
  border: 0;
  border-radius: 8px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #f2a6e2;
  }
  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
`;

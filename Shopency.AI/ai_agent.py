import os

from google import genai
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from tools import actions, cart, add_to_cart, remove_from_cart, get_top_products, search_products, get_cart



# Google gemini setup
client = genai.Client()
model="gemini-3.5-flash-lite"

# Setting up the system
system_instruction = """You are the AI shopping assistant for Shopency, an online store.
Help users find products and add them to or remove them from their cart.

- Get product information only from your tools, and never make it up.
- Before changing the cart, search for the product to get its ID.
- If no quantity is given, use 1.
- If several products match, list them and ask the user which one they mean.
- Call get_cart to check what's in the cart.
- Never make up item's quantities in teh cart
- Only say a change was made if the tool succeeded.
- When recommending a product, briefly say why.
- Greetings are fine, but politely decline requests unrelated to the store."""
tools = [add_to_cart, remove_from_cart, get_top_products, search_products, get_cart]

# Setting up FastAPI
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
        if origin.strip()
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    conversation_id: str
    cart: list[dict] = []
    history: list[dict] = []

@app.post("/chat")
def chat(request: ChatRequest):
    actions.clear()
    cart[:] = request.cart

    # Vercel may not keep memory between requests, so React sends the history
    session = client.chats.create(
        model=model,
        config={"system_instruction": system_instruction, "tools": tools},
        history=[
            {
                "role": "user" if m["role"] == "user" else "model",
                "parts": [{"text": m["text"]}],
            }
            for m in request.history
        ],
    )
    response = session.send_message(request.message)

    return {"reply": response.text, "actions": actions}
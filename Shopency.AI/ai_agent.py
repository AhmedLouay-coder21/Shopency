import os

from google import genai
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from tools import create_request_tools



# Google gemini setup (created lazily so a missing API key does not crash
# the function at import time on Vercel)
client = None
model = "gemini-3.5-flash-lite"


def get_client():
    global client
    if client is None:
        client = genai.Client()
    return client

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
# Setting up FastAPI
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
        if origin.strip()
    ],
    # Vercel preview/production deployments get a unique *.vercel.app host
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    conversation_id: str
    cart: list[dict] = Field(default_factory=list)
    history: list[dict] = Field(default_factory=list)

@app.get("/")
def health():
    return {"status": "ok"}


@app.post("/chat")
def chat(request: ChatRequest):
    request_tools, request_actions = create_request_tools(request.cart)

    # Vercel may not keep memory between requests, so React sends the history
    session = get_client().chats.create(
        model=model,
        config={"system_instruction": system_instruction, "tools": request_tools},
        history=[
            {
                "role": "user" if m["role"] == "user" else "model",
                "parts": [{"text": m["text"]}],
            }
            for m in request.history
        ],
    )
    response = session.send_message(request.message)

    return {"reply": response.text, "actions": request_actions}

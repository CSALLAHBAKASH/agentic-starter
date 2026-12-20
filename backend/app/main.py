from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import ChatRequest, AgentResponse
from app.agent import agent

app = FastAPI(title="Agentic Starter API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def health():
    return {"status": "Agentic API running"}

@app.post("/api/chat", response_model=AgentResponse)
async def chat(req: ChatRequest):
    result = await agent.ainvoke(
        {"messages": [{"role": "user", "content": req.message}]}
    )
    final_message = result["messages"][-1]
    return AgentResponse(reply=str(final_message.content))

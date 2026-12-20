from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"

class AgentResponse(BaseModel):
    reply: str
    tools_used: list[str] = []

import os
from datetime import datetime
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain.tools import tool
from langchain.agents import create_agent

load_dotenv()

provider_type = os.getenv("LLM_PROVIDER", "openai").lower()

if provider_type == "openai":
    llm = ChatOpenAI(
        model=os.getenv("OPENAI_MODEL", "gpt-5-mini"),
        api_key=os.getenv("OPENAI_API_KEY"),
    )
else:
    llm = ChatOpenAI(
        model=os.getenv("OLLAMA_MODEL", "qwen2.5:1.5b"),
        base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434/v1"),
        api_key="ollama",
    )

@tool
def get_current_time() -> str:
    """Returns the current local date and time."""
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")

agent = create_agent(
    model=llm,
    tools=[get_current_time],
    system_prompt=(
        "You are a helpful AI assistant. "
        "Use your tools whenever the user asks for real-time system info."
    ),
)

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from core import CopybookGenerator
import io

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

class GenerateRequest(BaseModel):
    text: str

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    with open("static/index.html", "r", encoding="utf-8") as f:
        return HTMLResponse(content=f.read())

@app.post("/generate")
async def generate_copybook(request: GenerateRequest):
    generator = CopybookGenerator(
        text=request.text,
        output="copybook.png"
    )
    generator.generate()
    return FileResponse("copybook.png", media_type="image/png")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from nmap_runner import run_scan
from risk_model import assess_risk

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "Backend running"}

@app.get("/scan")
def scan(target: str = "127.0.0.1"):
    results = run_scan(target)
    analyzed = assess_risk(results)
    return {"results": analyzed}

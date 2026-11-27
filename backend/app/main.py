from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .schemas import (
    GenerateRequest,
    GenerateResponse,
    PassphraseRequest,
    PassphraseResponse,
    StrengthAnalyzeRequest,
    StrengthAnalyzeResponse,
    BreachCheckRequest,
    BreachCheckResponse,
    BulkGenerateRequest,
    BulkGenerateResponse,
    BulkItem,
)
from .services.generator import generate_password
from .services.strength import rate_password, analyze_password_strength
from .services.passphrase import generate_passphrase
from .services.breach import check_pwned_password

app = FastAPI(title="Password Generator & Security Suite API")

# Allow the React dev server to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


# 1. Core Password Generator
@app.post("/api/generate", response_model=GenerateResponse)
def generate(req: GenerateRequest):
    password = generate_password(
        req.length, req.uppercase, req.lowercase, req.numbers, req.symbols
    )
    score, label = rate_password(password)
    return GenerateResponse(password=password, score=score, label=label)


# 2. Passphrase Generator (Diceware-style)
@app.post("/api/passphrase", response_model=PassphraseResponse)
def passphrase(req: PassphraseRequest):
    result = generate_passphrase(
        num_words=req.num_words,
        separator=req.separator,
        capitalize=req.capitalize,
        include_number=req.include_number,
    )
    return PassphraseResponse(**result)


# 3. Password Strength & Entropy Lab
@app.post("/api/strength", response_model=StrengthAnalyzeResponse)
def strength_lab(req: StrengthAnalyzeRequest):
    result = analyze_password_strength(req.password)
    return StrengthAnalyzeResponse(**result)


# 4. Breach / Leak Checker (k-Anonymity HIBP)
@app.post("/api/breach-check", response_model=BreachCheckResponse)
async def breach_check(req: BreachCheckRequest):
    result = await check_pwned_password(req.password)
    return BreachCheckResponse(**result)


# 5. Bulk Generator
@app.post("/api/bulk-generate", response_model=BulkGenerateResponse)
def bulk_generate(req: BulkGenerateRequest):
    passwords = []
    for _ in range(req.count):
        pw = generate_password(
            req.length, req.uppercase, req.lowercase, req.numbers, req.symbols
        )
        score, label = rate_password(pw)
        passwords.append(BulkItem(password=pw, score=score, label=label))
    return BulkGenerateResponse(passwords=passwords)

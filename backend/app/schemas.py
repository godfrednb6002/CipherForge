from pydantic import BaseModel, Field, model_validator
from typing import List, Optional


class GenerateRequest(BaseModel):
    """What the frontend sends: length + which character types to include."""
    length: int = Field(default=12, ge=1, le=100)
    uppercase: bool = True
    lowercase: bool = True
    numbers: bool = True
    symbols: bool = False

    @model_validator(mode="after")
    def at_least_one_type(self):
        if not (self.uppercase or self.lowercase or self.numbers or self.symbols):
            raise ValueError("Select at least one character type.")
        if self.length < sum([self.uppercase, self.lowercase, self.numbers, self.symbols]):
            raise ValueError("Length is too short for the selected character types.")
        return self


class GenerateResponse(BaseModel):
    password: str
    score: int  # 1 (too weak) .. 4 (strong)
    label: str


# --- Screen 2: Passphrase ---
class PassphraseRequest(BaseModel):
    num_words: int = Field(default=4, ge=3, le=10)
    separator: str = Field(default="-", max_length=5)
    capitalize: bool = True
    include_number: bool = True


class PassphraseResponse(BaseModel):
    passphrase: str
    word_count: int
    entropy_bits: float


# --- Screen 3: Password Strength Lab ---
class StrengthAnalyzeRequest(BaseModel):
    password: str = Field(min_length=1, max_length=200)


class StrengthAnalyzeResponse(BaseModel):
    score: int  # 1..4
    label: str
    entropy_bits: float
    crack_time_display: str
    suggestions: List[str]
    has_uppercase: bool
    has_lowercase: bool
    has_numbers: bool
    has_symbols: bool
    length: int


# --- Screen 4: Breach Check ---
class BreachCheckRequest(BaseModel):
    password: str = Field(min_length=1, max_length=200)


class BreachCheckResponse(BaseModel):
    is_compromised: bool
    breach_count: int
    prefix: str
    hash_sha1: str


# --- Screen 5: Bulk Generator ---
class BulkGenerateRequest(BaseModel):
    count: int = Field(default=10, ge=1, le=100)
    length: int = Field(default=14, ge=4, le=64)
    uppercase: bool = True
    lowercase: bool = True
    numbers: bool = True
    symbols: bool = True


class BulkItem(BaseModel):
    password: str
    score: int
    label: str


class BulkGenerateResponse(BaseModel):
    passwords: List[BulkItem]


# --- Auth Schemas ---
class UserOut(BaseModel):
    id: str
    name: str
    email: str


class RegisterRequest(BaseModel):
    name: str = Field(min_length=2, max_length=50)
    email: str = Field(min_length=5, max_length=100)
    password: str = Field(min_length=6, max_length=128)


class LoginRequest(BaseModel):
    email: str
    password: str


class AuthResponse(BaseModel):
    user: UserOut
    token: str


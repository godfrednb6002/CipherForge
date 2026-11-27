import math
import string
from typing import Tuple, List

# Common short dictionary of clean words for memorable passphrases
WORDLIST = [
    "amber", "anchor", "apple", "archer", "arrow", "autumn", "badge", "bamboo", "banner", "beacon",
    "binary", "blanket", "breeze", "bridge", "bronze", "buffer", "cactus", "candle", "canyon", "canvas",
    "carpet", "castle", "cedar", "cipher", "circus", "clarity", "cliff", "clover", "cobalt", "comet",
    "copper", "coral", "cosmos", "crater", "creek", "crimson", "crystal", "current", "dancer", "delta",
    "desert", "diver", "dolphin", "dragon", "echo", "eclipse", "elm", "ember", "emerald", "engine",
    "falcon", "feather", "fern", "filter", "finch", "flame", "forest", "fossil", "galaxy", "garden",
    "garnet", "glacier", "glider", "glow", "granite", "grove", "harbor", "haven", "hawk", "hazard",
    "hazel", "helix", "horizon", "humming", "hunter", "hybrid", "hyper", "impact", "indigo", "island",
    "jaguar", "jungle", "jupiter", "kayak", "kernel", "kinetic", "lagoon", "lantern", "launch", "legacy",
    "legend", "lemon", "leopard", "liberty", "light", "lightning", "lilac", "linear", "lion", "logic",
    "lotus", "lunar", "magnet", "maple", "marble", "matrix", "meadow", "meteor", "mirage", "monarch",
    "moon", "moss", "mountain", "nebula", "neon", "nexus", "oasis", "ocean", "octave", "omega",
    "onyx", "optics", "orbit", "orchid", "origin", "osprey", "oxygen", "packet", "palace", "panther",
    "parade", "parrot", "pathway", "peak", "pebble", "pelican", "phoenix", "photon", "pilot", "pioneer",
    "planet", "plasma", "plateau", "polar", "prism", "pulse", "pyramid", "quantum", "quartz", "quiver",
    "radar", "radiant", "radius", "rain", "ranger", "raven", "reef", "relay", "rhythm", "ridge",
    "ripple", "river", "rocket", "ruby", "runner", "saffron", "sailor", "sapphire", "saturn", "scanner",
    "scarlet", "sector", "shadow", "shield", "sierra", "signal", "silver", "solar", "spark", "spectrum",
    "sphere", "spider", "spiral", "spring", "summit", "sunset", "surge", "swift", "symphony", "target",
    "temple", "timber", "titan", "topaz", "torrent", "tower", "tracer", "travel", "tribute", "tulip",
    "tundra", "twilight", "valley", "vapor", "vector", "velocity", "velvet", "venture", "vertex", "vessel",
    "violet", "vision", "volcano", "vortex", "voyage", "walnut", "wave", "whisper", "willow", "winter",
    "wizard", "zenith", "zephyr", "zero", "zodiac"
]


def calculate_entropy(password: str) -> float:
    """Calculate Shannon-like entropy bits based on character pool size."""
    pool_size = 0
    if any(c in string.ascii_lowercase for c in password):
        pool_size += 26
    if any(c in string.ascii_uppercase for c in password):
        pool_size += 26
    if any(c in string.digits for c in password):
        pool_size += 10
    if any(not c.isalnum() for c in password):
        pool_size += 32

    if pool_size == 0 or len(password) == 0:
        return 0.0

    return round(len(password) * math.log2(pool_size), 1)


def estimate_crack_time(entropy_bits: float) -> str:
    """Estimate time to brute-force based on an assumed 10 billion guesses/sec."""
    if entropy_bits <= 0:
        return "Instant"

    guesses = 2 ** entropy_bits
    seconds = guesses / (10 ** 10)  # fast offline GPU cracker

    if seconds < 1:
        return "Instantly (under 1 second)"
    elif seconds < 60:
        return f"{int(seconds)} seconds"
    elif seconds < 3600:
        return f"{int(seconds / 60)} minutes"
    elif seconds < 86400:
        return f"{int(seconds / 3600)} hours"
    elif seconds < 86400 * 365:
        return f"{int(seconds / 86400)} days"
    elif seconds < 86400 * 365 * 1000:
        return f"{int(seconds / (86400 * 365))} years"
    elif seconds < 86400 * 365 * 1_000_000:
        return f"{int(seconds / (86400 * 365 * 1000))} thousand years"
    else:
        return "Centuries (Millions of years)"


def analyze_password_strength(password: str) -> dict:
    has_u = any(c in string.ascii_uppercase for c in password)
    has_l = any(c in string.ascii_lowercase for c in password)
    has_d = any(c in string.digits for c in password)
    has_s = any(not c.isalnum() for c in password)
    length = len(password)
    kinds = sum([has_u, has_l, has_d, has_s])

    entropy = calculate_entropy(password)
    crack_time = estimate_crack_time(entropy)

    suggestions: List[str] = []
    if length < 12:
        suggestions.append(f"Make it longer: Currently {length} chars (14+ recommended).")
    if not has_u:
        suggestions.append("Add uppercase letters.")
    if not has_l:
        suggestions.append("Add lowercase letters.")
    if not has_d:
        suggestions.append("Add numeric digits.")
    if not has_s:
        suggestions.append("Add special symbols (e.g. !@#$%).")

    # Score 1-4
    if length < 6 or (kinds == 1 and length < 10):
        score, label = 1, "TOO WEAK!"
    elif length < 8 or kinds < 2:
        score, label = 2, "WEAK"
    elif length < 12 or kinds < 3:
        score, label = 3, "MEDIUM"
    else:
        score, label = 4, "STRONG"

    return {
        "score": score,
        "label": label,
        "entropy_bits": entropy,
        "crack_time_display": crack_time,
        "suggestions": suggestions if suggestions else ["Great security! Password meets recommended practices."],
        "has_uppercase": has_u,
        "has_lowercase": has_l,
        "has_numbers": has_d,
        "has_symbols": has_s,
        "length": length
    }


def rate_password(password: str) -> Tuple[int, str]:
    """Compatibility helper returning (score, label)."""
    analysis = analyze_password_strength(password)
    return analysis["score"], analysis["label"]

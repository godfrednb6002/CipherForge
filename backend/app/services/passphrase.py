import secrets
import string
from .strength import WORDLIST, calculate_entropy


def generate_passphrase(num_words: int = 4, separator: str = "-", capitalize: bool = True, include_number: bool = True) -> dict:
    chosen_words = [secrets.choice(WORDLIST) for _ in range(num_words)]
    if capitalize:
        chosen_words = [w.capitalize() for w in chosen_words]
    
    if include_number:
        num = secrets.randbelow(90) + 10  # 2 digit number
        chosen_words[-1] = f"{chosen_words[-1]}{num}"

    passphrase = separator.join(chosen_words)
    # Entropy calculation for wordlist
    # bits = log2(len(WORDLIST)^num_words) + (log2(90) if number else 0)
    word_bits = num_words * 7.64  # log2(200) ~ 7.64
    if include_number:
        word_bits += 6.49  # log2(90) ~ 6.49

    return {
        "passphrase": passphrase,
        "word_count": num_words,
        "entropy_bits": round(word_bits, 1)
    }

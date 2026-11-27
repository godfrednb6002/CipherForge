import hashlib
import httpx


async def check_pwned_password(password: str) -> dict:
    """
    Check if a password appears in HaveIBeenPwned breaches using safe k-anonymity.
    Only the first 5 characters of SHA-1 hash are sent to the external API.
    """
    sha1 = hashlib.sha1(password.encode("utf-8")).hexdigest().upper()
    prefix = sha1[:5]
    suffix = sha1[5:]

    url = f"https://api.pwnedpasswords.com/range/{prefix}"

    try:
        async with httpx.AsyncClient(timeout=4.0) as client:
            response = await client.get(url, headers={"User-Agent": "PasswordGenerator-Security-Suite"})
            if response.status_code != 200:
                return {
                    "is_compromised": False,
                    "breach_count": 0,
                    "prefix": prefix,
                    "hash_sha1": f"{prefix}***"
                }

            lines = response.text.splitlines()
            for line in lines:
                parts = line.split(":")
                if len(parts) == 2 and parts[0] == suffix:
                    return {
                        "is_compromised": True,
                        "breach_count": int(parts[1]),
                        "prefix": prefix,
                        "hash_sha1": f"{prefix}{suffix[:4]}..."
                    }

            return {
                "is_compromised": False,
                "breach_count": 0,
                "prefix": prefix,
                "hash_sha1": f"{prefix}{suffix[:4]}..."
            }
    except Exception:
        # Fallback in case of network issue
        return {
            "is_compromised": False,
            "breach_count": 0,
            "prefix": prefix,
            "hash_sha1": f"{prefix}***"
        }

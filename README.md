# Dukaan Awaaz: voice khata for kirana stores

Speak a credit entry in Hindi or Hinglish ("Ramesh ji ne 450 ka saman liya, 200 diye, baaki udhaar") and the ledger updates.

## Run
    docker compose up --build
Open http://localhost:3000 in Chrome or Edge (mic needs localhost or https). No API keys needed.

## What works
- Voice entry for credit sales and payments, confirmed aloud before saving
- Voice queries ("Sharma ji ka kitna baaki hai?"), daily summary ("Aaj ki bikri kitni hui?")
- WhatsApp reminder link ("Ramesh ji ko yaad dila do")
- Noise and misheard input handling, tap fallback after two failures
- Works in Devanagari and Roman Hindi; data stays in the browser (localStorage)
- If the browser has no speech support, type the sentence in the box instead

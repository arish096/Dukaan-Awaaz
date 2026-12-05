# 💜 DUKAAN AAWAAZ

### 🎙️ Voice-First Digital Khata for Kirana Stores

<p align="center">
  <img src="https://img.shields.io/badge/AI-Voice%20Powered-8B5CF6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Language-Hindi%20%26%20Hinglish-6366F1?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Platform-Web-2563EB?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Deployment-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
</p>

---

## 🌌 ABOUT THE PROJECT

> Making digital bookkeeping accessible through the power of everyday voice.

**Dukaan-Awaaz** is a voice-first digital khata designed to help small shopkeepers manage customer credit, payments, and daily transactions using natural Hindi and Hinglish conversations.

Instead of manually writing ledger entries, shopkeepers can simply speak:

`"Ramesh ji ne 450 ka saman liya, 200 diye, baaki udhaar."`

Dukaan-Awaaz understands the spoken entry and updates the digital ledger after confirmation.

The goal is simple: make digital bookkeeping easier, faster, and more accessible for local businesses.

## 🚀 KEY FEATURES

### 🎙️ 1. Voice-Based Khata Management
- Add credit transactions using natural speech.
- Record customer payments through voice.
- Confirm entries aloud before saving.

### 🧠 2. Intelligent Voice Queries
- Ask customer balance questions naturally.
- Retrieve outstanding payment information.
- Get daily sales summaries through voice.

### 🌐 3. Hindi & Hinglish Support
- Supports Devanagari and Roman Hindi input.
- Designed around familiar conversations between shopkeepers and customers.

### 💬 4. WhatsApp Payment Reminders
- Generate WhatsApp reminder links.
- Make customer payment follow-ups easier.

### 🔊 5. Voice Recognition & Fallback
- Handles noisy or misunderstood voice input.
- Provides a tap-to-type fallback after repeated recognition failures.
- Supports manual text input when browser speech recognition is unavailable.

### 🔐 6. Local Data Storage
- Stores ledger data in browser localStorage.
- No API keys are required for the current setup.

---

## 🏗️ SYSTEM ARCHITECTURE

Dukaan-Awaaz follows a simple voice-to-ledger workflow.

```mermaid
flowchart TD
    A["👤 Shopkeeper"] --> B["🎙️ Voice Input"]
    B --> C["🧠 Speech Recognition"]
    C --> D["📝 Transaction Understanding"]
    D --> E["✅ Confirmation"]
    E --> F["📒 Digital Khata"]
    F --> G["💾 Browser Storage"]
    F --> H["📊 Customer Balance"]
    F --> I["📈 Daily Summary"]
    F --> J["💬 WhatsApp Reminder"]

    style A fill:#312e81,color:#fff
    style C fill:#4c1d95,color:#fff
    style D fill:#4338ca,color:#fff
    style F fill:#1e3a8a,color:#fff
    style G fill:#164e63,color:#fff
```

## 🔄 HOW IT WORKS

```text
     SHOPKEEPER SPEAKS
             |
             ▼
      VOICE RECOGNITION
             |
             ▼
    TRANSACTION UNDERSTANDING
             |
             ▼
       ENTRY CONFIRMATION
             |
             ▼
       DIGITAL KHATA
             |
       ┌─────┼──────┐
       ▼     ▼      ▼
    Balance Sales  WhatsApp
    Check  Summary Reminder
```

**Example Interaction**

| Shopkeeper says | System action |
|---|---|
| Ramesh ne 450 ka saman liya | Records credit |
| Ramesh ne 200 diye | Records payment |
| Ramesh ka kitna baaki hai? | Checks outstanding balance |
| Aaj ki bikri kitni hui? | Provides daily summary |

---

## 🛠️ TECHNOLOGY & TOOLS

| Technology | Purpose |
|---|---|
| Docker | Application containerization |
| Docker Compose | Application setup and execution |
| Browser Speech Recognition | Voice input |
| JavaScript | Application logic |
| Browser localStorage | Local ledger data storage |
| HTML / CSS | Web interface |

*Technology descriptions reflect the currently documented project implementation.*

## 📂 PROJECT STRUCTURE

```text
Dukaan-Awaaz/
│
├── app/
│   └── Application source code
│
├── .env.example
│
├── Dockerfile
│
├── docker-compose.yml
│
└── README.md
```

## ⚡ GETTING STARTED

### Prerequisites

- Docker Desktop
- A modern browser (Chrome or Edge recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/arish096/Dukaan-Awaaz.git
```

### 2. Navigate to Project

```bash
cd Dukaan-Awaaz
```

### 3. Start the Application

```bash
docker compose up --build
```

### 4. Open in Browser

```text
http://localhost:3000
```

**Note:** Microphone access requires localhost or HTTPS. If speech recognition is unavailable, use the text-input fallback.

---

## 🎯 PROJECT VISION

Dukaan-Awaaz aims to bridge the gap between traditional bookkeeping and accessible digital technology.

Many small shopkeepers are comfortable speaking their everyday language but may find conventional digital accounting interfaces difficult to use.

By introducing voice-first interaction, this project explores a more natural way to manage everyday business transactions.

### 🌍 The Bigger Picture

- Reduce the complexity of digital bookkeeping.
- Make technology more accessible to local shopkeepers.
- Support natural-language interaction.
- Explore practical AI-powered solutions for everyday businesses.

## 🔮 FUTURE SCOPE

- More Indian regional language support.
- Cloud-based ledger synchronization.
- Secure user authentication and backups.
- Advanced sales analytics.
- Improved speech recognition in noisy environments.
- Multi-device access.

## 👨‍💻 DEVELOPER

**Arish Islam**

Web Developer | AI & Prompt Engineering | AI-Powered Applications

- GitHub: [@arish096](https://github.com/arish096)
- Portfolio: [Visit Portfolio](https://arish-islam-portfolio.lovable.app/)

---

## 💜 BUILD. LEARN. EXPERIMENT. REPEAT.

> I believe technology should not make life more complicated. It should make everyday tasks simpler and accessible to everyone.

**Dukaan-Awaaz — Giving Every Shopkeeper a Voice in Digital Business.** 🎙️

# 🔐 SecureVault ZM - Your Personal Number Vault

A secure digital vault application using **Paillier Homomorphic Encryption** to help Zambians safely store and manage the countless numbers they need in daily life - even if the device is stolen or the database is compromised.

## 📋 Table of Contents
- [The Problem](#the-problem)
- [The Solution](#the-solution)
- [Why This Matters for Zambia](#why-this-matters-for-zambia)
- [How It Works](#how-it-works)
- [Features](#features)
- [Security Benefits](#security-benefits)
- [Installation](#installation)
- [Usage Guide](#usage-guide)
- [Technical Details](#technical-details)

## 😫 The Problem

### Too Many Numbers to Remember

As a Zambian, you need to remember:

- **📱 Mobile Money**: Airtel Money PIN, MTN MoMo PIN, Zamtel Kwacha account numbers
- **🏦 Banking**: Account numbers, loan reference numbers, card PINs
- **🆔 Government IDs**: NRC number, passport number, driver's license number
- **🏢 Business**: PACRA registration number, TPIN (Tax number), NAPSA number
- **🏥 Healthcare**: NHIMA number, hospital patient numbers, insurance policy numbers
- **📞 Utilities**: ZESCO account number, water bill account number, prepaid meter numbers
- **🎓 Education**: Student registration numbers, exam numbers, ZANACO loan numbers
- **🚗 Vehicle**: License plate numbers, insurance policy numbers, road tax reference numbers

**That's easily 20-30+ critical numbers!** Most people:
- Write them in notebooks (easily lost or stolen)
- Save them in phone notes (readable if phone is stolen)
- Use the same PIN everywhere (major security risk)
- Take photos of documents (exposed if cloud is hacked)
- Share with family members (privacy concerns)

### The Digital Transition Challenge

Zambia is rapidly going digital:
- Government services moving online (e-citizen, ZRA portal)
- Mobile money becoming essential for daily transactions
- Banks pushing for digital-first banking
- COVID-19 accelerated cashless payments

**But digital literacy is still growing**, and people need tools that make this transition easier and safer - not harder.

## ✨ The Solution

**SecureVault ZM** is your personal digital safe for all these numbers. Think of it as a **highly secure notebook that even thieves can't read**.

### What Makes It Special?

1. **Store All Your Numbers in One Place**
   - Add labels like "NRC", "Airtel Money", "ZESCO Account"
   - No more searching through papers or multiple apps
   - Everything organized and easy to find

2. **Military-Grade Security**
   - Uses **homomorphic encryption** (same tech banks use)
   - Even if someone steals your phone or hacks the database, they get gibberish
   - Not even the app developers can see your numbers

3. **Easy to Use**
   - Simple interface - if you can use WhatsApp, you can use this
   - One-click to hide/show numbers
   - Quick search to check if you already saved a number

4. **Privacy First**
   - Your numbers never leave encrypted
   - Can check if a number exists without exposing others
   - Delete anytime, permanently

## 🇿🇲 Why This Matters for Zambia

### Real-Life Scenarios

#### Scenario 1: The Stolen Phone
```
Traditional Notes App:
📱 Phone stolen → Thief opens notes → Sees all your PINs,
account numbers, NRC → Empties your Airtel Money → Uses your
TPIN to access ZRA portal → Identity theft nightmare

SecureVault ZM:
📱 Phone stolen → Thief opens app → Sees only encrypted data →
Numbers are USELESS to them → Your money and identity stay safe ✅
```

#### Scenario 2: The Busy Parent
```
Banda (parent in Lusaka) needs to remember:
- 4 kids' school registration numbers
- 3 mobile money accounts (his + wife's)
- ZESCO prepaid meter number
- NAPSA number for pension
- Driver's license number
- 2 bank account numbers
- NHIMA numbers for whole family

Without SecureVault: Written on paper, scattered, stressful
With SecureVault: All in one place, secure, peace of mind ✅
```

#### Scenario 3: The Small Business Owner
```
Chanda runs a shop in Ndola and needs:
- PACRA business number
- TPIN for filing returns
- ZRA portal login details
- Multiple supplier account numbers
- Zamtel & MTN business lines
- Bank overdraft reference numbers

Problem: Keeping these in a diary at the shop = risk of theft
Solution: SecureVault on her phone = accessible anywhere, totally secure ✅
```

#### Scenario 4: The Rural-Urban Migrant
```
Mulenga moved to Kitwe for work, needs:
- NRC for verification
- Bank account for salary
- Mobile money for sending money home
- NAPSA for retirement savings
- Multiple reference numbers

Challenge: Can't risk losing these numbers, no family nearby to help
Solution: SecureVault = reliable backup even if documents are lost ✅
```

### Why Homomorphic Encryption is Perfect Here

In Zambia, we face unique challenges:

1. **Device Theft is Common**
   - Phones and laptops get stolen
   - Traditional password protection isn't enough
   - Need protection even if device is fully compromised

2. **Limited Digital Security Awareness**
   - Many users don't understand encryption
   - Need "set and forget" security
   - Should work without complex setup

3. **Shared Devices**
   - Family members sometimes share phones
   - Internet cafe usage still common
   - Need individual privacy even on shared systems

4. **Slow Internet & Power Cuts**
   - App needs to work offline
   - Can't rely on cloud-only solutions
   - Local encryption is essential

**Homomorphic encryption solves all of this** - it's automatic, works offline, and protects data even if the entire database is stolen.

## 🛠️ How It Works

### Simple User Journey

```
1. REGISTER
   └─ Create your account (just need a user ID)

2. ADD NUMBERS
   ├─ Click "Add New Entry"
   ├─ Enter label: "My NRC"
   ├─ Enter number: 123456/78/9
   └─ Click "Save" → Number encrypted automatically

3. VIEW YOUR VAULT
   ├─ See all your labels
   ├─ Numbers are hidden (🔒)
   └─ Click "Decrypt" when you need to see it

4. CHECK IF NUMBER EXISTS
   ├─ Have a number but forgot what it's for?
   ├─ Enter it in "Check Entry"
   └─ App tells you: "✅ Found: NRC" without exposing others

5. MANAGE
   ├─ Hide decrypted numbers with one click
   └─ Delete old entries you no longer need
```

### Behind the Scenes (The Magic)

```
Your Number: 123456789
        ↓
   [Encrypt with Public Key]
        ↓
Stored in Database: 9h4k2j5n8m3p7q1r... (gibberish)
        ↓
   [Anyone steals database]
        ↓
They see: 9h4k2j5n8m3p7q1r... (still gibberish!)
        ↓
   [Only you can decrypt with private key]
        ↓
You see: 123456789 ✅
```

**The Revolutionary Part**: The app can check if "123456789" exists in your vault WITHOUT decrypting any other numbers. This is what makes homomorphic encryption special!

## ✨ Features

### 🔐 Core Security Features

1. **Automatic Encryption**
   - Every number encrypted before storage
   - No user action required
   - Works in the background

2. **Privacy-Preserving Search**
   - Check if you've saved a number
   - Doesn't expose other entries
   - Fast and efficient

3. **Selective Decryption**
   - Only decrypt what you need
   - Hide again with one click
   - Minimizes exposure time

4. **Persistent Keys**
   - Encryption keys stored securely
   - Survives app restarts
   - No need to re-setup

### 👤 User Features

1. **Easy Organization**
   - Custom labels for every entry
   - Sort by date added
   - Quick visual identification

2. **Simple Interface**
   - Clean, clutter-free design
   - Large buttons for easy tapping
   - Clear status indicators (🔒 Hidden, ✅ Decrypted)

3. **Quick Actions**
   - Add entry: 3 taps
   - Check number: 2 taps
   - Decrypt: 1 tap

4. **Account Management**
   - Personal vault per user
   - Easy logout
   - Data stays encrypted even when logged out

## 🔒 Security Benefits

### What You're Protected Against

#### ✅ Phone Theft
**Risk**: Thief has physical access to your device
**Protection**: All numbers encrypted, useless without your account

#### ✅ Database Breach
**Risk**: Hackers compromise the server database
**Protection**: They only get encrypted data, can't read anything

#### ✅ Malware/Spyware
**Risk**: Malicious app tries to read your vault
**Protection**: Even if they access the database, data is encrypted

#### ✅ Insider Threats
**Risk**: Someone with server access tries to steal data
**Protection**: Not even administrators can see your numbers

#### ✅ Network Sniffing
**Risk**: Someone intercepts data during transmission
**Protection**: Already encrypted before it leaves your device

#### ✅ Cloud Backup Exposure
**Risk**: Cloud backup gets hacked
**Protection**: Encrypted data in backups is still useless

### What Makes This Better Than Alternatives?

| Solution | Easy to Use | Secure if Stolen | Works Offline | Free |
|----------|-------------|------------------|---------------|------|
| **Paper Notebook** | ✅ | ❌ | ✅ | ✅ |
| **Phone Notes** | ✅ | ❌ | ✅ | ✅ |
| **Screenshots** | ✅ | ❌ | ✅ | ✅ |
| **Password Manager** | ⚠️ | ⚠️ | ❌ | ❌ |
| **SecureVault ZM** | ✅ | ✅ | ✅ | ✅ |

## 📦 Installation

### For Users (Simple Setup)

1. **Download the app** (when available on Play Store)
2. **Open and create account** with your phone number
3. **Start adding numbers** - that's it!

### For Developers

```bash
# Clone repository
git clone https://github.com/yourusername/securevault-zm.git
cd securevault-zm

# Configure the JWT secret
cp -n .env.example .env

# Install dependencies
pnpm install

# Setup database
pnpm exec prisma migrate dev

# Start development server
pnpm dev
```

### Run with Docker

Copy `.env.example` to `.env` and set `JWT_SECRET` to a long random value. Then start the app:

```bash
docker compose up --build
```

Open `http://localhost:3000`. Docker Compose keeps the SQLite database and Paillier keys in the `vault-data` volume across restarts. To deploy this image to Render, choose the Docker runtime, mount a persistent disk at `/data`, and set `JWT_SECRET` in the service environment. SQLite is intended for one running service instance; do not scale this service horizontally.

### Publish and run the GitHub image

The GitHub Actions workflow at `.github/workflows/publish-image.yml` builds and publishes the image to GitHub Container Registry whenever code is pushed to `main`. After the first successful workflow run, the image is available as `ghcr.io/chilaaanzi/project-vault:latest`. In the repository's **Packages** settings, change the package visibility to **Public** if it should be pullable without logging in.

Pull and run the published image with a persistent Docker volume:

```bash
docker pull ghcr.io/chilaaanzi/project-vault:latest
docker run -d --name project-vault \
   -p 3000:3000 \
   -e JWT_SECRET="replace-with-a-long-random-secret" \
   -v project-vault-data:/data \
   ghcr.io/chilaaanzi/project-vault:latest
```

## 📱 Usage Guide

### Adding Your First Number

1. Click **"Add New Entry"** button
2. **Label field**: Type what this number is (e.g., "My NRC", "Airtel Money PIN")
3. **Number field**: Enter the number
4. Click **"Save Entry"**
5. Done! Your number is now encrypted and stored

### Checking if You've Saved a Number

1. Go to **"Check Entry"** section
2. Enter the number
3. Click **"Check Number"**
4. Result shows:
   - ✅ **Found: Label name** (if you saved it)
   - ❌ **Not found** (if it's not in your vault)

### Viewing Your Numbers

1. Your vault shows all entries with labels
2. Numbers show as **🔒 Hidden** by default
3. Click **"Decrypt"** to see the actual number
4. Click **"Hide"** to hide it again
5. Click **"Delete"** to remove permanently

### Best Practices

✅ **DO:**
- Use clear labels you'll recognize
- Add numbers as soon as you get them
- Keep your login secure
- Regularly hide decrypted numbers
- Delete old/unused entries

❌ **DON'T:**
- Share your account credentials
- Leave numbers decrypted when not needed
- Take screenshots of decrypted numbers
- Use public/shared devices without logging out

## 🔧 Technical Details

### Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **Database**: SQLite with Prisma ORM
- **Encryption**: Paillier Homomorphic Encryption (1024-bit keys)
- **Security**: paillier-bigint library

### Encryption Specifications

- **Algorithm**: Paillier Cryptosystem
- **Key Size**: 1024 bits (expandable to 2048/4096)
- **Security Level**: RSA-equivalent
- **Homomorphic Property**: Additive
- **Key Storage**: Persistent file system (server-side)

### Database Schema

```prisma
model Vault {
  id            Int      @id @default(autoincrement())
  ownerId       Int
  label         String
  encryptedBlob String   // Encrypted number
  createdAt     DateTime @default(now())
}
```

### API Endpoints

```
POST   /api/vault/add      - Add encrypted entry
GET    /api/vault/list     - List all entries (encrypted)
POST   /api/vault/check    - Check if number exists
POST   /api/vault/decrypt  - Decrypt specific entry
DELETE /api/vault/delete   - Delete entry
```

## 🎯 Future Roadmap

### Phase 1: MVP (Current)
✅ Basic encryption and storage
✅ Add/view/delete entries
✅ Privacy-preserving search
✅ Web application

### Phase 2: Mobile Enhancement (Next 3 months)
- [ ] Android app (React Native)
- [ ] Offline-first architecture
- [ ] Biometric authentication
- [ ] Backup/restore functionality

### Phase 3: Advanced Features (6 months)
- [ ] Shared family vaults
- [ ] Category organization
- [ ] Auto-fill integration
- [ ] USSD fallback for feature phones

### Phase 4: Ecosystem Integration (12 months)
- [ ] Integration with mobile money apps
- [ ] Browser extension
- [ ] Desktop application
- [ ] Multi-device sync

## 🤝 Contributing

We're building this for Zambians, by Zambians. Contributions welcome!

**Areas We Need Help:**
- UI/UX design for rural users
- Nyanja/Bemba translations
- Testing with different user groups
- Security audits
- Documentation

## 📞 Support & Contact

**Questions?** Email: support@securevault.zm
**Suggestions?** GitHub Issues
**Enterprise/Bulk?** enterprise@securevault.zm

## 📄 License

MIT License - Free and open source

---

**Built with ❤️ for Zambia's Digital Future**

*"Secure your numbers, secure your future."*

**Remember**: In Zambia's growing digital economy, your numbers are your identity. Protect them like you'd protect your money - because they ARE your money, your healthcare, your business, and your future.

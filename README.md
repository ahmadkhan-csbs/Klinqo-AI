# Klinqo AI

A Next.js prototype for comparing hospital services in Kolkata. Explore how equipment, travel time and estimated costs affect a shortlist of facilities.

[Open the demo](https://klinqo-ai.vercel.app/)

[![Hospital search and example equipment and routing panels](docs/preview.jpg)](https://klinqo-ai.vercel.app/)

> **Demo only.** Use fictional examples. Do not upload personal medical records. The app cannot confirm current availability, treatment costs or insurance coverage. For emergencies, contact local emergency services.

## Explore the code

| Area | Source |
| --- | --- |
| Facility records and equipment | [Kolkata data](src/data/kolkataHospitals.ts) and [equipment](src/data/kolkataEquipment.ts) |
| Ranking | [Scoring engine](src/utils/scoringEngine.ts) |
| Requests | [Triage](src/app/api/triage/route.ts), [voice](src/app/api/voice/route.ts) and [routing](src/app/api/routing/route.ts) |
| Interface | [Components](src/components) and [shared state](src/context/KlinqoContext.tsx) |

## Run locally

Use Node.js 20 or newer and npm.

```sh
git clone https://github.com/ahmadkhan-csbs/Klinqo-AI.git
cd Klinqo-AI
npm ci
npm run dev
```

Open <http://localhost:3000>. For Gemini features, set `GEMINI_API_KEY` in `.env.local` and restart the server. Keep credentials out of client code and version control.

Run `npm run build` to create a production build and `npm start` to serve it.

## API examples

The following requests illustrate the interface. Responses depend on the configured providers and dataset. Use synthetic inputs.

### 1. `POST /api/triage`
Processes multimodal diagnostic reports and vernacular transcripts.
```bash
curl -X POST http://localhost:3000/api/triage \
  -H "Content-Type: application/json" \
  -d '{
    "reportText": "CT Chest: 4.8 cm mass in RUL with subcarinal nodes. Biopsy confirms NSCLC Adenocarcinoma.",
    "maskPii": true
  }'
```
**Response:**
```json
{
  "success": true,
  "detected_condition": "Non-Small Cell Lung Carcinoma (NSCLC Stage IIA/IIB)",
  "icd_11_code": "2C25",
  "urgency": "HIGH_PRIORITY_48H",
  "required_treatment_infra": ["LINAC_RADIATION", "PET_CT", "BIOPSY_HISTOPATH"],
  "required_specialists": ["Thoracic Surgical Oncologist", "Radiation Oncologist"],
  "confidence_score": 0.98,
  "engine": "GEMINI_FLASH_VISION_DPDP"
}
```

### 2. `POST /api/voice`
Handles speech-to-text and vernacular medical translation via Bhashini ULCA.
```bash
curl -X POST http://localhost:3000/api/voice \
  -H "Content-Type: application/json" \
  -d '{
    "transcriptionText": "Mere papa ko chhati mein tej dard hai aur paseena aa raha hai",
    "language": "hi"
  }'
```

### 3. `POST /api/routing`
Calculates dynamic duration in traffic across destination hospitals.
```bash
curl -X POST http://localhost:3000/api/routing \
  -H "Content-Type: application/json" \
  -d '{
    "origin": { "lat": 22.5726, "lng": 88.4311 },
    "destinations": [
      { "hospitalId": "HOSP_SSKM", "lat": 22.5392, "lng": 88.3432 }
    ]
  }'
```

---


## Data and privacy

Review the code and data sources before reuse. Equipment records, prices, route estimates and model outputs are examples for evaluation. A live clinical deployment would require independent validation, privacy review, consent controls and current facility data.

## 📄 License & Attribution

This project is licensed under the **MIT License**.

- **Datasets & Schemas**: Aligned with the **National Health Authority (NHA)** Ayushman Bharat Digital Mission (ABDM) Health Facility Registry standards.
- **Tariff Baselines**: Derived from official **CGHS 2023** and **PM-JAY Health Benefit Package (HBP 2.2)** public rate disclosures.

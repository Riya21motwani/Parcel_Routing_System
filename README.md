# Parcel Routing Project

A parcel routing system with a React frontend and an Express/Node.js backend. The current refactor is organized for readability, maintainability, and interview-ready architecture.

## Architecture

### Backend
- `backend/server.js` — Express entrypoint wiring routes, middleware, and monitoring.
- `backend/app/core/config.js` — central configuration and routing thresholds.
- `backend/app/services/xml_parser.js` — secure XML parsing and container normalization.
- `backend/app/domain/rules.js` — routing workflow that delegates to the rules engine.
- `backend/app/domain/rules_engine.js` — extensible `Rule` abstraction plus concrete rules.
- `backend/app/models.js` — routing result model.
- `backend/app/logger.js` — centralized logging configuration.
- `backend/app/monitoring/monitor.js` — batch anomaly detection and logging support.

### Frontend
- `frontend/src/index.js` — application bootstrap.
- `frontend/src/App.js` — lightweight wrapper exporting the page component.
- `frontend/src/pages/App.js` — main page component with state, form handling, upload, and filtering.
- `frontend/src/api/index.js` — backend HTTP client helpers.
- `frontend/src/components/` — reusable components for form, upload, filter, table, and details.

## Design principles applied

- **Single Responsibility**: each module and class has one focused responsibility.
- **Open/Closed**: the rules engine is extensible through new `Rule` subclasses without modifying core routing logic.
- **Separation of concerns**: domain logic, API handling, monitoring, and UI are each separated.
- **Secure defaults**: CORS restrictions, upload size limits, rate limiting, and XML parsing safeguards are enforced.

## Running locally

### Backend

```powershell
cd backend
npm install
npm start
```

Open `http://127.0.0.1:8000`.

### Frontend

```powershell
cd frontend
npm install
npm start
```

Open `http://localhost:3000`.

## Running tests

### Frontend

```powershell
cd frontend
npm install
npm test -- --watchAll=false
```

## Adding a new routing rule

1. Create a new `Rule` subclass in `backend/app/domain/rules_engine.js` or a dedicated rules module.
2. Implement `apply(weight, value, destinationCountry, parcelId = null)`.
   - Return an object like `{ departments, rationale, warnings }` when the rule applies.
   - Return `null` when it does not.
3. Register the new rule in the routing engine initialization path.
4. Add unit tests in a suitable backend test directory, then run them with your preferred Node test runner.

This keeps the routing engine open for extension while closed for modification.

## Security and monitoring

- CORS is restricted to the trusted frontend origin.
- Upload size limits are enforced on `/api/upload`.
- In-memory IP rate limiting prevents rapid abuse.
- XML parsing is handled in a service layer designed to avoid XXE vulnerabilities.
- Monitoring detects anomalous batch routing distributions and attaches metadata to routed parcels.

## Notes

This repository has been refactored to separate UI, domain, and API responsibilities clearly. The current structure is intended for easy maintenance, safe extension, and strong interview presentation.

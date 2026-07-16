# Architecture — Hospital Management

## ER Diagram

```
┌─────────────────────┐
│ Admission           │
├─────────────────────┤
│ admission_id Integer │
│ patient_id Integer ││
│ bed_id     Integer ││
│ admission_date DateTi│
│ discharge_date DateTi│
│ diagnosis  String(500│
│ created_at DateTime││
│ updated_at DateTime││
└─────────────────────┘

┌─────────────────────┐
│ Bed                 │
├─────────────────────┤
│ bed_id     Integer ││
│ ward       String(100│
│ room_number String(50│
│ is_occupied Boolean ││
│ created_at DateTime││
│ updated_at DateTime││
└─────────────────────┘

┌─────────────────────┐
│ Patient             │
├─────────────────────┤
│ patient_id Integer ││
│ name       String(255│
│ dob        Date    ││
│ gender     String(50││
│ contact    String(255│
│ created_at DateTime││
│ updated_at DateTime││
└─────────────────────┘

┌─────────────────────┐
│ User                │
├─────────────────────┤
│ user_id    Integer ││
│ username   String(150│
│ email      String(255│
│ hashed_password Strin│
│ role       String(50││
│ is_active  Boolean ││
│ created_at DateTime││
│ updated_at DateTime││
│ ... (1 more)    │
└─────────────────────┘

```

## Backend Architecture

```
FastAPI Application
├── Routing Layer (app/routes/)     → HTTP request handling
├── Service Layer (app/services/)   → Business logic
├── Model Layer (app/models/)       → Database ORM (SQLAlchemy)
├── Schema Layer (app/schemas/)     → Validation (Pydantic v2)
└── Database (app/database.py)      → Session management (SQLite)
```

## Design Patterns

- **Repository pattern**: services own DB queries, routes own HTTP logic
- **Dependency injection**: `get_db` session injected via FastAPI `Depends()`
- **Schema separation**: ORM models never exposed directly; Pydantic schemas serialize responses
- **JWT auth**: Bearer tokens validated via `oauth2_scheme` dependency

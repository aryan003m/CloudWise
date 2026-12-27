# CloudWise architecture

```mermaid
flowchart LR
    U[Browser / Mobile] --> UI[Next.js App Router]
    UI --> API[Next.js Route Handlers]
    API --> RE[Recommendation Engine]
    API --> CC[Cost Calculator]
    API --> SS[Scaling Simulator]
    API --> DB[(Neon PostgreSQL)]
    DB --> API
    API --> UI
```

1. Performance (read-heavy system) - Lowest Latency possible
Common views should load quickly and feel instant.
Frequently used summaries must not be recomputed every time.

Why:
Slow systems break trust for non-technical users.

2. Correctness & Trust - Consistent throughout thus Reliable
All numbers must come from deterministic calculations.
AI must not compute or invent values.
Explanations must match what is shown on screen.

Why:
Public spending data requires accuracy over flexibility.

3. Scalability (future-aware, not overbuilt)

The design must allow data volume to grow without UI changes.
Aggregation logic must be separable from the UI.
Storage choices must allow independent scaling.

4. Maintainability

Business logic must not live inside UI components.
Data models must be explicit and typed.
AI code must be isolated behind a single interface.

5. For Future : -> Authorized Users, Best Security Practices 
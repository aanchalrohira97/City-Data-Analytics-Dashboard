# Architecture Tradeoffs

This document explains *why* the system is designed the way it is. The goal is not to be clever. The goal is to be **useful, trustworthy, and explainable** for non-technical users.

---

## 1. User-Centered Design Tradeoffs

### Choice: Pre-built views instead of free-form exploration

**Decision:** Users interact with curated views (dashboards, summaries), not raw tables.

**Why chose this:**

* Non-technical users do not know what questions are possible
* Blank slates increase confusion, not insight
* Consistent views make results comparable over time

**Tradeoff:**

* ❌ Less flexibility for power users
* ✅ Much lower cognitive load for target users

**Rejected alternative:**

* Exposing a query builder or raw filters
* Reason: shifts mental burden to the user

---

## 2. Data Storage Tradeoffs

### Choice: Hybrid storage (SQL + NoSQL)

#### SQL Database (Source of Truth)

**Used for:**

* Budget line items
* Departments, fiscal years, categories

**Why SQL:**

* Strong consistency
* Clear relationships
* Auditable queries

**Tradeoff:**

* ❌ Slower for large aggregations
* ✅ Easier to reason about correctness

#### NoSQL / Document Store (Precomputed Aggregates)

**Used for:**

* Yearly summaries
* Department-level rollups
* Trend snapshots

**Why NoSQL:**

* Fast reads
* Flexible schema for evolving summaries

**Tradeoff:**

* ❌ Risk of data drift
* ✅ Much faster dashboards

**Mitigation:**

* Aggregates regenerated from SQL only
* No user writes allowed

---

## 3. Caching Tradeoffs

### Choice: Cache derived results, not raw data

**Cached items:**

* Common dashboard responses
* AI explanations for the same view

**Why:**

* Raw data is large and changes infrequently
* Derived views are expensive to recompute

**Tradeoff:**

* ❌ Risk of stale results
* ✅ Major performance gains

**Mitigation:**

* Time-based cache invalidation
* Manual refresh for admins

---

## 4. AI Usage Tradeoffs

### Choice: AI for explanation, not computation

**AI responsibilities:**

* Explain trends
* Summarize comparisons
* Answer "what does this mean?"

**Explicitly NOT used for:**

* Calculations
* Filtering
* Aggregations

**Why:**

* LLMs are probabilistic
* Budgets require determinism

**Tradeoff:**

* ❌ Less magical flexibility
* ✅ Strong trust and auditability

---

## 5. Reliability Tradeoffs

### Choice: System works without AI

**Design:**

* AI is an enhancement layer
* Core insights come from deterministic code

**Why:**

* AI outages should not break analytics

**Tradeoff:**

* ❌ Some explanations may be less rich
* ✅ System degrades gracefully

---

## 6. Scalability Tradeoffs

### Choice: Read-optimized architecture

**Assumption:**

* Reads >> Writes
* Budgets updated periodically

**Why:**

* Matches real usage
* Simplifies consistency model

**Tradeoff:**

* ❌ Slower ingestion
* ✅ Faster insights

---

## 7. What This Design Optimizes For

* Trust over flexibility
* Clarity over completeness
* Determinism over novelty
* Non-technical users over power users

This is intentional.

---

## 8. What We Would Change at Scale

If usage grows:

* Add async aggregation pipelines
* Introduce versioned aggregates
* Add role-based views (journalist vs council member)

Not before.

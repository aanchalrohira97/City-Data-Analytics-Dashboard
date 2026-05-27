### Designing a decision-support product for non-technical users.

Use Cases I am covering: 

1. Use Case 1: Spending Oversight (City Councilmember)

Goal: 

Enable a city councilmember to understand where money went and how it changed, without reading tables or writing queries.

FR-1.1 View overall spending summary
    The system must display total spending for a selected fiscal year.
    The system must default to the latest available fiscal year.
    The total must be clearly labeled and contextualized (agency + year).
FR-1.2 View spending breakdown by recipient
    The system must show the top N recipients (vendors) by total amount.
    The system must rank recipients in descending order of spend.
    The system must show each recipient’s share as both dollar amount and percentage of total.
FR-1.3 View spending trend over time
    The system must display spending aggregated by fiscal month.
    The trend must be visual, not tabular.
    The user must not need to choose aggregation logic.
FR-1.4 Drill down into a single recipient
    The user must be able to select a recipient from the ranking.
    On selection, the system must show:
            Total amount paid
            Spending broken down by subcategory
            Monthly spending trend for that recipient

2. Use Case 2: Narrative Explanation & Interpretation (Journalist / Policy Staff)

Goal:

Help a user understand “what’s notable” in the data without interpreting charts themselves.

FR-2.1 Generate plain-English explanations
    The system must generate a natural-language explanation for:
    Overall spending patterns
    A selected recipient
    A selected fiscal year
    Explanations must reference concrete numbers already visible in the UI.
FR-2.2 Explanations must be grounded in computed data
    The system must not allow AI to compute totals or rankings itself.
    All numerical facts must come from precomputed aggregates.
    AI receives summaries, not raw rows.
FR-2.3 Explanation transparency
    The system must clearly indicate when text is AI-generated.
    The user must be able to see which view triggered the explanation.
FR-2.4 AI interaction logging
    The system must log every AI interaction, including:
    Timestamp
    Triggering user action
    Input summary
    Output text
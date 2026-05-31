src/
  app/
    App.tsx
    routes.tsx

  pages/
    OverviewPage.tsx
    VendorDetailPage.tsx

  components/
    layout/
      AppShell.tsx
      Header.tsx
      FilterBar.tsx
    summary/
      SummaryCard.tsx
      SummaryCardList.tsx
    charts/
      MonthlyTrendChart.tsx
      TopVendorsChart.tsx
      CategoryBreakdownChart.tsx
    tables/
      TopVendorsTable.tsx
    ai/
      ExplanationPanel.tsx
      ExplanationButton.tsx
      AiBadge.tsx
    feedback/
      EmptyState.tsx
      ErrorState.tsx
      LoadingState.tsx

  features/
    overview/
      overview.types.ts
      overview.selectors.ts
      overview.hooks.ts
    vendor/
      vendor.types.ts
      vendor.selectors.ts
      vendor.hooks.ts
    explanation/
      explanation.api.ts
      explanation.hooks.ts
      explanation.logger.ts

  domain/
    types.ts
    payments.ts
    aggregations.ts
    formatters.ts
    validators.ts

  services/
    paymentsRepository.ts
    aggregatesRepository.ts

  data/
    payments.json

  lib/
    constants.ts
    helpers.ts
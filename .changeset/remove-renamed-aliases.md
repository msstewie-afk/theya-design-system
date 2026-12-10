---
'@theya/shadcn': minor
---

Removed the deprecated re-exports of renamed components. Import the new names instead:

- `ui/usage-bar` (UsageBar) → `ui/quota-bar` (QuotaBar)
- `ui/url-tabs` (UrlTabs, useUrlTabs) → `ui/route-tabs` (RouteTabs, useRouteTabs)
- `ui/data-table` (DataTable) → `ui/data-grid` (DataGrid)
- `ui/data-table-toolbar` (DataTableToolbar) → `ui/data-grid-toolbar` (DataGridToolbar)
- `ui/data-table-cell` (DataTableCell) → `ui/data-grid-cell` (DataGridCell)
- `ui/chart-range-selection` (ChartRangeSelection) → `ui/range-brush` (RangeBrush)
- `ui/undo-toast` (undoToast) → `ui/action-toast` (actionToast)
- `blocks/team-members` (TeamMembers) → `blocks/team-member-list` (TeamMemberList)
- `blocks/resource-form` (ResourceForm) → `blocks/entity-form` (EntityForm)
- `blocks/onboarding-wizard` (OnboardingWizard) → `blocks/setup-flow` (SetupFlow)
- `blocks/notifications-inbox` (NotificationsInbox) → `blocks/notification-center` (NotificationCenter)
- `blocks/login-form` (LoginForm) → `blocks/sign-in-form` (SignInForm)
- `blocks/login-form-split` (LoginFormSplit) → `blocks/sign-in-form-split` (SignInFormSplit)
- `blocks/dashboard-overview` (DashboardOverview) → `blocks/stats-overview` (StatsOverview)
- `blocks/billing-usage` (BillingUsage) → `blocks/plan-usage` (PlanUsage)
- `blocks/audit-log` (AuditLog) → `blocks/activity-history` (ActivityHistory)

The locale key `undoToast` keeps its name.

---
'@theya/shadcn': minor
---

App, Navigation and Search patterns speak the reader's language: AccessTokens, EntityForm, PlanUsage, Preferences, SetupFlow, SignInForm, SignInFormSplit, WorkspaceLayout, MegaMenu, SiteFooter, SearchBox, SearchResults and SearchNoResults take their own words from the dictionaries (`t.apps`) in English, German, Russian, Arabic and Chinese; TeamMemberList's email errors too. English wording is unchanged. A message that is a list is now kept as a list when locales are merged, and `TheyaLocaleProvider` can override it whole. Arabic: a Latin name inside quotes no longer moves the quote marks and numbers around it.

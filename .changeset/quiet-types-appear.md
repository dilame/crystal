---
"pg-introspection": patch
"graphile-build-pg": patch
"postgraphile": patch
---

Fix multipass introspection omitting composite types when filtering by role
privileges, which broke schemas using `@interface mode:union` types.

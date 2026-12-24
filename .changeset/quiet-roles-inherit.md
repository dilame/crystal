---
"pg-introspection": patch
---

`expandRoles()` and the permission helpers built on it now respect the `INHERIT`
option of each role membership on PostgreSQL 16+.

---
"graphile-build-pg": patch
"postgraphile": patch
---

Fix `*_DESC` ordering by an attribute that comes from a related table (e.g. the
shared columns of `@interface mode:relational` types), which previously threw an
error.

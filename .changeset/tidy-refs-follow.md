---
"graphile-build-pg": patch
"postgraphile": patch
---

A `@ref` on the root table of an `@interface mode:relational` type is now also
added to its implementations; previously this caused schema construction to
fail.

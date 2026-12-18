# Storage

[SQLite schema](../backend/migrations/001.sql) initializes a new learnspace.sqlite file. Use a fresh DB_FILE for the sample. No legacy data is migrated automatically.

- members maps a SHA-256 key digest to tenant and role.
- courses stores validated course metadata.
- lessons references the tenant and course together. The compound index supports tenant lookups.
- progress stores each member’s current lesson state separately.
- seed_log prevents duplicate demo imports.
- history records assistant exchanges by tenant and member.

Back up the database before changing the schema.

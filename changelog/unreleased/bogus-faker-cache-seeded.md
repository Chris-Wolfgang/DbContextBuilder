type: internal

The `Faker<TEntity>` cache in `BogusRandomEntityCreator` (shipped in 0.10.0) now also covers the enum rules, and a seeded creator builds a fresh `Faker<TEntity>` per call so the seed never reaches the shared cached instance.

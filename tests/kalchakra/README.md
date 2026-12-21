# KalaChakra regression tests

Run from the repository root:

```sh
cd Kalchakra
node --test tests/*.test.mjs
```

The dependency-free tests run in GitHub Actions on relevant pushes and pull
requests. They protect selected Panchang calculation conventions and the PWA
manifest, service-worker and install-prompt contracts.

These source-level regression checks do not establish astronomical accuracy.
For that, compare computed events and longitudes with an independent ephemeris
and a Panchang using explicitly matched conventions.

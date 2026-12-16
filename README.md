# Sanity Clean Content Studio

Congratulations, you have now installed the Sanity Content Studio, an open-source real-time content editing environment connected to the Sanity backend.

Now you can do the following things:

- [Read “getting started” in the docs](https://www.sanity.io/docs/introduction/getting-started?utm_source=readme)
- [Join the Sanity community](https://www.sanity.io/community/join?utm_source=readme)
- [Extend and build plugins](https://www.sanity.io/docs/content-studio/extending?utm_source=readme)

## Local plugins

This studio uses `sanity-plugin-studio-banner` and `sanity-plugin-studio-popup` from local folders through [yalc](https://github.com/wclr/yalc). The `.yalc` folder isn't committed, so publish both plugins to your yalc store before installing:

```sh
(cd ../../studio-banner && npx pkg-utils build --clean && npx yalc publish --no-scripts)
(cd ../../studio-popup && npx pkg-utils build --clean && npx yalc publish --no-scripts)
npx yalc update && npm install
```

After changing a plugin, run its two commands again, then `npx yalc update` here.

<p align="center"><img src="assets/banner.svg" alt="stamps" width="640"></p>

# Forgeron stamps

Colour pixel drawings on a 24 by 24 grid that say what a thing is: an app, a service, a trade, a
moment. The [icons](https://github.com/forgeronsh/icons) say what to do; the Stamps name.

```tsx
import { VaultStamp, toSvg } from "@forgeron/stamps";
import { Stamp } from "@forgeron/stamps/react";

<Stamp stamp={VaultStamp} size={96} border="wide" />;
toSvg(VaultStamp, { size: 96 });
```

Until a package is on npm, install the tarball of a
[release](https://github.com/forgeronsh/stamps/releases). Site: <https://stamps.forgeron.sh>.

To draw or add a Stamp, read [docs/stamps.md](docs/stamps.md).

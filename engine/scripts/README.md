# License Key Generation & Signing

Scripts for issuing offline licenses verified by [`engine/middleware/license-check.middleware.ts`](../middleware/license-check.middleware.ts).

| Script | Purpose | Run by |
| --- | --- | --- |
| `generate-license-keys.js` | Creates the RSA signing keypair | Release/security owner, once per key rotation |
| `sign-license.js` | Issues a signed `<client>-woce.license` for a customer | Whoever fulfils license orders |

## How it works

Licenses are verified fully offline. `sign-license.js` signs a canonical (key-sorted) JSON payload with the **private** key using `RSA-SHA256`. At runtime the engine verifies that signature with the **public** key shipped inside the product, then checks the product ID and expiry. No network calls, so air-gapped sites work unchanged.

## 1. Generate the keypair (once)

```powershell
cd engine
npm run license:keygen
```

Outputs, both in `engine/keys/`:

- `keys/license-private-key.pem` — **secret**. Never commit, never ship. Move it to a vault/HSM after generation. It is excluded by `.gitignore` and `.dockerignore` via the `*-private-key.pem` pattern, and written with `0600` permissions.
- `keys/license-public-key.pem` — safe to commit and ship. It can only verify, not sign.

Options:

| Flag | Default | Description |
| --- | --- | --- |
| `--bits <n>` | `3072` | RSA modulus size, minimum 2048 |
| `--out <dir>` | `engine/keys` | Private key output directory |
| `--public-out <path>` | `engine/keys/license-public-key.pem` | Public key output path |
| `--force` | off | Allow overwriting an existing private key |

The script refuses to overwrite an existing private key unless `--force` is passed, since doing so invalidates every license already issued.

## 2. Issue a customer license

```powershell
cd engine
npm run license:sign -- --licensed-to "Acme Corp" --edition enterprise --days 365
```

Options:

| Flag | Default | Description |
| --- | --- | --- |
| `--licensed-to <name>` | **required** | Customer name recorded in the license |
| `--edition <name>` | `standard` | Edition/tier label |
| `--days <n>` | `365` | Validity window from now |
| `--expires-at <iso>` | — | Explicit ISO-8601 expiry; overrides `--days` |
| `--license-id <id>` | `LIC-<timestamp>` | Stable identifier for your records |
| `--key <path>` | `engine/keys/license-private-key.pem` | Private key location |
| `--out <path>` | `engine/<licensed-to-slug>-woce.license` | Output file |

Produces:

```json
{
  "payload": {
    "licenseId": "LIC-1767225600000",
    "product": "spadd-aidlc",
    "licensedTo": "Acme Corp",
    "edition": "enterprise",
    "issuedAt": "2026-09-02T00:00:00.000Z",
    "expiresAt": "2027-09-02T00:00:00.000Z"
  },
  "signature": "<base64 RSA-SHA256 signature>"
}
```

`product` is fixed to `spadd-aidlc`; a license signed for another product is rejected.

### Generate from GitHub Actions

Add the PEM contents of the signing private key as the repository Actions secret `LICENSE_SIGNING_PRIVATE_KEY`. Then run **Actions → Generate Customer License**, enter the customer name, edition, and validity in days, and download the generated `<client>-woce.license` artifact from the completed workflow run. The artifact is retained for 30 days. The private key is written only to the runner's temporary directory and removed at the end of the job.

## 3. Deliver to the customer

The public key ships with the product. Only the signed `<client>-woce.license` file is sent to the customer — it is signed, not secret, so email/portal delivery is fine.

Where the customer puts it, in resolution order:

1. Path in the `SPADD_LICENSE_FILE` environment variable
2. Any `*.license` file next to the executable (**on-prem binary installs**)
3. Any `*.license` file in `<install-dir>/config`
4. Any `*.license` file in the engine directory (**including Docker `/app`**)
5. Any `*.license` file in `~/.spadd/.configs` (**source/service installs**)

Signature verification is cached by file mtime, so a renewal file dropped in place is picked up without a restart. Expiry is re-checked on every request.

## Verifying a license before shipping it

```powershell
cd engine
node -e "const fs=require('fs');const {verify}=require('crypto');const c=v=>v===null||typeof v!=='object'?JSON.stringify(v===undefined?null:v):Array.isArray(v)?'['+v.map(c).join(',')+']':'{'+Object.entries(v).filter(([,x])=>x!==undefined).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,x])=>JSON.stringify(k)+':'+c(x)).join(',')+'}';const f=JSON.parse(fs.readFileSync('acme-corp-woce.license','utf8'));console.log('valid:',verify('RSA-SHA256',Buffer.from(c(f.payload),'utf8'),fs.readFileSync('keys/license-public-key.pem','utf8'),Buffer.from(f.signature,'base64')));"
```

The engine also exposes `GET /api/license`, which is exempt from the licence check and reports current status.

## Operational notes

- **Rotating the keypair invalidates every previously issued license.** Plan a re-issue for all customers before rotating.
- The private key shares the `keys/` directory with the public key, and the Dockerfile copies `keys/` into the runtime image. `*-private-key.pem` is listed in `.dockerignore` and `.gitignore` to keep it out — verify those patterns survive any build-context or packaging change.
- Keep an issuance log (license ID, customer, expiry) — the scripts do not maintain one.
- For packaged binaries, bundle `keys/license-public-key.pem` into the executable (`pkg.assets` / SEA assets) so the trust anchor cannot be swapped by anyone with write access to the install directory.
- `SPADD_LICENSE_PUBLIC_KEY` accepts an inline PEM (with `\n` escapes) for containerised deploys that prefer env config over files.
- The canonicalization in `sign-license.js` must stay byte-identical to `canonicalize()` in the middleware; changing one without the other breaks every signature.

# naija-phone

**Cleans up Nigerian phone numbers and tells you the network they started on.**

[![CI](https://github.com/Ibeneme/naija-phone/actions/workflows/ci.yml/badge.svg)](https://github.com/Ibeneme/naija-phone/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

```js
import { parse, toE164, isSame, mask } from "naija-phone";

toE164("0803 123 4567");                    // "+2348031234567"
isSame("08031234567", "+234 803 123 4567"); // true
mask("08031234567");                        // "0803 *** 4567"
parse("08051234567").network;               // "Glo"
```

People type the same number in many ways: `0803...`, `803...`, `234803...`, `+234 (0) 803...`. Saved as typed, one customer becomes three accounts and SMS messages fail. Save the result of `toE164` and that stops.

| Function | Gives |
|---|---|
| `parse(text)` | `{ e164, local, pretty, network }`, or `null` when it is not valid |
| `isValid(text)` | `true` or `false` |
| `toE164(text)` | The form to store and to send to SMS and WhatsApp services |
| `isSame(a, b)` | Whether two numbers match, however they were typed |
| `mask(text)` | A version that is safe to show on screen |

## Good to know

- `network` comes from the prefix. People can keep their number when they change network, so treat it as a hint.
- Only mobile numbers are supported, not landlines.
- It checks the shape of a number, not whether it is switched on. Send a code to confirm that.

## Install

```sh
npm install github:Ibeneme/naija-phone
```

No dependencies. TypeScript types are included. Needs Node.js 20 or newer.

## Contributing

Bug reports and pull requests are welcome. Please run `npm test` first.

## License

[MIT](LICENSE)

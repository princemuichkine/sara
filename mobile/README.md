# Sara for iOS

A TestFlight demo of the Sara chat. It is an Expo app, the same cloud build Nomad uses (`eas.json`, EAS CLI 16, remote credentials). Nomad also has a SwiftUI app in `apps/ios` that needs a Mac and Xcode 26. This demo follows the EAS path so it can be built and submitted without a Mac.

The app has no account and no login. It sends each turn to `POST https://sara.mr/api/chat` and keeps the thread on the phone. The website is unchanged.

## What you need once

Create these, then put them in `mobile/.env.local` (see `.env.example`). The `.p8` stays in `mobile/.local/` and is gitignored.

| Name | What it is | Already in Nomad? |
| --- | --- | --- |
| `EXPO_TOKEN` | Expo access token for the `lomiafrica` account (`expo.dev` → Account settings → Access tokens) | No. Nomad's Expo owner is `lomiafrica` and its project id is `bc56e88f-5bce-4171-85ae-772ea2519d62`. Do not reuse that project id. Sara gets its own on the first build. |
| `APPLE_TEAM_ID` | Apple Developer Team ID | Yes. `QKMJV6597D` in `apps/ios/project.yml` (`DEVELOPMENT_TEAM`). The ship script sends this as a company team (`EXPO_APPLE_TEAM_TYPE=COMPANY`). Set `INDIVIDUAL` if the account is a person. |
| `ASC_API_KEY_ID` | App Store Connect API key id | Yes. `VY4NYZKML7` in Nomad `eas.json` → `submit.store.ios`. |
| `ASC_API_KEY_ISSUER_ID` | App Store Connect issuer id | Yes. `8368987c-32b2-43d6-82f1-2d0b57e1d131` in the same block. |
| `ASC_API_KEY_PATH` | The `.p8` for that key | The path is in Nomad (`./.local/AuthKey_VY4NYZKML7.p8`) and is gitignored. The file is not in the repo. The key needs App Manager access so EAS can sign and upload. |
| `ASC_APP_ID` | Numeric Apple ID of the **Sara** App Store Connect app | No. Nomad's `6814215629` is the Nomad app (`africa.lomi.pos`). Create a new app named Sara with bundle id `mr.sara.app`. |
| Bundle id | `mr.sara.app` | Register this id on the Apple team above. Change `IOS_BUNDLE_ID` and `app.json` together if you pick another. |

There is no fastlane, and Nomad's iOS GitHub workflow only builds the Swift app on a Mac. It does not submit to TestFlight. The store upload lives in Nomad's `eas.json`.

Also once, in App Store Connect, create the Sara app (bundle id `mr.sara.app`, name Sara, SKU `sara`) and add yourself as an internal TestFlight tester. Privacy policy URL: `https://sara.mr/privacy`.

## Ship

From this folder, after `.env.local` is filled and the `.p8` is in place:

```bash
npm install
npm run testflight
```

That runs EAS Build for iOS in the cloud (`production` profile) and submits the binary to TestFlight. Repeat the same command for the next build. The build number increments on Expo's servers.

Check the build at [expo.dev](https://expo.dev/accounts/lomiafrica/projects/sara/builds). When the status is Testing, install it from the TestFlight app on the phone.

## Check on Linux

```bash
npm install
npm test
npm run typecheck
npm run doctor
npm run prebuild
```

`prebuild` writes a gitignored `ios/` project to confirm the config. EAS generates that project again in the cloud. Do not commit `ios/`.

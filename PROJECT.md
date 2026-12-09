# Any Information App

A React Native app that finds nearby places (hospital, chemist, ATM, restaurant, and more) using the user's location.

Users can log in, register, or skip and continue as a guest. Logged-in users save favourites on the server. Guests save them on the phone.

**Stack:** React Native 0.81, React Navigation 6, Redux, Redux Saga, Axios, Immutable.js.

**Backend:** `https://www.anyinformation.com`

---

## How the app starts

```mermaid
flowchart TD
  A[index.js] --> B[App.js]
  B --> C[Redux store + sagas]
  B --> D[Navigation]
  D --> E[Splash 3 seconds]
  E --> F[Login]
  F -->|Login success| G[Bottom tabs]
  F -->|Skip| G
  F -->|Register| H[Register screen]
  H --> F
```



1. `index.js` registers the app.
2. `App.js` wraps everything with Redux, safe area, and navigation.
3. Splash shows for 3 seconds, then opens Login.
4. After login or skip, the app switches to the main tabs.

---



## Folder structure

```
anyinfo/
├── index.js                 App entry
├── App.js                   Redux + navigation wrapper
├── app.json                 App name
├── package.json             Scripts and libraries
├── assets/                  Images and loader animations
├── android/                 Android native project
├── ios/                     iOS native project
└── src/
    ├── routes/index.js      All screens and tabs
    ├── Screens/             Full screens
    ├── components/          Reusable UI
    ├── actions/             Empty. Screens dispatch actions directly
    ├── reducers/            Store data after an action
    ├── sagas/               API calls and side effects
    ├── selectors/           Read data from the store
    ├── constants/           Action names, API URLs, colors, images
    ├── utils/               API helper, storage, location, analytics
    ├── configureStore.js    Creates the Redux store
    └── configureReducer.js  Combines all reducers
```



### Screens


| File                              | What it does                             |
| --------------------------------- | ---------------------------------------- |
| `SPLASHSCREEN.js`                 | Logo, then go to Login                   |
| `LoginScreen.js`                  | Email login, forgot password, skip       |
| `RegisterScreen.js`               | Sign up. Also used to update the profile |
| `ForgotPasswordScreen.js`         | Popup on Login. Not its own route        |
| `ExploreScreen.js`                | Category grid and search                 |
| `DetailScreen.js`                 | Nearby places for one category           |
| `FavouriteScreen.js`              | Saved places                             |
| `MapScreen.js`                    | Map search of nearby places              |
| `MoreScreen.js`                   | Account, privacy, terms, logout          |
| `More/AccountInfoScreen.js`       | View and edit account                    |
| `More/PrivacyScreen.js`           | Privacy page                             |
| `More/TermsAndConditionScreen.js` | Terms page                               |
| `NotFoundScreen.js`               | Fallback screen                          |




### Other `src` folders


| Folder                     | Role                                                 |
| -------------------------- | ---------------------------------------------------- |
| `components/`              | Cards, tabs, loader, empty state, bottom sheet       |
| `sagas/`                   | Login, register, nearby, bookmark, pincode           |
| `reducers/`                | `login`, `register`, `nearby`, `bookmark`, `address` |
| `selectors/`               | One file per reducer. Screens read state from here   |
| `constants/text.js`        | API URLs and local storage keys                      |
| `constants/actionTypes.js` | All Redux action names                               |
| `constants/images.js`      | Category list (`MenuList`)                           |
| `utils/api.js`             | Checks internet, then calls Axios                    |
| `utils/request.js`         | Axios client                                         |


---



## Routes

Routes live in `src/routes/index.js`.

The app shows **one of two stacks**, based on Redux:

- Logged in (`isUserLoginIn`) or guest (`guestFlow`) → main app
- Otherwise → splash and auth screens

```mermaid
flowchart TD
  Root[Root stack]
  Root -->|Not logged in| Auth
  Root -->|Logged in or guest| App

  Auth --> Splash
  Auth --> Login
  Auth --> Register
  Auth --> NotFound

  App --> Tabs[Bottom tabs]
  App --> Detail
  App --> Account
  App --> Privacy
  App --> Terms

  Tabs --> Explore
  Tabs --> Favourite
  Tabs --> Map
  Tabs --> More
```





### Auth screens


| Route name | Screen                |
| ---------- | --------------------- |
| `Splash`   | Splash (first screen) |
| `Login`    | Login                 |
| `Register` | Register              |
| `NotFound` | Not found             |




### Logged-in screens


| Route name            | Screen                            |
| --------------------- | --------------------------------- |
| `Dashboard`           | Bottom tabs                       |
| `Detail`              | Nearby results. Needs `{ title }` |
| `Account Detail`      | Account info                      |
| `Privacy`             | Privacy                           |
| `Terms And Condition` | Terms                             |




### Bottom tabs

Custom tab bar: `src/components/CustomTabs.js`


| Tab       | Screen        |
| --------- | ------------- |
| Explore   | Category list |
| Favourite | Saved places  |
| Map       | Map           |
| More      | Settings menu |


Explore and More each sit inside a small stack. Detail, Account, Privacy, and Terms sit on the root stack, so they open above the tabs.

**Example:** tapping a category runs `navigation.navigate('Detail', { title: 'hospital' })`.

---



## How data moves

Screens do not call the API themselves. They send an action. A saga handles the API. A reducer saves the result. A selector reads it back.

```mermaid
flowchart LR
  Screen -->|dispatch INITIATE_*| Saga
  Saga -->|api| Server[Backend or Google]
  Saga -->|dispatch result| Reducer
  Reducer --> Store
  Store -->|selector| Screen
```



Example, login:

1. Login screen dispatches `INITIATE_LOGIN` with email and password.
2. `LoginSaga` calls `POST /api/auth/login`.
3. On success it dispatches `LOGIN_DETAILS` and sets `isUserLoginIn` to true.
4. Routes see that flag and open the tabs.
5. The screen then saves the token with `INITIATE_SAVE_TOKEN`.

Token is stored on the device with AsyncStorage (`token`, `tokenType`). On the next open, Login reads it and can sign the user in again.

A `403` from a protected API means the session expired. The saga logs the user out.

---



## API handler

Two small files:

`src/utils/api.js`

- Checks the internet with NetInfo.
- If offline, shows an alert and stops.
- If online, passes the request to Axios.

`src/utils/request.js`

- Axios client with base URL `https://www.anyinformation.com`.
- Success: returns `response.data`.
- Error: returns status code and message so sagas can show an alert.

Logged-in calls send:

```
Authorization: <tokenType> <accessToken>
```

Guest nearby search does **not** use this backend. It calls Google Places directly. The Google key is in `src/constants/text.js`.

### Endpoints

Defined in `src/constants/text.js`.


| Use                      | Method | Path                               |
| ------------------------ | ------ | ---------------------------------- |
| Login                    | POST   | `/api/auth/login`                  |
| Register                 | POST   | `/api/auth/register`               |
| Logout                   | —      | Token is only cleared on the phone |
| Get user                 | GET    | `/api/auth/user`                   |
| Update user              | PUT    | `/api/auth/update`                 |
| Forgot password          | POST   | `/api/password/forgot`             |
| Reset password           | POST   | `/api/password/reset`              |
| Nearby search            | POST   | `/api/google/place/nearbysearch`   |
| Place details            | POST   | `/api/google/place/details`        |
| Favourites list          | GET    | `/api/bookmark/user-bookmarks`     |
| Save or remove favourite | POST   | `/api/bookmark/toggle`             |
| Pincode lookup           | GET    | `/api/pincode/{pincode}`           |


Guest nearby uses Google:

- `https://maps.googleapis.com/maps/api/place/nearbysearch/json`
- `https://maps.googleapis.com/maps/api/place/details/json`

Default search radius is 5 km. Words `chemist` and `emergency` are sent to Google as `pharmacy` and `hospital`.

---



## Main user flows



### Login or guest

```mermaid
flowchart TD
  A[Login screen] -->|Submit| B[INITIATE_LOGIN]
  B --> C{Success?}
  C -->|Yes| D[Save token]
  D --> E[Tabs]
  C -->|No| F[Show error]
  A -->|Skip| G[INITIATE_SKIP]
  G --> E
  A -->|Forgot password| H[Popup]
  H --> I[Email then reset]
```





### Find a place

```mermaid
flowchart TD
  A[Explore category or search] --> B[Detail screen]
  B --> C[Ask location permission]
  C --> D[INITIATE_GET_NEARBY_DATA]
  D --> E{Guest?}
  E -->|Yes| F[Google Places]
  E -->|No| G[App backend]
  F --> H[Place list]
  G --> H
  H -->|Call| I[Get phone then dial]
  H -->|Heart| J[Save favourite]
  H -->|Scroll| K[Load next page]
```



Map does the same nearby search, then shows results on a map and in a bottom sheet.

### Favourites


| Mode      | Where they are saved                                              |
| --------- | ----------------------------------------------------------------- |
| Logged in | Server, `/api/bookmark/toggle` and `/api/bookmark/user-bookmarks` |
| Guest     | Phone storage, key `Bookmark`                                     |




### Register and profile

- Register sends `INITIATE_USER_REGISTER`.
- Pincode field sends `INITIATE_SEARCH_BY_PINCODE` and fills address from `/api/pincode/{pincode}`.
- Account screen loads the user with `INITIATE_GET_USER_DETAILS` and saves edits with `INITIATE_UPDATE_USER`.



### Logout

More → Logout → confirm → `INITIATE_LOGOUT`.

This clears the token, sets login and guest flags to false, and the routes go back to Splash and Login.

---



## Redux pieces


| Piece     | Files                                                | Job                                                    |
| --------- | ---------------------------------------------------- | ------------------------------------------------------ |
| Actions   | Dispatched from screens                              | Names are in `actionTypes.js`. `src/actions` is unused |
| Sagas     | `Login`, `Register`, `Nearby`, `Bookmark`, `Address` | Started together in `sagas/index.js`                   |
| Reducers  | Same five names                                      | Immutable `Map`. Combined in `reducers/index.js`       |
| Selectors | One file per reducer                                 | Screens use these instead of reading the store by hand |


Shared loading flag `IS_LOADING` is handled by more than one reducer. Nearby, bookmark, and address each keep their own lists and errors.

---



## Useful helpers

`src/utils/index.js`


| Helper                                | Use                                         |
| ------------------------------------- | ------------------------------------------- |
| `storeData` / `getData` / `clearData` | Save and clear the token                    |
| `fetchCurrentLocation`                | Ask permission and get GPS                  |
| `openMap`                             | Open the place in Maps                      |
| `callNumber`                          | Dial a phone number                         |
| `strongMove`                          | Replace the current screen (used by Splash) |
| `capture*`                            | Firebase Analytics events                   |


---



## Run the app

```bash
npm start          # Metro bundler. Leave this running for debug
npm run android    # Build debug app and install it
npm run ios        # iOS
```

Android needs a device or emulator. Location permission is required for nearby search.

### Debug APK

The debug APK does not contain the JavaScript. The phone loads it from Metro on your computer.

```bash
cd android && ./gradlew assembleDebug
```

File: `android/app/build/outputs/apk/debug/app-debug.apk`

On your own phone, plug in USB, keep `npm start` running, then:

```bash
adb reverse tcp:8081 tcp:8081
```

Open the app and tap Reload. Do not share this APK. Another phone cannot reach Metro on your computer, so it shows "Unable to load script".

### Release APK (share this one)

The release APK includes the JavaScript, so it opens on any phone without Metro.

```bash
cd android && ./gradlew assembleRelease
```

File: `android/app/build/outputs/apk/release/app-release.apk`

Uninstall the debug app from the phone before installing the release APK.

### Upload a new version to Google Play

Play Store already has **32 (10.0.22)** live for `com.anyinformation.app`. This project is set to **33 (10.0.23)** in `android/app/build.gradle`. Use the same upload key as the live app. Do not publish the old draft app named "Any information".

1. Confirm `android/app/build.gradle` still says `versionCode 33` and `versionName "10.0.23"`. Play rejects a file if the version code is not higher than the live one.

2. Confirm `android/keystore.properties` is on this machine. The release build reads `myApp.keystore.file`, `myApp.keystore.password`, and `myApp.keystore.alias`. This file and the `.jks` stay out of git.

3. Build the Play Store file (AAB, not the APK):

```bash
cd android && ./gradlew bundleRelease
```

File: `android/app/build/outputs/bundle/release/app-release.aab`

4. Open [Google Play Console](https://play.google.com/console) and select the live app **Any Information** (`com.anyinformation.app`).

5. Go to **Test and release → Production**.

6. If **Create new release** is disabled, a draft release is already open. Open that draft and replace the bundle. Do not create a second release.

7. Upload `app-release.aab`. Release name: `33 (10.0.23)`. Release notes can be: `Show distance on nearby results and fix open-now status.`

8. Click **Next**, then **Save and publish** (or **Start rollout to Production**). Managed publishing is off, so Google publishes it after review. Review often takes a few hours and sometimes 1–2 days. The current live app stays available until the new one is approved.

Do not send the old Closed testing or Open testing drafts. Do not click **Remove changes** on the English (India) store listing if that review is still running.

### Folders you can delete

These are build output. The next build creates them again. Do not delete the `android` folder itself.


| Folder               | What it holds                                       |
| -------------------- | --------------------------------------------------- |
| `android/app/build/` | Debug and release APKs                              |
| `android/build/`     | Other Gradle output                                 |
| `android/.gradle/`   | Gradle cache                                        |
| `node_modules/`      | Packages. Restore with `npm install`                |
| `ios/build/`         | iOS build output                                    |
| `ios/Pods/`          | iOS libraries. Restore with `cd ios && pod install` |



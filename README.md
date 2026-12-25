# EventHub Booking Tests

API and UI tests for the booking flow of [EventHub](https://eventhub.rahulshettyacademy.com), a ticket-booking practice app. Built with Playwright and TypeScript.

The goal is not to automate every screen, but to cover the riskiest part of the flow (who can log in, and whether a booking is really created and removed) with tests that clean up after themselves.

## Test plan

### Scope
**In scope:** login, creating, reading and deleting a booking, basic input validation.
**Out of scope for now:** admin event management, refunds, cross-browser, mobile, performance.

### Risks and coverage
| ID | Risk | Check | Level | Status |
|---|---|---|---|---|
| AUTH-01 | Valid user cannot log in | Login returns a token | API | Automated |
| AUTH-02 | Valid user cannot log in | Login form leads to the app | UI | Automated |
| AUTH-03 | Wrong password is accepted | No token is returned | API | Automated |
| AUTH-04 | Bookings are exposed to anonymous users | Request without token gets 401 | API | Automated |
| BOOK-01 | Booking is lost or cannot be removed | Create, read, delete, then expect 404 | API | Automated |
| BOOK-02 | UI shows success but nothing is saved | Book in the UI, verify via API | UI + API | Automated |
| BOOK-03 | Cancel button does not remove the booking | Cancel in the UI, verify via API | UI + API | Automated |
| VAL-01 | Invalid quantity is accepted | Quantity 0 is rejected | API | Automated |
| VAL-02 | Bad contact data is saved | Empty fields, invalid email and phone | API + UI | Planned |
| SEAT-01 | Seat count drifts | Available seats before booking and after cancelling | API | Planned |
| SEC-01 | One user can access another user's booking | Read and delete with a second account | API | Planned |

### Approach
- **API first.** Rules are checked through the API; UI tests cover only what a user does on screen.
- **Verify behind the UI.** A success message is not enough, so UI actions are confirmed through the API.
- **Own your data.** Each booking test creates its own booking, and a fixture deletes it even if the test fails.
- **No fixed waits, no hard-coded IDs.** The event is picked at runtime based on available seats.

### Environment and limits
- Runs against the public practice site, so data and availability can change between runs.
- All tests share one account, so they run with `workers: 1`.
- UI tests run in Chromium only.

## What I learned
The first version of the UI tests assumed `data-testid` attributes that were not on the booking form, and both booking tests timed out. The page snapshot in Playwright's error context showed what was really rendered, and switching to role-based locators (`getByRole`) fixed them.

## Run it
Requires Node 18+ and an EventHub account.

```bash
npm install
npx playwright install chromium
cp .env.example .env   # add your email and password
npm test
npm run report
```

Use `npm run test:api` or `npm run test:ui` to run one layer.

## Structure
```
src/api        API client and login
src/fixtures   authenticated API client and data cleanup
src/pages      page objects
tests/api      API tests
tests/ui       UI tests
```

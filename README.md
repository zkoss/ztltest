# A project for collecting [ZK](http://www.zkoss.org/) test cases

These end-to-end tests are written with [Playwright](https://playwright.dev/). They run against `zktest`, a web
application in the [ZK repository](https://github.com/zkoss/zk).

The tests were first written in Scala, and later converted to TestCafe. Those versions are kept on their own branches:

- [ztl-scala](https://github.com/zkoss/ztltest/tree/ztl-scala): the Scala tests
- [ztl-testcafe](https://github.com/zkoss/ztltest/tree/ztl-testcafe): the TestCafe tests

## Setup

You need Node.js 20 or later. Check out this repository, then run these commands in its folder:

```bash
npm install
npx playwright install firefox webkit
```

## Starting zktest

Start `zktest` before you run the tests. It needs JDK 17.

1. Check out [zk](https://github.com/zkoss/zk) and `zkcml` (ZK's enterprise modules) into the same parent folder.
2. Run this in `zk/zktest`:

   ```bash
   ./gradlew appRun
   ```

## Running the tests

Run one test in one browser:

```bash
npx playwright test B70-ZK-2574 --project=firefox
```

Run a folder:

```bash
npx playwright test tests/test2/B70 --project=chrome
```

`--project` chooses the browser. Without it, the tests run in all of these:

| Project | Browser |
|---|---|
| `chrome` | Google Chrome, which must be installed on your machine |
| `edge` | Microsoft Edge, which must be installed on your machine |
| `firefox` | Playwright's Firefox |
| `webkit` | Playwright's WebKit, the browser engine that Safari uses |
| `ipad` | Playwright's WebKit, with an iPad's screen size and touch input |

Tests run one at a time by default. Add `--workers=4` to run four at once.

### Settings

The settings are [environment variables](https://playwright.dev/docs/test-parameterize#passing-environment-variables).
For example, on macOS or Linux, this runs a test in Firefox with the IceBlue theme:

```bash
THEME=iceblue npx playwright test B70-ZK-2574 --project=firefox
```

| Variable | What it sets | Default |
|---|---|---|
| `ZTL_URL` | The address of `zktest`, ending with a slash | `http://localhost:8080/zktest/` |
| `THEME` | The ZK theme to test, `marble` or `iceblue` | The theme set in `zktest`'s `zk.xml`, which is Marble unless you change it |
| `KNOWN_FAILURES` | Whether to run the tests listed in `known-failures.json` (see [Known failures](#known-failures)): set it to `run` to run them | They are skipped |

### Looking into a failure

When a test fails, Playwright saves a screenshot in `results/artifacts/`. To also save a
[trace](https://playwright.dev/docs/trace-viewer), which shows the page at every step of the test:

```bash
npx playwright test B70-ZK-2574 --project=firefox --trace=retain-on-failure
```

## How a test is written

Each test has its own file. This is a shortened version of `tests/test2/B70/B70-ZK-2574.spec.ts`:

```ts
import { expect, test } from "@ztl";

test("B70-ZK-2574", async ({ page }) => {
	await runZTL(); // opens test2/B70-ZK-2574.zul
	const status = page.locator("zk=$status");
	await page.locator("zk=$btn").click();
	await expect(prop(status, "innerHTML")).toBe("started");
});
```

- **Import `test` and `expect` from `@ztl`**, not from `@playwright/test`. The `@ztl` versions add the `zk=` and `zkn=`
  selectors, and apply the `THEME` and `KNOWN_FAILURES` settings.
- **`runZTL()`** opens the `zktest` page that has the same name as the test. `runZTL("<zk>…</zk>")` opens the ZUL you
  pass it instead.
- **`zk=`** finds a ZK widget: `zk=$btn` by its id, `zk=@textbox` by its type, `zk=.z-label` by its CSS class.
- **`zkn=`** finds an element inside a widget, by the name ZK gives it. For example, if `$box` is a Combobox,
  `page.locator("zk=$box").locator("zkn=real")` is its input field.

`runZTL` and the other helper functions need no import. `lib/ztl.ts` lists them, and the other files in `lib/`
describe them.

### Waiting for ZK

When these tests were written in Scala, and later in TestCafe, they called `waitResponse()` after most steps. We removed
most of those calls when we moved the tests to Playwright, because Playwright waits by itself:

- **Before an action:** an action such as `click()` [waits](https://playwright.dev/docs/actionability) until the element
  is ready, for example visible and enabled.
- **In a check:** `expect(…)` [retries](https://playwright.dev/docs/test-assertions#auto-retrying-assertions) until the
  check passes, for up to 3 seconds.

`waitResponse()` waits until ZK has finished handling the last action. A test still needs it when Playwright has nothing
to wait for. For example, a check that a value has *not* changed would pass at once, even before ZK has replied.

### Reading a value from the page

`measure`, `prop`, `attr` and `nChildren` read a value, such as an element's width. ZK may still be updating the page at
that moment, so `expect(…)` reads the value again until the check passes.

Don't write `await` inside `expect(…)`. The value would then be read only once, before the check starts, and `expect(…)`
would get a fixed value that it can't read again:

```ts
await expect(measure(box, "width")).toBe(200); // right: reads the width until it is 200
await expect(await measure(box, "width")).toBe(200); // wrong: reads the width once, maybe too early
```

## Known failures

`known-failures.json` lists the tests that can fail because of a known bug. Each entry describes one bug and names the
tests it affects:

```json
{
	"ticket": "ZK-6417",
	"failsBecause": "in Firefox and Safari, the click outside closes the Bandbox's popup and moves the focused Listbox back with it, the browser fires no blur, so the Bandbox sends no onBlur …",
	"platforms": ["firefox", "webkit", "ipad"],
	"themes": ["marble", "iceblue"],
	"tests": ["B65-ZK-1955"]
}
```

The tests are skipped only in the browsers (`platforms`) and themes that the entry lists. This one is skipped in
`firefox`, `webkit` and `ipad` with either theme, and still runs in `chrome` and `edge`.

To check whether a bug is fixed, choose its test with `--grep`. A test chosen this way runs even if it is listed here:

```bash
npx playwright test --grep 'B65-ZK-1955$' --project=firefox
```

Remove a test from `known-failures.json` only when its bug is fixed. Some of these tests don't fail every time, so a
test can pass even though its bug is still there.

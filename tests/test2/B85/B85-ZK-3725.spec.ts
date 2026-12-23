import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3725Test.scala.
test("B85-ZK-3725", async ({ page }) => {
	await runZTL();
	const log = getZKLog();
	await expect(log, { message: "error popped", timeout: 10_000 + 2_000 }).toBe(
		"T1 TaskResult for UI\nT3 TaskResult for UI\nT4 TaskResult for UI",
	);
});

import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3101558Test.scala.
test("B50-3101558", async ({ page }) => {
	await runZTL(
		`<zk>
			you shall see 5 "35px" widget in the screen ;
			<div id="div">
				<combobox width="35px" />
				<bandbox width="35px" />
				<datebox width="35px" />
				<timebox width="35px" />
				<spinner width="35px" />
			</div>
		</zk>`,
	);
	let w = firstChild(page.locator("zk=$div"));
	for (let i = 0; i < 5; i++) {
		await expect(prop(w, "offsetWidth"), `widget ${i + 1} should be as wide as its width`).toBe(35);
		w = nextSibling(w);
	}
});

import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3037626Test.scala.
test("B50-3037626", async ({ page }) => {
	await runZTL(
		`<hbox width="100%" height="100%">
			<cell id="cell1">
				<grid id="grid">
					<rows>
						<row>row</row>
					</rows>
				</grid>
			</cell>
			<splitter />
			<cell>
				<grid>
					<rows>
						<row>row</row>
					</rows>
				</grid>
			</cell>
		</hbox>`,
	);
	const cell1 = page.locator("zk=$cell1");
	const i = await measure(cell1, "width");
	await dragdropTo(page.locator("zk=@splitter"), { x: 0, y: 138 }, { x: -250, y: 138 });
	await expect.poll(async () => i - 250 - (await measure(cell1, "width"))).toBeLessThan(8);
});

import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F51/F51_ZK_264Test.scala.
test("F51-ZK-264", async ({ page }) => {
	await runZTL(
		`<vlayout>
			Click the following button, then check if six lines of Priorities will be shown as the following sequence:
			"Highest", "ZUML", "High", "Normal", "Normal", "Low"
			<button id="b" label="test"
				onClick='self.parent.appendChild(new Label("ZUML Priority"))'/>
			<zscript>
				//org.zkoss.lang.Library.setProperty("org.zkoss.zk.ui.EventListener.duplicateIgnored", "true");
				EventListener li;
				b.addEventListener("onClick", li = new EventListener() {
					public void onEvent(Event event) {
						b.parent.appendChild(new Label("Normal Priority"));
					}
				});
				b.addEventListener(-1, "onClick", new EventListener() {
					public void onEvent(Event event) {
						b.parent.appendChild(new Label("Low Priority"));
					}
				});
				b.addEventListener(1, "onClick", new EventListener() {
					public void onEvent(Event event) {
						b.parent.appendChild(new Label("High Priority"));
					}
				});
				b.addEventListener("onClick", li);
				b.addEventListener(1000, "onClick", new EventListener() {
					public void onEvent(Event event) {
						b.parent.appendChild(new Label("Highest Priority"));
					}
				});
			</zscript>
		</vlayout>`,
	);
	const checkSeq = async (before: string, after: string) => {
		const lbOne = page.locator(`zk=.z-label:contains(${before})`).first();
		let lbTwo = page.locator(`zk=.z-label:contains(${after})`).first();
		if (before === after) {
			lbTwo = page.locator(`zk=.z-label:contains(${after})`).nth(1);
		}
		await expect(lbOne, "The labels should exist.").toBeAttached();
		await expect(lbTwo, "The labels should exist.").toBeAttached();
		await expect
			.poll(async () => (await measure(lbOne, "offsetTop")) < (await measure(lbTwo, "offsetTop")), {
				message: `${before} should before ${after}`,
			})
			.toBe(true);
	};
	await page.locator("zk=$b").click();
	await checkSeq("Highest Priority", "ZUML Priority");
	await checkSeq("ZUML Priority", "High Priority");
	await checkSeq("High Priority", "Normal Priority");
	await checkSeq("Normal Priority", "Normal Priority");
	await checkSeq("Normal Priority", "Low Priority");
});

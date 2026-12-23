import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_641Test.scala.
test("B50-ZK-641", async ({ page }) => {
	await runZTL(
		`<zk>
			<borderlayout>
				<west>
					<label id="lbOne" value="Some long text on the left" />
				</west>
				<center style="color: red; font-weight: bold">
					<div>
						<div>* IE only.</div>
						<div>* The text in West and East region should not wrap.</div>
						<label id="lbTwo" value="Single line" />
					</div>
				</center>
				<east>
					<label id="lbThree" value="Some text on the right" />
				</east>
			</borderlayout>
		</zk>`,
	);
	const lbOne = page.locator("zk=$lbOne");
	const lbTwo = page.locator("zk=$lbTwo");
	const lbThree = page.locator("zk=$lbThree");

	await expectEqual(measure(lbOne, "height"), measure(lbTwo, "height"), "The three labels should be single line");
	await expectEqual(measure(lbThree, "height"), measure(lbTwo, "height"), "The three labels should be single line");
});

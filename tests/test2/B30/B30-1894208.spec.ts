import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1894208Test.scala.
test("B30-1894208", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>North region should be splittable.</n:p>
			<borderlayout height="500px">
				<north size="20%" splittable="true">
					<label value="North Panel" style="color:red;font-size:30px"/>
				</north>
				<west minsize="40" maxsize="300" size="300px" splittable="true" collapsible="true">
					<label value="West Panel" style="color:blue;font-size:30px"/>
				</west>
				<center>
					<label value="Center Panel" style="color:green;font-size:30px"/>
				</center>
				<east size="10%">
					<label value="East Panel" style="color:blue;font-size:30px"/>
				</east>
				<south size="100px" border="0">
					<label value="South Panel" style="color:red;font-size:30px"/>
				</south>
			</borderlayout>
		</zk>`,
	);
	const north = page.locator("zk=.z-north");

	// Record the height of the north zone before drag (simulation)
	const h1 = await measure(north, "height");

	await dragAndDrop(north.locator("zkn=split"), { x: 250, y: 50 }); // its splitter

	// Verify that h1 should not eq h2
	await expect(measure(north, "height")).not.toBe(h1);
});

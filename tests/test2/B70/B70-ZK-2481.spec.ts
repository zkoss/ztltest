import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2481Test.scala.
test("B70-ZK-2481", async ({ page }) => {
	await runZTL(
		`<window width="100%" height="100%" title="Testing with ZK \${desktop.webApp.version}" border="normal">
			<navbar orient="horizontal" collapsed="false">
				<nav label="Application Menu">
					<navitem label="Dashbaord"/>
					<nav label="Admin" badgeText=">>">
						<navitem label="Analysis Hierarchies Administration"/>
						<navitem label="Fab Layout Administration"/>
						<navitem label="PULSE Adminstration Client"/>
						<nav label="PULSE Documentation" badgeText=">>">
							<navitem label="PULSE Administrators Guide"/>
							<navitem label="PULSE Integerators Guide"/>
							<navitem label="PULSE Release Notes"/>
							<navitem label="PULSE Users Guide"/>
						</nav>
					</nav>
					<navitem label="Sitemap"/>
					<navitem label="Help"/>
					<navitem label="About..."/>
				</nav>
			</navbar>
			<separator height="100px"/>
			<div style="float:right">
				<label value="The same navbar with float:right"/>
				<separator/>
				<navbar orient="horizontal" collapsed="false">
					<nav label="Application Menu" >
						<navitem label="Dashbaord"/>
						<nav label="Admin" badgeText=">>">
							<navitem label="Analysis Hierarchies Administration"/>
							<navitem label="Fab Layout Administration"/>
							<navitem label="PULSE Adminstration Client"/>
							<nav label="PULSE Documentation" badgeText=">>">
								<navitem label="PULSE Administrators Guide"/>
								<navitem label="PULSE Integerators Guide"/>
								<navitem label="PULSE Release Notes"/>
								<navitem label="PULSE Users Guide"/>
							</nav>
						</nav>
						<navitem label="Sitemap"/>
						<navitem label="Help"/>
						<navitem label="About..."/>
					</nav>
				</navbar>
			</div>
		</window>`,
	);
	// IceBlue opens the menu as a wide strip that ZK-2481 right-aligns;
	// Marble's narrow list never reaches that fix here.
	test.skip((await themeName()) !== "iceblue", "ignored on themes other than IceBlue");
	await page.locator("zk=.z-navbar:last a").first().click(); // the float:right navbar's "Application Menu"
	const navitem = page.locator("zk=.z-navbar:last>ul>li>ul"); // its drop-down list
	await expect(measure(navitem, "positionLeft")).not.toBe(0);
});

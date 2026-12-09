import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_596Test.scala.
test("B50-ZK-596", async ({ page }) => {
	await runZTL(
		`<zk>
			<div height="25px">1. Click the buttons below from left to right. </div>
			<div height="25px">2. The header of tabbox should shrink or expand while</div>
			<hbox><div height="25px" width="20px"></div><div height="25px"> the toolbar expand or shrink.</div></hbox>
			<tabbox id="tb" width="1000px">
				<tabs id="tbs">
					<tab label="Tab 1" closable="true" />
					<tab label="Tab 2" closable="true"/>
					<tab label="Tab 3" closable="true" />
					<tab label="Tab 4" closable="true"/>
					<tab label="Tab 5" closable="true"/>
				</tabs>
				<toolbar id="tbar">
					<toolbarbutton id="img1" image="/img/live.gif" />
					<toolbarbutton id="img2" image="/img/defender.gif" />
					<toolbarbutton id="img3" image="/img/battery.gif" />
					<toolbarbutton id="img4" image="/img/live.gif" />
					<toolbarbutton id="img5" image="/img/defender.gif" />
					<toolbarbutton id="img9" image="/img/defender.gif" />
					<toolbarbutton id="img10" image="/img/battery.gif" />
					<toolbarbutton id="img11" image="/img/live.gif" />
					<toolbarbutton id="img12" image="/img/defender.gif" />
				</toolbar>
				<tabpanels>
					<tabpanel>This is panel 1</tabpanel>
					<tabpanel>This is panel 2	The second panel</tabpanel>
					<tabpanel>This is panel 3</tabpanel>
					<tabpanel>This is panel 4</tabpanel>
					<tabpanel>This is panel 5</tabpanel>
				</tabpanels>
			</tabbox>
			<button id="btn1" label="hide button">
				<attribute name="onClick">
					img1.setVisible(false);
					img2.setVisible(false);
				</attribute>
			</button>
			<button id="btn2" label="show button">
				<attribute name="onClick">
					img1.setVisible(true);
					img2.setVisible(true);
				</attribute>
			</button>
			<button id="btn3" label="add button">
				<attribute name="onClick">
					Toolbarbutton tb = new Toolbarbutton();
					tb.setId("img6");
					tb.setImage("/img/battery.gif");
					tb.setParent(tbar);

					tb = new Toolbarbutton();
					tb.setId("img7");
					tb.setImage("/img/live.gif");
					tb.setParent(tbar);

					tb = new Toolbarbutton();
					tb.setId("img8");
					tb.setImage("/img/defender.gif");
					tb.setParent(tbar);
				</attribute>
			</button>
			<button id="btn4" label="remove button">
				<attribute name="onClick">
					img6.setParent(null);
					img7.setParent(null);
					img8.setParent(null);
				</attribute>
			</button>
			<button id="btn5" label="shrink toolbar width">
				<attribute name="onClick">
					tbar.setWidth("200px");
				</attribute>
			</button>
			<button id="btn6" label="enlarge toolbar width">
				<attribute name="onClick">
					tbar.setWidth("400px");
				</attribute>
			</button>
		</zk>`,
	);
	const tb = page.locator("zk=$tb");
	const tbs = page.locator("zk=$tbs");
	const tbar = page.locator("zk=$tbar");
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const btn3 = page.locator("zk=$btn3");
	const btn4 = page.locator("zk=$btn4");
	const btn5 = page.locator("zk=$btn5");
	const btn6 = page.locator("zk=$btn6");
	const img1 = page.locator("zk=$img1");
	const img6 = page.locator("zk=$img6");

	// add image and wait to load them all
	await btn3.click();
	await btn4.click();

	const checkWidth = () =>
		expect
			.poll(
				async () =>
					(await measure(tbs, "outerWidth")) + (await measure(tbar, "outerWidth")) <=
					(await measure(tb, "outerWidth")),
				{ message: "the sum of tabs header width and toobar width should smaller or equal to tabs width" },
			)
			.toBe(true);

	await btn1.click();
	await expect(img1).toBeHidden(); // the click's change has arrived
	await checkWidth();
	await btn2.click();
	await expect(img1).toBeVisible(); // the click's change has arrived
	await checkWidth();
	await btn3.click();
	await waitResponse(); // its reply: a check polled meanwhile crashes Playwright's Firefox
	await expect(img6).toBeVisible();
	await checkWidth();
	await btn4.click();
	await expect(img6).toHaveCount(0); // the click's change has arrived
	await checkWidth();
	await btn5.click();
	await expect(tbar).toHaveCSS("width", "200px"); // the click's change has arrived
	await checkWidth();
	await btn6.click();
	await expect(tbar).toHaveCSS("width", "400px"); // the click's change has arrived
	await checkWidth();
});

import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_454Test.scala.
test("B50-ZK-454", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click the following buttons by 1, 2, and 3.
			<separator/>
			Then you shouldn't see any JS error.
			<tabbox id="tab">
				<tabs id="tabs"/>
				<tabpanels id="tps" />
			</tabbox>
			<grid id="grid" />
			<button id="btn1" label="1">
				<attribute name="onClick">
					tabs.appendChild(new Tab("x"));
					tabs.appendChild(new Tab("y"));
					Tabpanel tp = new Tabpanel();
					tp.appendChild(new Label("x"));
					Tabpanel tp1 = new Tabpanel();
					tp1.appendChild(new Label("xx"));
					tps.appendChild(tp);
					tps.appendChild(tp1);
				</attribute>
			</button>

			<button id="btn2" label="2">
				<attribute name="onClick">
					tabs.getChildren().clear();
					tps.getChildren().clear();
					tabs.appendChild(new Tab("x"));
					tabs.appendChild(new Tab("y"));
					Tabpanel tp = new Tabpanel();
					tp.appendChild(new Label("x"));
					Tabpanel tp1 = new Tabpanel();
					tp1.appendChild(new Label("xx"));
					tps.appendChild(tp);
					tps.appendChild(tp1);
					//tab.invalidate(); //workaround
				</attribute>
			</button>
			<button id="btn3" label="3">
				<attribute name="onClick">
					Columns cls = new Columns();
					Column c1 = new Column("x");
					Column c2 = new Column("x");
					Column c3 = new Column("x");
					Column c4 = new Column("x");
					cls.setParent(grid);
					c1.setParent(cls);
					c2.setParent(cls);
					c3.setParent(cls);
					c4.setParent(cls);
				</attribute>
			</button>

		</zk>`,
	);
	await page.locator("zk=$btn1").click();
	await expect(page.locator("zk=@tab")).toHaveCount(2); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator("zk=$btn2").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator("zk=$btn3").click();
	await expect(page.locator("zk=@column")).toHaveCount(4); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});

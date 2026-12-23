import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2688197Test.scala.
test("B36-2688197", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				Test 3 Cases:
				<ol>
					<li>In IE 7, the popup have width but no height.</li>
					<li>In all browser, the popup have height but no width.</li>
					<li>In all browser, the popup have no height and no width</li>
				</ol>
			]]></html>
			<vbox>
				<hbox>
					<button label="set width">
						<attribute name="onClick"><![CDATA[
							title.setWidth("300px");
						]]></attribute>
					</button>
					<button label="no width">
						<attribute name="onClick"><![CDATA[
							title.setWidth("");
						]]></attribute>
					</button>
					<button label="set height">
						<attribute name="onClick"><![CDATA[
							title.setHeight("100px");
						]]></attribute>
					</button>
					<button label="no height">
						<attribute name="onClick"><![CDATA[
							title.setHeight("");
						]]></attribute>
					</button>
				</hbox>
				<label value="Click me to Show Popup!" popup="title" />
			</vbox>
			<popup id="title">
				<html>Input the subject of this letter. Problem report :</html>
				<toolbarbutton label="ZK Forum" target="zkdemo"
					href="http://www.zkoss.org/forum" />
			</popup>

		</zk>`,
	);
	const noWidth = page.locator('zk=@button[label="no width"]');
	const setHeight = page.locator('zk=@button[label="set height"]');
	const noHeight = page.locator('zk=@button[label="no height"]');
	const label = page.locator("zk=@label");
	await noWidth.click();
	await setHeight.click();
	await label.click();
	const pp = page.locator("zk=$title");
	await expect(prop(pp, "style.height"), "have height").toBe("100px");
	await expect(prop(pp, "style.width"), "have no width").toBe("");
	await noWidth.click();
	await noHeight.click();
	await label.click();
	await expect(pp).toBeVisible(); // the popup has opened
	await expect(prop(pp, "style.height"), "have no height").toBe("");
	await expect(prop(pp, "style.width"), "have no width").toBe("");
});

import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3292545Test.scala.
test("B50-3292545", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w="client">
			<html><![CDATA[
				<ol>
					<li>Check all of number are the same.</li>
					<li>Except latest five elements, they will less 2px.</li>
				</ol>
			]]></html>
			<zscript><![CDATA[
				import org.zkoss.zul.*;
				void doInit(Component comp) {
					Div div = new Div();
					div.setHflex("1");
					div.appendChild(new Label("0"));
					div.setWidgetListener("onBind", "this.firstChild.setValue(jq(this).width());");
					comp.appendChild(div);
				}
			]]></zscript>
			<vlayout>
				<hlayout onCreate="doInit(self);"><combobox mold="rounded" width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><bandbox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><datebox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><spinner width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><timebox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><doublespinner  mold="rounded" width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><textbox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><decimalbox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><intbox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><doublebox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><longbox width="300px" mold="rounded"/></hlayout>
				<hlayout onCreate="doInit(self);"><combobox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><bandbox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><datebox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><spinner width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><timebox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><doublespinner  width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><textbox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><decimalbox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><intbox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><doublebox width="300px"/></hlayout>
				<hlayout onCreate="doInit(self);"><longbox width="300px"/></hlayout>
			</vlayout>
		</zk>`,
	);
	const outerWidth = (selector: string) => measure(page.locator(`zk=${selector}`), "outerWidth");
	await expect(outerWidth("@combobox:eq(0)")).toBe(300);
	await expect(outerWidth("@bandbox:eq(0)")).toBe(300);
	await expect(outerWidth("@datebox:eq(0)")).toBe(300);
	await expect(outerWidth("@spinner:eq(0)")).toBe(300);
	await expect(outerWidth("@timebox:eq(0)")).toBe(300);
	await expect(outerWidth("@doublespinner:eq(0)")).toBe(300);
	await expect(outerWidth("@textbox:eq(0)")).toBe(300);
	await expect(outerWidth("@decimalbox:eq(0)")).toBe(300);
	await expect(outerWidth("@intbox:eq(0)")).toBe(300);
	await expect(outerWidth("@doublebox:eq(0)")).toBe(300);
	await expect(outerWidth("@longbox:eq(0)")).toBe(300);
	await expect(outerWidth("@combobox:eq(1)")).toBe(300);
	await expect(outerWidth("@bandbox:eq(1)")).toBe(300);
	await expect(outerWidth("@datebox:eq(1)")).toBe(300);
	await expect(outerWidth("@spinner:eq(1)")).toBe(300);
	await expect(outerWidth("@timebox:eq(1)")).toBe(300);
	await expect(outerWidth("@doublespinner:eq(1)")).toBe(300);
	await expectEqualWithin(300, outerWidth("@textbox:eq(1)"), 2);
	await expectEqualWithin(300, outerWidth("@decimalbox:eq(1)"), 2);
	await expectEqualWithin(300, outerWidth("@intbox:eq(1)"), 2);
	await expectEqualWithin(300, outerWidth("@doublebox:eq(1)"), 2);
	await expectEqualWithin(300, outerWidth("@longbox:eq(1)"), 2);
});

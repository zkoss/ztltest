import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1701986Test.scala.
test("B30-1701986", async ({ page }) => {
	await runZTL(
		`<window title="constraints depends on two component" border="normal">
			Bug 1701986: The error msgbox should disappear when error is corrected.
			<zscript>
				<![CDATA[
					Constraint ctt = new Constraint() {
						public void validate(Component comp, Object value)
								throws WrongValueException {
							comp.setAttribute("dt", value);
							if (comp.getFellowIfAny("endDate") != null
									&& comp.getFellowIfAny("beginDate") != null) {
								Date beginValue = null;
								if (comp.getId().equals("beginDate")) {
									beginValue = (Date) value;
								} else {
									beginValue = (Date) ((Datebox) comp.getFellowIfAny("beginDate")).getAttribute("dt");
								}
								Date endValue = null;
								if (comp.getId().equals("endDate")) {
									endValue = (Date) value;
								} else {
									endValue = (Date)((Datebox) comp.getFellowIfAny("endDate")).getAttribute("dt");
								}
								if (beginValue != null && endValue != null) {
									if (endValue.before(beginValue)) {
										throw new WrongValueException(comp, "ErrorMessage");
									} else {
										long startM = beginValue.getTime();
										long endM = endValue.getTime();
										int days_plan = ((Long) ((endM - startM) / 1000 / 60 / 60 / 24))
												;
										((Label) comp.getFellowIfAny("days"))
												.setValue(new Integer(days_plan).toString());
										comp.getFellow("beginDate").clearErrorMessage();
										comp.getFellow("endDate").clearErrorMessage();
									}
								}
							}
						}
					};
				]]>
			</zscript>
			<grid width="90%">
				<rows>
					<row>
						<label id="days" />
					</row>
					<row>
						start date box:
						<datebox id="beginDate" constraint="\${ctt}"/>
					</row>
					<row>
						end date box:
						<datebox id="endDate" constraint="\${ctt}" />
					</row>
				</rows>
			</grid>
			<label id = "lb" />
			<button id="submit" label="submit">
				<attribute name="onClick">
					lb.setValue((beginDate.getValue() == null ? "" : beginDate.getValue().toString())
							+(endDate.getValue() == null ? "" : endDate.getValue().toString()) );
				</attribute>
			</button>
		</window>`,
	);
	await page.locator("zk=$beginDate").locator("zkn=btn").click(); // its drop-down button
	const pp0 = page.locator("zk=.z-datebox:eq(0)").locator("zkn=pp"); // the start date box's popup
	await expect(pp0).not.toHaveCSS("display", "none");
	await page.locator("zk=.z-calendar-weekday:eq(19)").click(); // a weekday in the start date box's calendar
	await page.locator("zk=$endDate").locator("zkn=btn").click(); // its drop-down button
	const pp1 = page.locator("zk=.z-datebox:eq(1)").locator("zkn=pp"); // the end date box's popup
	await expect(pp1).not.toHaveCSS("display", "none");
	await pp1.locator("zk=.z-calendar-weekday").nth(14).click(); // an earlier weekday in its calendar
	await page.locator("zk=$submit").click();
	await expect(page.locator("zk=.z-errorbox").first()).toBeAttached();
});

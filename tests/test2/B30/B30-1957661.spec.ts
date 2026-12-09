import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1957661Test.scala.
test("B30-1957661", async ({ page }) => {
	await runZTL(
		`<zk>
			It is correct, if you saw "MyFunction" below.
			<separator bar="true"/>
			<zscript>
				import org.zkoss.xel.Function;
				import org.zkoss.xel.util.MethodFunction;
				import org.zkoss.xel.util.SimpleMapper;

				public class MyFunction extends SimpleMapper {
					public Function resolveFunction(String prefix, String name) {
						if ("getString".equals(name)) {
							try {
								return new MethodFunction(MyFunction.class.getMethod("getString", null));
							} catch (NoSuchMethodException e) {
								e.printStackTrace();
							}
						}
						return null;
					}

					public static String getString(){
						return "MyFunction";
					}
				}
				page.addFunctionMapper(new MyFunction());
			</zscript>
			<label value="\${c:getString()}"/>
		</zk>`,
	);
	await expect(page.locator("zk=@label:last")).toHaveText("MyFunction");
});

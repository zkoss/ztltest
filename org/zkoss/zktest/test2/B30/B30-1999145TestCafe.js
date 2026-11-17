import { ClientFunction, Selector } from "testcafe";
import * as ztl from "#ztl";
fixture`ZTL TEST - B30-1999145TestCafe`
	.page`http://localhost:8080/zktest/ztl.zul`.beforeEach(async () => {
	await ClientFunction(() => {
		window["%hammerhead%"].processors.DomProcessor.processJsAttrValue =
			function (value, options) {
				return value;
			};
	})();
});
test("B30-1999145TestCafe", async (t) => {
	await ztl.initTest(t);
	await ztl.runZscript(
		t,
		`<zk>
    			You should see the width of combobox is stretch to 100% with its button. 
    			<window border="normal">
    				<combobox width="100%" >
    					<comboitem label="Simple and Rich"/>
    					<comboitem label="Cool!"/>
    					<comboitem label="Thumbs Up!"/>
    				</combobox>
    			</window>
    		</zk>`,
	);
	const combobox = Selector(
		() => jq("@combobox:eq(0)")[0],
	).addCustomDOMProperties({ width: (el) => jq(el).outerWidth() });
	const parent = combobox
		.parent()
		.addCustomDOMProperties({ width: (el) => jq(el).width() });
	await t
		.expect(combobox.width)
		.eql(
			await parent.width,
			"the combobox should stretch to the full width of its parent",
		);
});

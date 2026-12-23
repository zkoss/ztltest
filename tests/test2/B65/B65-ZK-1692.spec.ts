import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1692Test.scala.
test("B65-ZK-1692", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w="client">
			If you see "true" in the log window, it is a bug.
			<script>zk.load('zul.wnd');</script>
			<button label="Create Widget">
				<attribute w:name="onBind"><![CDATA[
					if (!this._win) {
						this._win = new zul.wnd.Window();
					}
					zk.log('isVisible: ' + this._win.isVisible(true));
					zk.log('isRealVisible: ' + this._win.isRealVisible());
				]]></attribute>
			</button>
		</zk>`,
	);
	const log = getZKLog();
	await expect(log).not.toBe(""); // the bind's log lines have arrived
	await expect(log, "you should not see 'true' in the log window").not.toContain("true");
});

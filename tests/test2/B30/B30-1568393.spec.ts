import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1568393Test.scala.
test("B30-1568393", async ({ page }) => {
	await runZTL(
		`<window title="Test" id="root">
			1. keep on clicking on the title-bar of the overlapped-window(not on the "close_button")
			<separator/>
			2. sometimes the window jumps to the upper right corner without dragging it.(If not, it is right)
			<zscript><![CDATA[
				public class ContentPanel extends Window implements EventListener{
					private Caption top;
					private Label closeLabel;

					public ContentPanel(){
						init0();
					}

					private void init0(){
						top = new Caption();
						top.setStyle("cursor:hand;");

						closeLabel = new Label();
						Label l = closeLabel;
						l.setValue("CLOSE X");
						//l.setId(ImageLoader.IMG_MINI);
						l.addEventListener("onClick", this);

						l.setStyle("cusror:position; cursor:hand;");
						top.appendChild(l);
						appendChild(top);
					}

					public boolean setVisible(boolean v){
						if(!inOverlapped())
							doOverlapped();
						return super.setVisible(v);
					}


					public void onEvent(Event arg0) {
						if(arg0.getName().equals("onClick") &&
						(arg0.getTarget() instanceof Component) ){
							super.setVisible(false);
							arg0.stopPropagation();
							//EventHandler.get().notifyObservers(this, new CloseEvent());
						}
					}
				}


				ContentPanel cp = new ContentPanel();
				cp.setId("overlapped");
				cp.setTitle("hello");
				cp.setStyle("width: 400px; max-width: 400px; height: 350px; max-height: 350px; top:25%; left: 25%; position:absolute;");
				cp.setParent(root);
				cp.doOverlapped();
			]]></zscript>
		</window>`,
	);
	const overlapped = page.locator("zk=$overlapped");
	const x = await measure(overlapped, "positionLeft");
	const y = await measure(overlapped, "positionTop");
	for (let i = 1; i < 6; i++) {
		await dragdropTo(overlapped, { x: 10 + i, y: 2 }, { x: 11 + i, y: 2 });
	}
	// after several mouse click, the root should not move it
	// position
	await expect(measure(overlapped, "positionLeft")).toBe(x);
	await expect(measure(overlapped, "positionTop")).toBe(y);
});

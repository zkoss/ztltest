// Tests import `test` and `expect` from here: import { expect, test } from "@ztl";
// The helper functions below need no import. To see what one does, open the file it comes from.
export { test } from "./fixtures";
export type { Platform, Scrollbars } from "./fixtures";
export { expect } from "./readings";

// Open a page, get its theme, resize it, read ZK's log
import { runZTL, themeName, windowResizeTo, getZKLog, closeZKLog } from "./page";

// Wait for ZK to finish
import { waitResponse } from "./waiting";

// Read values from the page and compare them
import {
	measure,
	prop,
	attr,
	css,
	nChildren,
	hasVScrollbar,
	hasHScrollbar,
	evaluateWidget,
	expectEqual,
	expectEqualWithin,
} from "./readings";

// Leave a field, move its caret, scroll, drag
import {
	blurField,
	caretToLineStart,
	caretToLineEnd,
	verScroll,
	horScroll,
	nativeFrozenScroll,
	frozenScroll,
	dragdropTo,
	dragAndDrop,
} from "./actions";

// Go to a widget's child or sibling
import { firstChild, lastChild, nextSibling, previousSibling } from "./selectors";

// Skip a test in some browsers
import { ignoreBrowsers } from "./fixtures";

// Makes the helpers global. To add one, put it in the imports above, in this list and in the declarations below.
const helpers = {
	runZTL,
	themeName,
	windowResizeTo,
	getZKLog,
	closeZKLog,

	waitResponse,

	measure,
	prop,
	attr,
	css,
	nChildren,
	hasVScrollbar,
	hasHScrollbar,
	evaluateWidget,
	expectEqual,
	expectEqualWithin,

	blurField,
	caretToLineStart,
	caretToLineEnd,
	verScroll,
	horScroll,
	nativeFrozenScroll,
	frozenScroll,
	dragdropTo,
	dragAndDrop,

	firstChild,
	lastChild,
	nextSibling,
	previousSibling,

	ignoreBrowsers,
};
Object.assign(globalThis, helpers);
declare global {
	var runZTL: typeof helpers.runZTL;
	var themeName: typeof helpers.themeName;
	var windowResizeTo: typeof helpers.windowResizeTo;
	var getZKLog: typeof helpers.getZKLog;
	var closeZKLog: typeof helpers.closeZKLog;

	var waitResponse: typeof helpers.waitResponse;

	var measure: typeof helpers.measure;
	var prop: typeof helpers.prop;
	var attr: typeof helpers.attr;
	var css: typeof helpers.css;
	var nChildren: typeof helpers.nChildren;
	var hasVScrollbar: typeof helpers.hasVScrollbar;
	var hasHScrollbar: typeof helpers.hasHScrollbar;
	var evaluateWidget: typeof helpers.evaluateWidget;
	var expectEqual: typeof helpers.expectEqual;
	var expectEqualWithin: typeof helpers.expectEqualWithin;

	var blurField: typeof helpers.blurField;
	var caretToLineStart: typeof helpers.caretToLineStart;
	var caretToLineEnd: typeof helpers.caretToLineEnd;
	var verScroll: typeof helpers.verScroll;
	var horScroll: typeof helpers.horScroll;
	var nativeFrozenScroll: typeof helpers.nativeFrozenScroll;
	var frozenScroll: typeof helpers.frozenScroll;
	var dragdropTo: typeof helpers.dragdropTo;
	var dragAndDrop: typeof helpers.dragAndDrop;

	var firstChild: typeof helpers.firstChild;
	var lastChild: typeof helpers.lastChild;
	var nextSibling: typeof helpers.nextSibling;
	var previousSibling: typeof helpers.previousSibling;

	var ignoreBrowsers: typeof helpers.ignoreBrowsers;
}

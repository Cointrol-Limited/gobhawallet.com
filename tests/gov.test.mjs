// Links in the Gov's answers open a new tab with the Gov closed (public/agents/gov.js).
import assert from "node:assert/strict";
import test from "node:test";
import { Gov } from "../public/agents/gov.js";

const SITE = "https://www.gobhawallet.com";
const closed = (href) => Gov.closedHref(href, SITE);

test("a link to this site asks for the Gov to stay closed", () => {
  assert.equal(closed(`${SITE}/pricing/`), `${SITE}/pricing/?gov=closed`);
});
test("the mark keeps the query and the section, and is added once", () => {
  const once = closed(`${SITE}/help/?a=1#refunds`);
  assert.equal(once, `${SITE}/help/?a=1&gov=closed#refunds`);
  assert.equal(closed(once), once);
});
test("other sites' links, links that ask for the Gov, and non-addresses are left alone", () => {
  for (const href of ["https://cointrol.co/terms-and-conditions", `${SITE}/?ask&q=Hello`, "mailto:info@cointrol.co.uk", ""]) assert.equal(closed(href), href);
});

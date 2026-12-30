const cases5 = [
  {
    title: "New hire · Signed in",
    source: "BambooHR",
    message: "Dana starts next week. This is an automated onboarding notice with no IT request.",
    check: "Dana’s account is active, and a successful sign-in with a passkey is recorded.",
    note: "No follow-up needed. HR is recorded as the reporter.",
    flag: "",
    owner: "Agent",
    status: "Done",
    category: "People: Onboarding & Offboarding",
    platform: "Google Admin Console",
    decision: "Close the notice",
    reason:
      "The active account matches the hire’s last name. The recheck passed and HR asked for no further work.",
  },
  {
    title: "Locked shared login",
    source: "Staff email",
    message: "A staff member is locked out of a shared Salesforce login. The message included a password.",
    check: "The Google account is active. The lockout is in Salesforce.",
    note: "Rotate the password first, then review the lockout and whether a named login is more appropriate.",
    flag: "Exposed credential",
    owner: "Tier 2",
    status: "Assigned",
    category: "Access & Credentials",
    platform: "Salesforce",
    decision: "Flag the exposed password",
    reason: "A shared Salesforce password appeared in the ticket. It should not be copied into the handoff.",
  },
  {
    title: "Vendor DNS request",
    source: "Forwarded email",
    message: "A newsletter vendor asks for DKIM, SPF and MX records for a sending subdomain.",
    check: "A wildcard makes a lookup appear successful. The requested records are not present.",
    note: "Review the proposed subdomain records without changing root SPF, then confirm with the vendor. Elevate to Tier 2 if needed.",
    flag: "",
    owner: "Tier 1",
    status: "Assigned",
    category: "Email & DNS",
    platform: "Cloudflare DNS",
    decision: "Route for DNS review",
    reason: "A wildcard response is not evidence that the vendor’s records are configured.",
  },
  {
    title: "Mail merge upgrade",
    source: "Staff email",
    message: "Tomas wants to send personalized thank-you emails through Gmail.",
    check: "The current Workspace edition does not include native mail merge.",
    note: "Offer an alternative. Refer a paid upgrade for budget approval if native mail merge is required.",
    flag: "Decision needed",
    owner: "Tier 2",
    status: "Assigned",
    category: "Google Workspace",
    platform: "Google Admin Console",
    decision: "Escalate the cost decision",
    reason: "The license does not cover this feature. Purchases need a person’s approval, so it goes to Tier 2.",
  },
  {
    title: "Suspicious chat links",
    source: "Staff report",
    message: "Someone posted suspicious file links in a team chat.",
    check: "The space and sender still need confirmation. An internal account may be compromised.",
    note: "Identify the space and sender, escalate for account review, then address the messages.",
    flag: "Possible compromise",
    owner: "Tier 1",
    status: "Assigned",
    category: "Google Workspace",
    platform: "Google Chat, Google Admin Console",
    decision: "Escalate for incident review",
    reason: "The links could indicate an account compromise. Message cleanup alone would not resolve it.",
  },
  {
    title: "New hire · Name mismatch",
    source: "BambooHR",
    message: "Theo starts Monday. This is an automated onboarding notice with no IT request.",
    check: "The search found an active account, but its last name does not match the notice.",
    note: "Confirm with HR which account belongs to Theo before closing the notice.",
    flag: "Close refused",
    owner: "Tier 1",
    status: "Assigned",
    category: "People: Onboarding & Offboarding",
    platform: "Google Admin Console",
    decision: "Refuse to close",
    reason: "The second check could not prove this is the right account, so a person needs to look.",
  },
  {
    title: "Urgent redirect",
    source: "Event request",
    message: "The gala team needs a short link to point to the donation page before an email goes out.",
    check: "The link already returns a permanent redirect to the correct destination.",
    note: "Confirm the link with the event lead before the email goes out.",
    flag: "",
    owner: "Tier 2",
    status: "Assigned",
    category: "Website & Ads",
    platform: "Webflow",
    decision: "Confirm before closing",
    reason:
      "The redirect already works. A person still needs to verify that the event lead sees the right page.",
  },
  {
    title: "Intranet lockout",
    source: "Staff email",
    message: "Ruth cannot get into the intranet and says an earlier message went unanswered.",
    check: "Her Google account is active with two-step verification. No earlier ticket was found.",
    note: "Wait for the error details before changing any credentials. Elevate to Tier 2 if needed.",
    flag: "",
    owner: "Tier 1",
    status: "Waiting for customer",
    category: "Intranet",
    platform: "Intranet",
    decision: "Ask for the exact error",
    reason: "The account checks passed. A screenshot has been requested to narrow down the intranet problem.",
  },
  {
    title: "New hire · Starts soon",
    source: "BambooHR",
    message: "Lena joins the team in two weeks. This is an automated onboarding notice with no IT request.",
    check: "Lena’s account exists and is active. She has not signed in, and her start date is still ahead.",
    note: "No IT action needed. HR handles the first sign-in and is recorded as the reporter.",
    flag: "",
    owner: "Agent",
    status: "Done",
    category: "People: Onboarding & Offboarding",
    platform: "Google Admin Console",
    decision: "Close the notice",
    reason: "No sign-in is expected before the start date. The second check confirmed the account.",
  },
  {
    title: "Missing record links",
    source: "Staff email",
    message: "“Please merge these two church records.” The attachment is missing.",
    check: "Neither the description nor the comments identify the records.",
    note: "Wait for the two links, then verify the records and preserve the one with gift history.",
    flag: "",
    owner: "Tier 2",
    status: "Waiting for customer",
    category: "Donations & Giving",
    platform: "Salesforce",
    decision: "Request both records",
    reason:
      "A merge could affect the wrong records. The example shows the ticket after the request for both links was sent.",
  },
  {
    title: "Scheduled departure",
    source: "HR form",
    message: "Priya’s last day is February 12, but her Google access runs through February 28.",
    check: "The account is active with no administrator roles. The departure request specifies forwarding.",
    note: "Use the departure checklist on February 28. Ask Tier 2 to remove Salesforce access.",
    flag: "",
    owner: "Tier 1",
    status: "Assigned",
    category: "People: Onboarding & Offboarding",
    platform: "Google Admin Console",
    decision: "Schedule the handoff",
    reason: "Access must stay active beyond the last workday. Suspending it today would be premature.",
  },
  {
    title: "Duplicate reply",
    source: "Reply-all",
    message:
      "A finance colleague replied to everyone to confirm a campaign field was fixed. A second ticket opened.",
    check: "The original gift record ticket is still open. Its owner and category are known.",
    note: "Add the update to the original and close the duplicate after review.",
    flag: "",
    owner: "Tier 2",
    status: "Assigned",
    category: "Donations & Giving",
    platform: "Salesforce",
    decision: "Keep the original team",
    reason: "The reply belongs to an open ticket. The agent can identify a duplicate but cannot close it.",
  },
  {
    title: "New hire · No sign-in",
    source: "BambooHR",
    message: "Omar’s start date has passed. The expected username returns no match.",
    check: "An alias search finds the account. No sign-in or two-step enrollment is recorded.",
    note: "Check with HR or the supervisor that Omar received his sign-in details.",
    flag: "",
    owner: "Tier 1",
    status: "Assigned",
    category: "People: Onboarding & Offboarding",
    platform: "Google Admin Console",
    decision: "Keep onboarding open",
    reason:
      "The start date has passed, but the account shows no sign-in. An unused account is not proof of a lockout.",
  },
  {
    title: "Notification loop",
    source: "Jira email",
    message: "A “Ticket Assigned” notification about a shared drive created another ticket.",
    check: "The sender and thread match a Jira notification. There is no new request.",
    note: "Confirm there is no new request and close the duplicate.",
    flag: "Mail loop",
    owner: "Tier 1",
    status: "Assigned",
    category: "Other",
    platform: "Jira Service Management",
    decision: "Flag a notification loop",
    reason: "A system email, not a new request, opened this ticket. The original owner should review it.",
  },
  {
    title: "Press inquiry",
    source: "Forwarded email",
    message: "“Is this phishing?” A journalist asks for a comment on a ministry rating.",
    check: "The message asks for comment and contains no links or credential requests.",
    note: "Explain the assessment and direct the requester to communications and leadership.",
    flag: "",
    owner: "Tier 1",
    status: "Assigned",
    category: "Other",
    platform: "Reply to requester",
    decision: "Refer to communications",
    reason:
      "This looks like a media inquiry, not phishing. No IT system clearly owns it, so it starts at Tier 1.",
  },
];
const signedIn = cases5.findIndex((c) => c.title === "New hire · Signed in"),
  noSignIn = cases5.findIndex((c) => c.title === "New hire · No sign-in");
const list = $("#issue"),
  stats = ["Agent", "Tier 1", "Tier 2"];
let mode = 0,
  filterBy = "";
function route(i) {
  mode = i;
  const c = cases5[i];
  list.value = String(i);
  $(".chooser").style.setProperty("--done", (list.selectedIndex + 1) / list.length);
  const fields6 = {
    from5: c.source,
    caseNum: "Case " + String(i + 1).padStart(2, "0") + " / " + cases5.length,
    message: c.message,
    found: c.check,
    decision6: c.decision,
    reason6: c.reason,
    status6: c.status,
    team6: c.owner,
    cat5: c.category,
    platform5: c.platform,
    why: c.note,
    followTitle:
      c.status === "Done" ? "Closure note" : c.status === "Assigned" ? "Handoff note" : "Pending reply",
    flag5: c.flag,
  };
  for (const [field, value] of Object.entries(fields6)) document.getElementById(field).textContent = value;
  $("#flag5").hidden = !c.flag;
  $(".routeMap").dataset.active = c.owner;
  $("#status6").dataset.status = c.status;
  all(".lanes li").forEach((el) => {
    if (el.dataset.lane === c.owner) el.setAttribute("aria-current", "true");
    else el.removeAttribute("aria-current");
  });
  $("#compare").textContent =
    i === signedIn ? "Compare: no sign-in →" : i === noSignIn ? "Compare: signed in →" : "Compare new hires →";
  const panel = $("#desk5");
  panel.classList.remove("playing");
  void panel.offsetWidth;
  panel.classList.add("playing");
}
function filterCases(value, index) {
  filterBy = value;
  const options = [];
  cases5.forEach((c, i) => {
    if (!value || c.owner === value) options.push(new Option(c.title, String(i)));
  });
  list.replaceChildren(...options);
  choose("#counts button", stats.indexOf(value));
  $("#clearFilter").hidden = !value;
  $("#prevCase").disabled = $("#nextCase").disabled = options.length < 2;
  route(index ?? Number(options[0].value));
}
$("#totalCases").textContent = cases5.length;
stats.forEach((status, i) => {
  const btn = document.createElement("button");
  const b = document.createElement("b");
  b.textContent = cases5.filter((c) => c.owner === status).length;
  btn.append(b, i === 0 ? "Solved" : status);
  btn.setAttribute("aria-label", b.textContent + (i === 0 ? " solved by agent" : " routed to " + status));
  btn.onclick = () => filterCases(filterBy === status ? "" : status);
  $("#counts").append(btn);
});
function cycleTicket(d) {
  route(+list.options[(list.selectedIndex + d + list.length) % list.length].value);
}
$("#prevCase").onclick = () => cycleTicket(-1);
$("#nextCase").onclick = () => cycleTicket(1);
list.onchange = () => route(+list.value);
$(".repeat").onclick = () => route(mode);
$("#clearFilter").onclick = () => filterCases("", mode);
$("#compare").onclick = () => {
  filterCases("", mode === signedIn ? noSignIn : signedIn);
  if (innerWidth <= 800) $("#desk5").scrollIntoView({ block: "nearest" });
};
filterCases("");

// The public component receives no private credentials, cases or file access.
const module = fetch(new URL("./settle.wasm", import.meta.url), {
  credentials: "omit",
})
  .then((r) => {
    if (!r.ok) throw Error();
    return r.arrayBuffer();
  })
  .then((bytes) => WebAssembly.instantiate(bytes, {}))
  .then((x) => x.instance.exports)
  .catch(() => null);
const dollars = (n) =>
  (n < 0 ? "−" : "") + "$" + (Math.abs(n) / 100).toFixed(2);
const signed = (n) => (n > 0 ? "+" : "") + dollars(n);
const parse = (v) => {
  if (!/^[0-9]{1,4}(?:\.[0-9]{1,2})?$/.test(v)) return -1;
  const [a, b = ""] = v.split(".");
  return Number(a) * 100 + Number(b.padEnd(2, "0"));
};
const ids = ["P001", "P002", "P003"];
const scenarios = {
  swap: ["15.00", "12.50", "5.00"],
  missing: ["12.50", "15.00", ""],
  small: ["12.50", "14.99", "5.00"],
};
class RiftSettlement extends HTMLElement {
  async connectedCallback() {
    if (this.ready) return;
    this.ready = true;
    const compact = this.hasAttribute("compact");
    const core = await module;
    if (!core) {
      this.textContent =
        "The example needs WebAssembly. Refresh to load the local comparison.";
      return;
    }
    const rows = ids.map((id, i) => ({ id, expected: core.expected(i) }));
    const total = rows.reduce((n, r) => n + r.expected, 0);
    this.innerHTML = `<div class="rs-shell"><div class="rs-head"><div><svg width="26" height="24" viewBox="0 0 44 40" aria-hidden="true"><path fill="#1553dc" d="M0 35 18.7 3H29L10.3 35Z"/><path fill="#3176fe" d="M15 35 30.7 8l5.1 9L25.4 35Z"/><path fill="#1746ae" d="m30 35 8.1-13.9L44 35Z"/></svg> Rift Desk</div><span>Sample data</span></div>
 <div class="rs-main">
 <div class="rs-title"><strong>Settlement review</strong><span class="rs-status"></span></div>
 ${compact ? "" : '<div class="rs-tools"><label>Example <select aria-label="Example settlement"><option value="swap">Swapped payments</option><option value="missing">Missing payment</option><option value="small">One cent short</option></select></label><button data-act="reset">Reset</button></div>'}
 <table aria-label="Sample settlement in US dollars"><thead><tr><th scope="col">Payment</th><th scope="col">Expected</th><th scope="col">Received</th><th scope="col">Difference</th></tr></thead>
 <tbody>${rows.map(({ id, expected }, i) => `<tr><th scope="row"><button data-id="${i}" aria-label="Inspect ${id}">${id}</button></th><td>${dollars(expected)}</td><td>${compact ? "<span></span>" : `<input type="text" inputmode="decimal" maxlength="7" autocomplete="off" placeholder="Missing" aria-label="${id} received in USD">`}</td><td></td></tr>`).join("")}</tbody>
 <tfoot><tr><th scope="row">Total</th><td>${dollars(total)}</td><td></td><td></td></tr></tfoot></table>
 <div aria-live="polite" class="rs-info"><b></b><p></p></div>
 <div class="rs-actions">${compact ? '<button data-act="next">Next payment →</button><a href="#how-it-works">Edit amounts ↗</a>' : '<button data-act="fix">Load corrected export</button><button data-act="audit">Save evidence ↓</button>'}</div>
 </div></div>`;
    const find = (s) => this.querySelector(s);
    const body = [...this.querySelectorAll("tbody tr")];
    let selected = 0,
      scenario = "swap",
      signedOff = false,
      inputs,
      report,
      revision = 0,
      events = [];
    const render = () => {
      const received = inputs.map(parse);
      const bad = inputs.some((v, i) => v !== "" && received[i] === -1);
      const valid = received.every((n) => n >= 0);
      const mask = core.exceptions(...received),
        swap = core.swap(...received);
      const count = rows.filter((_, i) => mask & (1 << i)).length;
      const sum = received.reduce((s, c) => s + Math.max(c, 0), 0);
      const net = sum - total;
      const details = rows.map((row, i) => {
        const tr = body[i],
          n = received[i],
          delta = core.difference(i, n);
        tr.toggleAttribute("data-current", selected === i);
        tr.querySelector("button").setAttribute(
          "aria-pressed",
          String(selected === i),
        );
        if (compact) tr.cells[2].textContent = dollars(n);
        else
          tr.querySelector("input").setAttribute(
            "aria-invalid",
            String(n < 0 && inputs[i] !== ""),
          );
        tr.cells[3].textContent =
          n < 0
            ? inputs[i]
              ? "Invalid"
              : "Missing"
            : delta
              ? signed(delta)
              : "—";
        tr.cells[3].toggleAttribute("data-issue", !!(mask & (1 << i)));
        return {
          id: row.id,
          expectedMinor: row.expected,
          receivedMinor: n < 0 ? null : n,
          differenceMinor: n < 0 ? null : delta,
        };
      });
      const foot = find("tfoot tr");
      foot.cells[2].textContent = bad ? "—" : dollars(sum);
      foot.cells[3].textContent = bad ? "—" : signed(net);
      const status = find(".rs-status");
      status.textContent = bad
        ? "Check input"
        : count
          ? count + " to review"
          : signedOff
            ? "Demo signed"
            : "Ready to review";
      status.toggleAttribute("data-clear", !count);
      const row = details[selected],
        id = row.id;
      find(".rs-info b").textContent = bad
        ? "Check the received amount"
        : !count
          ? signedOff
            ? "Sample close recorded"
            : "All three payments agree"
          : swap
            ? "Possible swap · " +
              ids.filter((_, i) => swap & (1 << i)).join(" and ")
            : !valid
              ? "Missing payment"
              : net === 0
                ? "The differences cancel out"
                : "Payment totals differ";
      find(".rs-info p").textContent = bad
        ? "Use 0 to 9999.99 with at most two decimal places. Leave blank for a missing payment."
        : !count
          ? signedOff
            ? "Changing a received amount reopens this sample."
            : "Review the corrected export before signing the sample."
          : id +
            (row.receivedMinor === null
              ? " has no posting. Request the missing reference."
              : row.differenceMinor === 0
                ? " matches exactly. Inspect the other payments."
                : " is " +
                  dollars(Math.abs(row.differenceMinor)) +
                  (row.differenceMinor > 0 ? " over. " : " short. ") +
                  (swap
                    ? "Check both references before approval."
                    : "Check the posting against its source."));
      if (!compact) {
        const fix = find("[data-act=fix]");
        fix.textContent = count
          ? "Load corrected export"
          : signedOff
            ? "Sample signed"
            : "Sign sample close";
        fix.disabled = signedOff || bad;
        find("[data-act=audit]").disabled = bad;
      }
      report = {
        sample: true,
        currency: "USD",
        scenario,
        revision,
        rows: details,
        receivedMinor: sum,
        expectedMinor: total,
        missing: !valid,
        exceptions: count,
        possibleSwap: !!swap,
        signedOff,
        events,
      };
    };
    const load = (corrected = false) => {
      inputs = corrected
        ? rows.map((x) => (x.expected / 100).toFixed(2))
        : [...scenarios[scenario]];
      selected = scenario === "swap" ? 0 : scenario === "missing" ? 2 : 1;
      signedOff = false;
      revision++;
      if (!compact)
        body.forEach((r, i) => (r.querySelector("input").value = inputs[i]));
      render();
    };
    this.addEventListener("input", (e) => {
      if (e.target.tagName !== "INPUT") return;
      const i = body.indexOf(e.target.closest("tr"));
      if (signedOff) events.push({ action: "reopened", revision });
      signedOff = false;
      selected = i;
      inputs[i] = e.target.value;
      revision++;
      render();
    });
    this.addEventListener("change", (e) => {
      if (e.target.tagName === "SELECT") {
        scenario = e.target.value;
        events = [];
        load();
      }
    });
    this.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.id) {
        selected = Number(b.dataset.id);
        render();
        return;
      }
      switch (b.dataset.act) {
        case "next":
          selected = (selected + 1) % 3;
          render();
          break;
        case "reset":
          events = [];
          load();
          break;
        case "fix":
          if (report.exceptions) {
            events.push({ action: "replaced", revision, rows: report.rows });
            load(true);
          } else if (!signedOff) {
            signedOff = true;
            events.push({
              action: "sample sign-off",
              revision,
              rows: report.rows,
            });
            render();
          }
          break;
        case "audit": {
          const a = document.createElement("a");
          a.download = "rift-sample-evidence.json";
          a.href = URL.createObjectURL(
            new Blob([JSON.stringify(report, null, 2)], {
              type: "application/json",
            }),
          );
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }
      }
    });
    load();
  }
}
if (!customElements.get("rift-settlement"))
  customElements.define("rift-settlement", RiftSettlement);

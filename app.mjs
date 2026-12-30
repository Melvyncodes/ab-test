import { compare, groupSize } from "./experiment.mjs";

const byId = id => document.getElementById(id);
function render() {
  const a = byId("a").valueAsNumber;
  const b = byId("b").valueAsNumber;
  const report = compare(a, b);
  byId("read-a").value = a + " / " + groupSize;
  byId("read-b").value = b + " / " + groupSize;
  byId("rates").textContent = "B: " + b * 100 / groupSize + "% booked. A: " + a * 100 / groupSize + "% booked.";
  byId("gap").textContent = (report.gap > 0 ? "+" : "") + report.gap + " percentage points";
  byId("evidence").textContent = report.tailWays.toLocaleString("en") + " of " + report.allWays.toLocaleString("en") +
    " equally likely arrangements give a split this unlikely or less likely. Two-sided p = " + report.p.toPrecision(4) + ".";
  const rows = report.splits.map(split => {
    const row = document.createElement("tr");
    const counted = split.ways <= report.observed.ways;
    if (split === report.observed) row.classList.add("observed");
    for (const value of [split.a, split.b, split.ways, split === report.observed ? "Yes · observed" : counted ? "Yes" : "No"]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }
    return row;
  });
  byId("splits").replaceChildren(...rows);
}
for (const id of ["a", "b"]) byId(id).addEventListener("input", render);
render();

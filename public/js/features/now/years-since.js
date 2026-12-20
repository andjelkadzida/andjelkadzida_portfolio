/** Fills every `data-years-since="2020"` element with the years elapsed, so the number never goes stale. */
export function yearsSince(startYear, date = new Date()) {
  return Math.max(0, date.getFullYear() - Number(startYear));
}

export function renderYearsSince(root = document, date = new Date()) {
  root.querySelectorAll('[data-years-since]').forEach((element) => {
    element.textContent = String(yearsSince(element.dataset.yearsSince, date));
  });
}

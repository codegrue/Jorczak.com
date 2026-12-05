const fs = require("fs");

const INDEX_PATH = "index.html";
const TARGET_REGEX = /const BUILD_UPDATED_DATE = "[^"]*";/;

function formatToday() {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  }).format(new Date());
}

function stampIndex(dateString) {
  const source = fs.readFileSync(INDEX_PATH, "utf8");
  const replacement = `const BUILD_UPDATED_DATE = "${dateString}";`;

  if (!TARGET_REGEX.test(source)) {
    throw new Error("BUILD_UPDATED_DATE constant not found in index.html");
  }

  const updated = source.replace(TARGET_REGEX, replacement);
  fs.writeFileSync(INDEX_PATH, updated, "utf8");
}

const formatted = formatToday();
stampIndex(formatted);
console.log(`Stamped build date: ${formatted}`);

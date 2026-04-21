const fs = require("fs");
const path = require("path");

const targetPath = path.join(
  __dirname,
  "..",
  "node_modules",
  "buffer-equal-constant-time",
  "index.js"
);

if (!fs.existsSync(targetPath)) {
  process.exit(0);
}

const original = fs.readFileSync(targetPath, "utf8");

if (original.includes("SlowBuffer && SlowBuffer.prototype")) {
  process.exit(0);
}

const patched = original
  .replace(
    "  Buffer.prototype.equal = SlowBuffer.prototype.equal = function equal(that) {",
    "  Buffer.prototype.equal = function equal(that) {"
  )
  .replace(
    "    return bufferEq(this, that);\n  };\n};",
    "    return bufferEq(this, that);\n  };\n\n  if (SlowBuffer && SlowBuffer.prototype) {\n    SlowBuffer.prototype.equal = function equal(that) {\n      return bufferEq(this, that);\n    };\n  }\n};"
  )
  .replace(
    "var origSlowBufEqual = SlowBuffer.prototype.equal;",
    "var origSlowBufEqual = SlowBuffer && SlowBuffer.prototype ? SlowBuffer.prototype.equal : undefined;"
  )
  .replace(
    "  SlowBuffer.prototype.equal = origSlowBufEqual;",
    "  if (SlowBuffer && SlowBuffer.prototype) {\n    SlowBuffer.prototype.equal = origSlowBufEqual;\n  }"
  );

fs.writeFileSync(targetPath, patched);
console.log("Patched buffer-equal-constant-time for modern Node.js");

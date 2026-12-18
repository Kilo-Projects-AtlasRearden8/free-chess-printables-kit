import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), "utf8");
}

function exists(p) {
  try {
    statSync(join(ROOT, p));
    return true;
  } catch {
    return false;
  }
}

function wordCount(text) {
  return text.split(/\s+/).filter((t) => t.length > 0).length;
}

describe("chess printables kit", () => {
  describe("required files", () => {
    const required = [
      "idea.md",
      "README.md",
      "LICENSE",
      "STATUS.md",
      "docs/openings-guide.md",
      "docs/tactics-guide.md",
      "docs/rating-tracker-guide.md",
      "print/openings.html",
      "print/tactics.html",
      "print/gamelog.html",
      "print/rating.html",
      "test/kit.test.js",
    ];
    for (const file of required) {
      it(`exists: ${file}`, () => {
        assert.ok(exists(file), `missing required file: ${file}`);
      });
    }
  });

  describe("idea.md verdict", () => {
    it("contains VERDICT: BUILD", () => {
      const text = read("idea.md");
      assert.ok(/VERDICT: BUILD/.test(text), "idea.md must contain VERDICT: BUILD");
    });
    it("has all labeled idea lines", () => {
      const text = read("idea.md");
      for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"]) {
        assert.ok(text.includes(label), `idea.md missing label: ${label}`);
      }
    });
  });

  describe("LICENSE", () => {
    it("has the exact Asdale Dynamics copyright line", () => {
      const text = read("LICENSE");
      assert.ok(
        text.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
        "LICENSE missing exact copyright line",
      );
    });
    it("is the MIT license", () => {
      const text = read("LICENSE");
      assert.ok(/MIT License/.test(text) || /Permission is hereby granted/.test(text), "LICENSE should be MIT");
    });
  });

  describe("README", () => {
    it("has a Usage section with copy-paste commands", () => {
      const text = read("README.md");
      assert.ok(/#?\s*Usage/i.test(text), "README missing Usage section");
      assert.ok(
        /print\/|open|\.html|node --test|npm test/i.test(text),
        "README Usage section needs copy-paste commands",
      );
    });
    it("credits Asdale Dynamics, LLC", () => {
      const text = read("README.md");
      assert.ok(/Asdale Dynamics, LLC/.test(text), "README missing Asdale Dynamics credit");
    });
  });

  describe("docs word counts", () => {
    for (const doc of ["docs/openings-guide.md", "docs/tactics-guide.md", "docs/rating-tracker-guide.md"]) {
      it(`${doc} has 3000+ words`, () => {
        const count = wordCount(read(doc));
        assert.ok(count >= 3000, `${doc} has ${count} words, needs 3000+`);
      });
    }
  });

  describe("HTML printables", () => {
    for (const html of ["print/openings.html", "print/tactics.html", "print/gamelog.html", "print/rating.html"]) {
      it(`${html} has title, credit, and local doc link`, () => {
        const text = read(html);
        assert.ok(/<title>[\s\S]*<\/title>/.test(text), `${html} missing <title>`);
        assert.ok(/Asdale Dynamics, LLC/.test(text), `${html} missing Asdale Dynamics credit`);
        assert.ok(/docs\//.test(text), `${html} missing local link to docs/`);
      });
      it(`${html} contains print CSS`, () => {
        const text = read(html);
        assert.ok(/@media print/.test(text), `${html} missing @media print`);
      });
      it(`${html} has no TODO/stub/placeholder`, () => {
        const text = read(html);
        assert.ok(!/TODO|STUB|placeholder|lorem ipsum/gi.test(text), `${html} contains placeholder content`);
      });
    }
    it("HTML local links resolve to existing docs files", () => {
      for (const html of ["print/openings.html", "print/tactics.html", "print/gamelog.html", "print/rating.html"]) {
        const text = read(html);
        const links = text.match(/docs\/[a-z0-9-]+\.md/g) || [];
        for (const link of links) {
          assert.ok(exists(link), `${html} links to missing file: ${link}`);
        }
      }
    });

    it("HTML cross-links between sheets resolve to existing files", () => {
      const sheets = ["print/openings.html", "print/tactics.html", "print/gamelog.html", "print/rating.html"];
      for (const html of sheets) {
        const text = read(html);
        const links = text.match(/print\/[a-z0-9-]+\.html/g) || [];
        for (const link of links) {
          assert.ok(exists(link), `${html} links to missing sheet: ${link}`);
        }
      }
    });
  });

  describe("no placeholder content anywhere", () => {
    const files = readdirSync(ROOT).flatMap((f) => {
      try {
        return statSync(join(ROOT, f)).isFile() ? [f] : [];
      } catch { return []; }
    });
    for (const dir of ["docs", "print", "test"]) {
      for (const f of readdirSync(join(ROOT, dir))) {
        files.push(join(dir, f));
      }
    }
    for (const file of files) {
      if (file === "test/kit.test.js") continue;
      if (!/\.(md|html|js|txt|json)$/.test(file)) continue;
      it(`${file} has no TODO/stub/placeholder`, () => {
        const text = read(file);
        assert.ok(
          !/TODO|STUB|placeholder|lorem ipsum|FIXME|XXX/gi.test(text),
          `${file} contains placeholder content`,
        );
      });
    }
  });

  describe("package test script", () => {
    it("package.json has a test script running node --test", () => {
      const text = read("package.json");
      assert.ok(/"test":\s*"node --test"/i.test(text), "package.json missing test script");
    });
  });
});

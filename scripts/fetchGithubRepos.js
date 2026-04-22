/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const username = process.env.GITHUB_USERNAME;
const token = process.env.GITHUB_TOKEN;

if (!username) {
  console.error("Set GITHUB_USERNAME before running this script.");
  process.exit(1);
}

async function fetchRepos() {
  const repos = [];
  let page = 1;

  while (true) {
    const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&page=${page}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
    }

    const batch = await response.json();
    if (!batch.length) break;
    repos.push(...batch);
    page += 1;
  }

  return repos;
}

function inferCategory(repo) {
  const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
  if (text.includes("chem") || text.includes("molecule")) return "Chemistry";
  if (text.includes("bio") || text.includes("genome") || text.includes("cell")) return "Biology";
  if (text.includes("nuclear") || text.includes("quantum") || text.includes("reactor")) return "Nuclear Science";
  if (text.includes("design") || text.includes("art") || text.includes("visual")) return "Art / Design";
  if (text.includes("research") || text.includes("paper")) return "Research";
  return "Coding";
}

function inferTimeline(repo) {
  const createdYear = new Date(repo.created_at).getFullYear();
  if (createdYear <= 2021) return "PAST";
  if (createdYear <= 2024) return "PRESENT";
  return "FUTURE";
}

function serializeProjects(repos) {
  const items = repos.map((repo, index) => ({
    id: `github-${repo.id}`,
    title: repo.name,
    description: repo.description || "Imported from GitHub. Add a sharper Arcoistry description after generation.",
    category: inferCategory(repo),
    timeline: inferTimeline(repo),
    tags: [repo.language || "Code", ...(repo.topics || []).slice(0, 3)].filter(Boolean),
    githubUrl: repo.html_url,
    liveUrl: repo.homepage || repo.html_url,
    gadgetName: `Pocket Sync ${String(index + 1).padStart(2, "0")}`,
    doraemonQuote: "Add a custom Doraemon-inspired quote for this project.",
  }));

  return `import type { ProjectItem } from "@/types/project";\n\nexport const projects: ProjectItem[] = ${JSON.stringify(items, null, 2)};\n`;
}

async function main() {
  const repos = await fetchRepos();
  const filePath = path.join(process.cwd(), "src", "data", "projects.ts");
  const fileContents = serializeProjects(repos);
  fs.writeFileSync(filePath, fileContents, "utf8");
  console.log(`Imported ${repos.length} repositories into ${filePath}`);
  console.log("Next step: edit doraemonQuote values and any category/timeline mismatches by hand.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

import { RepoContext, RepoDetails, FileNode, CommitInfo, GitHubRepoBasic } from '../types';

const BASE_URL = 'https://api.github.com';

// Helper to parse URL like "https://github.com/owner/repo"
export const parseGitHubUrl = (url: string): GitHubRepoBasic | null => {
  try {
    const cleanUrl = url.trim().replace(/\/$/, ""); // Remove trailing slash
    const regex = /github\.com\/([^\/]+)\/([^\/]+)/;
    const match = cleanUrl.match(regex);
    if (match && match.length >= 3) {
      return { owner: match[1], name: match[2] };
    }
    return null;
  } catch (e) {
    return null;
  }
};

export const fetchRepoData = async (repo: GitHubRepoBasic): Promise<RepoContext> => {
  const { owner, name } = repo;

  // 1. Fetch General Repo Details
  const detailsRes = await fetch(`${BASE_URL}/repos/${owner}/${name}`);
  if (!detailsRes.ok) throw new Error(`Repository not found or private. (${detailsRes.status})`);
  const detailsData = await detailsRes.json();
  
  const details: RepoDetails = {
    name: detailsData.name,
    full_name: detailsData.full_name,
    description: detailsData.description || "No description provided.",
    html_url: detailsData.html_url,
    stargazers_count: detailsData.stargazers_count,
    forks_count: detailsData.forks_count,
    open_issues_count: detailsData.open_issues_count,
    language: detailsData.language || "Unknown",
    created_at: detailsData.created_at,
    updated_at: detailsData.updated_at,
    topics: detailsData.topics || [],
  };

  // 2. Fetch Root Files (Structure)
  const contentsRes = await fetch(`${BASE_URL}/repos/${owner}/${name}/contents`);
  let files: FileNode[] = [];
  if (contentsRes.ok) {
    const contentsData = await contentsRes.json();
    if (Array.isArray(contentsData)) {
      files = contentsData.map((item: any) => ({
        name: item.name,
        type: item.type,
        path: item.path
      }));
    } else {
       // It might be an empty repo
       files = [];
    }
  } else {
     // Could be empty or error
     if (contentsRes.status === 404) {
        throw new Error("Repository appears to be empty or inaccessible.");
     }
  }

  if (files.length === 0) {
    throw new Error("Repository is empty. Please add code before analyzing.");
  }

  // 3. Fetch Recent Commits
  const commitsRes = await fetch(`${BASE_URL}/repos/${owner}/${name}/commits?per_page=5`);
  let recentCommits: CommitInfo[] = [];
  if (commitsRes.ok) {
    const commitsData = await commitsRes.json();
    if (Array.isArray(commitsData)) {
      recentCommits = commitsData.map((item: any) => ({
        message: item.commit.message,
        date: item.commit.author.date,
        author: item.commit.author.name
      }));
    }
  }

  // 4. Fetch README
  const readmeRes = await fetch(`${BASE_URL}/repos/${owner}/${name}/readme`);
  let readmeContent: string | null = null;
  if (readmeRes.ok) {
    const readmeData = await readmeRes.json();
    if (readmeData.content) {
      try {
        // GitHub API returns content in base64
        readmeContent = atob(readmeData.content);
      } catch (e) {
        console.warn("Failed to decode README", e);
      }
    }
  }

  return {
    details,
    files,
    readmeContent,
    recentCommits
  };
};

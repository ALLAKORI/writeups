# ALLAKORI Security Notes

Security findings, investigations, project lessons and CTF writeups by Kossi Richard Allado.

Site target:

```text
https://allakori.github.io/writeups/
```

This repository is based on `cotes2020/chirpy-starter` and uses the Jekyll Chirpy theme.

## Content

Current posts:

| Date | Post |
| --- | --- |
| 2026-11-12 | [TryHackMe — Reset (Hard): spoiler-free Active Directory security case study](https://allakori.github.io/writeups/posts/tryhackme-reset-hard-active-directory-case-study/) |
| 2026-11-10 | TryHackMe — VulnNet-RST: Active Directory attack-chain assessment |
| 2026-11-10 | Hack The Box — DanglingTree: Windows & Active Directory pentest case study |
| 2026-05-14 | Volt Typhoon intrusion investigation |
| 2026-04-29 | CSIA CTF 2026 first-place writeups |
| 2026-04-20 | Browzi MiniBrowser heap exploitation |
| 2026-03-15 | deepwash PHP DateTimeImmutable parser logic |

## Configuration

The blog is configured for:

```yaml
title: ALLAKORI — Security Notes
tagline: Findings, investigations, labs and CTFs
url: https://allakori.github.io
baseurl: /writeups
timezone: Africa/Casablanca
```

## Deployment

GitHub Actions builds the Jekyll site and deploys `_site` to the `gh-pages` branch.

After creating the GitHub repository, push with:

```bash
git remote -v
git push -u origin main
```

Then configure GitHub Pages to serve from:

```text
Branch: gh-pages
Folder: /
```

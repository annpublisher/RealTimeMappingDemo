# Real-Time SLAM Project — Anonymous Supplementary Material

Interactive supplementary webpage for the manuscript **"Implementation, Validation, and Contribution to an Open-Vocabulary Semantic SLAM System"**.

This site provides interactive visualizations of the experimental environments, sensor configurations, odometry trajectories, 3D reconstructions, real-time system demos, and open-vocabulary semantic object queries evaluated in the study.

---

## Double-Blind Anonymization Compliance (IEEE Guidelines)

This repository and its accompanying webpage have been prepared in accordance with **IEEE double-blind peer-review anonymization guidelines** to ensure that neither the repository nor the hosted demo discloses the identity of the authors or their affiliations:

1. **Dedicated Anonymous Account & Clean Git History**
   - Hosted under a dedicated anonymous account with no links to personal profiles, institutional organizations, or prior repositories.
   - All Git commits use an anonymous author/committer identity and email address.
   - The commit history has been squashed into a clean baseline so that no prior commits, diffs, or deleted files expose identifying information.

2. **Omission of Author, Institutional, and Funding Identifiers**
   - Author names, advisor names, university and laboratory names, social media links, and funding agency acknowledgments have been removed from the webpage, translations, stylesheets, scripts, and license template.
   - Institutional and laboratory logos have been removed from the repository.

3. **Sanitized File Metadata & Codebase**
   - All image assets have been verified to contain no identifying EXIF, XMP, or IPTC metadata (no author, camera owner, or GPS location tags).
   - All 3D map assets (`.glb`) have been stripped of internal `extras` metadata containing local filesystem paths or machine usernames.
   - Source code comments and JSON data files have been audited to remove local directory paths, usernames, and internal project references.

4. **Preservation of Third-Party Open-Source Credits**
   - In accordance with IEEE citation practices and open-source licensing, only the formal citations, original authors, and official repositories of the third-party algorithms evaluated in this work (**RTAB-Map**, **OKVIS2-X**, **KISS-ICP**, **rf2o**, **OpenVINS**, **OpenVIO**, and **DualMap**) are retained in the Credits section.

5. **No Tracking or Identifying Telemetry**
   - The site is a self-contained static web application (HTML, CSS, vanilla JavaScript, and a local copy of Three.js) with no analytics, cookies, or tracking scripts.
   - Video embeds use privacy-enhanced URLs (`youtube-nocookie.com`) and are loaded only upon explicit user interaction.

> **Note:** Full author details, institutional affiliations, funding acknowledgments, and links to the de-anonymized code repository will be restored in the camera-ready version upon acceptance.

---

## Webpage Contents

- **01 · Experimental Environments:** Image carousels and descriptions of the three indoor test spaces (Laboratory, Meeting Room, and Corridor).
- **02 · Sensor Configurations:** Overview of the three depth-sensing setups evaluated (RealSense L515, D435i passive stereo, and D435i active stereo).
- **03 · Odometry Results:** Interactive top-view `(x, y)` and height-over-time `(z, t)` trajectory plots across cameras, environments, runs, and odometry configurations.
- **04 · 3D Maps:** Interactive WebGL viewer (Three.js) supporting orbit, first-person walk, trajectory follow, and horizontal height-cut inspection for point clouds (RTAB-Map) and meshes (OKVIS2-X).
- **05 · Real-Time Demo:** Recorded real-time runs with synchronized odometry, 3D mapping, semantic object mapping, and runtime performance metrics.
- **06 · DualMap Object Query:** Interactive simulation of open-vocabulary CLIP-based object queries over the reconstructed semantic global maps.

---

## Running Locally

Because the site loads JSON data and `.glb` 3D models via `fetch` and ES modules, serve the directory with any local HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a WebGL-capable browser.

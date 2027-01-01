# Portfolio | Wisnu Rahmat Dwi Putra

[![Check site](https://github.com/wisnurahmatdwiputra/portfolio/actions/workflows/check.yml/badge.svg)](https://github.com/wisnurahmatdwiputra/portfolio/actions/workflows/check.yml)

Electrical engineer in Jakarta, Indonesia. Embedded systems, IoT, electrical maintenance and solar power installation.

**[Open the live site](https://wisnurahmatdwiputra.github.io/portfolio/)**

[![Portfolio preview](og-image.jpg)](https://wisnurahmatdwiputra.github.io/portfolio/)

## What you can try

- **Line tracer robot simulation.** Choose a target and watch the robot scan, pick up and deliver the package. The arena and work sequence follow the [published paper](https://doi.org/10.54757/fs.v15i1.752).
- **30-second summary** for recruiters, ready to copy, and a **QR Code** to share the portfolio.
- **Journey timeline.** Choose a year to see what happened and jump to the details.
- **Presentation mode.** The portfolio as full-screen slides, for interviews. Use the arrow keys.
- **Appearance.** Choose the color, light or dark mode, and turn animation off.
- **Six case studies**, three of them with a short piece of the real code. The line tracer robot is laid out like a magazine story.
- **Skills linked to projects.** Press a skill to see the projects that use it.
- **Eleven projects** with a filter, search and detail pop-ups. Each project has its own link, for example [`#project-hydroponic`](https://wisnurahmatdwiputra.github.io/portfolio/#project-hydroponic).
- **Photo slides** you can swipe, drag or step through, and an **up and down control** that moves between sections.
- **Quick search** with `Ctrl+K` or `/`.
- **English and Indonesian**, for every text on the page.

## Structure

| Path | Contents |
| --- | --- |
| `index.html` | All content. Every text is written twice, `lang="en"` and `lang="id"`; the page shows one of them |
| `style.css` | Colors, spacing and font in `:root` at the top, then one block per section in page order |
| `script.js` | Language and theme switch, project filter and details, quick search, robot simulation, experience tabs, photo viewer and contact form |
| `404.html` | Page for wrong addresses |
| `project/` | Project photos and screenshots |
| `foto activity/` | Field work and competition photos |
| `sertifikat/` | Certificates, with personal data covered |
| `tools/check_site.py` | Finds missing files, missing translations and broken links |

Plain HTML, CSS and JavaScript, no build step. Hosted on GitHub Pages.

## Editing

1. Run `git pull` first, so changes made on github.com are not lost.
2. Edit, then open the page with `python -m http.server` and visit `http://localhost:8000`.
3. Run `python tools/check_site.py`. GitHub runs the same check after every push.
4. After editing `style.css` or `script.js`, raise the `?v=` number in `index.html` (and in `404.html` for the stylesheet) so visitors get the new file.

To add project details, open `script.js`, find `PROJECT_DETAILS` and fill in the case study (`story`), problem, role, components, test results, GitHub link or video link. Empty fields are not shown on the page.

## Contact

[LinkedIn](https://linkedin.com/in/wisnurahmat/) | wisnurahmatdwiputra@gmail.com

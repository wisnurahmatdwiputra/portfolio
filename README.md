# Portfolio | Wisnu Rahmat Dwi Putra

Personal portfolio of an Electrical Engineering graduate (Universitas Tadulako) focused on Embedded Systems, IoT, Maintenance and Instrumentation.

**Live site:** https://wisnurahmatdwiputra.github.io/portfolio/

## Contents

- Eleven projects with detail pop-ups, including two web dashboards
- Work and campus experience, achievements and certifications
- English and Indonesian versions
- Project filter by field (set in `data-field` on each project card)
- CV in English and Indonesian, PDF portfolio in Indonesian
- Line tracer robot simulation based on the published paper
- Contact form that opens WhatsApp

## Built with

HTML, CSS and JavaScript, hosted on GitHub Pages.

## Structure

- `index.html`: all content. Every text is written twice, `lang="en"` and `lang="id"`; the page shows one of them
- `style.css`: colors, spacing and font are set in `:root` at the top, then one block per section in page order
- `script.js`: language switch, project details, robot simulation, photo viewer and contact form

After editing `style.css` or `script.js`, raise the `?v=` number in `index.html` (and `404.html` for the stylesheet) so visitors get the new file.

## Adding project details

Open `script.js`, find `PROJECT_DETAILS` and fill in the problem, role, components, test results, GitHub link or video link. Empty fields are not shown on the page.

## Contact

[LinkedIn](https://linkedin.com/in/wisnurahmat/) | wisnurahmatdwiputra@gmail.com

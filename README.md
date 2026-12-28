# tayjiakangmila.com

Personal website of Mila Tay. Plain HTML, CSS and JavaScript with no build step.
GitHub Pages publishes whatever is on `main`.

| Page | English | Chinese |
| --- | --- | --- |
| Home | `index.html` | `zh/index.html` |
| Experience | `about.html` | `zh/about.html` |
| Contact | `contact.html` | `zh/contact.html` |
| For AI assistants | `ai.html` and `llms.txt` | none, English only |

Styles are in `css/site.css`, motion is in `js/site.js`, and company logos are in
`assets/logos/`. To preview the site, run `python3 -m http.server 4173` in this
folder and open http://localhost:4173.

**Whenever you change `css/site.css` or `js/site.js`,** also change the number after
`?v=` (today's date works) in the `<head>` of all seven HTML pages. Browsers keep these files
for up to 10 minutes, and a new number makes them fetch the new version straight away.
Without it, returning visitors can see a new page with old styles.

## Updating my experience

When you change jobs, go through this list. Each step names the English file
first and the Chinese file second. Make the change in both.

### 1. Experience page: `about.html` and `zh/about.html`

- **Old job:** change the end date in its `<p class="meta">`, for example
  "June 2025 to present" / "2025 年 6 月至今". Put the description in the past tense.
- **New job:** copy a whole `<li id="...">...</li>` block and paste it at the top
  of `<ul class="roles">`. Then change:
  - the `id`: short, lowercase, and the same in both languages (for example `amazon`)
  - the job title in `<h2 class="role">`
  - the logo: the class `logo-...` and the image file name. Keep `alt=""`. In the
    Chinese file the path starts with `../`. If there is no logo, delete the whole
    `<span class="logo ...">` and leave the heading as text.
  - the dates and the description
- **Search description:** `<meta name="description">` near the top lists the
  companies.

### 2. Home page: `index.html` and `zh/index.html`

- **"Where I've worked" / "我的工作经历":** copy an `<li>` in `<ul class="logos">`.
  Logos run from the oldest job to the newest, so add the new one at the end. The row
  doesn't have to show every job: skip this to leave a company off the home page. Change:
  - the link, `about.html#id`, to match the `id` from step 1
  - the logo class and image file name
  - the `alt` text: "Company - see my experience" / "公司 - 查看我的经历"
- **Introduction:** the first sentence under your name (`<p class="tagline">`).
- **About, "What I do now, and how I got here" / "我现在做什么，以及怎么走到这里":** the
  first two paragraphs say what you do now and where you worked before.
- **Structured data:** `jobTitle` in the `application/ld+json` block near the top of
  `index.html` (English file only).
- **Skills:** the list under the photo (`<ul class="skills">`), if they changed.
- **Page title and search description:** `<title>` and
  `<meta name="description">` near the top both give your job title.

### 3. Logo (shared by both languages)

- Put the file in `assets/logos/`. Use an SVG, or a PNG with a transparent background.
- In `css/site.css`, find `.logo-shopee` and add a line for the new company, such as
  `.logo-newco { --logo-w: 2.7; }`. The number is the logo's width compared with its
  box height. Raise or lower it until the logo looks the same size as the others.
- The home page row holds four logos on wide screens and two per row on phones. When
  you add a fifth, change `repeat(4, ...)` in `.logos` to `repeat(5, ...)`, and
  `repeat(2, ...)` under `@media (max-width: 36rem)` to `repeat(3, ...)`.

### 4. Resume (shared by both languages)

- Replace `img/TayJiakangMila_resume.pdf` and keep the same file name, so the
  button on both home pages still works.

### 5. Pages for AI assistants (English only)

- **`ai.html`:** the summary, the work list and the "Last updated" date.
- **`llms.txt`:** the same facts in short form, including the date.

### 6. Check before publishing

- If you edited `css/site.css`, change the `?v=` number in all seven HTML pages (see above).
- Open all four pages in light and dark mode, and at phone width.
- Click every logo on both home pages. Each should land on the right job.

Nothing on the contact pages mentions a job, so they don't need changes.

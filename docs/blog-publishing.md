# Yogesh AI Hub publishing

Each article is one UTF-8 JSON file in `posts/`. Use `ai-YYYY-MM-DD.json` for Monday coaching articles and `software-YYYY-MM-DD.json` for Thursday software articles. Dates use Asia/Kolkata. Use the actual ISO date. A scheduled slot owns one path. If the file already exists, verify the existing article and leave it unchanged.

Use the structure of `posts/weekly-sales-check.json` or `posts/duplicate-leads-crm.json`. Supply title, summary, date, topic (ai or software) and sections. Each section is an array of a heading followed by one or more paragraphs. Use plain Gujarati text. Write a practical exercise for Surat businesses with invented sample data clearly labelled as an example. Never include private customer records, invented testimonials, guarantees, prices for services or fake case studies. Check previous articles for overlap before writing.

A commit to main triggers Railway. The build generates the article, homepage previews, blog index, service links, RSS and sitemap. For a local test use `npm ci`, `npm run build` and `python3 scripts/check-blog.py`. Validate the deployed URL with `python3 scripts/check-blog.py --live <slug>`. If an article fails validation, correct only that new file and recheck the deployment. A commit alone is not proof of publication.

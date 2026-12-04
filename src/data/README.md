# How to edit the site content

Everything you see on the site — text, links, tags, lists — comes from a single
file: **`src/data/site.ts`**. You never need to touch the layout or styling code
to change content. Edit that file, save, and the page updates instantly.

Each section of the page maps to one exported list in that file:

| Section on the page | What to edit in `site.ts` |
| ------------------- | ------------------------- |
| Hero + About        | `profile` (name, role, location, email, positioning line, rotating taglines, bio paragraphs, stats, social links) |
| Research Focus      | `researchAreas` |
| Projects            | `projects` |
| Publications        | `publications` |
| Datasets            | `datasets` |
| Skills              | `skillGroups` |
| Top navigation      | `navItems` |

## Adding a new item

Copy an existing entry inside the list, paste it below, and change the values.
Keep the commas and braces exactly as they are. Order in the file = order on the
page.

### A new project

```ts
{
  id: "my-new-project",              // any unique short name
  title: "Title of the project",
  affiliation: "University of Luxembourg",
  status: "Active",                  // Active | Ongoing | Published | Released
  description: "One paragraph describing the work.",
  tags: ["RAG", "Python"],           // shown as small pills
  links: [
    { label: "Paper", href: "https://doi.org/...", kind: "paper" },
    // kind: "paper" | "hf" | "github" | "web"
  ],
},
```

Leave `links: []` if there is nothing to link yet.

### A new publication or dataset

```ts
{
  title: "Paper title",
  venue: "Journal or conference name",
  type: "Journal",                   // Journal | Conference | Dataset
  year: 2026,
  links: [{ label: "DOI", href: "https://doi.org/...", kind: "paper" }],
},
```

Publications are listed in the order written — newest first is the convention
used here.

### A new research area

```ts
{
  id: "my-area",
  title: "Area title",
  description: "Two sentences on what this thread is about.",
  icon: "shield",                    // shield | search | scale | heart | network
  span: "wide",                      // optional: makes the card double-width
},
```

### A new skill

Find the right group in `skillGroups` (Languages, AI / ML, Tools & Platforms,
Domains) and add a string to its `items` list. To create a whole new group, copy
a group block and give it a new `label`.

### A new nav link

Add to `navItems`. The `href` must be `#` plus the `id` of the section it points
to, e.g. `{ label: "Teaching", href: "#teaching" }`. A brand-new section also
needs a component — ask and it can be added in a minute.

## Photos and CV

The portrait and the CV PDF live in `src/assets/` as small pointer files. To
swap either one, just upload the new file in chat and say which it replaces.

## Rules of thumb

- Text inside `"quotes"` can say anything; keep the quotes.
- Every entry ends with a comma.
- If something looks broken after an edit, it's almost always a missing comma or
  brace — undo the last change and try again.

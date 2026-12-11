# Crizotinib document network

An interactive timeline of the documents behind crizotinib (PF-02341066, Xalkori), built for the Biomedical Translation case study.

- Each **circle is a document** (paper, trial record, FDA document), placed by its first public date and by which use of the drug it is about.
- Each **line is a link** between a newer document and the older one it relies on: *builds on*, *extends*, *confirms*, *updates* or *challenges*.
- **Click a circle** to read the findings (sentences) pulled from that document and see what it links to.

Plain HTML, CSS and JavaScript. No libraries and no build step.

## Run it

**On your computer:** download the folder and double-click `index.html`.

**On GitHub Pages:**
1. Put these files at the top level of a repository and push.
2. In the repository, go to *Settings → Pages*, choose *Deploy from a branch*, pick `main` and `/ (root)`, and save.
3. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

Link straight to a document by adding its ID: `.../index.html#D06`.

## What you can do on the page

| Action | How |
| --- | --- |
| See a document's findings and links | Click its circle, or Tab to it and press Enter |
| Step through documents by date | Left and right arrow keys |
| Jump to a linked document | Click its ID in the detail panel |
| Find a document | Type an ID or name in the search box |
| Hide a stage or a link type | Click it in the legend (click again to bring it back) |
| Clear everything | *Show everything* |

## Files

```
index.html               page structure
css/style.css            look (light and dark themes)
js/network.js            layout and interaction
data/config.js           title, lane order, colours, link-type styles, layout tweaks
data/data.js             documents, findings and links (generated: do not edit by hand)
tools/xlsx_to_data.py    rebuilds data/data.js from the spreadsheet
```

## Update the data from the spreadsheet

The data comes from the case workbook (`Crizotinib case simple template.xlsx`, tabs **Documents**, **Findings** and **Links**). After editing the workbook:

```bash
pip install openpyxl
python tools/xlsx_to_data.py "Crizotinib case simple template.xlsx"
```

This rewrites `data/data.js` and prints a warning for any finding or link that points to an unknown document, or any document without a date. Columns are matched by their header names, so adding extra columns to the spreadsheet is fine.

## Adjust the look

Everything is laid out automatically: x is the date, the lane is the document's `use`, and documents too close together in a lane are staggered above and below it. If a spot gets crowded, edit `layout` in `data/config.js`:

- `nudge: { D10: -22 }` moves document D10 22 px up from its lane (positive = down).
- `bend: { "D06>D02": -55 }` curves the line between D06 and D02 upward (positive = downward).

`lanes` sets the lane order. Stage colours and link-type styles are in `stages` and `linkTypes`. A new stage, use or link type that appears in the data but not in the config still shows, with a grey default.

## Data format (data/data.js)

```js
window.NETWORK_DATA = {
  documents: [{ id, name, type, date: "YYYY-MM-DD", stage, use, trial, event, source, notes }],
  findings:  [{ id, doc, sentence, plain, type, inWhom, number }],
  links:     [{ from, type, to, why }]   // from = newer document, to = older document
};
```

Example rows were checked against PubMed, ClinicalTrials.gov and FDA pages in December 2026. Sentences marked `PASTE:` in the spreadsheet are placeholders still to be filled in; the page shows the plain-words summary until a real sentence is pasted.

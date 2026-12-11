# Crizotinib document network

An interactive timeline of the 29 documents behind crizotinib (PF-02341066, Xalkori), built for the Biomedical Translation case study.

- Each **circle is a document**: a paper, patent, trial record or FDA document. Its x position is the date the document first became public, and its lane is the use of the drug it is about. Patents have their own lane.
- Each **line is a link** from a newer document to the older one it relies on. A link *builds on*, *extends*, *confirms*, *updates* or *challenges* the older document.
- **Click a circle** to open the document's details:
  - a table of metadata (ID, title, date, type, stage, clinical use, trial and timeline milestone)
  - a summary of its findings in 1–4 sentences
  - a table of every linked document (Document, Source, Connection)
  - its sources (PMID, DOI, PMCID, trial registry, patent or FDA page)

The circle numbers (01–29) and IDs match the node files `01_pmid-17483355.json` … `29_fda-217581s000-clinpharmr.json`.

Plain HTML, CSS and JavaScript, with no libraries and no build step.

## Run it

**On your computer:** download the folder and double-click `index.html`.

**On GitHub Pages:** publish the folder that holds `index.html`. From the root, use *Settings → Pages → Deploy from a branch*. From a subfolder, use a GitHub Actions workflow that uploads that folder.

To link straight to a document, add its ID or its number to the address: `.../index.html#pmid-20979469` or `.../index.html#09`.

## What you can do on the page

| Action | How |
| --- | --- |
| Open a document's details | Click its circle, or Tab to it and press Enter |
| Step through documents by date | Left and right arrow keys |
| Jump to a linked document | Click its ID in the *Linked documents* table |
| Find a document | Type a number, ID, author or title word in the search box |
| Hide a stage or a link type | Click it in the legend (click again to bring it back) |
| Clear everything | *Show everything* |

## Files

```
index.html          page structure
css/style.css       look (light and dark themes, phone layout)
js/network.js       layout, detail panel and interaction
data/config.js      title, lane order, colours, link-type styles, layout tweaks
data/data.js        documents and links (edit this file to change the content)
```

## Data format (data/data.js)

```js
window.NETWORK_DATA = {
  documents: [{
    n: "09",                       // order number shown in the circle
    id: "pmid-20979469",           // node_id (file name without the order number)
    name: "Kwak 2010, NEJM",       // short name for the panel heading and search
    author: "Kwak 2010",           // author or institution and year, shown in the "Source" column of linked-document tables
    title: "Anaplastic Lymphoma Kinase Inhibition in Non–Small-Cell Lung Cancer",
    type: "Research paper",
    date: "2010-10-28", dateNote: "",   // dateNote is optional, e.g. "first posted" or "grant date"
    stage: "Human trials",
    use: "ALK+ lung cancer",
    lane: "",                      // optional; overrides use for the lane (used for patents)
    trial: "PROFILE 1001 (NCT00585195)",
    milestone: "First published results in ALK+ lung cancer (Oct 2010)",
    summary: "1–4 sentences of findings.",
    sources: [["PMID", "20979469", "https://pubmed.ncbi.nlm.nih.gov/20979469/"],
              ["DOI", "10.1056/NEJMoa1006448", "https://doi.org/10.1056/NEJMoa1006448"]]
  }],
  links: [{ from: "pmid-25264305", type: "extends", to: "pmid-20979469", why: "Same trial, a new patient group (ROS1)." }]
};
```

Keep documents in date order. In each link, `from` is the newer document and `to` the older one. Each panel shows a link from both ends: as *extends* on the newer document and *extended by* on the older one.

## Adjust the look

The page lays everything out automatically: x is the date, the lane is the document's `lane` (or `use`), and documents too close together in a lane are staggered. If a spot gets crowded, edit `layout` in `data/config.js`:

- `laneGap: 90` sets the vertical space between lanes.
- `nudge: { "pmid-22157552": -56 }` moves a document 56 px up from its lane (positive = down).
- `bend: { "pmid-22215748>nct-00585195": 70 }` bows a link sideways: positive towards the bottom (or right), negative towards the top (or left).

`lanes` sets the lane order. Stage colours and link-type styles are in `stages` and `linkTypes`. If the data uses a stage, lane or link type that the config doesn't list, it still shows, with a grey default.

Dates, identifiers and figures were checked against PubMed, ClinicalTrials.gov, Google Patents and FDA pages in December 2026.

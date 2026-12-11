# Crizotinib Translation

This repository traces the translation of crizotinib (PF-02341066, Xalkori) from its preclinical identification as a c-Met and ALK inhibitor through regulatory approval and subsequent label expansions. Each document in the pathway is represented as a structured JSON node capturing its metadata, contributing actors, biological claims, quantitative results, and forward-looking statements, with every extracted claim preserved as a verbatim sentence linked to its source. The nodes are designed to be networked together, so that the sequence of evidence, actors, and regulatory decisions can be analyzed as a translation process rather than as a list of isolated publications.

## Milestones

| Date | Description | Node |
|---|---|---|
| May 2007 | Initial identification of crizotinib as inhibitor of c-Met and ALK | `node1.json` |
| July 2007 | Identification of EML4-ALK in NSCLC | `node2.json` |
| September 2009 | Crizotinib for pediatric ALK-driven tumors and ALCL | `node3.json` |
| October 2010 | ALK-positive inflammatory myofibroblastic tumor | — |
| October 2010 | Phase I trial of ALK-positive NSCLC | — |
| August 2011 | FDA Approval of Xalkori | `node4.json`, `node5.json` |
| September 2011 | Full drug design of crizotinib | — |
| December 2014 | Phase III trial of crizotinib in advanced ALK-positive NSCLC | — |
| March 2016 | FDA Approval of Xalkori for ROS1-positive NSCLC | — |
| August 2017 | Crizotinib for pediatric cases of relapsed or refractory ALK-driven IMT | — |
| January 2021 | FDA Approval of Xalkori for pediatric patients and young adults with ALCL | — |
| July 2022 | FDA Approval of Xalkori for pediatric patients and adults with IMT | — |

## Documents

| # | Document | Type | Node |
|---|---|---|---|
| 1 | [An orally available small-molecule inhibitor of c-Met, PF-2341066, exhibits cytoreductive antitumor efficacy through antiproliferative and antiangiogenic mechanisms](https://pubmed.ncbi.nlm.nih.gov/17483355/) | Paper | `node1.json` |
| 2 | Cytoreductive antitumor activity of PF-2341066, a novel inhibitor of anaplastic lymphoma kinase and c-Met, in experimental models of anaplastic large-cell lymphoma | Paper | — |
| 3 | [Identification of the transforming EML4–ALK fusion gene in non-small-cell lung cancer](https://www.nature.com/articles/nature05945) | Nature Paper | `node2.json` |
| 4 | [A Phase 1/2 Study of Crizotinib (PF-02341066), an Oral Small Molecule Inhibitor of Anaplastic Lymphoma Kinase (ALK) and C-Met, in Children With Relapsed/Refractory Solid Tumors and Anaplastic Large Cell Lymphoma (NCT00939770 / COG ADVL0912)](https://cdn.clinicaltrials.gov/large-docs/70/NCT00939770/Prot_SAP_ICF_001.pdf) | Clinical Trials | `node3.json` |
| 5 | Crizotinib in ALK-Rearranged Inflammatory Myofibroblastic Tumor | Paper | — |
| 6 | [FDA Approval of Xalkori](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2011/202570Orig1s000SumR.pdf) | Summary Review | `node4.json` |
| 7 | [FDA Approval of Xalkori](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2011/202570Orig1s000Approv.pdf) | Approval Letter | `node5.json` |
| 8 | Structure Based Drug Design of Crizotinib (PF-02341066), a Potent and Selective Dual Inhibitor of Mesenchymal–Epithelial Transition Factor (c-MET) Kinase and Anaplastic Lymphoma Kinase (ALK) | Paper | — |
| 9 | First-Line Crizotinib versus Chemotherapy in ALK-Positive Lung Cancer | Paper | — |
| 10 | Targeting ALK With Crizotinib in Pediatric Anaplastic Large Cell Lymphoma and Inflammatory Myofibroblastic Tumor: A Children's Oncology Group Study | Paper | — |

## Node schema

Every node is a single JSON object sharing the same top-level keys, so that fields stay comparable across document types. Absent sections are preserved as empty arrays or `null` rather than omitted, which distinguishes "not present in this document" from "not yet extracted."

| Key | Contents |
|---|---|
| `node_id` | Stable identifier derived from the source (e.g. `pmid-17483355`, `nct-00939770`) |
| `node_type` | Currently `document` for all nodes |
| `document` | Title, URL, source identifiers, document type and stage, issuing body, dates |
| `innovation` | Name, name type, proprietary name, description, aliases |
| `authors` | Name, title, institution, citations, industry connections |
| `key_players` | Organization or individual, sector, role, and the verbatim sentences evidencing it |
| `biology` | Mechanistic and indication-level claims, indications, study models |
| `statistics` | Verbatim result sentences, each with a parsed `values` array |
| `logistics` | Monetization, funding, submission requirements, document section headings |
| `references` | Reference count and adjacent studies, parsed into innovation/indication/target |
| `variables` | Ethics, population, geography, side effects, SES barriers, data availability |
| `negative_indicators` | Side effects and uncertainty, each with parsed values; risk–benefit assessment |
| `promise_level` | Claims about therapeutic or diagnostic potential |
| `future_direction` | Stated next steps, open questions, postmarketing requirements |
| `paper_distribution` | Target biology, results, discussion |

Quantitative claims appear twice: once as the verbatim sentence in `text`, and once decomposed into a `values` array with `measure`, `comparator`, `value`, `unit`, and `context`. This keeps the extraction auditable against the source while allowing figures to be compared across nodes.

## Status

Five of the ten documents currently have node files. `negative_indicators` is absent from `node1.json`, which was extracted before that section was added to the schema.

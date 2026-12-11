# Crizotinib Translation

This repository traces the translation of crizotinib (PF-02341066, Xalkori) from its preclinical identification as a c-Met and ALK inhibitor through regulatory approval and subsequent label expansions. Each document in the pathway is represented as a structured JSON node capturing its metadata, contributing actors, biological claims, quantitative results, and forward-looking statements, with every extracted claim preserved as a verbatim sentence linked to its source. The nodes are designed to be networked together, so that the sequence of evidence, actors, and regulatory decisions can be analyzed as a translation process rather than as a list of isolated publications.

---

### Crizotinib Network

Explore this interactive timeline of the documents behind crizotinib (PF-02341066, Xalkori).

[![Crizotinib Network](https://img.shields.io/badge/Crizotinib_Network-0d7680?style=for-the-badge&logo=githubpages&logoColor=white)](https://masonnicoletti.github.io/crizotinib-translation/)

---

## Milestones

| Date | Description | Node |
|---|---|---|
| May 2007 | Initial identification of crizotinib as inhibitor of c-Met and ALK | `01_pmid-17483355.json` |
| July 2007 | Identification of EML4-ALK in NSCLC | `03_pmid-17625570.json` |
| September 2009 | Crizotinib for pediatric ALK-driven tumors and ALCL | `04_nct-00939770.json` |
| October 2010 | ALK-positive inflammatory myofibroblastic tumor | `05_pmid-20979472.json` |
| October 2010 | Phase I trial of ALK-positive NSCLC | `06_pmid-20979469.json` |
| August 2011 | FDA Approval of Xalkori | `07_fda-202570s000-sumr.json`, `08_fda-202570s000-approv.json` |
| September 2011 | Full drug design of crizotinib | `09_pmid-21812414.json` |
| December 2014 | Phase III trial of crizotinib in advanced ALK-positive NSCLC | `10_pmid-25470694.json` |
| March 2016 | FDA Approval of Xalkori for ROS1-positive NSCLC | — |
| August 2017 | Crizotinib for pediatric cases of relapsed or refractory ALK-driven IMT | `11_pmid-28787259.json` |
| January 2021 | FDA Approval of Xalkori for pediatric patients and young adults with ALCL | — |
| July 2022 | FDA Approval of Xalkori for pediatric patients and adults with IMT | — |

## Documents

| # | Document | Type | Node file |
|---|---|---|---|
| 01 | [An orally available small-molecule inhibitor of c-Met, PF-2341066, exhibits cytoreductive antitumor efficacy through antiproliferative and antiangiogenic mechanisms](https://pubmed.ncbi.nlm.nih.gov/17483355/) | Paper | `01_pmid-17483355.json` |
| 02 | [Cytoreductive antitumor activity of PF-2341066, a novel inhibitor of anaplastic lymphoma kinase and c-Met, in experimental models of anaplastic large-cell lymphoma](https://pubmed.ncbi.nlm.nih.gov/18089725/) | Paper | `02_pmid-18089725.json` |
| 03 | [Identification of the transforming EML4–ALK fusion gene in non-small-cell lung cancer](https://www.nature.com/articles/nature05945) | Nature Paper | `03_pmid-17625570.json` |
| 04 | [A Phase 1/2 Study of Crizotinib (PF-02341066), an Oral Small Molecule Inhibitor of Anaplastic Lymphoma Kinase (ALK) and C-Met, in Children With Relapsed/Refractory Solid Tumors and Anaplastic Large Cell Lymphoma (NCT00939770 / COG ADVL0912)](https://cdn.clinicaltrials.gov/large-docs/70/NCT00939770/Prot_SAP_ICF_001.pdf) | Clinical Trials | `04_nct-00939770.json` |
| 05 | [Crizotinib in ALK-Rearranged Inflammatory Myofibroblastic Tumor](https://pubmed.ncbi.nlm.nih.gov/20979472/) | Paper | `05_pmid-20979472.json` |
| 06 | [Anaplastic Lymphoma Kinase Inhibition in Non–Small-Cell Lung Cancer](https://pubmed.ncbi.nlm.nih.gov/20979469/) | Paper | `06_pmid-20979469.json` |
| 07 | [FDA Approval of Xalkori](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2011/202570Orig1s000SumR.pdf) | Summary Review | `07_fda-202570s000-sumr.json` |
| 08 | [FDA Approval of Xalkori](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2011/202570Orig1s000Approv.pdf) | Approval Letter | `08_fda-202570s000-approv.json` |
| 09 | [Structure Based Drug Design of Crizotinib (PF-02341066), a Potent and Selective Dual Inhibitor of Mesenchymal–Epithelial Transition Factor (c-MET) Kinase and Anaplastic Lymphoma Kinase (ALK)](https://pubmed.ncbi.nlm.nih.gov/21812414/) | Paper | `09_pmid-21812414.json` |
| 10 | [First-Line Crizotinib versus Chemotherapy in ALK-Positive Lung Cancer](https://pubmed.ncbi.nlm.nih.gov/25470694/) | Paper | `10_pmid-25470694.json` |
| 11 | [Targeting ALK With Crizotinib in Pediatric Anaplastic Large Cell Lymphoma and Inflammatory Myofibroblastic Tumor: A Children's Oncology Group Study](https://pubmed.ncbi.nlm.nih.gov/28787259/) | Paper | `11_pmid-28787259.json` |

Documents 05 and 06 report from the same phase 1 trial, NCT00585195, published in the same issue of the *New England Journal of Medicine*: document 06 reports the NSCLC cohort, document 05 the two inflammatory myofibroblastic tumor patients.

## File naming

Each document type is named by its own authoritative registry accession, prefixed with a short namespace tag — the compact-identifier convention used by resolvers such as identifiers.org, adapted for filesystem use.

```
<order>_<registry>-<accession>.json
```

| Document type | Prefix | Accession | Example |
|---|---|---|---|
| Journal article | `pmid` | PubMed ID | `pmid-17483355` |
| Journal article without a PubMed record | `doi` | DOI, `/` replaced by `-` | `doi-10.1038-nature05945` |
| Clinical trial | `nct` | ClinicalTrials.gov number | `nct-00939770` |
| FDA document | `fda` | Application number, submission sequence, document code | `fda-202570s000-sumr` |
| Patent | `pat` | Jurisdiction, publication number, kind code | `pat-us7858643b2` |
| Preprint | `arxiv`, `biorxiv` | Server accession | `biorxiv-2021.04.12.439432` |

## Node schema

Every node is a single JSON object sharing the same top-level keys, so that fields stay comparable across document types. Absent sections are preserved as empty arrays or `null` rather than omitted, which distinguishes "not present in this document" from "not yet extracted."

| Key | Contents |
|---|---|
| `node_id` | Stable identifier, matching the filename stem after the order prefix |
| `node_type` | Currently `document` for all nodes |
| `document` | Title, URL, registry identifiers (`pmid`, `doi`, `nct_id`, `application_id`), document type and stage, issuing body, dates |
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


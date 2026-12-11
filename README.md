# Crizotinib Translation

This repository traces the translation of crizotinib (PF-02341066, Xalkori) from its preclinical identification as a c-Met and ALK inhibitor through regulatory approval and subsequent label expansions. Each document in the pathway is represented as a structured JSON node capturing its metadata, contributing actors, biological claims, quantitative results, and forward-looking statements, with every extracted claim preserved as a verbatim sentence linked to its source. The nodes are designed to be networked together, so that the sequence of evidence, actors, and regulatory decisions can be analyzed as a translation process rather than as a list of isolated publications.

---

## Crizotinib Network

Explore this interactive timeline of the documents behind crizotinib.

[![Crizotinib Network](https://img.shields.io/badge/Open-Crizotinib%20Network-0d7680?style=for-the-badge)](https://masonnicoletti.github.io/crizotinib-translation/)

<a href="https://masonnicoletti.github.io/crizotinib-translation/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="crizotinib-network/img/network-dark.svg">
    <img src="crizotinib-network/img/network-light.svg" width="100%" alt="Crizotinib document network: 29 numbered documents placed by date and clinical use, coloured by stage, with lines showing how newer documents build on, extend, confirm, update or challenge older ones">
  </picture>
</a>

---

## Timeline

[![Open the Crizotinib Timeline](https://img.shields.io/badge/Open-Crizotinib%20Timeline-0d7680?style=for-the-badge)](https://masonnicoletti.github.io/crizotinib-translation/crizotinib-timeline.html)
 

<a href="https://masonnicoletti.github.io/crizotinib-translation/crizotinib-timeline.html">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="crizotinib-timeline/img/timeline-dark.svg">
    <img src="crizotinib-timeline/img/timeline-light.svg" width="100%" alt="Crizotinib translation timeline, 2003 to 2026: 25 numbered milestones in lanes for patents, the molecule, ALK+ lung cancer, ROS1+ lung cancer, ALK+ lymphoma and IMT, and MET exon 14 lung cancer">
  </picture>
</a>
 
| Date | Milestone | Description | Node |
|---|---|---|---|
| Feb 2003 | First patent filed on crizotinib's chemical series | US 7,230,098 (Sugen/Pfizer) claims the aminoheteroaryl c-MET inhibitor family that includes crizotinib. Priority February 2003, granted June 2007. Pfizer named it when applying for patent term extension after approval; expired 2025. | `pat-us7230098b2` |
| Aug 2004 | Crizotinib itself first claimed in a patent | US 7,858,643 (Cui et al., Agouron/Pfizer) claims crizotinib as a single pure enantiomer. Priority August 2004, granted December 2010, runs to 2029. Cui et al. (J Med Chem, 2011) later describe the structure-based design behind it. | `pat-us7858643b2`, `pmid-21812414` |
| Dec 2005 | Patent filed on treating ALK-driven cancer | US 7,825,137 (Christensen and Zou, Pfizer) claims treating ALK-mediated cancer with crizotinib. Its December 2005 priority date is 19 months before EML4-ALK was reported. Granted November 2010; expires 2027. | `pat-us7825137b2` |
| Apr 2006 | First patient dosed in first-in-human trial | PROFILE 1001 (NCT00585195) begins in adults with advanced cancer. The registry lists PF-02341066 as a MET/HGFR-selective inhibitor, its original purpose. | `nct-00585195` |
| May 2007 | Molecule first described as a c-Met inhibitor | Zou et al. (Cancer Research) describe PF-2341066 as an oral, selective c-Met inhibitor that also blocks ALK while sparing more than 120 other kinases. | `pmid-17483355` |
| Jul 2007 | EML4-ALK fusion discovered in lung cancer | Soda et al. (Nature) find a chromosome 2p inversion creating an EML4-ALK fusion that drives some non-small-cell lung cancers, giving crizotinib's ALK activity a clinical target. | `pmid-17625570` |
| Dec 2007 | ALK inhibition shown in lymphoma models | Christensen et al. show PF-2341066 blocks the NPM-ALK fusion protein in ALK+ anaplastic large-cell lymphoma cells and shrinks these tumors in mice. | `pmid-18089725` |
| Dec 2007 | First ALK+ lung patient treated; ALK group added | In PROFILE 1001, then a MET dose-finding trial, the first patient with EML4-ALK lung cancer began crizotinib at Massachusetts General Hospital on 26 December 2007. Benefit in the first two patients led to an ALK+ group, enrolling from August 2008. | `pmid-22989574` |
| Sep 2009 | Children's trial ADVL0912 opens | Children's Oncology Group phase 1/2 trial (NCT00939770) activated to test crizotinib in children with relapsed solid tumors and ALCL. It later supported the 2021 ALCL and 2022 IMT approvals. | `nct-00939770` |
| Oct 2010 | First published results in ALK+ lung cancer | Kwak et al. (NEJM), PROFILE 1001's ALK group: tumors shrank in 57% of 82 patients and another 33% stayed stable. Side effects were mostly mild and gastrointestinal. | `pmid-20979469` |
| Oct 2010 | First response reported in ALK+ IMT | Butrynski et al. (NEJM), alongside Kwak: a patient with ALK-rearranged inflammatory myofibroblastic tumor had a sustained partial response; a patient without the rearrangement did not. First clinical signal for the IMT pathway. | `pmid-20979472` |
| Aug 2011 | FDA accelerated approval for ALK+ lung cancer | FDA's summary review and letter grant accelerated approval on response rates of 50% in PROFILE 1005 (NCT00932451) and 61% in PROFILE 1001, with the Vysis ALK FISH test approved alongside. Confirmatory trials required. | `fda-202570s000-sumr`, `fda-202570s000-approv`, `nct-00932451` |
| Dec 2011 | Crizotinib enters NCCN lung cancer guidelines | Riely et al. (JNCCN) describe how the NCCN non-small-cell lung cancer guidelines added ALK testing and crizotinib for ALK+ advanced disease within months of approval. Crizotinib's first entry into a clinical practice guideline. | `pmid-22157552` |
| Jan 2012 | ROS1 lung cancer identified as a crizotinib target | Bergethon et al. (JCO) find ROS1 rearrangements in 18 of 1,073 lung tumors (1.7%), mostly in younger never-smokers with adenocarcinoma. ROS1 cells respond to crizotinib, and one PROFILE 1001 patient has a near-complete response. | `pmid-22215748` |
| Jun 2013 | Randomized trial beats chemotherapy as second treatment | PROFILE 1007 (Shaw et al., NEJM), 347 previously treated patients: progression-free survival 7.7 vs 3.0 months and response 65% vs 20%. Interim overall survival showed no difference. | `pmid-23724913` |
| Nov 2013 | Converted to regular FDA approval | Supplement S-006 converts the accelerated approval to regular approval based on PROFILE 1007, fulfilling the postmarketing requirement. FDA staff summarized both approvals in Kazandjian et al. (2014). | `fda-202570s006-ltr`, `pmid-25170012` |
| Sep 2014 | ROS1+ lung cancer results published | Shaw et al. (NEJM), a separate PROFILE 1001 group: tumors shrank in 72% of 50 patients with ROS1-rearranged lung cancer; median progression-free survival 19.2 months. Opens a second clinical use. | `pmid-25264305` |
| Dec 2014 | Beats chemotherapy as first treatment | PROFILE 1014 (Solomon et al., NEJM), 343 untreated patients: progression-free survival 10.9 vs 7.0 months and response 74% vs 45%. Common side effects: vision problems, diarrhea, nausea, swelling. | `pmid-25470694` |
| Mar 2016 | FDA approval for ROS1+ lung cancer | Supplement S-016 adds metastatic ROS1+ lung cancer, based on a 66% response rate by independent review in the PROFILE 1001 ROS1 group. | `fda-202570s016-lbl` |
| Jun 2017 | Alectinib outperforms crizotinib as first treatment | ALEX (Peters et al., NEJM), 303 untreated ALK+ patients: alectinib held cancer off longer (hazard ratio 0.47). Crizotinib loses its place as preferred first ALK treatment but stays approved. | `pmid-28586279` |
| Aug 2017 | Children's trial results in ALCL and IMT | Mossé et al. (J Clin Oncol), ADVL0912: 26 children with relapsed ALK+ ALCL and 14 with ALK+ IMT. Response rates were 83–90% in ALCL and 86% in IMT. | `pmid-28787259` |
| Jan 2020 | MET exon 14 lung cancer results published | Drilon et al. (Nature Medicine), a third PROFILE 1001 group: tumors shrank in 32% of 65 patients. A return to the original MET idea; not an FDA-approved use. | `pmid-31932802` |
| Jan 2021 | FDA approval for ALK+ lymphoma (ALCL) | Supplement S-030 approves crizotinib for relapsed or refractory ALK+ systemic ALCL from age 1 and in young adults, based on an 88% response rate in 26 ADVL0912 patients. | `fda-202570s030-ltr` |
| Jul 2022 | FDA approval for ALK+ IMT | Supplement S-033 approves crizotinib for unresectable, recurrent or refractory ALK+ IMT from age 1; 12 of 14 children (ADVL0912) and 5 of 7 adults responded. | `fda-202570s033-lbl` |
| Sep 2023 | FDA approves oral pellet formulation | NDA 217581 adds Xalkori oral pellets (20, 50 and 150 mg), a dosage form intended for children. It refines the same molecule rather than adding a new use. | `fda-217581s000-clinpharmr` |

## Documents

| # | Document | Type | Node file |
|---|---|---|---|
| 01 | [An orally available small-molecule inhibitor of c-Met, PF-2341066, exhibits cytoreductive antitumor efficacy through antiproliferative and antiangiogenic mechanisms](https://pubmed.ncbi.nlm.nih.gov/17483355/) | Paper | `01_pmid-17483355.json` |
| 02 | [US 7,230,098 B2 – Aminoheteroaryl compounds as protein kinase inhibitors](https://patents.google.com/patent/US7230098) | Patent | `02_pat-us7230098b2.json` |
| 03 | [Identification of the transforming EML4–ALK fusion gene in non-small-cell lung cancer](https://www.nature.com/articles/nature05945) | Paper | `03_pmid-17625570.json` |
| 04 | [Cytoreductive antitumor activity of PF-2341066, a novel inhibitor of anaplastic lymphoma kinase and c-Met, in experimental models of anaplastic large-cell lymphoma](https://pubmed.ncbi.nlm.nih.gov/18089725/) | Paper | `04_pmid-18089725.json` |
| 05 | [A Study of Oral PF-02341066, a C-Met/Hepatocyte Growth Factor Tyrosine Kinase Inhibitor, in Patients With Advanced Cancer (NCT00585195 / PROFILE 1001)](https://clinicaltrials.gov/study/NCT00585195) | Clinical trial | `05_nct-00585195.json` |
| 06 | [Phase 2, Open-Label Single Arm Study of the Efficacy and Safety of PF-02341066 in Patients With Advanced NSCLC Harboring a Translocation or Inversion Involving the ALK Gene Locus (NCT00932451 / PROFILE 1005)](https://clinicaltrials.gov/study/NCT00932451) | Clinical trial | `06_nct-00932451.json` |
| 07 | [A Phase 1/2 Study of Crizotinib (PF-02341066), an Oral Small Molecule Inhibitor of Anaplastic Lymphoma Kinase (ALK) and C-Met, in Children With Relapsed/Refractory Solid Tumors and Anaplastic Large Cell Lymphoma (NCT00939770 / COG ADVL0912)](https://cdn.clinicaltrials.gov/large-docs/70/NCT00939770/Prot_SAP_ICF_001.pdf) | Clinical trial | `07_nct-00939770.json` |
| 08 | [Crizotinib in ALK-Rearranged Inflammatory Myofibroblastic Tumor](https://pubmed.ncbi.nlm.nih.gov/20979472/) | Paper | `08_pmid-20979472.json` |
| 09 | [Anaplastic Lymphoma Kinase Inhibition in Non–Small-Cell Lung Cancer](https://pubmed.ncbi.nlm.nih.gov/20979469/) | Paper | `09_pmid-20979469.json` |
| 10 | [US 7,825,137 B2 – Method of treating abnormal cell growth](https://patents.google.com/patent/US7825137) | Patent | `10_pat-us7825137b2.json` |
| 11 | [US 7,858,643 B2 – Enantiomerically pure aminoheteroaryl compounds as protein kinase inhibitors](https://patents.google.com/patent/US7858643) | Patent | `11_pat-us7858643b2.json` |
| 12 | [Structure Based Drug Design of Crizotinib (PF-02341066), a Potent and Selective Dual Inhibitor of Mesenchymal–Epithelial Transition Factor (c-MET) Kinase and Anaplastic Lymphoma Kinase (ALK)](https://pubmed.ncbi.nlm.nih.gov/21812414/) | Paper | `12_pmid-21812414.json` |
| 13 | [FDA Approval of Xalkori – Summary Review (NDA 202570)](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2011/202570Orig1s000SumR.pdf) | FDA summary review | `13_fda-202570s000-sumr.json` |
| 14 | [FDA Approval of Xalkori – Approval Letter (NDA 202570)](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2011/202570Orig1s000Approv.pdf) | FDA approval letter | `14_fda-202570s000-approv.json` |
| 15 | [Incorporation of crizotinib into the NCCN guidelines](https://pubmed.ncbi.nlm.nih.gov/22157552/) | Paper (guideline commentary) | `15_pmid-22157552.json` |
| 16 | [ROS1 rearrangements define a unique molecular class of lung cancers](https://pubmed.ncbi.nlm.nih.gov/22215748/) | Paper | `16_pmid-22215748.json` |
| 17 | [Crizotinib for the Treatment of ALK-Rearranged Non-Small Cell Lung Cancer: A Success Story to Usher in the Second Decade of Molecular Targeted Therapy in Oncology](https://pmc.ncbi.nlm.nih.gov/articles/PMC3500356/) | Review | `17_pmid-22989574.json` |
| 18 | [Crizotinib versus Chemotherapy in Advanced ALK-Positive Lung Cancer](https://pubmed.ncbi.nlm.nih.gov/23724913/) | Paper | `18_pmid-23724913.json` |
| 19 | [Supplement Approval S-006 – conversion to regular approval (NDA 202570)](https://py2.docketalarm.com/FDA/Orange_Book/202570/XALKORI/SUPPL-6/2-Letter) | FDA approval letter | `19_fda-202570s006-ltr.json` |
| 20 | [FDA Approval Summary: Crizotinib for the Treatment of Metastatic Non-Small Cell Lung Cancer With Anaplastic Lymphoma Kinase Rearrangements](https://pubmed.ncbi.nlm.nih.gov/25170012/) | Paper | `20_pmid-25170012.json` |
| 21 | [Crizotinib in ROS1-Rearranged Non-Small-Cell Lung Cancer](https://pubmed.ncbi.nlm.nih.gov/25264305/) | Paper | `21_pmid-25264305.json` |
| 22 | [First-Line Crizotinib versus Chemotherapy in ALK-Positive Lung Cancer](https://pubmed.ncbi.nlm.nih.gov/25470694/) | Paper | `22_pmid-25470694.json` |
| 23 | [XALKORI Prescribing Information – adds ROS1-positive NSCLC (NDA 202570 S-016)](https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/202570s016lbl.pdf) | FDA label | `23_fda-202570s016-lbl.json` |
| 24 | [Alectinib versus Crizotinib in Untreated ALK-Positive Non-Small-Cell Lung Cancer](https://pubmed.ncbi.nlm.nih.gov/28586279/) | Paper | `24_pmid-28586279.json` |
| 25 | [Targeting ALK With Crizotinib in Pediatric Anaplastic Large Cell Lymphoma and Inflammatory Myofibroblastic Tumor: A Children's Oncology Group Study](https://pubmed.ncbi.nlm.nih.gov/28787259/) | Paper | `25_pmid-28787259.json` |
| 26 | [Antitumor activity of crizotinib in lung cancers harboring a MET exon 14 alteration](https://pubmed.ncbi.nlm.nih.gov/31932802/) | Paper | `26_pmid-31932802.json` |
| 27 | [Supplement Approval S-030 – pediatric and young adult ALK-positive ALCL (NDA 202570)](https://py2.docketalarm.com/FDA/Orange_Book/202570/XALKORI/SUPPL-30/2-Letter) | FDA approval letter | `27_fda-202570s030-ltr.json` |
| 28 | [XALKORI Prescribing Information – adds ALK-positive IMT (NDA 202570 S-033)](https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/202570s033lbl.pdf) | FDA label | `28_fda-202570s033-lbl.json` |
| 29 | [Clinical Pharmacology Review – XALKORI oral pellets (NDA 217581)](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/217581Orig1s000ClinPharmR.pdf) | FDA clinical pharmacology review | `29_fda-217581s000-clinpharmr.json` |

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
| `statistics` | Verbatim result sentences, each with a parsed `values` array and the trial it reports |
| `logistics` | Monetization, funding, submission requirements, document section headings |
| `references` | Reference count and adjacent studies, parsed into innovation/indication/target |
| `variables` | Ethics, population, geography, side effects, SES barriers, data availability |
| `negative_indicators` | Side effects and uncertainty, each with parsed values; risk–benefit assessment |
| `promise_level` | Claims about therapeutic or diagnostic potential |
| `future_direction` | Stated next steps, open questions, postmarketing requirements |
| `paper_distribution` | Target biology, results, discussion |

Quantitative claims appear twice: once as the verbatim sentence in `text`, and once decomposed into a `values` array with `measure`, `comparator`, `value`, `unit`, and `context`. This keeps the extraction auditable against the source while allowing figures to be compared across nodes.


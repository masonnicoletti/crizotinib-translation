/*
 * Display settings for the network. Edit freely; data.js holds the documents and links.
 */
window.NETWORK_CONFIG = {
  title: "Crizotinib Network",
  subtitle: "",  // optional line under the title; leave empty for none

  // Lanes, top to bottom. Any "use" in the data that is missing here is added at the bottom.
  // A document's lane is its "lane" field if it has one (patents), otherwise its "use".
  lanes: [
    "Patents",
    "Molecule (all uses)",
    "MET exon 14 lung cancer",
    "ALK+ lymphoma or IMT",
    "ALK+ lung cancer",
    "ROS1+ lung cancer"
  ],

  // Node colour by stage.
  stages: [
    { name: "Discovery",             color: "#b8860b" },
    { name: "Lab testing",           color: "#5e8f2f" },
    { name: "Human trials",          color: "#0d7680" },
    { name: "FDA decision",          color: "#335f73" },
    { name: "Guidelines and use",    color: "#6b4fa0" },
    { name: "Replaced or withdrawn", color: "#990f3d" }
  ],

  // Line style by link type. color "ink" = the page's text colour. dash: "" solid, "6 4" dashed, "2 4" dotted.
  linkTypes: [
    { name: "builds on",  color: "ink",     dash: "",    meaning: "Uses the older work as its reason or its basis." },
    { name: "extends",    color: "#14909b", dash: "",    meaning: "Takes the older result somewhere new: from lab to people, or to a new disease or setting." },
    { name: "confirms",   color: "ink",     dash: "6 4", meaning: "Gets the same answer with an independent or stronger study." },
    { name: "updates",    color: "#8a7f7a", dash: "2 4", meaning: "Same trial, newer or re-checked numbers." },
    { name: "challenges", color: "#990f3d", dash: "",    meaning: "Contradicts, limits or outperforms the older result." }
  ],

  // Optional hand tweaks. Everything is laid out automatically; use these only to untangle a crowded spot.
  //   laneGap: vertical space between lanes, in pixels.
  //   nudge: move a document up (negative) or down (positive) from its lane, in pixels.
  //   bend:  curve a link "FROM>TO" sideways, in pixels: positive bows it down (or right), negative up (or left).
  layout: {
    laneGap: 90,
    nudge: {
      "pmid-17483355": -14, "nct-00585195": 14,
      "pat-us7825137b2": -15, "pat-us7858643b2": 15,
      "fda-202570s000-sumr": 28, "fda-202570s000-approv": -28, "pmid-22157552": -56,
      "pmid-23724913": 0, "fda-202570s006-ltr": -28, "pmid-25170012": -28, "pmid-25470694": 0
    },
    bend: {
      "pmid-20979469>nct-00585195": -40,
      "pmid-22215748>nct-00585195": 70,
      "pmid-22157552>pmid-20979469": -20,
      "pmid-22989574>pmid-20979469": 0,
      "pmid-25264305>pmid-20979469": -40,
      "fda-202570s000-sumr>nct-00932451": 30,
      "pmid-23724913>fda-202570s000-sumr": 30,
      "pmid-25170012>fda-202570s000-sumr": 50,
      "fda-202570s030-ltr>pmid-18089725": -62,
      "pmid-28787259>nct-00939770": -40,
      "pmid-28787259>pmid-20979472": -28,
      "fda-202570s033-lbl>pmid-28787259": -34,
      "fda-202570s030-ltr>pmid-28787259": -22,
      "fda-202570s033-lbl>fda-202570s030-ltr": -18
    }
  },

  // Document selected when the page opens; leave empty to open with nothing selected.
  // A link ending in #pmid-20979469 or #09 still opens that document.
  startWith: ""
};

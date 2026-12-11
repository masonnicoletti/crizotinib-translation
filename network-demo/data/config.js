/*
 * Display settings for the network. Edit freely; data.js holds the documents,
 * findings and links (regenerate it from the spreadsheet with tools/xlsx_to_data.py).
 */
window.NETWORK_CONFIG = {
  title: "Crizotinib Network",
  subtitle: "",  // optional line under the title; leave empty for none

  // Lanes, top to bottom. Any "use" in the data that is missing here is added at the bottom.
  lanes: [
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
  //   nudge: move a document up (negative) or down (positive) from its lane, in pixels.
  //   bend:  curve a link "FROM>TO" up (negative) or down (positive), in pixels.
  layout: {
    nudge: { D10: -22, D11: 20 },
    bend: {
      "D06>D02": -55, "D07>D06": -22, "D07>D05": 40, "D08>D07": -30, "D09>D06": 45,
      "D12>D09": 32, "D13>D11": -28, "D14>D01": -150, "D15>D03": -38, "D16>D15": -22
    }
  },

  // Document selected when the page opens (or use a link ending in #D06).
  startWith: "D06"
};

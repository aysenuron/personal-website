// Service design projects. Tērvete has a hand-built case study (TerveteCase),
// so it only needs the facts for the right-hand column here.
const service = [
  {
    id: 1,
    slug: "tervete",
    type: "service-design",
    custom: "tervete",
    title: "Odiseja",
    description:
      "A service design proposal for LVM Nature Park Tērvete: an app, a sticker book, a two-sided map and a sticker post at every stop.",
    time: "October–December 2026",
    theme: { bg: "#FEFFE8", ink: "#21473A" },
    facts: [
      ["Client", "LVM Nature Park Tērvete (Latvia's State Forests)"],
      ["Context", "MA SDSI, module 1, group project"],
      ["Team", "Ayşenur Onaran, Isabela Novaes Silva, Khalid Elwaleed, Ozioma Sarah Eze, Pratika Chhajed"],
      ["My role", "Every stage, from field research to the final pitch"],
    ],
    navLinks: [["/projects/tervete/odiseja-zine.pdf", "Read the zine (PDF) ↗"]],
    chapters: [
      ["summary", "01 Summary"],
      ["brief", "02 The brief"],
      ["field", "03 Field trip"],
      ["workshop", "04 Workshop"],
      ["personas", "05 Personas"],
      ["today", "06 User journey (as is)"],
      ["question", "07 Our question"],
      ["solution", "08 Solution"],
      ["journey-solution", "09 User journey (solution)"],
      ["test", "10 Prototype test"],
      ["next", "11 What's next"],
    ],
  },
];

export default service;

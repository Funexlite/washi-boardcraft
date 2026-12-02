/*
    columnOrder -> the order of the columns (a list of column ids)
    columns     -> { id: { id, title, tape, cardIds: [...] } }  (cardIds is the card order)
    cards       -> { id: { id, title } }
*/
export const initialBoard = {
  columnOrder: ["next", "doing", "done"],
  columns: {
    next: { id: "next", title: "Up next", tape: "mustard", cardIds: ["c1", "c2", "c3"] },
    doing: { id: "doing", title: "In progress", tape: "sky", cardIds: ["c4", "c5"] },
    done: { id: "done", title: "Done", tape: "mint", cardIds: ["c6"] },
  },
  cards: {
    c1: { id: "c1", title: "Write a cover letter for the web dev internship" },
    c2: { id: "c2", title: "Deploy Kovamart to Vercel" },
    c3: { id: "c3", title: "Add screenshots to every README" },
    c4: { id: "c4", title: "Finish the GitHub profile finder" },
    c5: { id: "c5", title: "Read about React error boundaries" },
    c6: { id: "c6", title: "Build the Kovamart cart page" },
  },
};

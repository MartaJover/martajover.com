export type ReadingItem = {
  title: string;
  author: string;
  type: "book" | "article" | "course";
  url?: string;
};

export const readingNow: ReadingItem[] = [
  {
    title: "Refactoring UI",
    author: "Adam Wathan & Steve Schoger",
    type: "book",
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    type: "book",
  },
  {
    title: "JavaScript.info",
    author: "javascript.info",
    type: "course",
    url: "https://javascript.info",
  },
];

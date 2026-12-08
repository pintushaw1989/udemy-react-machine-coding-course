export const initialComments = [
  {
    id: 1,
    author: "Alice",
    content: "This is the first comment!",
    replies: [
      {
        id: 2,
        author: "Bob",
        content: "I agree with you, Alice.",
        replies: [
          {
            id: 3,
            author: "Charlie",
            content: "Me too!",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 4,
    author: "Dave",
    content: "Another top-level comment.",
    replies: [],
  },
];

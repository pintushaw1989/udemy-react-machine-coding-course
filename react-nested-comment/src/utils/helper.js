export const addReplyToComment = (comments, parentId, newReply) => {
  return comments.map((comment) => {
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...comment.replies, newReply],
      };
    } else if (comment.replies.length > 0) {
      return {
        ...comment,
        replies: addReplyToComment(comment.replies, parentId, newReply),
      };
    }

    return comment;
  });
};

export const updateCommentInTree = (comments, commentId, newText) => {
  return comments.map((comment) => {
    if (comment.id === commentId) {
      return {
        ...comment,
        content: newText,
      };
    } else if (comment.replies.length > 0) {
      return {
        ...comment,
        replies: updateCommentInTree(comment.replies, commentId, newText),
      };
    }

    return comment;
  });
};

export const deleteCommentFromTree = (comments, commentId) => {
  return comments
    .filter((comment) => comment.id !== commentId)
    .map((comment) => ({
      ...comment,
      replies: deleteCommentFromTree(comment.replies, commentId),
    }));
};

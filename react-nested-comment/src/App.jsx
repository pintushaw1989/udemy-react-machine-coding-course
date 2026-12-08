import "./styles.css";
import { initialComments } from "./data/comment-data";
import { useState } from "react";
import Comment from "./components/Comment";
import {
  addReplyToComment,
  updateCommentInTree,
  deleteCommentFromTree,
} from "./utils/helper";

export default function App() {
  const [comments, setComments] = useState(initialComments);
  const [newCommentText, setNewCommentText] = useState("");

  const handleTopLevelComment = () => {
    if (newCommentText.trim() === "") return;

    const newComment = {
      id: Date.now(),
      author: "You",
      content: newCommentText,
      replies: [],
    };

    setComments([newComment, ...comments]);
    setNewCommentText("");
  };

  const handleReply = (parentId, replyText) => {
    // console.log(parentId, replyText);

    const newReply = {
      id: Date.now(),
      author: "You",
      content: replyText,
      replies: [],
    };

    setComments((prevComments) =>
      addReplyToComment(prevComments, parentId, newReply),
    );
  };

  const handleEdit = (parentId, newText) => {
    setComments((prevComments) =>
      updateCommentInTree(prevComments, parentId, newText),
    );
  };

  const handleDelete = (commentId) => {
    setComments((prevComments) =>
      deleteCommentFromTree(prevComments, commentId),
    );
  };

  return (
    <div className="app">
      <h2>React Nested Comment</h2>
      <div className="new-comment-box">
        <textarea
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          placeholder="Add a new comment..."
          rows={3}
        ></textarea>

        <button onClick={handleTopLevelComment}>Add Comment</button>
      </div>

      <h3>Comments and replies</h3>

      <div className="comment-list">
        {comments?.map((comment) => (
          <Comment
            key={comment.id}
            comment={comment}
            onReply={handleReply}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

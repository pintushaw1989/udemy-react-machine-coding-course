import { useState } from "react";

const Comment = ({ comment, onReply, onEdit, onDelete }) => {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");

  const handleSubmitReply = () => {
    if (replyText.trim() === "") return;

    onReply(comment.id, replyText);
    setReplyText("");
    setIsReplying(false);
  };

  const handleEditStart = () => {
    setIsEditing(true);
    setEditText(comment.content);
  };

  const handleEditSave = () => {
    if (editText.trim() === "") return;

    onEdit(comment.id, editText);
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setIsEditing(false);
    setEditText("");
  };

  return (
    <div className="comment">
      <div className="comment-header">
        <strong>{comment.author}</strong>
      </div>
      <div className="comment-section">
        {isEditing ? (
          <div className="edit-box">
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            ></textarea>
            <div className="comment-actions">
              <button onClick={handleEditSave}>Save</button>
              <button onClick={handleEditCancel}>Cancel</button>
            </div>
          </div>
        ) : (
          <>
            <div className="comment-content">{comment.content}</div>

            <div className="comment-actions">
              <button onClick={() => setIsReplying(!isReplying)}>Reply</button>
              {comment.author === "You" && (
                <button onClick={handleEditStart}>Edit</button>
              )}
              {comment.author === "You" && (
                <button onClick={() => onDelete(comment.id)}>Delete</button>
              )}
            </div>
          </>
        )}
      </div>

      {isReplying && (
        <div className="reply-box">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a reply..."
            rows={2}
          ></textarea>
          <button onClick={handleSubmitReply}>Submit</button>
        </div>
      )}

      {comment.replies.length > 0 && (
        <div className="replies">
          {comment.replies.map((reply) => (
            <Comment
              key={reply.id}
              comment={reply}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Comment;

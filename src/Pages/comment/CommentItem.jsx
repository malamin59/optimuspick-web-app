import React from "react";

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const CommentItem = ({ comment }) => {
  return (
    <div
      className="
        flex items-start gap-3
        bg-white/70 backdrop-blur-xl
        border border-gray-100
        p-4 rounded-2xl
        shadow-sm hover:shadow-lg
        transition
        w-full
      "
    >
      {/* Avatar */}
      {comment.photoURL ? (
        <img
          src={comment.photoURL}
          alt={comment.name}
          className="w-10 h-10 rounded-full object-cover border"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold">
          {comment.name?.charAt(0)}
        </div>
      )}

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">{comment.name}</h2>
          {comment.created_at && (
            <span className="text-[10px] text-gray-400">
              {formatDate(comment.created_at)}
            </span>
          )}
        </div>

        <p className="text-xs text-gray-500">{comment.email}</p>

        <p className="text-sm font-semibold mt-2">
          {comment.title}
        </p>

        <p className="text-xs text-gray-600 mt-1 line-clamp-2">
          {comment.description}
        </p>
      </div>
    </div>
  );
};

export default CommentItem;




// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   FaRegThumbsUp,
//   FaRegComment,
//   FaShare,
//   FaRetweet,
// } from "react-icons/fa";
// import { BiDislike, BiSmile } from "react-icons/bi";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import dynamic from "next/dynamic";
// import { toast } from "react-toastify";
// import { useDispatch, useSelector } from "react-redux";
// import { selectCurrentUser, toggleSaveItem } from "../store/userSlice";

// const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

// const Avatar = ({ name, avatar, username }) => {
//   if (avatar) {
//     return (
//       <Link href={`/profile/${username}`} onClick={(e) => e.stopPropagation()}>
//         <img
//           src={avatar}
//           alt={name}
//           className="w-10 h-10 rounded-full cursor-pointer hover:opacity-90"
//         />
//       </Link>
//     );
//   }
//   const initials = name
//     .split(" ")
//     .map((n) => n[0])
//     .join("")
//     .toUpperCase()
//     .slice(0, 2);
//   return (
//     <Link href={`/profile/${username}`} onClick={(e) => e.stopPropagation()}>
//       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold cursor-pointer hover:opacity-90">
//         {initials}
//       </div>
//     </Link>
//   );
// };

// export default function PostCard({
//   post,
//   mode = "feed", // feed or activity
//   onLike,
//   onDislike,

//   onRepost,
//   onAddComment,
//   onPollVote,
//   onShare,
// }) {
//   const router = useRouter();
//   const isActivity = mode === "activity";
//  const dispatch = useDispatch();
//   const currentUser = useSelector(selectCurrentUser);

//   const [showCommentBox, setShowCommentBox] = useState(false);
//   const [commentText, setCommentText] = useState("");
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);
//   const [showFullContent, setShowFullContent] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   // Poll state management
//   const [pollVotes, setPollVotes] = useState(
//     post.poll?.votes ?? Array(post.poll?.options?.length || 0).fill(0)
//   );
//   const [pollSelected, setPollSelected] = useState(post.pollSelection ?? null);
//   const [pollVoted, setPollVoted] = useState(post.pollVoted ?? false);

//   const likes = post.likes ?? 0;
//   const dislikes = post.dislikes ?? 0;
//   const commentsCount = post.comments ? post.comments.length : 0;
//   const reposts = post.reposts ?? 0;

//   const content =
//     (post.content || "").length > 300 && !showFullContent
//       ? post.content.slice(0, 300) + "..."
//       : post.content;

//   // ===================== Handlers ===================== //

//   const handleCommentSubmit = () => {
//     if (!commentText.trim()) return;
//     onAddComment?.(post.id, commentText);
//     setCommentText("");
//     setShowEmojiPicker(false);
//     toast.success("Comment added");
//   };

//   const handleCopyLink = (e) => {
//     e.stopPropagation();
//     const url = `${window.location.origin}/post/${post.id}`;
//     navigator.clipboard.writeText(url);
//     toast.info("Link copied to clipboard");
//     setMenuOpen(false);
//   };

//   // const handleSaveFromMenu = (e) => {
//   //   e.stopPropagation();
//   //   onSave?.(post.id);
//   //   toast.success(post.saved ? "Removed from saved" : "Saved post");
//   //   setMenuOpen(false);
//   // };

//   const handleSaveFromMenu = (e) => {
//     e.stopPropagation();
//     // dispatch generic toggle action
//     dispatch(toggleSaveItem({ type: "posts", id: post.id }));

//     toast.success(post.saved ? "Removed from saved" : "Saved post");
//     setMenuOpen(false);
//   };
//   const onRepostClick = (e) => {
//     e.stopPropagation();
//     if (isActivity) router.push(`/post/${post.id}`);
//     else {
//       onRepost?.(post.id);
//       toast.success("Reposted");
//     }
//   };

//    const onShareClick = (e) => {
//     e.stopPropagation();
//     if (isActivity) router.push(`/post/${post.id}`);
//     else {
//       const url = `${window.location.origin}/post/${post.id}`;
//       if (navigator.share) {
//         navigator.share({ title: "Post", url }).catch(() => {
//           navigator.clipboard.writeText(url);
//           toast.info("Link copied");
//         });
//       } else {
//         navigator.clipboard.writeText(url);
//         toast.info("Link copied");
//       }
//       onShare?.(post.id);
//     }
//   };

//   const onLikeClick = (e) => {
//     e.stopPropagation();
//     onLike?.(post.id);
//   };
//   const onDislikeClick = (e) => {
//     e.stopPropagation();
//     onDislike?.(post.id);
//   };

//   const onPollOptionClick = (e, idx) => {
//     e.stopPropagation();
//     if (isActivity) {
//       router.push(`/post/${post.id}`);
//     } else {
//       if (!pollVoted) {
//         const updatedVotes = [...pollVotes];
//         updatedVotes[idx] = (updatedVotes[idx] || 0) + 1;
//         setPollVotes(updatedVotes);
//         setPollSelected(idx);
//         setPollVoted(true);
//         onPollVote?.(post.id, idx); // notify parent if needed
//       }
//     }
//   };

//   const onCommentBtn = (e) => {
//     e.stopPropagation();
//     if (isActivity) router.push(`/post/${post.id}`);
//     else setShowCommentBox((s) => !s);
//   };

//   const onCardClick = () => {
//     if (isActivity) router.push(`/post/${post.id}`);
//   };

//   // ===================== Render ===================== //
//   return (
//     <div
//       className="bg-[#0f172a] border border-gray-700 rounded-xl p-4 shadow-md hover:shadow-lg transition cursor-pointer relative"
//       onClick={onCardClick}
//     >
//       {/* Header */}
//       <div className="flex justify-between gap-3 mb-3">
//         <div className="flex items-center gap-2">
//           <Avatar
//             name={post.user.name}
//             avatar={post.user.avatar}
//             username={post.user.username}
//           />
//           <div>
//             <Link
//               href={`/profile/${post.user.username}`}
//               onClick={(e) => e.stopPropagation()}
//               className="text-white font-semibold hover:underline"
//             >
//               {post.user.name}
//             </Link>
//             <p className="text-gray-400 text-sm">
//               @{post.user.username} · {post.user.time}
//             </p>
//           </div>
//         </div>

//         {/* 3-dots menu */}
//         <div className="relative">
//           <BsThreeDotsVertical
//             className="text-gray-500 hover:text-gray-300 cursor-pointer"
//             onClick={(e) => {
//               e.stopPropagation();
//               setMenuOpen((s) => !s);
//             }}
//           />
//           {menuOpen && (
//             <div
//               className="absolute right-0 mt-2 w-44 bg-[#1e293b] border border-gray-700 rounded-lg shadow-lg z-50"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {!isActivity && (
//                 <button
//                   onClick={handleSaveFromMenu}
//                   className="w-full text-left px-4 py-2 text-gray-200 hover:bg-[#334155]"
//                 >
//                   {post.saved ? "Unsave" : "Save"}
//                 </button>
//               )}
//               <button
//                 onClick={handleCopyLink}
//                 className="w-full text-left px-4 py-2 text-gray-200 hover:bg-[#334155]"
//               >
//                 Copy link
//               </button>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   toast.warning("Reported");
//                   setMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-red-400 hover:bg-[#334155]"
//               >
//                 Report
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Content */}
//       <p className="text-gray-200 mb-3">
//         {content}
//         {(post.content || "").length > 300 && !showFullContent && (
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               setShowFullContent(true);
//             }}
//             className="ml-2 text-blue-400 hover:underline"
//           >
//             more
//           </button>
//         )}
//       </p>

//       {/* Image */}
//       {post.type === "image" && post.image && (
//         <div className="rounded-lg overflow-hidden mb-3" onClick={(e) => e.stopPropagation()}>
//           <img src={post.image} alt="post" className="w-full object-cover" />
//         </div>
//       )}

//       {/* Poll */}
// {/* {post.poll && (
//   <div className="mb-3 space-y-2">
//     {(() => {
//       const totalVotes = post.poll.votes.reduce((a, b) => a + b, 0);

//       return post.poll.options.map((opt, idx) => {
//         const pct = totalVotes ? Math.round((post.poll.votes[idx] / totalVotes) * 100) : 0;
//         const selected = post.pollSelection === idx;

//         return (
//           <button
//             key={idx}
//             onClick={() => onPollVote(post.id, idx)}
//             disabled={post.pollVoted && !selected}
//             className={`w-full flex justify-between px-3 py-2 rounded-lg text-sm transition-colors
//              ${selected ? "bg-blue-600 text-white" : "bg-[#071029] text-gray-300 hover:bg-[#1a2035]"}`}
//           >
//             <span>{opt}</span>
//             <span>{pct}%</span>
//           </button>
//         );
//       });
//     })()}
//   </div>
// )} */}

// {post.poll && (
//   <div className="mb-3 space-y-2">
//     {(() => {
//       const totalVotes = post.poll.votes.reduce((a, b) => a + b, 0);

//       return post.poll.options.map((opt, idx) => {
//         const pct = totalVotes ? Math.round((post.poll.votes[idx] / totalVotes) * 100) : 0;
//         const selected = post.pollSelection === idx;

//         return (
//           <button
//             key={idx}
//             onClick={() => onPollVote(post.id, idx)}
//             className={`w-full flex justify-between px-3 py-2 rounded-lg text-sm transition-colors
//               ${selected ? "bg-blue-600 text-white" : "bg-[#071029] text-gray-300 hover:bg-[#1a2035]"}
//             `}
//           >
//             <span>{opt}</span>
//             <span>{pct}%</span>
//           </button>
//         );
//       });
//     })()}
//   </div>
// )}

//       {/* Actions */}
//       <div className="flex justify-between gap-3 mb-2">
//         <button
//           onClick={onLikeClick}
//           className={`flex items-center gap-2 px-3 py-1 rounded-full text-white transition ${
//             post.liked ? "bg-[#06203b] text-blue-300" : "hover:bg-[#071029]"
//           }`}
//         >
//           <FaRegThumbsUp />
//           <span className="text-sm">{likes}</span>
//         </button>
//         <button
//           onClick={onDislikeClick}
//           className={`flex items-center gap-2 px-3 py-1 rounded-full text-white transition ${
//             post.disliked ? "bg-[#2b0505] text-red-400" : "hover:bg-[#071029]"
//           }`}
//         >
//           <BiDislike />
//           <span className="text-sm">{dislikes}</span>
//         </button>
//         <button
//           onClick={onCommentBtn}
//           className="flex items-center gap-2 px-3 py-1 rounded-full text-white hover:bg-[#071029]"
//         >
//           <FaRegComment />
//           <span className="text-sm">{commentsCount}</span>
//         </button>
//         <button
//           onClick={onRepostClick}
//           className={`flex items-center gap-2 px-3 py-1 rounded-full hover:cursor-pointer transition ${
//             post.reposted ? "bg-[#332b11] text-gray-200" : "hover:bg-[#071029] text-white"
//           }`}
//         >
//           <FaRetweet />
//           <span className="text-sm">{reposts}</span>
//         </button>
//         <button
//           onClick={onShareClick}
//           className="flex items-center gap-2 px-3 py-1 rounded-full hover:bg-[#071029] text-white"
//         >
//           <FaShare />
//         </button>
//       </div>

//       {/* Comment box */}
//       {!isActivity && showCommentBox && (
//         <div className="mt-3 relative" onClick={(e) => e.stopPropagation()}>
//           <input
//             placeholder="Write a comment..."
//             value={commentText}
//             onChange={(e) => setCommentText(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleCommentSubmit()}
//             className="w-full px-3 py-2 rounded-lg bg-[#0b1324] text-white text-sm outline-none pr-10"
//           />
//           <button
//             onClick={() => setShowEmojiPicker((s) => !s)}
//             className="absolute right-2 hover:cursor-pointer top-2 text-gray-400 hover:text-white"
//           >
//             <BiSmile size={20} />
//           </button>
//           {showEmojiPicker && (
//             <div className="absolute right-0 mt-2 z-50">
//               <EmojiPicker
//                 onEmojiClick={(emojiData) =>
//                   setCommentText((prev) => prev + emojiData.emoji)
//                 }
//               />
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }



// // components/PostCard.jsx
// "use client";
// import React, { useState, useMemo } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   FaRegThumbsUp,
//   FaRegComment,
//   FaShare,
//   FaRetweet,
// } from "react-icons/fa";
// import { BiDislike, BiSmile } from "react-icons/bi";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import dynamic from "next/dynamic";
// import { toast } from "react-toastify";
// import { useDispatch } from "react-redux";
// import { toggleSaveItem } from "../store/userSlice";

// const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

// const Avatar = ({ name, avatar, username }) => {
//   if (avatar) {
//     return (
//       <Link href={`/profile/${username}`} onClick={(e) => e.stopPropagation()}>
//         <img
//           src={avatar}
//           alt={name}
//           className="w-10 h-10 rounded-full cursor-pointer hover:opacity-90"
//         />
//       </Link>
//     );
//   }
//   const initials = name
//     .split(" ")
//     .map((n) => n[0])
//     .join("")
//     .toUpperCase()
//     .slice(0, 2);
//   return (
//     <Link href={`/profile/${username}`} onClick={(e) => e.stopPropagation()}>
//       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold cursor-pointer hover:opacity-90">
//         {initials}
//       </div>
//     </Link>
//   );
// };

// export default function PostCard({
//   post,
//   mode = "feed",
//   onLike,
//   onDislike,
//   onRepost,
//   onAddComment,
//   onEditComment,
//   onDeleteComment,
//   onLikeComment,
//   onPollVote,
//   onShare,
// }) {
//   const router = useRouter();
//   const isActivity = mode === "activity";
//   const dispatch = useDispatch();

//   // comment / reply state
//   const [showCommentBox, setShowCommentBox] = useState(false);
//   const [commentText, setCommentText] = useState("");
//   const [replyTarget, setReplyTarget] = useState(null); // { id, name } or null
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);

//   // comments pagination per post
//   const [visibleComments, setVisibleComments] = useState(2);

//   // replies expand map { parentId: boolean }
//   const [expandedReplies, setExpandedReplies] = useState({});

//   const likes = post.likes ?? 0;
//   const dislikes = post.dislikes ?? 0;
//   const commentsCount = post.comments ? post.comments.length : 0;
//   const reposts = post.reposts ?? 0;

//   const content =
//     (post.content || "").length > 300 && false
//       ? post.content.slice(0, 300) + "..."
//       : post.content;

//   // prepare comment lists
//   const comments = post.comments || [];
//   // top-level comments (those without replyTo)
//   const topLevelComments = comments.filter((c) => !c.replyTo?.id);
//   // helper to get replies for a comment id
//   const repliesFor = (id) => comments.filter((c) => c.replyTo?.id === id);

//   // === Comment / Reply handlers ===
//   const openCommentBox = (replyTo = null) => {
//     setReplyTarget(replyTo);
//     setShowCommentBox(true);
//     if (replyTo) {
//       setCommentText(`@${replyTo.name} `);
//     }
//   };

//   const handleCommentSubmit = () => {
//     if (!commentText.trim()) return;
//     const replyToId = replyTarget?.id ?? null;
//     const replyToName = replyTarget?.name ?? null;
//     onAddComment?.(post.id, commentText.trim(), replyToId, replyToName);
//     // reset
//     setCommentText("");
//     setReplyTarget(null);
//     setShowEmojiPicker(false);
//     setShowCommentBox(false);
//   };

//   // View more comments logic:
//   const handleLoadMoreComments = () => {
//     const totalTop = topLevelComments.length;
//     if (visibleComments < 10) {
//       setVisibleComments(Math.min(totalTop, 10));
//     } else {
//       setVisibleComments(Math.min(totalTop, visibleComments + 5));
//     }
//   };

//   // toggle replies under a parent comment
//   const toggleReplies = (parentId) => {
//     setExpandedReplies((s) => ({ ...s, [parentId]: !s[parentId] }));
//   };

//   // Actions
//   const onLikeClick = (e) => {
//     e.stopPropagation();
//     onLike?.(post.id);
//   };
//   const onDislikeClick = (e) => {
//     e.stopPropagation();
//     onDislike?.(post.id);
//   };
//   const onRepostClick = (e) => {
//     e.stopPropagation();
//     if (isActivity) router.push(`/post/${post.id}`);
//     else onRepost?.(post.id);
//   };
//   const onShareClick = (e) => {
//     e.stopPropagation();
//     onShare?.(post.id);
//   };

//   const handleSaveFromMenu = (e) => {
//     e.stopPropagation();
//     dispatch(toggleSaveItem({ type: "posts", id: post.id }));
//     toast.success(post.saved ? "Removed from saved" : "Saved post");
//   };

//   return (
//     <div
//       className="bg-[#0f172a] border border-gray-700 rounded-xl p-4 shadow-md hover:shadow-lg transition cursor-pointer relative"
//       onClick={() => isActivity && router.push(`/post/${post.id}`)}
//     >
//       {/* Header */}
//       <div className="flex justify-between gap-3 mb-3">
//         <div className="flex items-center gap-2">
//           <Avatar
//             name={post.user.name}
//             avatar={post.user.avatar}
//             username={post.user.username}
//           />
//           <div>
//             <Link
//               href={`/profile/${post.user.username}`}
//               onClick={(e) => e.stopPropagation()}
//               className="text-white font-semibold hover:underline"
//             >
//               {post.user.name}
//             </Link>
//             <p className="text-gray-400 text-sm">
//               @{post.user.username} · {post.user.time || ""}
//             </p>
//           </div>
//         </div>

//         <div className="relative">
//           <BsThreeDotsVertical
//             className="text-gray-500 hover:text-gray-300 cursor-pointer"
//             onClick={(e) => {
//               e.stopPropagation();
//             }}
//           />
//           {/* Menu simplified - you had menu logic before */}
//         </div>
//       </div>

//       {/* Content */}
//       <p className="text-gray-200 mb-3">{content}</p>

//       {/* Image */}
//       {post.type === "image" && post.image && (
//         <div className="rounded-lg overflow-hidden mb-3" onClick={(e) => e.stopPropagation()}>
//           <img src={post.image} alt="post" className="w-full object-cover" />
//         </div>
//       )}

//       {/* Actions */}
//       <div className="flex justify-between gap-3 mb-2">
//         <button onClick={onLikeClick} className={`flex items-center gap-2 px-3 py-1 rounded-full text-white transition ${post.liked ? "bg-[#06203b] text-blue-300" : "hover:bg-[#071029]"}`}>
//           <FaRegThumbsUp />
//           <span className="text-sm">{likes}</span>
//         </button>

//         <button onClick={onDislikeClick} className={`flex items-center gap-2 px-3 py-1 rounded-full text-white transition ${post.disliked ? "bg-[#2b0505] text-red-400" : "hover:bg-[#071029]"}`}>
//           <BiDislike />
//           <span className="text-sm">{dislikes}</span>
//         </button>

//         <button onClick={(e) => { e.stopPropagation(); setShowCommentBox((s) => !s); }} className="flex items-center gap-2 px-3 py-1 rounded-full text-white hover:bg-[#071029]">
//           <FaRegComment />
//           <span className="text-sm">{commentsCount}</span>
//         </button>

//         <button onClick={onRepostClick} className={`flex items-center gap-2 px-3 py-1 rounded-full hover:cursor-pointer transition ${post.reposted ? "bg-[#332b11] text-gray-200" : "hover:bg-[#071029] text-white"}`}>
//           <FaRetweet />
//           <span className="text-sm">{reposts}</span>
//         </button>

//         <button onClick={onShareClick} className="flex items-center gap-2 px-3 py-1 rounded-full hover:bg-[#071029] text-white">
//           <FaShare />
//         </button>
//       </div>

//       {/* Comment box */}
//       {!isActivity && showCommentBox && (
//         <div className="mt-3 relative" onClick={(e) => e.stopPropagation()}>
//           <input
//             placeholder={replyTarget ? `Replying to ${replyTarget.name}` : "Write a comment..."}
//             value={commentText}
//             onChange={(e) => setCommentText(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleCommentSubmit()}
//             className="w-full px-3 py-2 rounded-lg bg-[#0b1324] text-white text-sm outline-none pr-10"
//           />
//           <button onClick={() => setShowEmojiPicker((s) => !s)} className="absolute right-10 hover:cursor-pointer top-2 text-gray-400 hover:text-white">
//             <BiSmile size={20} />
//           </button>
//           {/* <button onClick={() => handleCommentSubmit()} className="absolute right-2 top-2 text-sm text-blue-400">
//             Send
//           </button> */}

//           {showEmojiPicker && (
//             <div className="absolute right-0 mt-2 z-50">
//               <EmojiPicker onEmojiClick={(emojiData) => setCommentText((prev) => prev + emojiData.emoji)} />
//             </div>
//           )}
//         </div>
//       )}

//       {/* Comments list */}
//       {topLevelComments.length > 0 && (
//         <div className="mt-4 space-y-3">
//           {topLevelComments.slice(0, visibleComments).map((c) => {
//             const replies = repliesFor(c.id);
//             const repliesShown = expandedReplies[c.id] || false;
//             return (
//               <div key={c.id}>
//                 {/* top-level comment */}
//                 <div className="flex gap-3">
//                   <img src={c.user.avatar || "/default-avatar.png"} alt={c.user.name} className="w-8 h-8 rounded-full" />
//                   <div className="flex-1">
//                     <div className="flex items-center gap-2">
//                       <span className="font-semibold text-white text-sm">{c.user.name}</span>
//                       <span className="text-gray-400 text-xs">· {new Date(c.createdAt).toLocaleString()}</span>
//                     </div>
//                     {/* <p className="text-gray-300 text-sm mt-1">{c.content}</p> */}
//                     {/* <div className="flex gap-4 mt-2 text-xs text-gray-400">
//                       <button onClick={(e) => { e.stopPropagation(); openCommentBox({ id: c.id, name: c.user.name }); }} className="hover:underline">Reply</button>
//                     </div> */}
//         <p className="text-gray-300 text-sm mt-1">
//   {c.content}{" "}
//   {c.edited && <span className="text-gray-500 text-xs">(Edited)</span>}
// </p>
//                     <div className="flex gap-4 mt-2 text-xs text-gray-400">
//   <button
//     onClick={(e) => {
//       e.stopPropagation();
//       onLikeComment?.(post.id, c.id);
//     }}
//     className={`hover:underline ${c.liked ? "text-blue-400" : ""}`}
//   >
//     Like {c.likes ? `(${c.likes})` : ""}
//   </button>

//   <button
//     onClick={(e) => {
//       e.stopPropagation();
//       openCommentBox({ id: c.id, name: c.user.name });
//     }}
//     className="hover:underline"
//   >
//     Reply
//   </button>

//   {c.user.username === post.user.username && (
//     <>
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           const newText = prompt("Edit comment:", c.content);
//           if (newText) onEditComment?.(post.id, c.id, newText);
//         }}
//         className="hover:underline"
//       >
//         Edit
//       </button>

//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           if (confirm("Delete this comment?"))
//             onDeleteComment?.(post.id, c.id);
//         }}
//         className="hover:underline text-red-400"
//       >
//         Delete
//       </button>
//     </>
//   )}
// </div>


//                     {/* replies toggle & list */}
//                     {replies.length > 0 && (
//                       <div className="mt-2">
//                         {!repliesShown ? (
//                           <button onClick={(e) => { e.stopPropagation(); toggleReplies(c.id); }} className="text-xs text-blue-400 hover:underline">
//                             View replies ({replies.length})
//                           </button>
//                         ) : (
//                           <div className="mt-2 space-y-2">
//                             {replies.map((r) => (
//                               <div key={r.id} className="ml-10 border-l-2 border-gray-700 pl-4">
//                                 <div className="flex items-center gap-2">
//                                   <img src={r.user.avatar || "/default-avatar.png"} alt={r.user.name} className="w-6 h-6 rounded-full" />
//                                   <div>
//                                     <div className="flex items-center gap-2">
//                                       <span className="font-semibold text-white text-sm">{r.user.name}</span>
//                                       {r.replyTo?.name && <span className="text-gray-400 text-xs">replying to {r.replyTo.name}</span>}
//                                       <span className="text-gray-400 text-xs">· {new Date(r.createdAt).toLocaleString()}</span>
//                                     </div>
//                                     <p className="text-gray-300 text-sm mt-1">{r.content}</p>
//                                     <div className="flex gap-4 mt-1 text-xs text-gray-400">
//                                       <button onClick={(e) => { e.stopPropagation(); openCommentBox({ id: r.id, name: r.user.name }); }} className="hover:underline">Reply</button>
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             ))}
//                             <button onClick={(e) => { e.stopPropagation(); toggleReplies(c.id); }} className="text-xs text-gray-400 hover:underline mt-1">Hide replies</button>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             );
//           })}

//           {/* View more comments */}
//           {/* {topLevelComments.length > visibleComments && (
//             <div>
//               <button onClick={(e) => { e.stopPropagation(); handleLoadMoreComments(); }} className="text-sm text-blue-400 hover:underline">
//                 View more comments
//               </button>
//             </div>
//           )} */}

//           {topLevelComments.length > visibleComments && (
//   <div>
//     <button
//       onClick={(e) => {
//         e.stopPropagation();
//         handleLoadMoreComments();
//       }}
//       className="text-sm text-blue-400 hover:underline"
//     >
//       View more comments
//     </button>
//   </div>
// )}
//         </div>
//       )}
//     </div>
//   );
// }




// components/PostCard.jsx
"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaRegThumbsUp,
  FaRegComment,
  FaShare,
  FaRetweet,
} from "react-icons/fa";
import { BiDislike, BiSmile } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";
import dynamic from "next/dynamic";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { toggleSaveItem } from "../store/userSlice";
import Dropdown from '../components/Dropdown'
const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

const Avatar = ({ name, avatar, username }) => {
  if (avatar) {
    return (
      <Link href={`/profile/${username}`} onClick={(e) => e.stopPropagation()}>
        <img
          src={avatar}
          alt={name}
          className="w-10 h-10 rounded-full cursor-pointer hover:opacity-90"
        />
      </Link>
    );
  }
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  return (
    <Link href={`/profile/${username}`} onClick={(e) => e.stopPropagation()}>
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold cursor-pointer hover:opacity-90">
        {initials}
      </div>
    </Link>
  );
};

export default function PostCard({
  post,
  mode = "feed",
  onLike,
  onDislike,
  onRepost,
  onAddComment,
  onEditComment,
  onDeleteComment,
  onLikeComment,
  onPollVote,
  onShare,
}) {
  const router = useRouter();
  const isActivity = mode === "activity";
  const dispatch = useDispatch();
// const MAX_REPLY_DEPTH = 2;

  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [replyTarget, setReplyTarget] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [visibleComments, setVisibleComments] = useState(2);
  const [expandedReplies, setExpandedReplies] = useState({});
  const [editingComment, setEditingComment] = useState(null); // {id, text}
const [confirmDelete, setConfirmDelete] = useState(null); 
 const [menuOpen, setMenuOpen] = useState(false);
 
  const likes = post.likes ?? 0;
  const dislikes = post.dislikes ?? 0;
  const commentsCount = post.comments ? post.comments.length : 0;
  const reposts = post.reposts ?? 0;
  const comments = post.comments || [];
  const topLevelComments = comments.filter((c) => !c.replyTo?.id);
  const repliesFor = (id) => comments.filter((c) => c.replyTo?.id === id);

  // === handlers ===
  const openCommentBox = (replyTo = null) => {
    setReplyTarget(replyTo);
    setEditingComment(null);
    setShowCommentBox(true);
    setCommentText(replyTo ? `@${replyTo.name} ` : "");
  };

  const handleCommentSubmit = () => {
    if (!commentText.trim()) return;

    if (editingComment) {
      onEditComment?.(post.id, editingComment.id, commentText.trim());
      setEditingComment(null);
      toast.success("Comment updated");
    } else {
      const replyToId = replyTarget?.id ?? null;
      const replyToName = replyTarget?.name ?? null;
      onAddComment?.(post.id, commentText.trim(), replyToId, replyToName);
    }

    setCommentText("");
    setReplyTarget(null);
    setShowEmojiPicker(false);
    setShowCommentBox(false);
  };

  const toggleReplies = (parentId) => {
    setExpandedReplies((s) => ({ ...s, [parentId]: !s[parentId] }));
  };

  const onLikeClick = (e) => {
    e.stopPropagation();
    onLike?.(post.id);
  };
  const onDislikeClick = (e) => {
    e.stopPropagation();
    onDislike?.(post.id);
  };
  const onRepostClick = (e) => {
    e.stopPropagation();
    onRepost?.(post.id);
  };
  const onShareClick = (e) => {
    e.stopPropagation();
    onShare?.(post.id);
  };

  const handleSaveFromMenu = (e) => {
    e.stopPropagation();
    dispatch(toggleSaveItem({ type: "posts", id: post.id }));
    toast.success(post.saved ? "Removed from saved" : "Saved post");
    setMenuOpen(false);
  };

    const handleCopyLink = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/post/${post.id}`;
    navigator.clipboard.writeText(url);
    toast.info("Link copied to clipboard");
    setMenuOpen(false);
  };
  
  const handleEdit = (comment) => {
    setEditingComment(comment);
    setCommentText(comment.content);
    setShowCommentBox(true);
    setReplyTarget(null);
  };

  const handleDelete = (comment) => {
    if (confirm("Delete this comment?")) {
      onDeleteComment?.(post.id, comment.id);
    }
  };
    const handleDeleteClick = (comment) => {
    // Instead of browser confirm, open your custom modal
    setConfirmDelete(comment.id);
  };


  const handleLoadMoreComments = () => {
    const totalTop = topLevelComments.length;
    setVisibleComments(Math.min(totalTop, visibleComments + 5));
  };



  const renderReplies = (parentId, depth = 1) => {
  const replies = repliesFor(parentId);
  const repliesShown = expandedReplies[parentId] || false;
  if (!replies.length) return null;

  // 👇 Only indent once (always 32px for replies)
  const indent = depth > 0 ? 32 : 0;

  return (
    <div className="mt-2">
      {!repliesShown ? (
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleReplies(parentId);
          }}
          className="text-xs text-blue-400 hover:underline"
        >
          View replies ({replies.length})
        </button>
      ) : (
        <div className="mt-2 space-y-3">
          {replies.map((r) => (
            <div
              key={r.id}
              style={{ marginLeft: `${indent}px` }}
              className="relative border-l border-gray-700 pl-4"
            >
              {/* small connector line */}
              <span className="absolute -left-[9px] top-3 w-2 h-[1px] bg-gray-600"></span>

              <div className="flex items-start gap-2">
                <img
                  src={r.user.avatar || "/default-avatar.png"}
                  alt={r.user.name}
                  className="w-6 h-6 rounded-full"
                />

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white text-sm">
                      {r.user.name}
                    </span>

                    {r.replyTo?.name && (
                      <span className="text-gray-400 text-xs">
                        replying to {r.replyTo.name}
                      </span>
                    )}

                    <span className="text-gray-400 text-xs">
                      · {new Date(r.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <p className="text-gray-300 text-sm mt-1">{r.content}</p>

                  <div className="flex gap-4 mt-1 text-xs text-gray-400">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onLikeComment?.(post.id, r.id);
                      }}
                      className={`hover:underline ${
                        r.liked ? "text-blue-400" : ""
                      }`}
                    >
                      Like {r.likes ? `(${r.likes})` : ""}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openCommentBox({ id: r.id, name: r.user.name });
                      }}
                      className="hover:underline"
                    >
                      Reply
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(r);
                      }}
                      className="hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      // onClick={(e) => {
                      //   e.stopPropagation();
                      //   setConfirmDelete(r.id);
                      // }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmDelete(r.id);
                      }}
                      className="hover:underline text-red-400"
                    >
                      Delete
                    </button>
                  </div>

                  {/* 🔁 Recursive replies (unlimited nesting, but same indent) */}
                  {renderReplies(r.id, depth + 1)}
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleReplies(parentId);
            }}
            className="text-xs text-gray-400 hover:underline mt-1 ml-6"
          >
            Hide replies
          </button>
        </div>
      )}
    </div>
  );
};


  return (
    <div
      className="bg-[#0f172a] border border-gray-700 rounded-xl p-4 shadow-md hover:shadow-lg transition cursor-pointer relative"
      onClick={() => isActivity && router.push(`/post/${post.id}`)}
    >
      {/* Header */}
      <div className="flex justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Avatar
            name={post.user.name}
            avatar={post.user.avatar}
            username={post.user.username}
          />
          <div>
            <Link
              href={`/profile/${post.user.username}`}
              onClick={(e) => e.stopPropagation()}
              className="text-white font-semibold hover:underline"
            >
              {post.user.name}
            </Link>
            <p className="text-gray-400 text-sm">
              @{post.user.username} · {post.user.time || ""}
            </p>
          </div>
        </div>
                <div className="relative">
          <BsThreeDotsVertical
            className="text-gray-500 hover:text-gray-300 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((s) => !s);
            }}
          />
          {menuOpen && (
            <div
              className="absolute right-0 mt-2 w-44 bg-[#1e293b] border border-gray-700 rounded-lg shadow-lg z-50"
              onClick={(e) => e.stopPropagation()}
            >
              {!isActivity && (
                <button
                  onClick={handleSaveFromMenu}
                  className="w-full text-left px-4 py-2 text-gray-200 hover:bg-[#334155]"
                >
                  {post.saved ? "Unsave" : "Save"}
                </button>
              )}
              <button
                onClick={handleCopyLink}
                className="w-full text-left px-4 py-2 text-gray-200 hover:bg-[#334155]"
              >
                Copy link
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toast.warning("Reported");
                  setMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-red-400 hover:bg-[#334155]"
              >
                Report
              </button>
            </div>
          )}
        </div>
    

      </div>

      {/* Content */}
      <p className="text-gray-200 mb-3">{post.content}</p>

      {post.type === "image" && post.image && (
        <div
          className="rounded-lg overflow-hidden mb-3"
          onClick={(e) => e.stopPropagation()}
        >
          <img src={post.image} alt="post" className="w-full object-cover" />
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between gap-3 mb-2">
        <button
          onClick={onLikeClick}
          className={`flex items-center gap-2 px-3 py-1 rounded-full text-white transition ${
            post.liked ? "bg-[#06203b] text-blue-300" : "hover:bg-[#071029]"
          }`}
        >
          <FaRegThumbsUp />
          <span className="text-sm">{likes}</span>
        </button>

        <button
          onClick={onDislikeClick}
          className={`flex items-center gap-2 px-3 py-1 rounded-full text-white transition ${
            post.disliked
              ? "bg-[#2b0505] text-red-400"
              : "hover:bg-[#071029]"
          }`}
        >
          <BiDislike />
          <span className="text-sm">{dislikes}</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowCommentBox((s) => !s);
            setEditingComment(null);
          }}
          className="flex items-center gap-2 px-3 py-1 rounded-full text-white hover:bg-[#071029]"
        >
          <FaRegComment />
          <span className="text-sm">{commentsCount}</span>
        </button>

        <button
          onClick={onRepostClick}
          className={`flex items-center gap-2 px-3 py-1 rounded-full hover:cursor-pointer transition ${
            post.reposted
              ? "bg-[#332b11] text-gray-200"
              : "hover:bg-[#071029] text-white"
          }`}
        >
          <FaRetweet />
          <span className="text-sm">{reposts}</span>
        </button>

        <button
          onClick={onShareClick}
          className="flex items-center gap-2 px-3 py-1 rounded-full hover:bg-[#071029] text-white"
        >
          <FaShare />
        </button>
      </div>

      {/* Comment Input */}
      {!isActivity && showCommentBox && (
        <div className="mt-3 flex justify-between relative" onClick={(e) => e.stopPropagation()}>
          <input
            placeholder={
              editingComment
                ? "Editing your comment..."
                : replyTarget
                ? `Replying to ${replyTarget.name}`
                : "Write a comment..."
            }
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCommentSubmit()}
            className="w-full px-3 py-2 rounded-lg bg-[#0b1324] text-white text-sm outline-none pr-10"
          />
          {/* <button
            onClick={() => setShowEmojiPicker((s) => !s)}
            className="absolute right-10 hover:cursor-pointer top-2 text-gray-400 hover:text-white"
          >
            <BiSmile size={20} />
          </button> */}

  <Dropdown
  button={
    <span className="absolute right-12  top-2 text-gray-400 hover:text-white">
      <BiSmile size={20} />
    </span>
  }
  className="right-0"
>
  {() => (
    <EmojiPicker
      onEmojiClick={(emojiData) => {
        // 👇 just add emoji — don’t close dropdown
        setCommentText((prev) => prev + emojiData.emoji);
      }}
    />
  )}
</Dropdown>
          <button
            onClick={handleCommentSubmit}
            className="absolute right-2 top-2 text-sm text-blue-400"
          >
            {editingComment ? "Update" : "Send"}
          </button>

          {showEmojiPicker && (
            <div className="absolute right-0 mt-2 z-50">
              <EmojiPicker
                onEmojiClick={(emojiData) =>
                  setCommentText((prev) => prev + emojiData.emoji)
                }
              />
            </div>
          )}
        </div>
      )}

      {/* Comments */}
      {topLevelComments.length > 0 && (
        <div className="mt-4 space-y-3">
          {topLevelComments.slice(0, visibleComments).map((c) => (
            <div key={c.id} className="flex gap-3">
              <img
                src={c.user.avatar || "/default-avatar.png"}
                alt={c.user.name}
                className="w-8 h-8 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-sm">
                    {c.user.name}
                  </span>
                  <span className="text-gray-400 text-xs">
                    · {new Date(c.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mt-1">
                  {c.content}{" "}
                  {c.edited && (
                    <span className="text-gray-500 text-xs">(Edited)</span>
                  )}
                </p>

                <div className="flex gap-4 mt-2 text-xs text-gray-400">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onLikeComment?.(post.id, c.id);
                    }}
                    className={`hover:underline ${
                      c.liked ? "text-blue-400" : ""
                    }`}
                  >
                    Like {c.likes ? `(${c.likes})` : ""}
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openCommentBox({ id: c.id, name: c.user.name });
                    }}
                    className="hover:underline"
                  >
                    Reply
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(c);
                    }}
                    className="hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    // onClick={(e) => {
                    //   e.stopPropagation();
                    //   // handleDelete(c);
                    //   handleDeleteClick()
                    // }}
                    onClick={(e) => {
  e.stopPropagation();
  setConfirmDelete(c.id);
}}
                    className="hover:underline text-red-400"
                  >
                    Delete
                  </button>
                </div>
                {renderReplies(c.id)}
              </div>
            </div>
          ))}

          {topLevelComments.length > visibleComments && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleLoadMoreComments();
              }}
              className="text-sm text-blue-400 hover:underline"
            >
              View more comments
            </button>
          )}
        </div>
      )}

      {/* delte */}
{/* Delete Confirmation Modal */}
{confirmDelete && (
  <div className="fixed inset-0 flex items-center justify-center bg-[#000000ab] bg-opacity-60 z-50">
    <div
      className="bg-[#070c1a5a] p-5 rounded-lg w-96 shadow-lg text-gray-300 relative"
      onClick={(e) => e.stopPropagation()}
    >
      <h3 className="text-white font-semibold mb-2">
        Are you sure you want to delete this comment?
      </h3>
      <p className="text-sm text-gray-400 mb-4">
        All likes and replies on this comment will also be removed.
      </p>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => setConfirmDelete(null)}
          className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            onDeleteComment?.(post.id, confirmDelete);
            setConfirmDelete(null);
          }}
          className="px-3 py-1 rounded bg-red-600 hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}


    </div>
  );
}

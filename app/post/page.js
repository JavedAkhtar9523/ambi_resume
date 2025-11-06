

// // components/PostsFeed.jsx
// "use client";
// import React, { use, useState } from "react";
// import PostCard from "./PostCard";
// import RepostCard from "./Repost";
// import { users } from "../constents/constents";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { selectUsers } from "../store/userSlice";
// import { useSelector } from "react-redux";

// export default function PostsFeed() {

//   const currentUser = useSelector((state) => state.users?.currentUser || null);
//   const [posts, setPosts] = useState(currentUser?.posts);

//   // Like toggling; handles existing dislike as well
//   const handleLike = (postId) => {
//     setPosts((prev) =>
//       prev.map((p) => {
//         if (p.id !== postId) return p;
//         const liked = !p.liked;
//         const currLikes = p.likes ?? 0;
//         const currDislikes = p.dislikes ?? 0;
//         let newLikes = currLikes + (liked ? 1 : -1);
//         let newDislikes = currDislikes;
//         let disliked = p.disliked ?? false;
//         // If user had disliked and now likes, remove dislike
//         if (liked && disliked) {
//           newDislikes = Math.max(0, newDislikes - 1);
//           disliked = false;
//         }
//         return { ...p, liked, likes: newLikes, disliked, dislikes: newDislikes };
//       })
//     );
//   };

//   const handleDislike = (postId) => {
//     setPosts((prev) =>
//       prev.map((p) => {
//         if (p.id !== postId) return p;
//         const disliked = !p.disliked;
//         const currDislikes = p.dislikes ?? 0;
//         const currLikes = p.likes ?? 0;
//         let newDislikes = currDislikes + (disliked ? 1 : -1);
//         let newLikes = currLikes;
//         let liked = p.liked ?? false;
//         // If user had liked and now dislikes, remove like
//         if (disliked && liked) {
//           newLikes = Math.max(0, newLikes - 1);
//           liked = false;
//         }
//         return { ...p, disliked, dislikes: newDislikes, liked, likes: newLikes };
//       })
//     );
//   };



//   // Repost: adds a 'repost' entry at top, increments original reposts count
//   const handleRepost = (postId) => {
//     setPosts((prev) => {
//       const original = prev.find((p) => p.id === postId);
//       if (!original) return prev;
//       const updated = prev.map((p) =>
//         p.id === postId ? { ...p, reposts: (p.reposts || 0) + 1, reposted: true } : p
//       );
//       const newRepost = {
//         id: Date.now(),
//         type: "repost",
//         user: { name: "You", username: "me", avatar: "" },
//         originalId: postId,
//       };
//       toast.success("Reposted");
//       return [newRepost, ...updated];
//     });
//   };

  
//   const handleShare = (postId) => {
//     const url = `${window.location.origin}/post/${postId}`;
//     if (navigator.share) {
//       navigator.share({ title: "Post", url }).catch(() => {
//         navigator.clipboard.writeText(url);
//         toast.info("Link copied");
//       });
//     } else {
//       navigator.clipboard.writeText(url);
//       toast.info("Link copied");
//     }
//   };

//   const handleAddComment = (postId, text) => {
//     if (!text.trim()) return;
//     const newComment = { id: Date.now(), user: { name: "You", username: "me", avatar: "" }, content: text };
//     setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, comments: [...(p.comments || []), newComment] } : p)));
//     toast.success("Comment added");
//   };




// // const handlePollVote = (postId, optionIndex) => {
// //   setPosts(prev =>
// //     prev.map(p => {
// //       if (p.id !== postId) return p;

// //       let newVotes = [...p.poll.votes];

// //       // Agar pehle se vote kiya tha aur option alag hai → pehle wale ko -1 karo
// //       if (p.pollVoted && p.pollSelection !== null && p.pollSelection !== optionIndex) {
// //         newVotes[p.pollSelection] -= 1;
// //       }

// //       // Naya vote +1
// //       newVotes[optionIndex] += 1;

// //       return {
// //         ...p,
// //         poll: { ...p.poll, votes: newVotes },
// //         pollVoted: true,
// //         pollSelection: optionIndex,
// //       };
// //     })
// //   );
// // };

// const handlePollVote = (postId, optionIndex) => {
//   setPosts(prev =>
//     prev.map(p => {
//       if (p.id !== postId) return p;

//       let newVotes = [...p.poll.votes];

//       // Agar pehle vote kiya tha aur option alag hai → pehle wale se -1 karo
//       if (p.pollSelection !== null && p.pollSelection !== optionIndex) {
//         newVotes[p.pollSelection] -= 1;
//       }

//       // Naye wale option ko +1 karo
//       if (p.pollSelection !== optionIndex) {
//         newVotes[optionIndex] += 1;
//       }

//       return {
//         ...p,
//         poll: { ...p.poll, votes: newVotes },
//         pollVoted: true,
//         pollSelection: optionIndex,
//       };
//     })
//   );
// };

//   return (
//     <>  
//       <div className="flex flex-col px-10 bg-[#070C11] lg:px-16 mt-4 md:flex-row gap-8 lg:gap-16">
//         {/* left side */}
//        <div className="space-y-4 mt-3">
//         {posts.map((post) => {
//           if (post.type === "repost") {
//             const original = posts.find((x) => x.id === post.originalId);
//             // if original missing => skip
//             return (
//               <RepostCard
//                 key={post.id}
//                 post={post}
//                 originalPost={original}
//                 onLike={handleLike}
//                 onDislike={handleDislike}
             
//                 onRepost={handleRepost}
//                 onAddComment={handleAddComment}
//                 onPollVote={handlePollVote}
//                 onShare={handleShare}
//               />
//             );
//           }
//           return (
//             <PostCard
//               key={post.id}
//               post={post}
//               mode="feed"
//               onLike={handleLike}
//               onDislike={handleDislike}
              
//               onRepost={handleRepost}
//               onAddComment={handleAddComment}
//               onPollVote={handlePollVote}
//               onShare={handleShare}
//             />
//           );
//         })}
//       </div>
// {/* right side */}
//    <div className="hidden md:block md:w-1/3 lg:w-1/4">
//           <div className="bg-[#0f172a] p-4 rounded-lg shadow-md text-gray-300">
//             <h3 className="text-lg font-semibold text-white mb-4">Right Section</h3>
//             <p>Suggested profiles, ads, or analytics can go here.</p>
//           </div>
//         </div>
//       </div>
     
//     </>
//   );
// }





// // components/PostsFeed.jsx
// "use client";
// import React, { useState, useEffect } from "react";
// import PostCard from "./PostCard";
// import RepostCard from "./Repost";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { useSelector, useDispatch } from "react-redux";
// import { updateUser } from "../store/userSlice";
// // import { addActivity } from "../utils/activityHandler";

// export default function PostsFeed() {
//   const dispatch = useDispatch();
//   const currentUser = useSelector((state) => state.users?.currentUser || null);
//   const [posts, setPosts] = useState([]);

//   // initialize posts when currentUser loads / changes
//   useEffect(() => {
//     setPosts(currentUser?.posts || []);
//   }, [currentUser]);

//   // utility to update posts in local component + persist to redux
//   const persistPosts = (updatedPosts) => {
//     setPosts(updatedPosts);
//     if (currentUser) {
//       const updatedUser = { ...currentUser, posts: updatedPosts };
//       dispatch(updateUser(updatedUser)); // this also calls saveState in slice
//     }
//   };

//   // === Like / Dislike ===
//   const handleLike = (postId) => {
//     let likedNow = false;
//     const updated = posts.map((p) => {
//       if (p.id !== postId) return p;
//       const liked = !p.liked;
//       likedNow = liked;
//       const currLikes = p.likes ?? 0;
//       const currDislikes = p.dislikes ?? 0;
//       let newLikes = currLikes + (liked ? 1 : -1);
//       let newDislikes = currDislikes;
//       let disliked = p.disliked ?? false;
//       if (liked && disliked) {
//         newDislikes = Math.max(0, newDislikes - 1);
//         disliked = false;
//       }
//       return { ...p, liked, likes: newLikes, disliked, dislikes: newDislikes };
//     });
//     persistPosts(updated);

//     // add activity only when liked (not unlike)
    // if (likedNow && currentUser) {
    //   const post = posts.find((x) => x.id === postId);
    //   addActivity(currentUser.id, {
    //     type: "Likes",
    //     userId: currentUser.id,
    //     postId,
    //     message: `You liked ${post?.user?.name || "a"}'s post`,
    //   });
//     // }
//   };

//   const handleDislike = (postId) => {
//     let dislikedNow = false;
//     const updated = posts.map((p) => {
//       if (p.id !== postId) return p;
//       const disliked = !p.disliked;
//       dislikedNow = disliked;
//       const currDislikes = p.dislikes ?? 0;
//       const currLikes = p.likes ?? 0;
//       let newDislikes = currDislikes + (disliked ? 1 : -1);
//       let newLikes = currLikes;
//       let liked = p.liked ?? false;
//       if (disliked && liked) {
//         newLikes = Math.max(0, newLikes - 1);
//         liked = false;
//       }
//       return { ...p, disliked, dislikes: newDislikes, liked, likes: newLikes };
//     });
//     persistPosts(updated);

//     // if (dislikedNow && currentUser) {
//     //   const post = posts.find((x) => x.id === postId);
//     //   addActivity(currentUser.id, {
//     //     type: "Dislike",
//     //     userId: currentUser.id,
//     //     postId,
//     //     message: `You disliked ${post?.user?.name || "a"}'s post`,
//     //   });
//     // }
//   };

//   // === Repost ===
//   const handleRepost = (postId) => {
//     setPosts((prev) => {
//       const original = prev.find((p) => p.id === postId);
//       if (!original) return prev;
//       const updated = prev.map((p) =>
//         p.id === postId ? { ...p, reposts: (p.reposts || 0) + 1, reposted: true } : p
//       );
//       const newRepost = {
//         id: Date.now().toString(),
//         type: "repost",
//         user: { name: currentUser?.name || "You", username: currentUser?.username || "me", avatar: currentUser?.avatar || "" },
//         originalId: postId,
//       };
//       const result = [newRepost, ...updated];
//       persistPosts(result);

//       // activity
//       // if (currentUser) {
//       //   addActivity(currentUser.id, {
//       //     type: "Repost",
//       //     userId: currentUser.id,
//       //     postId,
//       //     message: `You reposted ${original.user?.name}'s post`,
//       //   });
//       // }
//       toast.success("Reposted");
//       return result;
//     });
//   };

//   // === Share ===
//   const handleShare = (postId) => {
//     const url = `${window.location.origin}/post/${postId}`;
//     if (navigator.share) {
//       navigator.share({ title: "Post", url }).catch(() => {
//         navigator.clipboard.writeText(url);
//         toast.info("Link copied");
//       });
//     } else {
//       navigator.clipboard.writeText(url);
//       toast.info("Link copied");
//     }
//   };

//   // === Add Comment (supports replyToCommentId & replyToName) ===
//   const handleAddComment = (postId, text, replyToCommentId = null, replyToName = null) => {
//     if (!text || !text.trim()) return;
//     const newComment = {
//       id: Date.now().toString(),
//       user: {
//         name: currentUser?.name || "You",
//         username: currentUser?.username || "me",
//         avatar: currentUser?.avatar || "",
//       },
//       content: text,
//       replyTo: replyToCommentId
//         ? { id: replyToCommentId, name: replyToName || "" }
//         : null,
//       createdAt: new Date().toISOString(),
//     };

//     const updated = posts.map((p) =>
//       p.id === postId ? { ...p, comments: [...(p.comments || []), newComment] } : p
//     );

//     persistPosts(updated);
//     toast.success("Comment added");

//     // activity
//     // if (currentUser) {
//     //   addActivity(currentUser.id, {
//     //     type: "Comments",
//     //     userId: currentUser.id,
//     //     postId,
//     //     commentId: newComment.id,
//     //     message: `You commented on ${posts.find((x) => x.id === postId)?.user?.name || "a"}'s post`,
//     //   });
//     // }
//   };

// // === Like Comment ===
// const handleLikeComment = (postId, commentId) => {
//   const updated = posts.map((p) => {
//     if (p.id !== postId) return p;
//     const updatedComments = (p.comments || []).map((c) =>
//       c.id === commentId
//         ? {
//             ...c,
//             liked: !c.liked,
//             likes: (c.likes || 0) + (c.liked ? -1 : 1),
//           }
//         : c
//     );
//     return { ...p, comments: updatedComments };
//   });
//   persistPosts(updated);
// };

// // === Edit Comment ===
// const handleEditComment = (postId, commentId, newText) => {
//   const updated = posts.map((p) => {
//     if (p.id !== postId) return p;
//     const updatedComments = (p.comments || []).map((c) =>
//       c.id === commentId ? { ...c, content: newText, edited: true } : c
//     );
//     return { ...p, comments: updatedComments };
//   });
//   persistPosts(updated);
//   toast.success("Comment edited");
// };

// // === Delete Comment ===
// const handleDeleteComment = (postId, commentId) => {
//   const updated = posts.map((p) => {
//     if (p.id !== postId) return p;
//     const updatedComments = (p.comments || []).filter((c) => c.id !== commentId);
//     return { ...p, comments: updatedComments };
//   });
//   persistPosts(updated);
//   toast.info("Comment deleted");
// };



// // const handlePollVote = (postId, optionIndex) => {
// //   setPosts(prev =>
// //     prev.map(p => {
// //       if (p.id !== postId) return p;

// //       let newVotes = [...p.poll.votes];

// //       // Agar pehle se vote kiya tha aur option alag hai → pehle wale ko -1 karo
// //       if (p.pollVoted && p.pollSelection !== null && p.pollSelection !== optionIndex) {
// //         newVotes[p.pollSelection] -= 1;
// //       }

// //       // Naya vote +1
// //       newVotes[optionIndex] += 1;

// //       return {
// //         ...p,
// //         poll: { ...p.poll, votes: newVotes },
// //         pollVoted: true,
// //         pollSelection: optionIndex,
// //       };
// //     })
// //   );
// // };

// const handlePollVote = (postId, optionIndex) => {
//   setPosts(prev =>
//     prev.map(p => {
//       if (p.id !== postId) return p;

//       let newVotes = [...p.poll.votes];

//       // Agar pehle vote kiya tha aur option alag hai → pehle wale se -1 karo
//       if (p.pollSelection !== null && p.pollSelection !== optionIndex) {
//         newVotes[p.pollSelection] -= 1;
//       }

//       // Naye wale option ko +1 karo
//       if (p.pollSelection !== optionIndex) {
//         newVotes[optionIndex] += 1;
//       }

//       return {
//         ...p,
//         poll: { ...p.poll, votes: newVotes },
//         pollVoted: true,
//         pollSelection: optionIndex,
//       };
//     })
//   );
// };

// useEffect(() => {
//   const handle = () => setPosts(currentUser?.posts || []);
//   window.addEventListener("postsUpdated", handle);
//   return () => window.removeEventListener("postsUpdated", handle);
// }, [currentUser]);

//   return (
//     <>
//       <ToastContainer />
//       <div className="flex flex-col px-10 bg-[#070C11] lg:px-16 mt-4 md:flex-row gap-8 lg:gap-16">
//         <div className="space-y-4 mt-3 w-full">
//           {posts.map((post) => {
//             if (post.type === "repost") {
//               const original = posts.find((x) => x.id === post.originalId);
//               return (
//                 <RepostCard
//                   key={post.id}
//                   post={post}
//                   originalPost={original}
//                   onLike={handleLike}
//                   onDislike={handleDislike}
//                   onRepost={handleRepost}
//                   onAddComment={handleAddComment}
//                   onEditComment={handleEditComment}
//                   onDeleteComment={handleDeleteComment}
//                   onLikeComment={handleLikeComment}
//                   onPollVote={handlePollVote}
//                   onShare={handleShare}
//                 />
//               );
//             }
//             return (
//               <PostCard
//                 key={post.id}
//                 post={post}
//                 mode="feed"
//                 onLike={handleLike}
//                 onDislike={handleDislike}
//                 onRepost={handleRepost}
//                 onAddComment={handleAddComment}
//                 onPollVote={handlePollVote}

//                 onShare={handleShare}
//               />
//             );
//           })}
//         </div>

//         <div className="hidden md:block md:w-1/3 lg:w-1/4">
//           <div className="bg-[#0f172a] p-4 rounded-lg shadow-md text-gray-300">
//             <h3 className="text-lg font-semibold text-white mb-4">Right Section</h3>
//             <p>Suggested profiles, ads, or analytics can go here.</p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }


// components/PostsFeed.jsx
"use client";
import React, { useState, useEffect, useCallback } from "react";
import PostCard from "./PostCard";
import RepostCard from "./Repost";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../store/userSlice";
import { addActivity } from "../utils/activityManager";

export default function PostsFeed() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.users?.currentUser || null);
  const [posts, setPosts] = useState([]);
console.log(currentUser);
  // === Initialize Posts ===
  useEffect(() => {
    setPosts(currentUser?.posts || []);
  }, [currentUser]);

  // === Utility to Update and Persist ===
  // const persistPosts = (updatedPosts) => {
  //   setPosts(updatedPosts);
  //   if (currentUser) {
  //     const updatedUser = { ...currentUser, posts: updatedPosts };
  //     dispatch(updateUser(updatedUser)); // this also saves to localStorage
  //     window.dispatchEvent(new Event("postsUpdated"));
  //   }
  // };

const persistPosts = useCallback((updatedPosts) => {
  if (currentUser) {
    const updatedUser = { ...currentUser, posts: updatedPosts };
    dispatch(updateUser(updatedUser)); // safe in event callback
    window.dispatchEvent(new Event("postsUpdated"));
  }
}, [currentUser, dispatch]);

  // === Like / Dislike ===
  // const handleLike = (postId) => {
  //   const updated = posts.map((p) => {
  //     if (p.id !== postId) return p;
  //     const liked = !p.liked;
  //     const newLikes = (p.likes || 0) + (liked ? 1 : -1);
  //     return { ...p, liked, likes: newLikes };
  //   });
  //   persistPosts(updated);
  // };

  // const handleDislike = (postId) => {
  //   const updated = posts.map((p) => {
  //     if (p.id !== postId) return p;
  //     const disliked = !p.disliked;
  //     const newDislikes = (p.dislikes || 0) + (disliked ? 1 : -1);
  //     return { ...p, disliked, dislikes: newDislikes };
  //   });
  //   persistPosts(updated);
  // };


  // === LIKE ===
// const handleLike = (postId) => {
//   setPosts((prev) => {
//     const updated = prev.map((p) => {
//       if (p.id !== postId) return p;

//       const wasLiked = p.liked;
//       const wasDisliked = p.disliked;

//       let newLikes = p.likes || 0;
//       let newDislikes = p.dislikes || 0;

//       if (wasLiked) {
//         // Unlike
//         newLikes = Math.max(0, newLikes - 1);
//       } else {
//         // Like
//         newLikes += 1;
//         if (wasDisliked) {
//           // Remove previous dislike if any
//           newDislikes = Math.max(0, newDislikes - 1);
//         }
//          if (!wasLiked) {
//       addActivity(currentUser.id, {
//         type: "like",
//         postId,
//         message: `You liked a post.`,
//       });
//     } else {
//       addActivity(currentUser.id, {
//         type: "unlike",
//         postId,
//         message: `You removed your like from a post.`,
//       });
//     }

//       }

//       return {
//         ...p,
//         liked: !wasLiked,
//         disliked: false, // Reset opposite
//         likes: newLikes,
//         dislikes: newDislikes,
//       };
//     });

//     // ✅ Persist safely after computing new state
//     persistPosts(updated);
//     return updated;
//   });
// };

const handleLike = (postId) => {
  const prevPost = posts.find((p) => p.id === postId);
  const wasLiked = prevPost?.liked;
  const wasDisliked = prevPost?.disliked;

  const updated = posts.map((p) => {
    if (p.id !== postId) return p;

    let likes = p.likes || 0;
    let dislikes = p.dislikes || 0;

    if (wasLiked) likes = Math.max(0, likes - 1);
    else {
      likes += 1;
      if (wasDisliked) dislikes = Math.max(0, dislikes - 1);
    }

    return {
      ...p,
      liked: !wasLiked,
      disliked: false,
      likes,
      dislikes,
    };
  });

  persistPosts(updated);
  setPosts(updated);

  if (!wasLiked) {
    addActivity(currentUser.id, {
      type: "like",
      postId,
      message: "You liked a post.",
    });
  } else {
    addActivity(currentUser.id, {
      type: "unlike",
      postId,
      message: "You removed your like.",
    });
  }
};


// === DISLIKE ===
// const handleDislike = (postId) => {
//   setPosts((prev) => {
//     const updated = prev.map((p) => {
//       if (p.id !== postId) return p;

//       const wasLiked = p.liked;
//       const wasDisliked = p.disliked;

//       let newLikes = p.likes || 0;
//       let newDislikes = p.dislikes || 0;

//       if (wasDisliked) {
//         // Remove dislike
//         newDislikes = Math.max(0, newDislikes - 1);
//       } else {
//         // Add dislike
//         newDislikes += 1;
//         if (wasLiked) {
//           // Remove like if exists
//           newLikes = Math.max(0, newLikes - 1);
//         }
//       }

//       return {
//         ...p,
//         liked: false, // Reset opposite
//         disliked: !wasDisliked,
//         likes: newLikes,
//         dislikes: newDislikes,
//       };

//     });

//     // ✅ Persist safely after computing new state
//     persistPosts(updated);
//     if (!wasDisliked) {
//   addActivity(currentUser.id, {
//     type: "dislike",
//     postId,
//     message: `You disliked a post.`,
//   });
// } else {
//   addActivity(currentUser.id, {
//     type: "undislike",
//     postId,
//     message: `You removed your dislike from a post.`,
//   });
// }
//     return updated;
//   });
// };

// const handleDislike = (postId) => {
//   // Find post before update (to know its previous state)
//   const prevPost = posts.find((p) => p.id === postId);
//   const wasDisliked = prevPost?.disliked;
//   const wasLiked = prevPost?.liked;

//   setPosts((prev) => {
//     const updated = prev.map((p) => {
//       if (p.id !== postId) return p;

//       let newLikes = p.likes || 0;
//       let newDislikes = p.dislikes || 0;

//       if (wasDisliked) {
//         newDislikes = Math.max(0, newDislikes - 1);
//       } else {
//         newDislikes += 1;
//         if (wasLiked) newLikes = Math.max(0, newLikes - 1);
//       }

//       return {
//         ...p,
//         liked: false,
//         disliked: !wasDisliked,
//         likes: newLikes,
//         dislikes: newDislikes,
//       };
//     });

//     persistPosts(updated);
//     return updated;
//   });

//   // ✅ Now we can safely log the activity *after* updating posts
//   if (!wasDisliked) {
//     addActivity(currentUser.id, {
//       type: "dislike",
//       postId,
//       message: "You disliked a post.",
//     });
//   } else {
//     addActivity(currentUser.id, {
//       type: "undislike",
//       postId,
//       message: "You removed your dislike from a post.",
//     });
//   }
// };

const handleDislike = (postId) => {
  const prevPost = posts.find((p) => p.id === postId);
  const wasDisliked = prevPost?.disliked;
  const wasLiked = prevPost?.liked;

  const updated = posts.map((p) => {
    if (p.id !== postId) return p;

    let likes = p.likes || 0;
    let dislikes = p.dislikes || 0;

    if (wasDisliked) dislikes = Math.max(0, dislikes - 1);
    else {
      dislikes += 1;
      if (wasLiked) likes = Math.max(0, likes - 1);
    }

    return {
      ...p,
      liked: false,
      disliked: !wasDisliked,
      likes,
      dislikes,
    };
  });

  persistPosts(updated);
  setPosts(updated);

  if (!wasDisliked) {
    addActivity(currentUser.id, {
      type: "dislike",
      postId,
      message: "You disliked a post.",
    });
  } else {
    addActivity(currentUser.id, {
      type: "undislike",
      postId,
      message: "You removed your dislike.",
    });
  }
};


  // === Repost ===
  const handleRepost = (postId) => {
    setPosts((prev) => {
      const original = prev.find((p) => p.id === postId);
      if (!original) return prev;

      const updated = prev.map((p) =>
        p.id === postId ? { ...p, reposts: (p.reposts || 0) + 1 } : p
      );

      const newRepost = {
        id: Date.now().toString(),
        type: "repost",
        user: {
          name: currentUser?.name || "You",
          username: currentUser?.username || "me",
          avatar: currentUser?.avatar || "",
        },
        originalId: postId,
      };

      const result = [newRepost, ...updated];
      persistPosts(result);
      toast.success("Reposted");
      return result;
    });
  };

  // === Share ===
  const handleShare = (postId) => {
    const url = `${window.location.origin}/post/${postId}`;
    if (navigator.share) {
      navigator.share({ title: "Post", url }).catch(() => {
        navigator.clipboard.writeText(url);
        toast.info("Link copied");
      });
    } else {
      navigator.clipboard.writeText(url);
      toast.info("Link copied");
    }
  };

  // === Add Comment / Reply ===
  const handleAddComment = (postId, text, replyToCommentId = null, replyToName = null) => {
    if (!text || !text.trim()) return;

    const newComment = {
      id: Date.now().toString(),
      user: {
        name: currentUser?.name || "You",
        username: currentUser?.username || "me",
        avatar: currentUser?.avatar || "",
      },
      content: text,
      replyTo: replyToCommentId
        ? { id: replyToCommentId, name: replyToName || "" }
        : null,
      likes: 0,
      liked: false,
      createdAt: new Date().toISOString(),
    };

    const updated = posts.map((p) =>
      p.id === postId
        ? { ...p, comments: [...(p.comments || []), newComment] }
        : p
    );
    persistPosts(updated);
     setPosts(updated);
    toast.success("Comment added");

      if (currentUser?.id) {
    addActivity(currentUser.id, {
      type: "comment",
      postId,
      message: text,
    });
  }

  };

  // === Like Comment ===
  const handleLikeComment = (postId, commentId) => {
    const updated = posts.map((p) => {
      if (p.id !== postId) return p;
      const updatedComments = (p.comments || []).map((c) =>
        c.id === commentId
          ? {
              ...c,
              liked: !c.liked,
              likes: (c.likes || 0) + (c.liked ? -1 : 1),
            }
          : c
      );
      return { ...p, comments: updatedComments };
    });
    persistPosts(updated);
  };

  // === Edit Comment ===
  const handleEditComment = (postId, commentId, newText) => {
    const updated = posts.map((p) => {
      if (p.id !== postId) return p;
      const updatedComments = (p.comments || []).map((c) =>
        c.id === commentId ? { ...c, content: newText, edited: true } : c
      );
      return { ...p, comments: updatedComments };
    });
    persistPosts(updated);
    toast.success("Comment edited");
  };

  // === Delete Comment ===
  const handleDeleteComment = (postId, commentId) => {
    const updated = posts.map((p) => {
      if (p.id !== postId) return p;
      const updatedComments = (p.comments || []).filter((c) => c.id !== commentId);
      return { ...p, comments: updatedComments };
    });
    persistPosts(updated);
    toast.info("Comment deleted");
  };

  // === Poll Voting ===
  const handlePollVote = (postId, optionIndex) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        let newVotes = [...p.poll.votes];
        if (p.pollSelection !== null && p.pollSelection !== optionIndex) {
          newVotes[p.pollSelection] -= 1;
        }
        if (p.pollSelection !== optionIndex) {
          newVotes[optionIndex] += 1;
        }
        return {
          ...p,
          poll: { ...p.poll, votes: newVotes },
          pollVoted: true,
          pollSelection: optionIndex,
        };
      })
    );
  };

  useEffect(() => {
    const handle = () => setPosts(currentUser?.posts || []);
    window.addEventListener("postsUpdated", handle);
    return () => window.removeEventListener("postsUpdated", handle);
  }, [currentUser]);

  // === RENDER ===
  return (
    <>
      <ToastContainer />
      <div className="flex flex-col px-10 bg-[#070C11] lg:px-16 mt-4 md:flex-row gap-8 lg:gap-16">
        <div className="space-y-4 mt-3 w-full">
          {posts.map((post) => {
            if (post.type === "repost") {
              const original = posts.find((x) => x.id === post.originalId);
              return (
                <RepostCard
                  key={post.id}
                  post={post}
                  originalPost={original}
                  onLike={handleLike}
                  onDislike={handleDislike}
                  onRepost={handleRepost}
                  onAddComment={handleAddComment}
                  onEditComment={handleEditComment}
                  onDeleteComment={handleDeleteComment}
                  onLikeComment={handleLikeComment}
                  onPollVote={handlePollVote}
                  onShare={handleShare}
                />
              );
            }
            return (
              <PostCard
                key={post.id}
                post={post}
                mode="feed"
                onLike={handleLike}
                onDislike={handleDislike}
                onRepost={handleRepost}
                onAddComment={handleAddComment}
                onEditComment={handleEditComment}
                onDeleteComment={handleDeleteComment}
                onLikeComment={handleLikeComment}
                onPollVote={handlePollVote}
                onShare={handleShare}
              />
            );
          })}
        </div>

        <div className="hidden md:block md:w-1/3 lg:w-1/4">
          <div className="bg-[#0f172a] p-4 rounded-lg shadow-md text-gray-300">
            <h3 className="text-lg font-semibold text-white mb-4">Right Section</h3>
            <p>Suggested profiles, ads, or analytics can go here.</p>
          </div>
        </div>
      </div>
    </>
  );
}

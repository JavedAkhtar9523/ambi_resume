// "use client";
// import React from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { FollowButtonUniversal } from "../components/FollowButton";

// export default function CompanySuggestion() {
//   const dispatch = useDispatch();
//   const { currentUser, companies } = useSelector((state) => state.users);
// console.log(companies);

//   const recommended = companies?.map((c) => {
//       const skillScore = c.tags.filter((tag) =>
//         currentUser.skills.includes(tag)
//       ).length;

//       const fieldMatch = currentUser.interests?.some((interest) =>
//         c.field.toLowerCase().includes(interest.toLowerCase())
//       );

//       const locationMatch = c.location === currentUser.location ? 2 : 0;

//       const mutualConnections = c.employees.filter((id) =>
//         currentUser.following.includes(id)
//       ).length;

//       const popularityScore = Math.min(c.followers.length / 1000, 5);

//       const totalScore =
//         skillScore * 4 +
//         (fieldMatch ? 3 : 0) +
//         locationMatch * 2 +
//         mutualConnections * 1 +
//         popularityScore * 0.5;

//       return { ...c, totalScore, mutualConnections };
//     })
//     .filter((c) => c.totalScore > 0)
//     .sort((a, b) => b.totalScore - a.totalScore);

//   return (
//     <div className="p-5 bg-[#10151B] rounded-[25px] border border-gray-700">
//       <h2 className="text-lg font-semibold text-[18px] mb-3">Best Match For You</h2>

//       {recommended.map((c) => {
//         const isFollowing = c.followers.includes(currentUser.id);

//         return (
//           <div
//             key={c.id}
//             className="border-b my-2 border-gray-500 "
//           >
//             <div className="">
//               <img src={c.logo} alt={c.name} className="w-10 h-10 rounded-full" />
//                 <h3 className="font-semibold mt-2">{c.name}</h3>
//                 <p className="text-[12px] my-1 text-[#f5f5f5] ">{c.about}</p>
//                 <p className="text-[14px] text-gray-200">{c.field}</p>
//               <div>
               
//                 <p className="text-xs text-gray-400 mt-1">
//                   👥 {c.followers.length.toLocaleString()} followers
//                   {c.mutualConnections > 0 && (
//                     <> · {c.mutualConnections} connections work here</>
//                   )}
//                 </p>
//                 <p className="text-xs text-gray-400 mt-1">
//                   coonenction follow this page
//                 </p>
//                 {/* {c.topRanked && (
//                   <p className="text-[11px] text-green-400 mt-1">
//                     Ranked on LinkedIn Top Companies
//                   </p>
//                 )} */}
//               </div>
//             </div>

//             <div className="flex gap-2 my-2">
//               <FollowButtonUniversal targetId={c.id} targetType="company" />
//               <button className="px-3 py-1 border border-gray-500 rounded-full text-sm hover:bg-gray-700">
//                 View Page
//               </button>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }


"use client";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import  FollowButtonUniversal  from "../components/FollowButton";
import LinkButton from "../button/Button";
import Link from "next/link";

export default function CompanySuggestion({ profileUser }) {
  const dispatch = useDispatch();
  const { currentUser, companies } = useSelector((state) => state.users);

  // if profileUser not passed, fallback to currentUser (for own profile)
  const activeUser = profileUser || currentUser;

  const recommended = companies
    ?.map((c) => {
      const skillScore = c.tags.filter((tag) =>
        activeUser.skills.includes(tag)
      ).length;

      const fieldMatch = activeUser.interests?.some((interest) =>
        c.field.toLowerCase().includes(interest.toLowerCase())
      );

      const locationMatch = c.location === activeUser.location ? 2 : 0;

      const mutualConnections = c.employees.filter((id) =>
        activeUser.following.includes(id)
      ).length;

      const popularityScore = Math.min(c.followers.length / 1000, 5);

      const totalScore =
        skillScore * 4 +
        (fieldMatch ? 3 : 0) +
        locationMatch * 2 +
        mutualConnections * 1 +
        popularityScore * 0.5;

      return { ...c, totalScore, mutualConnections };
    })
    .filter((c) => c.totalScore > 0)
    .sort((a, b) => b.totalScore - a.totalScore);

  return (
    <div className="p-5 bg-[#10151B] rounded-[25px] border border-gray-700">
      <h2 className="text-lg font-semibold text-[18px] mb-3">Best Match For You</h2>

      {recommended.length ?
       (
        recommended.splice(0, 3).map((c) => {
          const isFollowing = c.followers.includes(activeUser.id);

          return (
            <div key={c.id} className="border-b my-4 border-gray-500">
              <div>
                <img src={c.logo} alt={c.name} className="w-10 h-10 rounded-full" />
                <h3 className="font-semibold mt-2">{c.name}</h3>
                <p className="text-[12px] my-1 text-[#f5f5f5]">{c.about}</p>
                <p className="text-[14px] text-gray-200">{c.field}</p>

                <p className="text-xs text-gray-400 mt-1">
                  👥 {c.followers.length.toLocaleString()} followers
                  {c.mutualConnections > 0 && (
                    <> · {c.mutualConnections} connections work here</>
                  )}
                </p>
              </div>

              <div className="flex gap-2 my-2">
                {/* <FollowButtonUniversal
                  targetId={c.id}
                  targetType="company"
                /> */}
                <FollowButtonUniversal
  targetId={c.id}
  targetType="company"
  followclassName="w-full"
/>
               {/* <Link
      href={`/company/${company._id}`} // ✅ dynamic company page
      className="px-3 py-1 border border-gray-500 rounded-full text-sm hover:bg-gray-700"
    >
      View Page
    </Link> */}
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-gray-400 text-sm">No company matches found.</p>
      )}

      {
          recommended.length > 3 && (
                    <div className="text-center">
                    <LinkButton showIcon={false} href="/collabs" name="View All" linkclassname="!text-[14px] " />
                    </div>
          )
      }
    </div>
  );
}

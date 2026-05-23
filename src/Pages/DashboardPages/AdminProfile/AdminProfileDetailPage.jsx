import React from "react";
import {
  FaShirt,
  FaUserGroup,
  FaPaperPlane,
  FaCreditCard,
} from "react-icons/fa6";

export default function AdminProfileDetailPage({ data, user, role }) {
  const initials =
    user?.displayName
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) ?? "?";

  const stats = [
    {
      label: "Total clothes",
      value: data?.totalAddMeals,
      sub: "Items in catalog",
      icon: <FaShirt />,
      color: "border-blue-200 dark:border-blue-800 hover:border-blue-300 dark:hover:border-blue-600",
      bg: "bg-white dark:bg-gray-800",
      iconColor: "text-blue-700 dark:text-blue-400",
      valColor: "text-blue-700 dark:text-blue-300",
    },
    {
      label: "Total requests",
      value: data?.totalRequests,
      sub: "Submitted so far",
      icon: <FaPaperPlane />,
      color: "border-teal-200 dark:border-teal-800 hover:border-teal-300 dark:hover:border-teal-600",
      bg: "bg-white dark:bg-gray-800",
      iconColor: "text-teal-700 dark:text-teal-400",
      valColor: "text-teal-700 dark:text-teal-300",
    },
    {
      label: "Total users",
      value: data?.totalUsers ?? 0,
      sub: "Registered accounts",
      icon: <FaUserGroup />,
      color: "border-green-200 dark:border-green-800 hover:border-green-300 dark:hover:border-green-600",
      bg: "bg-white dark:bg-gray-800",
      iconColor: "text-green-700 dark:text-green-400",
      valColor: "text-green-700 dark:text-green-300",
    },
    {
      label: "Total payments",
      value: data?.totalPayment ?? 0,
      sub: "Revenue collected",
      prefix: "$",
      icon: <FaCreditCard />,
      color: "border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-600",
      bg: "bg-white dark:bg-gray-800",
      iconColor: "text-amber-700 dark:text-amber-400",
      valColor: "text-amber-700 dark:text-amber-300",
    },
  ];

  if (!user)
    return (
      <p className="text-center mt-10 text-gray-500 dark:text-gray-400">
        No user is logged in.
      </p>
    );

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">

      {/* Profile Card */}
      <div className="relative overflow-hidden flex items-center gap-6 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl
       p-6 mb-6">
        <div className="absolute right-0 top-0 w-44 h-44 rounded-full bg-blue-50 dark:bg-blue-900 opacity-40 translate-x-1/3 -translate-y-1/3 pointer-events-none" />

        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName}
            className="w-20 h-20 rounded-full object-cover border-2 border-blue-300 dark:border-blue-600 flex-shrink-0"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-800 dark:text-blue-200 font-semibold text-xl flex-shrink-0">
            {initials}
          </div>
        )}

        <div>
          <span className="inline-block text-xs font-medium tracking-widest uppercase bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 rounded-full px-3 py-1 mb-2">
            {role}
          </span>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-0.5">
            {user.displayName || "No Name"}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            {user.email || "No Email"}
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 dark:bg-green-400" />
            <span className="text-xs text-gray-400 dark:text-gray-500">Active now</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
        Dashboard overview
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {stats.map(({ label, value, sub, icon, color, bg, iconColor, valColor, prefix = "" }) => (
          <div
            key={label}
            className={`${bg} border rounded-xl p-4 transition-all duration-200 hover:-translate-y-0.5 ${color}`}
          >
            <div className={`text-lg mb-2 ${iconColor}`}>{icon}</div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
            <p className={`text-2xl font-semibold ${valColor}`}>
              {prefix}{value?.toLocaleString() ?? "—"}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
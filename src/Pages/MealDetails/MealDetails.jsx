import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import useAuth from "../../Hooks/useAuth";
import Swal from "sweetalert2";
import ReviewSection from "../../Components/ReviewSection";
import toast from "react-hot-toast";
import { FaBookmark, FaThumbsUp, FaUtensils, FaStar, FaCalendarAlt, FaUser } from "react-icons/fa";
import axios from "axios";

const MealDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: meal = {}, refetch } = useQuery({
    queryKey: ["meal", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/meals/${id}`);
      return res.data;
    },
  });

  /* Get user data to check Badge level */
  const { data: userData } = useQuery({
    queryKey: ["user", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user/${user.email}`);
      return res.data;
    },
  });

  const handleLike = async () => {
    if (!user) return Swal.fire("Login Required", "Please login to like this meal", "warning");
    if (user.email === meal?.distributor_email) return toast.error("You cannot like your own post.");
    
    try {
      await axiosSecure.patch(`/meals/like/${id}`);
      toast.success("Added to your liked Cloth!");
      refetch();
    } catch (err) {
      toast.error("Failed to process like.");
    }
  };

  const handleRequestMeal = async () => {
    if (!user) return Swal.fire("Login Required", "Please login to request a meal", "warning");
    if (user.email === meal?.distributor_email) return toast.error("You cannot request your own meal.");
    
    if (userData?.badge === "Bronze" || !userData?.badge) {
      return toast.error("Only Silver, Gold, or Platinum premium users can request meals.");
    }

    try {
      await axiosSecure.post("/meal-requests", {
        mealId: id,
        userEmail: user.email,
        userName: user?.displayName,
        status: "pending",
        reviews_count: meal.reviews_count,
        title: meal.title,
        likes: meal.likes,
      });
      Swal.fire("Requested!", "Your Cloth request is now pending approval.", "success");
    } catch (err) {
      toast.error("Failed to request meal.");
    }
  };

  const handleBookmark = async () => {
    if (!user) return Swal.fire("Login Required", "Please login to bookmark items", "warning");
    if (user.email === meal?.distributor_email) return toast.error("You cannot bookmark your own meal.");

    const payload = {
      name: user?.displayName || "Anonymous User",
      email: user?.email,
      title: meal?.title,
      price: meal?.price,
    };

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/bookMarks`, payload);
      toast.success("Cloth bookmarked successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4   mt-1 lg:mt-0">
      {/* Upper Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-base-100 rounded-3xl p-6 shadow-sm border border-gray-100">
        
        {/* Left Column: Image Area */}
        <div className="md:col-span-1">
          <div className="sticky top-6 aspect-square w-full rounded-2xl overflow-hidden shadow-inner bg-gray-50">
            <img
              src={meal.image}
              alt={meal.title}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Right Column: Information Area */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 font-bold rounded-full text-base">
                {meal.price} TK
              </span>
              <span className="flex items-center gap-1 px-3 py-1 bg-amber-50 text-amber-700 font-semibold rounded-full text-sm">
                <FaStar className="text-amber-500" /> {meal.rating || "N/A"}
              </span>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 font-semibold rounded-full text-sm">
                {meal.likes || 0} Likes
              </span>
            </div>

            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
              {meal.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="flex items-center gap-1.5">
                <FaUser className="text-gray-400" /> By: {meal.distributor_name || "Chef"}
              </span>
              <span className="flex items-center gap-1.5">
                <FaCalendarAlt className="text-gray-400" /> {meal.post_time ? new Date(meal.post_time).toLocaleDateString() : ""}
              </span>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-1">Description</h4>
                <p className="text-gray-600 leading-relaxed text-sm">{meal.description}</p>
              </div>

              {meal.ingredients && (
                <div>
                  <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-1.5">Ingredients</h4>
                  <div className="flex flex-wrap gap-2">
                    {String(meal.ingredients).split(',').map((ing, i) => (
                      <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md font-medium">
                        {ing.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Call to Actions Layer */}
          <div className="border-t border-gray-100 pt-5 mt-4 flex flex-wrap gap-3 items-center justify-between">
            <div className="flex gap-3 w-full sm:w-auto">
              <button
                className="btn btn-info flex-1 sm:flex-initial text-white font-semibold flex items-center gap-2 rounded-xl shadow-sm hover:shadow transition-all"
                onClick={handleLike}
              >
                <FaThumbsUp /> Like Cloth
              </button>

              <button
                className="btn btn-success text-white flex-1 sm:flex-initial font-semibold flex items-center gap-2 rounded-xl shadow-sm hover:shadow transition-all"
                onClick={handleRequestMeal}
              >
                <FaUtensils /> Request Cloth
              </button>
            </div>

            <button
              className="btn btn-outline btn-neutral w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl"
              onClick={handleBookmark}
            >
              <FaBookmark /> Bookmark Item
            </button>
          </div>

        </div>
      </div>

      {/* Modernized Reviews Container Section */}
      <div className="mt-10 bg-base-100 rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          Community Reviews 
          <span className="text-sm font-medium bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full">
            {meal.reviews_count || 0}
          </span>
        </h3>
        <ReviewSection userData={meal} mealId={id} mealRefetch={refetch} />
      </div>
    </div>
  );
};

export default MealDetails;
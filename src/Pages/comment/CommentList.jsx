import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router";
import CommentItem from "./CommentItem";

const CommentList = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/comments`);
        setComments(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner loading-lg text-info"></span>
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-500">No comments found!</p>
    );
  }

  return (
    <div className="max-w-5xl mx-auto lg:mt-6 px-4">
      {/* Title */}
      <div className="text-center mb-10 ">
        <h2 className="text-3xl md:text-5xl font-black text-info">
          What Users Say
        </h2>
        <p className="text-gray-500 mt-2">
          Real feedback from our happy customers
        </p>
      </div>

      {/* Scrolling container */}
      <div className="relative h-[350px] overflow-hidden rounded-2xl  bg-white/50 backdrop-blur-xl p-4">
        <motion.div
          className="flex flex-col gap-4"
          animate={{ y: ["0%", "-50%"] }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...comments, ...comments].map((comment, index) => (
            <CommentItem key={`${comment._id}-${index}`} comment={comment} />
          ))}
        </motion.div>
      </div>

      {/* CTA */}
      <div className="flex justify-end mt-6">
        <Link to="/comment" className="text-info font-semibold hover:underline">
          Write your comment →
        </Link>
      </div>
    </div>
  );
};

export default CommentList;

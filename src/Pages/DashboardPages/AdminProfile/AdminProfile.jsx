import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { motion } from "framer-motion";

import useRole from "../../../Hooks/UseRole";
import AdminProfileDetailPage from "./AdminProfileDetailPage";

const AdminProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [role] = useRole();

  const { data, isLoading } = useQuery({
    queryKey: ["dashboardStats"],
    enabled: !!user?.email,
    queryFn: async () => {
      const res1 = await axiosSecure.get("/totalMeals");
      const res2 = await axiosSecure.get("/totalRequest");
      const res3 = await axiosSecure.get("/totalUsers");
      const res4 = await axiosSecure.get("/totalPayment");

      return {
        totalAddMeals: res1.data,
        totalRequests: res2.data,
        totalUsers: res3.data,
        totalPayment: res4.data,
      };
    },
  });

  if (!user) {
    return <p className="text-center mt-10 ">No user is logged in.</p>;
  }

  return <AdminProfileDetailPage data={data} user={user} role={role} />;
};

export default AdminProfile;

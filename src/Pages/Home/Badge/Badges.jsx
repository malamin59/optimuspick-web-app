import { useLoaderData } from "react-router";
import BadgeCard from "./BadgeCard";
import BadgeHeader from "./BadgeHeader";

const Badges = () => {
  const badges = useLoaderData();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <BadgeHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {badges.map((badge) => (
          <BadgeCard key={badge._id} badge={badge} />
        ))}
      </div>
    </div>
  );
};

export default Badges;

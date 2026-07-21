import axios from "axios";
import { useInfiniteQuery } from "@tanstack/react-query";
import InfiniteScroll from "react-infinite-scroll-component";
import { Link } from "react-router";
import LoadingSpinner from "../../Shard/LoadingSpinner/LoadingSpinner";
import Error from "../../Shard/Error";
import 'animate.css';

const limit = 6;

const ProductList = ({ title, queryKey, endpoint }) => {
  // Fetch function
  const fetchProducts = async ({ pageParam = 1 }) => {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/${endpoint}?page=${pageParam}&limit=${limit}`
    );
    return {
      data: res.data,
      nextPage: res.data.length === limit ? pageParam + 1 : null,
    };
  };

  // useInfiniteQuery
  const { data, fetchNextPage, hasNextPage, isLoading, isError } =
    useInfiniteQuery({
      queryKey: [queryKey],
      queryFn: fetchProducts,
      getNextPageParam: (lastPage) => lastPage.nextPage || undefined,
    });

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <Error />;

  const products = data?.pages.flatMap((page) => page.data) || [];

  return (
    <div className="px-4 py-8 max-w-7xl mx-auto">
      {/* Animated Clean Header */}
      <h2 className="text-3xl font-extrabold tracking-tight text-gray-800 text-center mb-8 animate__animated animate__backInDown">
        {title}
      </h2>

      <InfiniteScroll
        dataLength={products.length}
        next={fetchNextPage}
        hasMore={!!hasNextPage}
        loader={
          <div className="flex justify-center my-8">
            <span className="loading loading-dots loading-md text-info"></span>
          </div>
        }
        endMessage={
          <div className="text-center my-10 border-t border-gray-100 pt-6">
            <p className="text-sm font-medium text-gray-400 bg-gray-50 inline-block px-4 py-1.5 rounded-full">
              You've viewed all available Cloth 🎉
            </p>
          </div>
        }
      >
        {/* Core Responsive Dynamic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-1">
          {products.map((item) => (
            <div
              key={item._id}
              className="group bg-base-100 border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image Frame */}
            <div className="aspect-video w-full bg-gray-50 flex items-center justify-center overflow-hidden relative">
  <img
    src={item.image}
    alt={item.title || "Product item"}
    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
  />
</div>

              {/* Card Body Area */}
              <div className="flex flex-col flex-grow p-5">
                <h3 className="text-base font-bold text-gray-900 line-clamp-1 group-hover:text-info transition-colors duration-200">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 text-xs mt-2 line-clamp-2 flex-grow leading-relaxed">
                  {item.description || "No description available for this choice."}
                </p>

                {/* Card Action Sublayer */}
                <div className="flex justify-between items-center mt-5 pt-3 border-t border-gray-50">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold tracking-wide">
                    {item?.price} TK
                  </span>
                  
                  <Link
                    to={`/meal/${item._id}`}
                    className="btn btn-sm btn-outline btn-info normal-case rounded-lg px-4 hover:shadow-md transition-all duration-200"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default ProductList;
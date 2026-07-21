
import { motion } from "framer-motion";
import { features } from "./Features";

const SpecialFeatures = () => {
   return (
    <section className="bg-base-200 py-20 px-6 transition-colors duration-300">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-base-content mb-3">
          Why Choose <span className="text-primary">StyleHub</span>?
        </h2>

        <p className="text-base-content/70 text-lg max-w-2xl mx-auto">
          Shopping for clothes should be easy, fun, and rewarding — here's why
          our store stands out.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="flex items-start gap-5 p-6 bg-base-100 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
          >
            {feature.icon}

            <div>
              <h3 className="text-xl font-semibold text-base-content">
                {feature.title}
              </h3>

              <p className="text-base-content/70 mt-2">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SpecialFeatures;
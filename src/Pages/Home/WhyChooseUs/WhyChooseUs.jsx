import { motion } from "framer-motion";
import { cards } from "./ShoppingWorkCard";

const WhyChooseUs = () => {
  return (
    <section className="bg-base-200 py-20 px-4 md:px-8 lg:px-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-base-content mb-6"
        >
          Why Shop with <span className="text-primary">StyleHub</span>?
        </motion.h2>

        <p className="text-base-content/70 text-lg max-w-2xl mx-auto mb-16">
          Discover why thousands of fashion lovers trust us for their clothing
          needs.
        </p>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="card bg-base-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="card-body items-center text-center">
                <div className="mb-4">{card.icon}</div>

                <h3 className="text-xl font-semibold text-base-content">
                  {card.title}
                </h3>

                <p className="text-base-content/70">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

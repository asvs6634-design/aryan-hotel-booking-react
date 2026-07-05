import { default as CountUp } from "react-countup"; 
   import { motion } from "framer-motion";

    const stats = [
    { value: 500, label: "Luxury Hotels" },
    { value: 15000, label: "Happy Guests" },
    { value: 80, label: "Cities" },
    { value: 4.9, label: "Average Rating", decimal: 1 },
    ];

    const Stats = () => {
    return (
        <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">

            {stats.map((item) => (
            <motion.div
                whileHover={{ scale: 1.05 }}
                key={item.label}
                className="bg-[#151515] rounded-2xl p-8 text-center border border-red-900/30"
            >
                <h2 className="text-5xl font-bold text-teal-400">
                
                        {item.value}        </h2>

                <p className="text-gray-400 mt-3">
                {item.label}
                </p>
            </motion.div>
            ))}

        </div>
        </section>
    );
    };

    export default Stats;

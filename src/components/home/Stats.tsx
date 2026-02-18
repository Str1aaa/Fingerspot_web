import { stats } from '../../data/mockData';

const Stats = () => {
  return (
    <section className="bg-white py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-primary-100 rounded-2xl transform group-hover:scale-110 transition-transform duration-300 opacity-0 group-hover:opacity-100"></div>
                <div className="relative text-5xl md:text-6xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
              </div>
              <div className="text-gray-600 font-semibold text-sm md:text-base tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

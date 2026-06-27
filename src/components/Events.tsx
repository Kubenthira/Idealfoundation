import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Calendar, MapPin, Users, HeartHandshake, FileCheck } from 'lucide-react';
import { motion } from 'motion/react';

// Import event feature images
import event1img1 from '../assets/images/event1img1.jpeg';
import event2img1 from '../assets/images/event2img1.jpeg';
import event3img1 from '../assets/images/event3img1.jpeg';

export const Events = () => {
  const { t } = useLanguage();

  const events = [
    {
      title: t.events.event1Title,
      desc: t.events.event1Desc,
      date: "May 1",
      location: "Srirangam, Trichy",
      tag: "Labour Day",
      img: event1img1,
      icon: <Users className="w-5 h-5 text-white" />
    },
    {
      title: t.events.event2Title,
      desc: t.events.event2Desc,
      date: "Recent Camp",
      location: "Neduntheru, Melur, Srirangam",
      tag: "Welfare Card Distribution",
      img: event2img1,
      icon: <FileCheck className="w-5 h-5 text-white" />
    },
    {
      title: t.events.event3Title,
      desc: t.events.event3Desc,
      date: "May 1",
      location: "Srirangam Girls Higher Secondary School",
      tag: "Registration Camp",
      img: event3img1,
      icon: <HeartHandshake className="w-5 h-5 text-white" />
    }
  ];

  return (
    <section id="events" className="py-20 bg-gray-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-pink-600 font-semibold text-sm tracking-wider uppercase inline-block mb-3">Our Footprints</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.events.title}
          </h2>
          <div className="mt-4 h-1 w-20 bg-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              {/* Event Card Image */}
              <div className="relative h-56 w-full overflow-hidden bg-pink-50">
                <img
                  src={event.img}
                  alt={event.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Floating Category Tag */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-pink-600 text-white shadow-sm">
                    {event.tag}
                  </span>
                </div>

                {/* Floating Icon */}
                <div className="absolute -bottom-5 right-6 w-11 h-11 bg-pink-600 rounded-xl flex items-center justify-center shadow-md border-2 border-white">
                  {event.icon}
                </div>
              </div>
              
              {/* Card Body */}
              <div className="p-8 pt-10 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-4 group-hover:text-pink-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {event.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100 space-y-3">
                  <div className="flex items-center text-xs sm:text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2 shrink-0 text-pink-500" />
                    <span className="font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-start text-xs sm:text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-2 mt-0.5 shrink-0 text-pink-500" />
                    <span className="font-medium">{event.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

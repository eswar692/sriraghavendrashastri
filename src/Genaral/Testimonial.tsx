import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mala Kapoor",
    location: "Goa",
    image:
      "https://i.pinimg.com/736x/58/3d/94/583d944cb18331d53fcadb54f8f1de18.jpg",
    text: "I'm appreciative of Astrologer Raghavendra Shastri. For me, his prophecies come true. The fact that he is constantly there to lead me makes me feel lucky. It was great for me.",
  },
  {
    name: "Arjun Verma",
    location: "Mumbai",
    image:
      "https://i.pinimg.com/1200x/4c/28/3d/4c283d8036d6184aa3078113e5c15870.jpg",
    text: "Astrologer Raghavendra Shastri gave me advice on business-related issues. I sought his advice when I was in the midst of a significant loss; his remedies are effective and yield results quickly.",
  },
  {
    name: "Pratha Kumari",
    location: "Delhi",
    image:
      "https://i.pinimg.com/736x/58/13/b0/5813b0f140c6977fd3ae31cc268bc6ed.jpg",
    text: "My kids abruptly stopped paying attention to me. I sought his advice when I started to feel concerned. He offered solutions that improved my kids’ behavior and brought peace at home.",
  },
  {
    name: "Ravi Singh",
    location: "Bangalore",
    image:
      "https://i.pinimg.com/736x/b5/e2/3f/b5e23f08b802143add95a6c7ad052df6.jpg",
    text: "I was having relationship issues with my spouse. I sought his advice, and he provided me with remedies that helped me resolve my issues and brought harmony to my relationship.",
  },
];

export default function Testimonials() {
  return (
    <section className="  py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-red-700">
          Client Words
        </h2>
        <p className="mt-3 text-gray-100">
          Astrologer Raghavendra Shastri has remedies for all your problems.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative w-20 h-20 rounded-full overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-fit"
                  style={{
                    filter: "blur(2px)",
                    transform: "scale(1.1)",
                    maskImage:
                      "radial-gradient(circle, black 60%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(circle, black 60%, transparent 100%)",
                  }}
                />
              </div>

              <h3 className="mt-4 text-lg font-bold text-gray-800">
                {t.name}{" "}
                <span className="text-sm text-gray-500 font-medium">
                  {t.location}
                </span>
              </h3>

              <p className="mt-3 text-gray-600 leading-relaxed">{t.text}</p>

              <Quote className="absolute bottom-4 right-4 text-red-200 w-10 h-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { EventCard } from "../components/Events/EventCard";
import { ClubCard } from "../components/Clubs/ClubCard";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import Typewriter from "typewriter-effect";
import { FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

export default function LandingPage() {
  const navigate = useNavigate();

  const events = [
    {
      title: "Hackathon 2025",
      desc: "Biggest coding challenge of the year with amazing prizes!",
      img: "https://ideascale.com/wp-content/uploads/2024/09/What-is-a-Hackathon.png",
      registered: 180,
    },
    {
      title: "Cultural Fest",
      desc: "A grand celebration of music, dance, art, and culture.",
      img: "https://fashionherald.in/wp-content/uploads/2025/01/image-56.png",
      registered: 250,
    },
    {
      title: "Sports Meet",
      desc: "Compete in athletics, football, cricket, and more!",
      img: "https://png.pngtree.com/thumb_back/fh260/background/20230421/pngtree-dynamic-sports-meeting-basketball-flat-background-map-image_2269469.jpg",
      registered: 95,
    },
  ];

  const clubs = [
    {
      img: "https://mec.edu.in/wp-content/uploads/2020/09/Sensor-Technology.jpg",
      name: "Tech Club",
      description: 'Explore the latest in AI, web development, and robotics. Perfect for aspiring tech leaders.',
      members: 120, 
      id:1
    },
    {
      img: "https://goshopshanghai.com/wp-content/uploads/2011/12/111.jpg",
      name: "Cultural Club",
      description: 'A space for painters, sculptors, and digital artists to collaborate and create stunning visuals.',
      members: 85,
      id:2
    },
    {
      img: "https://www.iimnagpur.ac.in/wp-content/uploads/2018/09/spart-club.jpg",
      name: "Sports Club",
      description: 'A space for painters, sculptors, and digital artists to collaborate and create stunning visuals.',
      members: 150,
      id:3  
    },
  ];

  return (
    <div className="bg-black text-gray-300 min-h-screen font-sans">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center text-center px-6"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white tracking-tight h-24 md:h-28 flex items-center justify-center">
            <Typewriter
              options={{
                strings: [
                  "Welcome to Eventura",
                  "Your Gateway to Events",
                  "Join. Explore. Celebrate.",
                ],
                autoStart: true,
                loop: true,
                delay: 75,
                deleteSpeed: 50,
              }}
            />
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover vibrant clubs, join premier events, and connect with the
            community. Your next experience starts here.
          </p>
          
          {/* --- CHANGE IS HERE --- */}
          <button
            onClick={() => navigate("/SignupForm")}
            className="group inline-flex items-center gap-3 px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-all duration-300"
          >
            Get Started
            {/* 1. Wrapped the icon in a span with the animate-bounce class */}
            <span className="animate-bounce">
              <FiArrowRight />
            </span>
          </button>
          {/* --- END OF CHANGE --- */}

        </div>
      </section>

      {/* Other sections remain the same */}
      {/* Clubs Section */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Featured Clubs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clubs.map((clubs, i) => (
              <ClubCard key={i} {...clubs}/>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 px-6 bg-black">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <EventCard key={i} {...event} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
      <div className="container mx-auto">
        
        {/* Top section with columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Column 1: Branding and Tagline */}
          <div className="mb-8 md:mb-0">
            <h3 className="text-xl font-bold text-white mb-2">Eventura</h3>
            <p className="text-sm">Your gateway to campus events and clubs.</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/events" className="hover:text-white transition-colors">Events</a></li>
              <li><a href="/clubs" className="hover:text-white transition-colors">Clubs</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" aria-label="Twitter" className="hover:text-white transition-colors"><FaTwitter size={20} /></a>
              <a href="#" aria-label="Instagram" className="hover:text-white transition-colors"><FaInstagram size={20} /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-white transition-colors"><FaLinkedin size={20} /></a>
              <a href="#" aria-label="GitHub" className="hover:text-white transition-colors"><FaGithub size={20} /></a>
            </div>
          </div>
        </div>

        {/* Bottom section with copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
          <p>© {new Date().getFullYear()} Eventura. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
    </div>
  );
}
import { Users, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function EventCard({ title, desc, img, registered = 0, eventId, isLoggedIn }) {
  const navigate = useNavigate();

  // Handles the click event for the "Details" button
  const handleDetailsClick = () => {
    if (isLoggedIn) {
      // If logged in, navigate to the specific event's page
      navigate(`/events/${eventId}`);
    } else {
      // If not logged in, navigate to the login page
      navigate('/LoginForm');
    }
  };

  return (
    // Glassmorphism effect and hover animations from ClubCard
    <div className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden 
                   border border-gray-700/60 shadow-lg group
                   transition-all duration-300 hover:border-cyan-400/50 hover:shadow-cyan-500/10 hover:-translate-y-2">
      
      {/* --- Image Section --- */}
      <div className="relative overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Gradient overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        {/* Event title positioned on top of the image */}
        <h3 className="absolute bottom-4 left-5 text-xl font-bold text-white">
          {title}
        </h3>
      </div>

      {/* --- Content Section --- */}
      <div className="p-5 flex flex-col justify-between h-[170px]">
        {/* Event description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{desc}</p>

        <div className="mt-auto flex items-center justify-between">
          {/* Registered count with icon */}
          <div className="flex items-center gap-2 text-gray-300">
            <Users className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-medium">{registered}+ Registered</span>
          </div>

          {/* Button with conditional navigation */}
          <button 
            onClick={handleDetailsClick}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold
                             bg-cyan-500/10 text-cyan-300 border border-cyan-500/30
                             hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-colors">
            Details
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
    </div>
  );
}
import { Users, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * A card component to display club information.
 * @param {object} props - The component props.
 * @param {string} props.img - The URL of the club's image.
 * @param {string} props.name - The name of the club.
 * @param {string} props.description - A short description of the club.
 * @param {number} [props.members=0] - The number of members in the club.
 * @param {string} props.clubId - The unique identifier for the club (e.g., a slug or ID).
 * @param {boolean} props.isLoggedIn - The authentication status of the user.
 */
export function ClubCard({ img, name, description, members = 0, clubId, isLoggedIn }) {
  const navigate = useNavigate();

  const handleViewClick = () => {
    if (isLoggedIn) {
      navigate(`/clubs/${clubId}`);
    } else {
      navigate('/LoginForm');
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden 
                   border border-gray-700/60 shadow-lg group
                   transition-all duration-300 hover:border-cyan-400/50 hover:shadow-cyan-500/10 hover:-translate-y-2">
      
      {/* --- Image Section --- */}
      <div className="relative overflow-hidden h-48">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <h3 className="absolute bottom-4 left-5 text-xl font-bold text-white">
          {name}
        </h3>
      </div>

      {/* --- Content Section --- */}
      <div className="p-5 flex flex-col justify-between" style={{ minHeight: '140px' }}>
        {/* --- NEW: Club Description --- */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        {/* --- Footer with Stats and Button --- */}
        <div className="flex items-center justify-between mt-auto">
          {/* Member count with icon */}
          <div className="flex items-center gap-2 text-gray-300">
            <Users className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-medium">{members}+ Members</span>
          </div>

          {/* Button with conditional navigation */}
          <button 
            onClick={handleViewClick}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold
                             bg-cyan-500/10 text-cyan-300 border border-cyan-500/30
                             hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-colors">
            View
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
    </div>
  );
}
// Example usage in a parent component like 'ClubsListPage.jsx'

import { ClubCard } from "./ClubCard";

const userIsAuthenticated = true; 

const clubsData = [
  { 
    id: 'tech-club', 
    name: 'Tech Innovators', 
    img: '/path/to/tech-image.jpg', 
    members: 120,
    description: 'Explore the latest in AI, web development, and robotics. Perfect for aspiring tech leaders.' 
  },
  { 
    id: 'art-club', 
    name: 'Creative Canvases', 
    img: '/path/to/art-image.jpg', 
    members: 85,
    description: 'A space for painters, sculptors, and digital artists to collaborate and create stunning visuals.'
  },
];

export function ClubsListPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {clubsData.map(club => (
        <ClubCard
          key={club.id}
          name={club.name}
          img={club.img}
          members={club.members}
          description={club.description} // Pass the new description prop
          clubId={club.id}
          isLoggedIn={userIsAuthenticated}
        />
      ))}
    </div>
  );
}
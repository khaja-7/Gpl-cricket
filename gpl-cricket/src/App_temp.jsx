import React, { useState, useEffect, useRef } from 'react';
import { Camera, Users, Trophy, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import './App.css';

// Sample Teams Data
const teamsData = {
  'Team A - The Warriors': {
    logo: '🦁',
    color: '#e74c3c',
    players: [
      { name: 'Ravi Kumar', role: 'All-Rounder', image: '🏏' },
      { name: 'Suresh Reddy', role: 'Batsman', image: '⚡' },
      { name: 'Vijay Singh', role: 'Bowler', image: '🎯' },
      { name: 'Anil Rao', role: 'Wicket Keeper', image: '🧤' },
      { name: 'Prasad M', role: 'Batsman', image: '⚡' },
      { name: 'Kumar S', role: 'All-Rounder', image: '🏏' },
      { name: 'Rajesh K', role: 'Bowler', image: '🎯' },
      { name: 'Mohan P', role: 'Batsman', image: '⚡' },
      { name: 'Venkat R', role: 'All-Rounder', image: '🏏' },
      { name: 'Sanjay T', role: 'Bowler', image: '🎯' },
      { name: 'Ramesh G', role: 'Batsman', image: '⚡' },
      { name: 'Krishna M', role: 'All-Rounder', image: '🏏' },
      { name: 'Chandra S', role: 'Bowler', image: '🎯' }
    ]
  },
  'Team B - The Challengers': {
    logo: '🔥',
    color: '#3498db',
    players: [
      { name: 'Naveen Kumar', role: 'Batsman', image: '⚡' },
      { name: 'Kiran Reddy', role: 'All-Rounder', image: '🏏' },
      { name: 'Srikanth P', role: 'Bowler', image: '🎯' },
      { name: 'Mahesh K', role: 'Wicket Keeper', image: '🧤' },
      { name: 'Ganesh R', role: 'Batsman', image: '⚡' },
      { name: 'Praveen S', role: 'All-Rounder', image: '🏏' },
      { name: 'Rakesh M', role: 'Bowler', image: '🎯' },
      { name: 'Sagar P', role: 'Batsman', image: '⚡' },
      { name: 'Rohit K', role: 'All-Rounder', image: '🏏' },
      { name: 'Sandeep R', role: 'Bowler', image: '🎯' },
      { name: 'Sunil G', role: 'Batsman', image: '⚡' },
      { name: 'Vivek T', role: 'All-Rounder', image: '🏏' },
      { name: 'Deepak M', role: 'Bowler', image: '🎯' }
    ]
  },
  'Team C - The Titans': {
    logo: '⚔️',
    color: '#f39c12',
    players: [
      { name: 'Harish Kumar', role: 'All-Rounder', image: '🏏' },
      { name: 'Bhaskar R', role: 'Batsman', image: '⚡' },
      { name: 'Nagaraju P', role: 'Bowler', image: '🎯' },
      { name: 'Pavan K', role: 'Wicket Keeper', image: '🧤' },
      { name: 'Ramakrishna M', role: 'Batsman', image: '⚡' },
      { name: 'Satish S', role: 'All-Rounder', image: '🏏' },
      { name: 'Teja R', role: 'Bowler', image: '🎯' },
      { name: 'Uday P', role: 'Batsman', image: '⚡' },
      { name: 'Vamsi K', role: 'All-Rounder', image: '🏏' },
      { name: 'Yashwanth G', role: 'Bowler', image: '🎯' },
      { name: 'Ajay T', role: 'Batsman', image: '⚡' },
      { name: 'Bharath M', role: 'All-Rounder', image: '🏏' },
      { name: 'Dinesh S', role: 'Bowler', image: '🎯' }
    ]
  },
  'Team D - The Strikers': {
    logo: '⚡',
    color: '#27ae60',
    players: [
      { name: 'Ashok Kumar', role: 'Batsman', image: '⚡' },
      { name: 'Balaji R', role: 'All-Rounder', image: '🏏' },
      { name: 'Chandrasekhar P', role: 'Bowler', image: '🎯' },
      { name: 'Dheeraj K', role: 'Wicket Keeper', image: '🧤' },
      { name: 'Eswar M', role: 'Batsman', image: '⚡' },
      { name: 'Faisal S', role: 'All-Rounder', image: '🏏' },
      { name: 'Goutham R', role: 'Bowler', image: '🎯' },
      { name: 'Hari P', role: 'Batsman', image: '⚡' },
      { name: 'Imran K', role: 'All-Rounder', image: '🏏' },
      { name: 'Jagan G', role: 'Bowler', image: '🎯' },
      { name: 'Karthik T', role: 'Batsman', image: '⚡' },
      { name: 'Lokesh M', role: 'All-Rounder', image: '🏏' },
      { name: 'Murali S', role: 'Bowler', image: '🎯' }
    ]
  }
};

// Header Component
const Header = () => {
  return (
    <header className="sticky-header">
      <div className="header-content">
        <div className="logo-section">
          <div className="tournament-logo">
            <Trophy size={32} color="#fff" />
          </div>
        </div>
        <div className="title-section">
          <h1 className="main-title">GPL-6</h1>
          <p className="subtitle">Gontuvaripalli Premier League</p>
        </div>
      </div>
    </header>
  );
};

// Background Music Component
const BackgroundMusic = () => {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(new Audio('https://www.bensound.com/bensound-music/bensound-energy.mp3'));

  useEffect(() => {
    audioRef.current.loop = true;
    audioRef.current.volume = 0.2;
    audioRef.current.play().catch(() => console.log('Autoplay prevented'));

    return () => {
      audioRef.current.pause();
    };
  }, []);
};

const toggleMute = () => {
  audioRef.current.muted = !isMuted;
  return (
    <button className="music-control" onClick={toggleMute}>
      {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
    </button>
  );
};

// Team Card Component
const TeamCard = ({ teamName, teamData, onClick }) => {
  return (
    <div className="team-card" onClick={onClick}>
      <div className="team-logo-large" style={{ backgroundColor: teamData.color }}>
        <span className="logo-emoji">{teamData.logo}</span>
      </div>
      <h3 className="team-name">{teamName}</h3>
      <p className="team-players-count">{teamData.players.length} Players</p>
      <div className="card-overlay">
        <Users size={40} color="#fff" />
        <p>View Squad</p>
      </div>
    </div>
  );
};

// Player Card Component
const PlayerCard = ({ player }) => {
  const getRoleColor = (role) => {
    switch (role) {
      case 'Batsman': return '#3498db';
      case 'Bowler': return '#e74c3c';
      case 'All-Rounder': return '#f39c12';
      case 'Wicket Keeper': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="player-card">
      <div className="player-image" style={{ backgroundColor: getRoleColor(player.role) }}>
        <span className="player-emoji">{player.image}</span>
      </div>
      <h4 className="player-name">{player.name}</h4>
      <span className="player-role" style={{ backgroundColor: getRoleColor(player.role) }}>
        {player.role}
      </span>
    </div>
  );
};

// Opening Animation Component
const OpeningAnimation = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="opening-animation">
      <div className="animation-content">
        <Trophy size={80} color="#fff" className="trophy-icon" />
        <h1 className="welcome-text">Welcome to the Arena</h1>
        <p className="tagline">Where Champions Rise</p>
      </div>
    </div>
  );
};

// Home Page Component
const HomePage = ({ onSelectTeam }) => {
  return (
    <div className="home-page">
      <section className="about-section">
        <div className="about-content">
          <h2 className="section-title">About GPL-6</h2>
          <p className="about-text">
            The Gontuvaripalli Premier League is more than just a cricket tournament—it's a celebration
            of village pride, unity, and passion. Every year, GPL brings together the finest talent from
            our community, fostering sportsmanship and creating unforgettable memories. This tournament
            represents the heartbeat of our village, where young cricketers showcase their skills,
            families unite in support, and friendships are forged on the field. GPL embodies the spirit
            of teamwork, dedication, and the unwavering love for the game that runs deep in our village's veins.
          </p>
        </div>
      </section>

      <section className="cricket-section">
        <div className="cricket-content">
          <h2 className="section-title">Cricket in Our Villages</h2>
          <p className="cricket-text">
            Cricket in villages is more than a sport—it's a way of life. It teaches fitness, teamwork,
            and leadership while bringing communities together. Village cricket tournaments provide a
            platform for local talent to shine, creating pathways for young players to pursue their
            dreams. These matches inspire youth engagement, promote healthy competition, and strengthen
            community bonds. Every boundary hit and wicket taken carries the hopes of an entire village,
            making cricket the perfect medium to celebrate our collective spirit and nurture future champions.
          </p>
        </div>
      </section>

      <section className="teams-section">
        <h2 className="section-title">Teams Dashboard</h2>
        <div className="teams-grid">
          {Object.entries(teamsData).map(([teamName, teamData]) => (
            <TeamCard
              key={teamName}
              teamName={teamName}
              teamData={teamData}
              onClick={() => onSelectTeam(teamName)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

// Team Details Page Component
const TeamDetailsPage = ({ teamName, onBack }) => {
  const teamData = teamsData[teamName];

  return (
    <div className="team-details-page">
      <div className="back-button" onClick={onBack}>
        <ArrowLeft size={20} />
        <span>Back</span>
      </div>

      <div className="team-header">
        <div className="team-logo-large" style={{ backgroundColor: teamData.color }}>
          <span className="logo-emoji-large">{teamData.logo}</span>
        </div>
        <h2 className="team-title">{teamName}</h2>
        <p className="squad-count">SQUAD ({teamData.players.length} Players)</p>
      </div>

      <div className="players-grid">
        {teamData.players.map((player, index) => (
          <PlayerCard key={index} player={player} />
        ))}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [showOpening, setShowOpening] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState(null);

  return (
    <>

      {showOpening && <OpeningAnimation onComplete={() => setShowOpening(false)} />
      }

      {
        !showOpening && (
          <>
            <Header />
            <BackgroundMusic />

            {selectedTeam ? (
              <TeamDetailsPage
                teamName={selectedTeam}
                onBack={() => setSelectedTeam(null)}
              />
            ) : (
              <HomePage onSelectTeam={setSelectedTeam} />
            )}
          </>
        )
      }
    </>
  );
};

export default App;

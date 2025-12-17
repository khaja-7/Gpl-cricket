import React, { useState, useEffect } from 'react';
import { Camera, Users, Trophy, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import logo from '../gpl-logo/WhatsApp Image 2025-12-14 at 20.46.16.jpeg';
import khajaImage from '../Team-c/khaja.jpeg';
import teamCLogo from '../Team-c/Team-c-logo.png';
import guruPrasadImage from '../Team-c/Guru prasad.jpeg';
import naveenImage from '../Team-c/naveen.jpeg';
import pawanImage from '../Team-c/pawan.jpeg';
import guruSivaImage from '../Team-c/guru siva.jpeg';
import guruVishnuImage from '../Team-a/guru vishnu.png';
import venkataRamanaImage from '../Team-b/venkata ramana.png';
import RamakanthImage from '../Team-d/Ramakanth.png';
import venuImage from '../Team-d/venu.png';
import raheemImage from '../Team-d/raheem.jpeg';
// Sample Teams Data
const teamsData = {
  'Group 1 - Warriors': {
    logo: '🦁',
    color: '#e74c3c',
    players: [
      { name: 'Guru Vishnu (C)', role: 'Captain / All-Rounder', image: guruVishnuImage },
      { name: 'Narayana Reddy', role: 'All-Rounder', image: '⚡' },
      { name: 'Potti Basha', role: 'All-Rounder', image: '🎯' },
      { name: 'Shareef', role: 'Bowler', image: '⚡' },
      { name: 'Rama Prasad', role: 'Batsman', image: '🏏' },
      { name: 'Basha Kaikamma', role: 'Batsman', image: '🎯' },
      { name: 'Guru Brahma', role: 'Batsman', image: '⚡' },
      { name: 'Elaka Hussain', role: 'Batsman', image: '🎯' },
      { name: 'Uday', role: 'Batsman', image: '🏏' },
      { name: 'Polireddy (Pedda)', role: 'Batsman', image: '⚡' },
      { name: 'Gaja Peeraiah', role: 'Bowler', image: '🎯' },
      { name: '—', role: 'All-Rounder', image: '🏏' },
      { name: '—', role: 'Bowler', image: '🎯' }
    ]
  },

  'Group 2 - Challengers': {
    logo: '🔥',
    color: '#3498db',
    players: [
      { name: 'Vamsi (C)', role: 'Captain / All-Rounder', image: '🏏' },
      { name: 'Venkata Ramana', role: 'All-Rounder', image: venkataRamanaImage },
      { name: 'Nageswararao', role: 'Batsman', image: '🎯' },
      { name: 'Vali', role: 'Batsman', image: '⚡' },
      { name: 'Narasaiah (C)', role: 'All-Rounder', image: '🏏' },
      { name: 'Laxman', role: 'All-Rounder', image: '🎯' },
      { name: 'Bayanna', role: 'Batsman', image: '⚡' },
      { name: 'Dastagiri', role: 'All-Rounder', image: '🏏' },
      { name: 'Surendra', role: 'Batsman', image: '⚡' },
      { name: 'Bodigalla Peeraiah', role: 'All-Rounder', image: '🏏' },
      { name: 'Polireddy (Chinna)', role: 'Batsman', image: '🎯' },
      { name: '—', role: 'Batsman', image: '⚡' }
    ]
  },

  'Group 3 - Titans': {
    logo: teamCLogo,
    color: '#f39c12',
    players: [
      { name: 'Guru Prasad (C)', role: 'Captain / All-Rounder', image: guruPrasadImage },
      { name: 'Naveen', role: 'All-Rounder', image: naveenImage },
      { name: 'Sai', role: 'All-Rounder', image: '🎯' },
      { name: 'Khaja', role: 'All-Rounder', image: khajaImage },
      { name: 'Narasaiah (Pedda)', role: 'All-Rounder', image: '⚡' },
      { name: 'Pawan', role: 'Batsman', image: pawanImage },
      { name: 'T.Peeraiah', role: 'All-Rounder', image: '🏏' },
      { name: 'Babu Hussain', role: 'Batsman', image: '🎯' },
      { name: 'Hussainiah (Guddasi)', role: 'Batsman', image: '⚡' },
      { name: 'Santosh', role: 'Batsman', image: '🏏' },
      { name: 'Guru Shiva', role: 'All-Rounder', image: guruSivaImage },
      { name: '—', role: 'Batsman', image: '⚡' },
      { name: '—', role: 'Bowler', image: '🎯' }
    ]

  },

  'Group 4 - Strikers': {
    logo: '⚡',
    color: '#27ae60',
    players: [
      { name: 'Ramakanth (C)', role: 'Captain / All-Rounder', image: RamakanthImage },
      { name: 'Yuvraj', role: 'Batsman', image: '⚡' },
      { name: 'Company Basha', role: 'Batsman', image: '🎯' },
      { name: 'Krishnam Raju', role: 'All-Rounder', image: '⚡' },
      { name: 'Rama Dastagiri', role: 'All-Rounder', image: '🏏' },
      { name: 'Gurappa', role: 'Bowler', image: '🎯' },
      { name: 'Mahendra', role: 'Batsman', image: '⚡' },
      { name: 'Ramanna Police', role: 'All-Rounder', image: '🏏' },
      { name: 'Rama Duggireddy', role: 'Bowler', image: '🎯' },
      { name: 'Venu', role: 'Batsman', image:venuImage},
      { name: 'Karthik', role: 'All-Rounder', image: '🏏' },
      { name: 'Chandra Hussain', role: 'Batsman', image: '🎯' },
       { name: 'Raheem ', role: 'Bowler', image:raheemImage }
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
            <img src={logo} alt="GPL Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '7px' }} />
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
  const [audioRef] = useState(new Audio('https://www.bensound.com/bensound-music/bensound-energy.mp3'));

  useEffect(() => {
    audioRef.loop = true;
    audioRef.volume = 0.2;
    audioRef.play().catch(e => console.log('Autoplay prevented'));

    return () => {
      audioRef.pause();
    };
  }, [audioRef]);

  const toggleMute = () => {
    audioRef.muted = !isMuted;
    setIsMuted(!isMuted);
  };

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
        {teamData.logo && typeof teamData.logo === 'string' && teamData.logo.includes('/') ? (
          <img src={teamData.logo} alt={teamName} className="team-logo-image" />
        ) : (
          <span className="logo-emoji">{teamData.logo}</span>
        )}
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
        {player.image && typeof player.image === 'string' && player.image.includes('/') ? (
          <img src={player.image} alt={player.name} className="player-photo" />
        ) : (
          <span className="player-emoji">{player.image}</span>
        )}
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
          {teamData.logo && typeof teamData.logo === 'string' && teamData.logo.includes('/') ? (
            <img src={teamData.logo} alt={teamName} className="team-logo-image-large" />
          ) : (
            <span className="logo-emoji-large">{teamData.logo}</span>
          )}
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
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          overflow-x: hidden;
        }
        
        #root {
          width: 100%;
          min-height: 100vh;
        }

        .sticky-header {
          position: sticky;
          top: 0;
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          z-index: 1000;
          animation: slideDown 0.8s ease-out;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .header-content {
          display: flex;
          align-items: center;
          padding: 20px 40px;
          max-width: 100%;
          margin: 0 auto;
          justify-content: flex-start;
        }

        .logo-section {
          margin-right: 20px;
        }

        .tournament-logo {
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid #fff;
          overflow: hidden;
        }

        .title-section {
          flex: 1;
        }

        .main-title {
          font-size: 2.5rem;
          color: #fff;
          font-weight: 700;
          margin: 0;
          letter-spacing: 2px;
        }

        .subtitle {
          font-size: 1rem;
          color: rgba(255,255,255,0.9);
          margin: 5px 0 0 0;
          letter-spacing: 1px;
        }

        .opening-animation {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeOut 0.5s ease-out 2.5s forwards;
        }

        @keyframes fadeOut {
          to {
            opacity: 0;
            visibility: hidden;
          }
        }

        .animation-content {
          text-align: center;
          animation: zoomIn 1.5s ease-out;
        }

        @keyframes zoomIn {
          from {
            transform: scale(0.5);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .trophy-icon {
          animation: bounce 1s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .welcome-text {
          font-size: 3rem;
          color: #fff;
          margin: 20px 0 10px;
          font-weight: 700;
        }

        .tagline {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.9);
          letter-spacing: 2px;
        }

        .music-control {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          z-index: 1000;
          transition: transform 0.3s ease;
        }

        .music-control:hover {
          transform: scale(1.1);
        }

        .home-page {
          max-width: 1400px;
          margin: 0 auto;
          padding: 40px 20px;
          animation: fadeIn 1s ease-out;
          width: 100%;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-section, .cricket-section {
          background: rgba(255,255,255,0.95);
          border-radius: 20px;
          padding: 40px;
          margin-bottom: 40px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
        }

        .section-title {
          font-size: 2rem;
          color: #2c3e50;
          margin-bottom: 20px;
          text-align: center;
          font-weight: 700;
        }

        .about-text, .cricket-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #555;
          text-align: justify;
        }

        .teams-section {
          margin-top: 60px;
        }

        .teams-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          margin-top: 30px;
        }

        .team-card {
          background: #fff;
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          cursor: pointer;
          transition: all 0.4s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          position: relative;
          overflow: hidden;
        }

        .team-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.2);
        }

        .team-logo-large {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.4s ease;
        }

        .team-card:hover .team-logo-large {
          transform: scale(1.1) rotate(360deg);
        }

        .logo-emoji {
          font-size: 3rem;
        }

        .team-logo-image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .team-logo-image-large {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .team-name {
          font-size: 1.4rem;
          color: #2c3e50;
          margin: 15px 0;
          font-weight: 700;
        }

        .team-players-count {
          color: #7f8c8d;
          font-size: 0.95rem;
        }

        .card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.85);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s ease;
          color: #fff;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .team-card:hover .card-overlay {
          opacity: 1;
        }

        .card-overlay p {
          margin-top: 10px;
        }

        .team-details-page {
          max-width: 1400px;
          margin: 0 auto;
          padding: 40px 20px;
          animation: fadeIn 0.6s ease-out;
        }

        .back-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.95);
          padding: 12px 24px;
          border-radius: 30px;
          cursor: pointer;
          font-weight: 600;
          color: #2c3e50;
          transition: all 0.3s ease;
          margin-bottom: 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        .back-button:hover {
          transform: translateX(-5px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }

        .team-header {
          background: rgba(255,255,255,0.95);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          margin-bottom: 40px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
        }

        .logo-emoji-large {
          font-size: 4rem;
        }

        .team-title {
          font-size: 2.5rem;
          color: #2c3e50;
          margin: 20px 0 10px;
          font-weight: 700;
        }

        .squad-count {
          font-size: 1.1rem;
          color: #7f8c8d;
          letter-spacing: 1px;
        }

        .players-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        @media (max-width: 1200px) {
          .players-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .players-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .header-content {
            padding: 15px 20px;
          }
          
          .main-title {
            font-size: 1.8rem;
          }
          
          .welcome-text {
            font-size: 2rem;
          }
        }

        @media (max-width: 480px) {
          .players-grid {
            grid-template-columns: repeat(1, 1fr);
          }
          
          .main-title {
            font-size: 1.5rem;
          }
          
          .subtitle {
            font-size: 0.85rem;
          }
        }

        .player-card {
          background: #fff;
          border-radius: 15px;
          padding: 20px;
          text-align: center;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .player-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        }

        .player-image {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          margin: 0 auto 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid #fff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }

        .player-photo {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .player-emoji {
          font-size: 2rem;
        }

        .player-name {
          font-size: 1rem;
          color: #2c3e50;
          margin: 10px 0;
          font-weight: 600;
        }

        .player-role {
          display: inline-block;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.85rem;
          color: #fff;
          font-weight: 600;
        }
      `}</style>

      {showOpening && <OpeningAnimation onComplete={() => setShowOpening(false)} />}

      {!showOpening && (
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
      )}
    </>
  );
};

export default App;

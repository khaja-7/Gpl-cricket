import React, { useState, useEffect, useRef } from 'react';
import { Camera, Users, Trophy, Volume2, VolumeX, ArrowLeft } from 'lucide-react';

// Sample Teams Data
const teamsData = {
  'Group 1 - Warriors': {
    logo: '🦁',
    color: '#e74c3c',
    players: [
      { name: 'Guru vishnu(C)', role: 'Captain / All-Rounder', image: '🏏' },
      { name: 'Narayana Reddy', role: 'Batsman', image: '⚡' },
      { name: 'Potti Basha', role: 'Bowler', image: '🎯' },
      { name: 'Shareef', role: 'Batsman', image: '⚡' },
      { name: 'Rama Prasad', role: 'All-Rounder', image: '🏏' },
      { name: 'Basha ', role: 'Bowler', image: '🎯' },
      { name: 'Guna Bamba', role: 'Batsman', image: '⚡' },
      { name: 'Elaka Hussain', role: 'Bowler', image: '🎯' },
      { name: 'Uday', role: 'All-Rounder', image: '🏏' },
      { name: 'Polireddy (Pedda)', role: 'Batsman', image: '⚡' },
      { name: 'Gaja peeraiah', role: 'Bowler', image: '🎯' },
      { name: '—', role: 'All-Rounder', image: '🏏' },
      { name: '—', role: 'Bowler', image: '🎯' }
    ]
  },

  'Group 2 - Challengers': {
    logo: '🔥',
    color: '#3498db',
    players: [
      { name: 'Vamsi (C)', role: 'Captain / All-Rounder', image: '🏏' },
      { name: 'Venkata Ramana', role: 'Batsman', image: '⚡' },
      { name: 'Nageswararao', role: 'Bowler', image: '🎯' },
      { name: 'Vali', role: 'Batsman', image: '⚡' },
      { name: 'Narasaiah (C)', role: 'All-Rounder', image: '🏏' },
      { name: 'Laxman', role: 'Bowler', image: '🎯' },
      { name: 'Bayanna', role: 'Batsman', image: '⚡' },
      { name: 'Dastagiri', role: 'All-Rounder', image: '🏏' },
      { name: 'Raheem ', role: 'Bowler', image: '🎯' },
      { name: 'Surendra', role: 'Batsman', image: '⚡' },
      { name: 'Bodigalla Peeraiah', role: 'All-Rounder', image: '🏏' },
      { name: 'Polireddy (Chinna)', role: 'Bowler', image: '🎯' },
      { name: '—', role: 'Batsman', image: '⚡' }
    ]
  },

  'Group 3 - Titans': {
    logo: '⚔️',
    color: '#f39c12',
    players: [
      { name: 'Guru Prasad (C)', role: 'Captain / All-Rounder', image: '🏏' },
      { name: 'Naveen', role: 'Batsman', image: '⚡' },
      { name: 'Sai', role: 'Bowler', image: '🎯' },
      { name: 'Khaja', role: 'All-Rounder', image: '🏏' },
      { name: 'Narasaiah (Pedda)', role: 'Batsman', image: '⚡' },
      { name: 'Pawan', role: 'Bowler', image: '🎯' },
      { name: 'T.peeraiah', role: 'All-Rounder', image: '🏏' },
      { name: 'Babu Hussain', role: 'Bowler', image: '🎯' },
      { name: 'Hussainaiah ', role: 'Batsman', image: '⚡' },
      { name: 'Santosh', role: 'All-Rounder', image: '🏏' },
      { name: 'Guru Shiva', role: 'Bowler', image: '🎯' },
      { name: '—', role: 'Batsman', image: '⚡' },
      { name: '—', role: 'Bowler', image: '🎯' }
    ]
    
  },

  'Group 4 - Strikers': {
    logo: '⚡',
    color: '#27ae60',
    players: [
      { name: 'Ramakrishna (C)', role: 'Captain / All-Rounder', image: '🏏' },
      { name: 'Yuvraj', role: 'Batsman', image: '⚡' },
      { name: 'Company Basha', role: 'Bowler', image: '🎯' },
      { name: 'Krishnam Raju', role: 'Batsman', image: '⚡' },
      { name: 'Rama Dastagiri', role: 'All-Rounder', image: '🏏' },
      { name: 'Gurappa', role: 'Bowler', image: '🎯' },
      { name: 'Mahendra', role: 'Batsman', image: '⚡' },
      { name: 'Ramanna Police', role: 'All-Rounder', image: '🏏' },
      { name: 'Rama Duggireddy', role: 'Bowler', image: '🎯' },
      { name: 'Venu', role: 'Batsman', image: '⚡' },
      { name: 'Karthik', role: 'All-Rounder', image: '🏏' },
      { name: 'Chandra Hussain', role: 'Bowler', image: '🎯' },
      { name: '—', role: 'Batsman', image: '⚡' }
    ]
  }
};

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
                <div className="controls-section">
                    <BackgroundMusic />
                </div>
            </div>
        </header>
    );
};

const BackgroundMusic = () => {
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef(new Audio('https://www.bensound.com/bensound-music/bensound-energy.mp3'));

    useEffect(() => {
        const audio = audioRef.current;
        audio.loop = true;
        audio.volume = 0.2;
        audio.play().catch(() => console.log('Autoplay prevented'));

        return () => {
            audio.pause();
        };
    }, []);

    const toggleMute = () => {
        audioRef.current.muted = !isMuted;
        setIsMuted(!isMuted);
    };

    return (
        <button className="music-control" onClick={toggleMute}>
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
    );
};

const TeamCard = ({ teamName, teamData, onClick }) => {
    return (
        <div className="team-card" onClick={onClick}>
            <div className="team-card-logo" style={{ backgroundColor: teamData.color }}>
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

const Teams = () => {
    const [selectedTeam, setSelectedTeam] = useState(null);

    const handleTeamClick = (teamName) => {
        setSelectedTeam(teamName);
    };

    const handleBack = () => {
        setSelectedTeam(null);
    };

    return (
        <div className="cricket-app">
            <Header />
            {!selectedTeam ? (
                <div className="teams-grid">
                    {Object.entries(teamsData).map(([teamName, teamData]) => (
                        <TeamCard
                            key={teamName}
                            teamName={teamName}
                            teamData={teamData}
                            onClick={() => handleTeamClick(teamName)}
                        />
                    ))}
                </div>
            ) : (
                <div className="team-details">
                    <button className="back-btn" onClick={handleBack}>
                        <ArrowLeft /> Back to Teams
                    </button>
                    <div className="team-header">
                        <div className="team-logo-large" style={{ color: teamsData[selectedTeam].color }}>
                            {teamsData[selectedTeam].logo}
                        </div>
                        <h2>{selectedTeam}</h2>
                    </div>
                    <div className="players-grid">
                        {teamsData[selectedTeam].players.map((player, index) => (
                            <div key={index} className="player-card">
                                <div className="player-image">{player.image}</div>
                                <h4>{player.name}</h4>
                                <p>{player.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Teams;
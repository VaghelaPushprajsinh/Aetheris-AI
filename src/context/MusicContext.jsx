import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { masterTracks, albumsData, curatedPlaylists, brandInfo } from '../data/musicData';
import { connectAudioElement, trigger432HzResonator, getAudioContext } from '../utils/audioEngine';

const MusicContext = createContext();

export function MusicProvider({ children }) {
  // Audio state
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(228);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off' | 'all' | 'one'
  
  // Navigation & Views
  const [activeView, setActiveView] = useState('home'); // 'home' | 'artist' | 'songs' | 'albums' | 'playlists' | 'favorites' | 'history' | 'search' | 'naadshilp-hub'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  // Modals & Panels
  const [selectedLyricsTrack, setSelectedLyricsTrack] = useState(null);
  const [isFullscreenPlayer, setIsFullscreenPlayer] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(false);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAboutAlfaazOpen, setIsAboutAlfaazOpen] = useState(false);
  const [audioQuality, setAudioQuality] = useState('lossless'); // 'lossless' | 'high'
  const [is432HzActive, setIs432HzActive] = useState(false);

  // Queue & Playlist
  const [queue, setQueue] = useState(masterTracks);

  // LocalStorage persistence for Favorites & History
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('naadshilp_favorites');
      return saved ? JSON.parse(saved) : ["01", "02", "03"];
    } catch {
      return ["01", "02", "03"];
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('naadshilp_history');
      return saved ? JSON.parse(saved) : [
        { trackId: "01", timestamp: Date.now() - 1000 * 60 * 15 },
        { trackId: "02", timestamp: Date.now() - 1000 * 60 * 45 },
        { trackId: "03", timestamp: Date.now() - 1000 * 60 * 120 }
      ];
    } catch {
      return [];
    }
  });

  const audioRef = useRef(null);
  const currentTrack = queue[currentTrackIndex] || masterTracks[0];

  // Save favorites to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('naadshilp_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.warn("Could not persist favorites:", e);
    }
  }, [favorites]);

  // Save history to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('naadshilp_history', JSON.stringify(history));
    } catch (e) {
      console.warn("Could not persist history:", e);
    }
  }, [history]);

  // Connect Web Audio API once on initial interaction
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Push to history when currentTrack changes and is playing
  const recordPlayHistory = (track) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.trackId !== track.id);
      return [{ trackId: track.id, timestamp: Date.now() }, ...filtered.slice(0, 30)];
    });
  };

  // Playback Control Handlers
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && audioRef.current.duration) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    if (repeatMode === 'one') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      nextTrack();
    }
  };

  const playTrack = (track, newQueue = null) => {
    getAudioContext(); // Resume Web Audio if suspended
    
    let targetQueue = queue;
    if (newQueue && Array.isArray(newQueue) && newQueue.length > 0) {
      setQueue(newQueue);
      targetQueue = newQueue;
    }

    let targetIdx = targetQueue.findIndex((t) => t.id === track.id);
    if (targetIdx === -1) {
      // Add track to queue if not present
      const updatedQueue = [...targetQueue, track];
      setQueue(updatedQueue);
      targetIdx = updatedQueue.length - 1;
    }

    setCurrentTrackIndex(targetIdx);
    setCurrentTime(0);
    recordPlayHistory(track);

    const audio = audioRef.current;
    if (audio) {
      audio.src = track.audioSrc;
      audio.load();
      audio.play().then(() => {
        setIsPlaying(true);
        connectAudioElement(audio);
      }).catch((err) => {
        console.warn("Audio autoplay policy notice:", err);
      });
    }
  };

  const togglePlay = () => {
    getAudioContext();
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().then(() => {
        setIsPlaying(true);
        connectAudioElement(audio);
        recordPlayHistory(currentTrack);
      }).catch((err) => {
        console.error("Audio playback error:", err);
      });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const nextTrack = () => {
    if (queue.length === 0) return;

    let nextIdx;
    if (isShuffle) {
      nextIdx = Math.floor(Math.random() * queue.length);
    } else {
      nextIdx = (currentTrackIndex + 1) % queue.length;
    }

    playTrack(queue[nextIdx]);
  };

  const prevTrack = () => {
    if (queue.length === 0) return;

    // If more than 3 seconds in, restart track first
    if (currentTime > 3 && audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    const prevIdx = (currentTrackIndex - 1 + queue.length) % queue.length;
    playTrack(queue[prevIdx]);
  };

  const seekTo = (seconds) => {
    if (audioRef.current && !isNaN(seconds)) {
      audioRef.current.currentTime = seconds;
      setCurrentTime(seconds);
    }
  };

  const toggleFavorite = (trackId) => {
    setFavorites((prev) => 
      prev.includes(trackId)
        ? prev.filter((id) => id !== trackId)
        : [...prev, trackId]
    );
  };

  const isFavorite = (trackId) => favorites.includes(trackId);

  const addToQueue = (track) => {
    setQueue((prev) => [...prev, track]);
  };

  const removeFromQueue = (index) => {
    setQueue((prev) => {
      const updated = prev.filter((_, idx) => idx !== index);
      return updated.length > 0 ? updated : masterTracks;
    });
  };

  const clearQueue = () => {
    setQueue([currentTrack]);
    setCurrentTrackIndex(0);
  };

  const playAlbum = (album) => {
    const albumTracks = masterTracks.filter((t) => album.trackIds.includes(t.id));
    if (albumTracks.length > 0) {
      setQueue(albumTracks);
      playTrack(albumTracks[0], albumTracks);
    }
  };

  const playPlaylist = (playlist) => {
    const playlistTracks = masterTracks.filter((t) => playlist.trackIds.includes(t.id));
    if (playlistTracks.length > 0) {
      setQueue(playlistTracks);
      playTrack(playlistTracks[0], playlistTracks);
    }
  };

  const playAllTracks = () => {
    setQueue(masterTracks);
    playTrack(masterTracks[0], masterTracks);
  };

  const play432HzResonance = () => {
    setIs432HzActive(true);
    trigger432HzResonator(() => {
      setIs432HzActive(false);
    });
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'KeyM') {
        e.preventDefault();
        setIsMuted((prev) => !prev);
      } else if (e.code === 'ArrowRight' && e.shiftKey) {
        e.preventDefault();
        nextTrack();
      } else if (e.code === 'ArrowLeft' && e.shiftKey) {
        e.preventDefault();
        prevTrack();
      } else if (e.code === 'KeyL') {
        e.preventDefault();
        setSelectedLyricsTrack((prev) => prev ? null : currentTrack);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTrack, isPlaying]);

  return (
    <MusicContext.Provider
      value={{
        // State
        currentTrack,
        currentTrackIndex,
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        isShuffle,
        repeatMode,
        activeView,
        searchQuery,
        selectedAlbum,
        selectedPlaylist,
        selectedLyricsTrack,
        isFullscreenPlayer,
        isVisualizerOpen,
        isQueueOpen,
        isSettingsOpen,
        isAboutAlfaazOpen,
        audioQuality,
        is432HzActive,
        queue,
        favorites,
        history,
        audioRef,

        // Setters & Actions
        playTrack,
        togglePlay,
        nextTrack,
        prevTrack,
        seekTo,
        setVolume,
        setIsMuted,
        setIsShuffle,
        setRepeatMode,
        setActiveView,
        setSearchQuery,
        setSelectedAlbum,
        setSelectedPlaylist,
        setSelectedLyricsTrack,
        setIsFullscreenPlayer,
        setIsVisualizerOpen,
        setIsQueueOpen,
        setIsSettingsOpen,
        setIsAboutAlfaazOpen,
        setAudioQuality,
        toggleFavorite,
        isFavorite,
        addToQueue,
        removeFromQueue,
        clearQueue,
        playAlbum,
        playPlaylist,
        playAllTracks,
        play432HzResonance
      }}
    >
      {/* Global Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.audioSrc}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        preload="auto"
      />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
}

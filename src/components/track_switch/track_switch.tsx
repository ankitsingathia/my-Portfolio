import React from 'react';
import { TRACKS, useTrack } from '../../track';
import './track_switch.scss';

const TrackSwitch: React.FC = () => {
  const { track, setTrack } = useTrack();

  return (
    <div className="track-switch" role="group" aria-label="Show my work for">
      {TRACKS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`track-option ${track === id ? 'active' : ''}`}
          aria-pressed={track === id}
          onClick={() => setTrack(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default TrackSwitch;

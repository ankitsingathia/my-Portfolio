import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

/**
 * The site has two views, one per kind of role. The view is kept in the URL
 * (?role=data), so a link in an application opens on the right one.
 */
export type Track = 'software' | 'data';

export const TRACKS: { id: Track; label: string; title: string }[] = [
  { id: 'software', label: 'Software', title: 'Software Engineer' },
  { id: 'data', label: 'Data Analyst', title: 'Data Analyst' },
];

/** Content with no `tracks` belongs to both views. */
export const inTrack = (item: { tracks?: string[] }, track: Track) =>
  !item.tracks || item.tracks.includes(track);

const readTrack = (): Track =>
  new URLSearchParams(window.location.search).get('role') === 'data' ? 'data' : 'software';

const TrackContext = createContext<{ track: Track; setTrack: (track: Track) => void }>({
  track: 'software',
  setTrack: () => {},
});

export const useTrack = () => useContext(TrackContext);

export const TrackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [track, setTrackState] = useState<Track>(readTrack);

  const setTrack = useCallback((next: Track) => {
    const url = new URL(window.location.href);
    url.searchParams.set('role', next);
    window.history.replaceState(window.history.state, '', url.toString());
    setTrackState(next);
  }, []);

  useEffect(() => {
    document.title = `Ankit Singathia | ${TRACKS.find((t) => t.id === track)!.title}`;
  }, [track]);

  return <TrackContext.Provider value={{ track, setTrack }}>{children}</TrackContext.Provider>;
};

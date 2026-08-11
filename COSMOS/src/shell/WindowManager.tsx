import React from 'react';
import { useWindowStore } from '../stores/windowStore';
import { Window } from './Window';

export const WindowManager: React.FC = () => {
  const windows = useWindowStore(state => state.windows);

  return (
    <>
      {windows.map(win => (
        <Window key={win.id} id={win.id} />
      ))}
    </>
  );
};

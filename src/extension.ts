import { initialize } from '@ableton-extensions/sdk';

initialize(async (context) => {
  const song = context.application.song;
  console.log('Extension loaded! Current tempo:', song.tempo);
});

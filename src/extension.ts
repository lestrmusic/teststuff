import { initialize, MidiClip } from "@ableton-extensions/sdk";

/**
 * Точка входа расширения Ableton Live.
 * Вызывается хостом Live при загрузке расширения.
 */
export const activate = (activation: unknown) => {
  const context = initialize(activation, "1.0.0");

  // Регистрируем тестовую команду: инверсия велосити нот в выбранном MIDI-клипе
  context.commands.registerCommand("myExtension.invertVelocity", async (clipHandle) => {
    const midiClip = await context.getObjectFromHandle(clipHandle, MidiClip);
    if (!midiClip) return;

    await context.withinTransaction(async () => {
      const notes = await midiClip.getNotes();
      const updatedNotes = notes.map((note) => ({
        ...note,
        velocity: Math.max(1, Math.min(127, 128 - note.velocity)),
      }));
      await midiClip.setNotes(updatedNotes);
    });
  });

  // Добавляем пункт в контекстное меню MIDI-клипа
  context.ui.registerContextMenuAction(
    "MidiClip",
    "Invert Note Velocities (Test)",
    "myExtension.invertVelocity"
  );
};

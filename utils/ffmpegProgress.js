export function calculateProgress(progress, totalFrames) {
  let percent = 0;

  if (progress.frames && totalFrames) {
    percent = (progress.frames / totalFrames) * 100;
  }

  return Math.min(Math.round(percent), 100);
}

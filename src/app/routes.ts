export const scenes = [
  'black',
  'elevator',
  'cosmos',
  'device',
  'choice',
  'worlds',
  'machine',
  'unknown',
] as const;

export type SceneId = (typeof scenes)[number];

export const nextScene = (scene: SceneId): SceneId => {
  const index = scenes.indexOf(scene);
  return scenes[Math.min(scenes.length - 1, index + 1)];
};

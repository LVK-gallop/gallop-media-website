import data from './poses.json';

export type Pose = { body: string; t1: string; t2: string; t3: string };
/** Gallop's six-pose text-art horse stride (supplied by the designer as horse-poses.json). */
export const poses: Pose[] = (data as { poses: Pose[] }).poses;

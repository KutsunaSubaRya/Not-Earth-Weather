import type { PlanetConfig } from '../types/planet'
import pegasi51b from './planets/51-pegasi-b.json'
import cancriE from './planets/55-cancri-e.json'
import ceres from './planets/ceres.json'
import eris from './planets/eris.json'
import europa from './planets/europa.json'
import gj1214b from './planets/gj-1214-b.json'
import haumea from './planets/haumea.json'
import hd189733b from './planets/hd-189733-b.json'
import hd209458b from './planets/hd-209458-b.json'
import jupiter from './planets/jupiter.json'
import k218b from './planets/k2-18-b.json'
import kelt9b from './planets/kelt-9-b.json'
import kepler16b from './planets/kepler-16-b.json'
import kepler186f from './planets/kepler-186-f.json'
import kepler22b from './planets/kepler-22-b.json'
import kepler452b from './planets/kepler-452-b.json'
import makemake from './planets/makemake.json'
import mars from './planets/mars.json'
import mercury from './planets/mercury.json'
import moon from './planets/moon.json'
import neptune from './planets/neptune.json'
import pluto from './planets/pluto.json'
import proximaCentauriB from './planets/proxima-centauri-b.json'
import saturn from './planets/saturn.json'
import sun from './planets/sun.json'
import titan from './planets/titan.json'
import trappist1e from './planets/trappist-1-e.json'
import uranus from './planets/uranus.json'
import venus from './planets/venus.json'
import wasp12b from './planets/wasp-12-b.json'
import wasp39b from './planets/wasp-39-b.json'
import wasp76b from './planets/wasp-76-b.json'

export const planets = [
  sun,
  mercury,
  venus,
  moon,
  mars,
  ceres,
  jupiter,
  europa,
  saturn,
  titan,
  uranus,
  neptune,
  pluto,
  haumea,
  makemake,
  eris,
  proximaCentauriB,
  trappist1e,
  cancriE,
  gj1214b,
  pegasi51b,
  hd189733b,
  k218b,
  hd209458b,
  kepler16b,
  kepler186f,
  wasp76b,
  kepler22b,
  kelt9b,
  wasp39b,
  wasp12b,
  kepler452b
] as PlanetConfig[]

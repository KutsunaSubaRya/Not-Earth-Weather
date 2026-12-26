import type { PlanetConfig } from '../types/planet'
import europa from './planets/europa.json'
import jupiter from './planets/jupiter.json'
import mars from './planets/mars.json'
import mercury from './planets/mercury.json'
import moon from './planets/moon.json'
import neptune from './planets/neptune.json'
import pluto from './planets/pluto.json'
import saturn from './planets/saturn.json'
import sun from './planets/sun.json'
import titan from './planets/titan.json'
import uranus from './planets/uranus.json'
import venus from './planets/venus.json'

export const planets = [
  sun,
  mercury,
  venus,
  moon,
  mars,
  jupiter,
  europa,
  saturn,
  titan,
  uranus,
  neptune,
  pluto
] as PlanetConfig[]

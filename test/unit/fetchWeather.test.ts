import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { planets } from '../../app/data/planetsFallback'
import { getForecastDate } from '../../shared/utils/dailyWeather'

let workDirectory: string
let dataDirectory: string
let curlLog: string

const runScript = (environment: Record<string, string> = {}) => spawnSync('sh', ['scripts/fetch-weather.sh'], {
  encoding: 'utf8',
  env: {
    ...process.env,
    PATH: `${resolve('test/fixtures')}:${process.env.PATH}`,
    WEATHER_DATA_DIR: dataDirectory,
    CURL_LOG: curlLog,
    NUXT_SOLAR_SYSTEM_TOKEN: 'test-token',
    ...environment
  }
})

const readRequests = (): string[] => existsSync(curlLog) ? readFileSync(curlLog, 'utf8').trim().split('\n') : []
const readDailyFile = () => JSON.parse(readFileSync(join(dataDirectory, `${getForecastDate()}.json`), 'utf8'))

beforeEach(() => {
  workDirectory = mkdtempSync(join(tmpdir(), 'weather-'))
  dataDirectory = join(workDirectory, 'data')
  curlLog = join(workDirectory, 'curl.log')
})
afterEach(() => {
  rmSync(workDirectory, { recursive: true })
})

describe('fetch-weather.sh', () => {
  it('將四個來源精簡後存成當日檔案', () => {
    expect(runScript().status).toBe(0)
    expect(readdirSync(dataDirectory)).toEqual([`${getForecastDate()}.json`])
    expect(readDailyFile()).toMatchObject({
      bodies: { data: [{ id: 'mars', avgTemp: 210, gravity: 3.71, sideralRotation: 24.6 }] },
      exoplanets: { data: [{ pl_name: 'K2-18 b', pl_eqt: 284, pl_rade: 2.37, pl_bmasse: 8.92, pl_orbper: 32.9, sy_dist: 38 }] },
      flares: { data: [] },
      ejections: { data: [{ cmeAnalyses: [{ isMostAccurate: true, speed: 500 }] }, { cmeAnalyses: [] }] }
    })
    expect(readDailyFile().bodies.data[0]).not.toHaveProperty('extra')
    expect(readDailyFile().exoplanets.data[0]).not.toHaveProperty('extra')
  })

  it('只將 Token 傳給 Solar System OpenData', () => {
    runScript()
    const requestsWithToken = readRequests().filter(request => request.includes('Bearer test-token'))
    expect(requestsWithToken).toHaveLength(1)
    expect(requestsWithToken[0]).toContain('le-systeme-solaire.net')
  })

  it('一次請求取得網站收錄的所有系外行星', () => {
    runScript()
    const requests = readRequests().filter(request => request.includes('exoplanetarchive'))
    const requestedNames = [...requests[0]!.matchAll(/%27([^%]+)%27/g)].map(([, name]) => name!.replaceAll('+', ' '))
    const exoplanetNames = planets.filter(({ physics }) => physics.distance).map(({ apiId }) => apiId)
    expect(requests).toHaveLength(1)
    expect(requestedNames.sort()).toEqual(exoplanetNames.sort())
  })

  it('當日重複執行不會再次請求', () => {
    runScript()
    expect(runScript().status).toBe(0)
    expect(readRequests()).toHaveLength(4)
  })

  it('失敗時沿用前一份資料，之後只重試失敗的來源', () => {
    runScript()
    const previousFile = readDailyFile()
    const outdatedFile = { ...previousFile, bodies: { ...previousFile.bodies, updatedAt: 1000 } }
    rmSync(join(dataDirectory, `${getForecastDate()}.json`))
    writeFileSync(join(dataDirectory, '2020-01-01.json'), JSON.stringify({ ...outdatedFile, flares: { updatedAt: 1000, data: [] } }))

    expect(runScript({ CURL_FAILURE: 'bodies' }).status).toBe(1)
    expect(readDailyFile().bodies).toEqual(outdatedFile.bodies)

    rmSync(curlLog)
    expect(runScript().status).toBe(0)
    expect(readRequests()).toHaveLength(1)
    expect(readRequests()[0]).toContain('/bodies')
  })

  it('缺少 Token 時仍更新 NASA 的資料', () => {
    expect(runScript({ NUXT_SOLAR_SYSTEM_TOKEN: '' }).status).toBe(1)
    expect(Object.keys(readDailyFile())).toEqual(['exoplanets', 'flares', 'ejections'])
  })
})

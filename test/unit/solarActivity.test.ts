import { describe, expect, it } from 'vitest'
import { summarizeSolarActivity, type CoronalMassEjection } from '../../server/utils/solarActivity'

const createEjection = (speed: number): CoronalMassEjection => ({ cmeAnalyses: [{ isMostAccurate: true, speed }] })

describe('summarizeSolarActivity', () => {
  it('沒有事件時顯示平靜狀態', () => {
    expect(summarizeSolarActivity([], [])).toMatchObject({
      label: '光球層烈焰',
      detail: '近三日無顯著閃焰；無日冕物質拋射。',
      tempShift: 0
    })
  })

  it.each([
    ['太陽閃焰', ['C3.2'], []],
    ['太陽閃焰', ['M4.9'], []],
    ['太陽風暴', ['M5.0'], []],
    ['太陽風暴', ['X1.0'], []],
    ['日冕物質拋射', ['C1.0'], [999]],
    ['太陽風暴', [], [1000]]
  ])('判定為%s：閃焰 %j、拋射速度 %j', (expectedLabel, classTypes, speeds) => {
    const flares = classTypes.map(classType => ({ classType }))
    expect(summarizeSolarActivity(flares, speeds.map(createEjection)).label).toBe(expectedLabel)
  })

  it('以等級而非數字大小挑選最強閃焰', () => {
    const { detail } = summarizeSolarActivity([{ classType: 'C9.9' }, { classType: 'M1.2' }, { classType: 'C2.0' }], [])
    expect(detail).toContain('有 3 次閃焰，最強 M1.2')
  })

  it('優先採用最準確的速度分析，並容許缺少分析', () => {
    const ejections: CoronalMassEjection[] = [
      { cmeAnalyses: [{ isMostAccurate: false, speed: 2000 }, { isMostAccurate: true, speed: 400 }] },
      { cmeAnalyses: null }
    ]
    const { label, detail } = summarizeSolarActivity([], ejections)
    expect(label).toBe('日冕物質拋射')
    expect(detail).toContain('有 2 次日冕物質拋射，最快每秒 400 公里')
  })
})

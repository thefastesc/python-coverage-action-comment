import {Coverage} from './coverage'
import {markdownTable} from 'markdown-table'
import * as core from '@actions/core'

const passOrFailIndicator = (predicate: boolean): string =>
  predicate ? core.getInput('passIcon') || '🟢' : core.getInput('failIcon') || '🔴'

export function toPercent(value: number): string {
  return `${(100 * value).toFixed()}%`
}

export function formatFilesTable(
  cover: Coverage[],
  totalRatio: number,
  fileLabel = 'File'
): {coverTable: string; pass: boolean} {
  const pass = cover.every(x => x.pass)
  const averageIndicator = passOrFailIndicator(pass)
  const coverTable = markdownTable(
    [
      [fileLabel, 'Cover'],
      ...cover.map(coverFile => {
        const indicator = passOrFailIndicator(coverFile.pass)
        const formattedFile = coverFile.file.replace(/_/g, '\\_')
        return [`${indicator} ${formattedFile}`, toPercent(coverFile.cover)]
      }),
      [`${averageIndicator} **TOTAL**`, `**${toPercent(totalRatio)}**`]
    ],
    {align: ['l', 'c']}
  )
  return {coverTable, pass}
}

import * as core from '@actions/core'
import {getOctokit} from '@actions/github'

type Octokit = ReturnType<typeof getOctokit>

let client: Octokit | undefined

// Created lazily so a missing token surfaces as a normal action failure inside run()
// instead of an uncaught exception at import time.
export function octokit(): Octokit {
  client ??= getOctokit(core.getInput('token', {required: true}))
  return client
}

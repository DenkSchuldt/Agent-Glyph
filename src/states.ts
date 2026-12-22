export const states = [
  ["idle", "Idle", "Ready for your next instruction."],
  ["thinking", "Thinking", "Processing information and exploring possibilities."],
  ["reading", "Reading", "Reading the content and its details."],
  ["searching", "Searching", "Exploring sources and retrieving information."],
  ["planning", "Planning", "Connecting steps and outlining a plan."],
  ["building", "Building", "Assembling the pieces of a solution."],
  ["executing", "Executing", "Carrying out an action."],
  ["responding", "Responding", "Writing a text response."],
  ["waiting", "Waiting", "Waiting for a signal or result."],
  ["success", "Success", "The task completed successfully."],
  ["error", "Error", "Something went wrong during the task."],
  ["cancelled", "Cancelled", "The activity was cancelled."],
  ["delegating", "Delegating", "Distributing work to subagents."],
  ["verifying", "Verifying", "Checking that the result is correct."],
  ["debugging", "Debugging", "Investigating and resolving an issue."],
  ["retrying", "Retrying", "Making another attempt."],
  ["approval", "Awaiting approval", "Waiting for human approval."],
  ["analyzing", "Analyzing", "Breaking down information and finding patterns."],
  ["summarizing", "Summarizing", "Condensing the essential information."],
  ["listening", "Listening", "Listening to your voice."],
  ["speaking", "Speaking", "Speaking a voice response."],
  ["connecting", "Connecting", "Establishing a connection."],
] as const;
export type AgentGlyphState = (typeof states)[number][0];
export const stateIds: readonly AgentGlyphState[] = Object.freeze(
  states.map(([id]) => id),
);
export function stateLabel(id: AgentGlyphState): string {
  return states.find(([state]) => state === id)?.[1] ?? id;
}
export function isState(value: string): value is AgentGlyphState {
  return stateIds.some((id) => id === value);
}

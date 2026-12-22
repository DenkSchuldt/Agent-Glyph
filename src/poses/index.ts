import {
  thinking,
  reading,
  searching,
  planning,
  analyzing,
  summarizing,
} from "./cognition.js";
import {
  building,
  executing,
  delegating,
  verifying,
  debugging,
  retrying,
  connecting,
} from "./work.js";
import { responding, listening, speaking } from "./communication.js";
import { idle, waiting, approval, success, error, cancelled } from "./lifecycle.js";
import type { AgentGlyphState } from "../states.js";
import type { Pose } from "../types.js";
export const poses: Record<AgentGlyphState, Pose> = {
  thinking,
  reading,
  searching,
  planning,
  analyzing,
  summarizing,
  building,
  executing,
  delegating,
  verifying,
  debugging,
  retrying,
  connecting,
  responding,
  listening,
  speaking,
  idle,
  waiting,
  approval,
  success,
  error,
  cancelled,
};

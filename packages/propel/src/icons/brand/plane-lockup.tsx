/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 *
 * AgentFlow lockup (rebrand of the lnlockly/plane fork).
 * Original layout — flow chevrons + the AgentFlow name set in the app font.
 */

import * as React from "react";

import type { ISvgIcons } from "../type";

export function PlaneLockup({ width = "253", height = "53", className, color = "currentColor" }: ISvgIcons) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 253 53"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M2 8 L30 26 L2 44 L2 35 L16 26 L2 17 Z" fill={color} />
      <path d="M26 8 L54 26 L26 44 L26 35 L40 26 L26 17 Z" fill={color} />
      <text
        x="70"
        y="36"
        fill={color}
        fontFamily="ui-sans-serif, system-ui, -apple-system, 'Inter', sans-serif"
        fontSize="30"
        fontWeight="700"
        letterSpacing="-0.6"
      >
        AgentFlow
      </text>
    </svg>
  );
}

/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 *
 * AgentFlow brand mark (rebrand of the lnlockly/plane fork).
 * Original geometry — stacked forward chevrons + a rail, representing flow.
 */

import * as React from "react";

import type { ISvgIcons } from "../type";

export function PlaneLogo({ width = "85", height = "52", className, color = "currentColor" }: ISvgIcons) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 85 52"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M2 4 L34 26 L2 48 L2 38 L20 26 L2 14 Z" fill={color} />
      <path d="M30 4 L62 26 L30 48 L30 38 L48 26 L30 14 Z" fill={color} />
      <rect x="68" y="4" width="9" height="44" rx="2.5" fill={color} />
    </svg>
  );
}

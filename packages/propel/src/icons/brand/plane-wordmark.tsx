/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 *
 * AgentFlow wordmark (rebrand of the lnlockly/plane fork).
 * Original layout — flow chevrons + the AgentFlow name set in the app font.
 */

import * as React from "react";

import type { ISvgIcons } from "../type";

export function PlaneWordmark({ width = "146", height = "44", className, color = "currentColor" }: ISvgIcons) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 44"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M2 6 L24 22 L2 38 L2 30 L13 22 L2 14 Z" fill={color} />
      <path d="M22 6 L44 22 L22 38 L22 30 L33 22 L22 14 Z" fill={color} />
      <text
        x="56"
        y="31"
        fill={color}
        fontFamily="ui-sans-serif, system-ui, -apple-system, 'Inter', sans-serif"
        fontSize="26"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        AgentFlow
      </text>
    </svg>
  );
}

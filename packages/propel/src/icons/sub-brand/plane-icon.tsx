/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 *
 * AgentFlow brand mark (rebrand of the lnlockly/plane fork).
 * Original geometry — stacked "flow" chevrons representing forward motion.
 */

import * as React from "react";

import { IconWrapper } from "../icon-wrapper";
import type { ISvgIcons } from "../type";

export function PlaneNewIcon({ color = "currentColor", ...rest }: ISvgIcons) {
  return (
    <IconWrapper color={color} {...rest}>
      <path
        d="M2.5 3.2c0-.62.69-.99 1.21-.65l5.9 3.86c.3.2.48.53.48.89v2.04L4.19 5.7a.8.8 0 0 0-1.23.67V3.2Z"
        fill={color}
      />
      <path
        d="M2.5 8.13c0-.62.69-.99 1.21-.65l5.9 3.86c.3.2.48.53.48.9v2.03L4.19 10.63a.8.8 0 0 0-1.23.67v-3.17Z"
        fill={color}
      />
      <path
        d="M11.02 3.2c0-.62.69-.99 1.21-.65l1.42.93c.3.2.48.53.48.9V13c0 .62-.7.99-1.22.65l-1.41-.93a1.06 1.06 0 0 1-.48-.89V3.2Z"
        fill={color}
      />
    </IconWrapper>
  );
}

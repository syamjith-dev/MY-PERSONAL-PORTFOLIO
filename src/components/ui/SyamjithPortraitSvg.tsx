"use client";

import React from "react";

interface SyamjithPortraitSvgProps {
  className?: string;
}

/**
 * Clean vector-style SVG illustration of Syamjith preserving his likeness
 * from the source photograph: curly black hair, warm skin tone, subtle smile,
 * and black hoodie with metallic eyelets and drawstrings.
 */
export function SyamjithPortraitSvg({
  className = "w-56 h-64 sm:w-64 sm:h-72",
}: SyamjithPortraitSvgProps) {
  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vector illustration portrait of Syamjith"
      className={className}
    >
      <defs>
        <linearGradient id="bgBackdrop" x1="160" y1="0" x2="160" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.06" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="skinBase" x1="160" y1="88" x2="160" y2="255" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D39770" />
          <stop offset="100%" stopColor="#BA7D57" />
        </linearGradient>
        <linearGradient id="hoodieBody" x1="160" y1="228" x2="160" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D1D1F" />
          <stop offset="100%" stopColor="#0D0D0F" />
        </linearGradient>
        <linearGradient id="hoodCollar" x1="160" y1="215" x2="160" y2="285" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262629" />
          <stop offset="100%" stopColor="#141416" />
        </linearGradient>
        <clipPath id="portraitFrame">
          <rect x="12" y="12" width="296" height="336" rx="36" />
        </clipPath>
      </defs>

      {/* Outer architectural frame */}
      <rect
        x="12"
        y="12"
        width="296"
        height="336"
        rx="36"
        fill="url(#bgBackdrop)"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />

      <g clipPath="url(#portraitFrame)">
        {/* Subtle radial studio halo */}
        <circle cx="160" cy="155" r="115" fill="currentColor" fillOpacity="0.035" />

        {/* Shoulders & Black Hoodie */}
        <path
          d="M20 360C25 292 66 254 114 242L160 264L206 242C254 254 295 292 300 360H20Z"
          fill="url(#hoodieBody)"
        />
        {/* Subtle shoulder seam lines */}
        <path
          d="M46 355C54 304 82 276 112 266"
          stroke="#2E2E32"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M274 355C266 304 238 276 208 266"
          stroke="#2E2E32"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Neck */}
        <path
          d="M132 210V255C132 270 145 282 160 282C175 282 188 270 188 255V210H132Z"
          fill="#B37651"
        />
        {/* Neck shadow under chin */}
        <path
          d="M133 218C142 232 152 236 160 236C168 236 178 232 187 218V210H133V218Z"
          fill="#945D3D"
          fillOpacity="0.55"
        />

        {/* Hoodie Collar / Hood Fold */}
        <path
          d="M96 248C94 226 110 214 132 216C136 244 148 262 160 266C172 262 184 244 188 216C210 214 226 226 224 248C221 274 194 292 160 294C126 292 99 274 96 248Z"
          fill="url(#hoodCollar)"
          stroke="#2E2E33"
          strokeWidth="1.5"
        />
        {/* Inner hood shadow */}
        <path
          d="M114 234C120 258 140 274 160 274C180 274 200 258 206 234"
          stroke="#09090B"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Metallic Eyelets */}
        <circle cx="141" cy="269" r="4.5" fill="#18181B" stroke="#A1A1AA" strokeWidth="1.8" />
        <circle cx="179" cy="269" r="4.5" fill="#18181B" stroke="#A1A1AA" strokeWidth="1.8" />

        {/* Hoodie Drawstrings */}
        <path
          d="M141 271C140 298 139 326 140 356"
          stroke="#09090B"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M141 271C140 298 139 326 140 356"
          stroke="#2D2D32"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M179 271C180 298 181 326 180 356"
          stroke="#09090B"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M179 271C180 298 181 326 180 356"
          stroke="#2D2D32"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Ears */}
        <path
          d="M107 154C100 152 97 160 99 171C101 180 106 185 111 183"
          fill="#B97B55"
          stroke="#9E6240"
          strokeWidth="1.2"
        />
        <path
          d="M213 154C220 152 223 160 221 171C219 180 214 185 209 183"
          fill="#B97B55"
          stroke="#9E6240"
          strokeWidth="1.2"
        />

        {/* Face Base */}
        <path
          d="M109 138C109 102 131 86 160 86C189 86 211 102 211 138V166C211 196 188 228 160 228C132 228 109 196 109 166V138Z"
          fill="url(#skinBase)"
        />

        {/* Subtle Cheek & Jaw Contour */}
        <path
          d="M113 170C117 196 136 222 160 224C184 222 203 196 207 170"
          stroke="#A66A46"
          strokeOpacity="0.35"
          strokeWidth="2"
          fill="none"
        />

        {/* Curly Black Hair Silhouette */}
        <path
          d="M105 144C101 132 95 126 96 114C96 104 103 98 105 90C107 79 116 70 128 68C136 58 150 54 162 56C174 52 190 58 197 69C209 70 218 79 219 91C226 98 228 109 224 120C223 130 218 136 215 144C213 130 207 116 196 108C183 99 170 98 160 98C150 98 137 99 124 108C113 116 107 130 105 144Z"
          fill="#171719"
        />
        {/* Hair Curl Texture Highlights */}
        <path
          d="M118 96C124 88 136 86 144 92M145 78C154 70 168 71 175 79M178 90C188 84 200 88 205 97M108 112C113 105 121 104 126 110M196 108C203 104 211 107 214 114M130 68C138 62 148 63 154 69M166 64C175 60 185 64 189 72"
          stroke="#3A3A40"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M112 126C116 121 122 120 125 124M195 124C199 120 205 121 208 126"
          stroke="#2A2A2E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Eyebrows */}
        <path
          d="M123 139C130 134 140 134 149 138"
          stroke="#1E1B18"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M171 138C180 134 190 134 197 139"
          stroke="#1E1B18"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Eyes */}
        {/* Left Eye */}
        <path
          d="M126 149C131 144 142 144 147 149C142 153 131 153 126 149Z"
          fill="#F8FAFC"
        />
        <circle cx="137" cy="148.5" r="4" fill="#231814" />
        <circle cx="138.2" cy="147.3" r="1.2" fill="#FFFFFF" />
        <path
          d="M125 149C131 143.5 142 143.5 148 149"
          stroke="#1E1815"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Right Eye */}
        <path
          d="M173 149C178 144 189 144 194 149C189 153 178 153 173 149Z"
          fill="#F8FAFC"
        />
        <circle cx="183" cy="148.5" r="4" fill="#231814" />
        <circle cx="184.2" cy="147.3" r="1.2" fill="#FFFFFF" />
        <path
          d="M172 149C178 143.5 189 143.5 195 149"
          stroke="#1E1815"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Nose */}
        <path
          d="M160 147V170"
          stroke="#A66B47"
          strokeOpacity="0.45"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M151 174C154 177 166 177 169 174"
          stroke="#965B39"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Mouth / Slight Confident Smile */}
        <path
          d="M144 192C152 197 168 197 176 192"
          stroke="#6E3D2E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M150 198C156 201 164 201 170 198"
          stroke="#A4644A"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

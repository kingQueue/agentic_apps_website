// West and east lobes are paired from tip to stem. Their inner edges leave a continuous vein.
const oakTiles = [
  { project: "software-factory", tone: "ochre", x: 243, y: 93, label: ["Software", "Factory"],
    path: "M323 22C302 43 259 45 228 65C197 83 170 104 176 123C181 138 208 134 225 144C240 152 257 153 283 151C293 151 298 147 300 137L328 34C330 23 329 17 323 22Z" },
  { project: "healthcare-operations", tone: "cream", x: 365, y: 109, label: ["Healthcare", "Ops MCP"],
    path: "M341 26C350 60 391 60 408 82C428 98 433 120 418 133C405 145 418 153 440 161C447 164 444 172 434 173L309 156C303 155 302 150 304 142L334 32C337 21 339 20 341 26Z" },
  { project: "management-pipeline", tone: "moss", x: 211, y: 207, label: ["Management", "Pipeline"],
    path: "M285 159C263 160 246 164 222 155C195 144 173 140 146 147C119 154 103 169 102 190C101 207 115 216 128 221C139 226 131 234 119 242C111 249 115 255 127 256L266 255C273 255 276 251 278 243L293 171C295 164 292 160 285 159Z" },
  { project: "spacefruit-website", tone: "rust", x: 388, y: 221, label: ["Spacefruit", "Website"],
    path: "M312 164L431 181C460 185 492 192 500 213C509 235 489 253 467 258C451 262 442 267 455 275C463 281 461 285 450 284L285 258C280 257 280 252 282 243L298 173C300 165 305 163 312 164Z" },
  { project: "drawtolife", tone: "cream", x: 175, y: 321, label: ["DrawtoLife"],
    path: "M265 263L129 265C98 263 69 276 61 302C53 327 74 349 98 355C117 361 120 364 104 375C94 383 99 388 113 387L243 367C252 365 257 361 259 351L272 273C273 266 272 263 265 263Z" },
  { project: "medqueue", tone: "ochre", x: 376, y: 334, label: ["MedQueue"],
    path: "M285 267L449 292C476 297 503 305 508 327C515 352 490 376 461 381C435 386 423 390 439 404C447 411 444 416 432 413L264 371C258 369 258 364 260 354L275 277C277 270 280 266 285 267Z" },
  { project: "partmap", tone: "rust", x: 163, y: 419, label: ["Partmap"],
    path: "M240 377L109 397C84 403 71 421 78 441C85 464 109 467 133 469C147 470 146 479 135 489C129 496 134 503 147 498L220 474C227 472 231 467 233 459L249 387C251 380 248 376 240 377Z" },
  { project: "character-room", tone: "moss", x: 347, y: 437, label: ["Character", "Room"],
    path: "M265 380L424 422C448 429 460 446 453 463C445 484 417 490 396 489C377 488 370 494 380 504C386 510 383 514 372 512L241 478C235 477 235 472 237 464L253 391C255 383 259 379 265 380Z" },
  { project: "spacefruit-runtime", tone: "ochre", x: 173, y: 521, label: ["Robot", "Runtime"],
    path: "M218 484L151 508C123 518 113 534 123 550C135 571 163 571 180 566C189 564 192 570 194 580C197 588 202 589 206 579C215 558 221 529 229 495C231 486 227 481 218 484Z" },
  { project: "spacefruit", tone: "cream", x: 288, y: 546, label: ["Garden App"],
    path: "M244 486L368 520C387 526 390 542 380 556C369 574 342 573 323 574C294 575 277 581 253 587C235 589 221 586 212 583C219 561 228 529 235 495C237 489 239 485 244 486Z" }
];

const oakStem = "M213 555C208 591 196 618 169 644C165 648 167 653 172 654C179 653 187 646 197 633C215 610 222 584 226 555Z";
const socialLeaf = "M85 6C83 17 73 21 67 25C78 28 76 34 64 38C72 42 66 49 53 52C57 59 48 65 35 64C31 70 24 72 17 71C16 64 12 58 16 51C11 44 16 36 26 35C21 25 29 20 39 23C40 14 50 12 57 17C63 7 76 11 85 6Z";
const socialVein = "M10 82C26 60 44 45 68 23M27 63L25 47M42 48L39 35M38 53L54 53M52 40L64 38";
const socials = [
  { label: "Instagram", url: "https://instagram.com/Lwar510", tone: "ochre",
    icon: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M17.5 6.5h.1" },
  { label: "YouTube", url: "https://youtube.com/@Lwarjournal", tone: "moss",
    icon: "M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z M10 9l5 3-5 3z" },
  { label: "TikTok", url: "https://tiktok.com/@lwar510", tone: "rust",
    icon: "M14 3v13a4 4 0 1 1-4-4 M14 3c1 4 3 5 6 5" }
];

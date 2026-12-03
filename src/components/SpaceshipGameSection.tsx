import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Gamepad2, X } from "lucide-react";

const COLS = 52;
const ROWS = 7;
const MONTHS = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
const DAYS = ["Mon", "Wed", "Fri"];

export const SpaceshipGameSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const cellsRef = useRef<HTMLDivElement[]>([]);
  const scoreRef = useRef<number>(0);

  const [isOpen, setIsOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    if (typeof window !== "undefined") {
      return parseInt(localStorage.getItem("aayush-github-shooter-high") || "0", 10);
    }
    return 0;
  });

  // Track keyboard and player state
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const playerXRef = useRef<number>(0);
  const bulletsRef = useRef<{ x: number; y: number }[]>([]);
  const lastShotRef = useRef<number>(0);

  // Generate / populate cells in the contribution grid
  const initGridCells = useCallback(() => {
    if (!gridRef.current) return;
    gridRef.current.innerHTML = "";
    cellsRef.current = [];

    for (let i = 0; i < COLS * ROWS; i++) {
      const cell = document.createElement("div");
      cell.className = "github-cell";

      // Populate random GitHub contribution dots
      if (Math.random() > 0.6) {
        const level = Math.ceil(Math.random() * 4);
        cell.classList.add(`level${level}`);
      }

      gridRef.current.appendChild(cell);
      cellsRef.current.push(cell);
    }
  }, []);

  // Reset Game
  const handleReset = useCallback(() => {
    initGridCells();
    bulletsRef.current = [];
    scoreRef.current = 0;
    setScore(0);
  }, [initGridCells]);

  // Game Loop & Canvas Interaction (only active while section is open)
  useEffect(() => {
    if (!isOpen) return;

    initGridCells();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const resize = () => {
      const arena = arenaRef.current;
      if (!arena) return;
      const rect = arena.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const oldWidth = canvas.width || rect.width;
      const oldX = playerXRef.current;

      canvas.width = rect.width;
      canvas.height = rect.height;

      if (!playerXRef.current || oldWidth === 0) {
        playerXRef.current = canvas.width / 2;
      } else {
        playerXRef.current = (oldX / oldWidth) * canvas.width;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const resizeObserver = new ResizeObserver(() => resize());
    if (arenaRef.current) {
      resizeObserver.observe(arenaRef.current);
    }

    // Keyboard handlers (skip when typing inside contact form inputs)
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (["ArrowLeft", "ArrowRight", "Space", "KeyA", "KeyD"].includes(e.code)) {
        if (e.code === "Space") e.preventDefault();
      }
      keysRef.current[e.code] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const handleBlur = () => {
      keysRef.current = {};
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    // Shoot helper: fires laser from the tip of the enlarged spaceship
    const shoot = () => {
      const now = performance.now();
      if (now - lastShotRef.current < 190) return;

      const playerY = canvas.height - 24;
      bulletsRef.current.push({
        x: playerXRef.current,
        y: playerY - 18,
      });

      lastShotRef.current = now;
    };

    // Draw enlarged theme spaceship (~34px width & height) stationed cleanly below the green dots
    const drawSpaceship = (px: number, py: number) => {
      ctx.save();
      const sx = px - 17;
      const sy = py - 17;

      // Nose & Cockpit Cone
      ctx.fillStyle = "#3B82F6";
      ctx.fillRect(sx + 14, sy, 6, 8);
      ctx.fillRect(sx + 11, sy + 8, 12, 16);

      // Canopy Glass (cyan / powder blue) with white sheen
      ctx.fillStyle = "#B4CDED";
      ctx.fillRect(sx + 14, sy + 9, 6, 6);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(sx + 15, sy + 10, 2, 2);

      // Swept Wings (royal blue)
      ctx.fillStyle = "#2563EB";
      ctx.fillRect(sx + 3, sy + 15, 8, 12);
      ctx.fillRect(sx + 23, sy + 15, 8, 12);
      ctx.fillRect(sx, sy + 21, 3, 9);
      ctx.fillRect(sx + 31, sy + 21, 3, 9);

      // Wingtip Lasers (orange accent)
      ctx.fillStyle = "#F28C38";
      ctx.fillRect(sx + 1, sy + 17, 2, 4);
      ctx.fillRect(sx + 31, sy + 17, 2, 4);

      // Dual Thruster Nozzles
      ctx.fillStyle = "#1D4ED8";
      ctx.fillRect(sx + 12, sy + 24, 4, 3);
      ctx.fillRect(sx + 18, sy + 24, 4, 3);

      // Animated Thruster Flame Jet
      const flameH = Math.random() * 8 + 6;
      ctx.fillStyle = Math.random() > 0.5 ? "#F28C38" : "#F2C94C";
      ctx.fillRect(sx + 13, sy + 27, 8, flameH);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(sx + 15, sy + 27, 4, flameH * 0.6);

      ctx.restore();
    };

    // Main Update Loop
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Horizontal player movement
      if (keysRef.current["ArrowLeft"] || keysRef.current["KeyA"]) {
        playerXRef.current -= 6.5;
      }
      if (keysRef.current["ArrowRight"] || keysRef.current["KeyD"]) {
        playerXRef.current += 6.5;
      }

      // Keep ship within arena bounds
      playerXRef.current = Math.max(20, Math.min(canvas.width - 20, playerXRef.current));

      // Shooting
      if (keysRef.current["Space"]) {
        shoot();
      }

      // Update & Render Bullets
      const bullets = bulletsRef.current;
      const gridEl = gridRef.current;
      const gridHeight = gridEl ? gridEl.offsetHeight : 160;
      const colWidth = canvas.width / COLS;
      const rowHeight = gridHeight / ROWS;
      const playerY = canvas.height - 24;

      for (let index = bullets.length - 1; index >= 0; index--) {
        const bullet = bullets[index];
        bullet.y -= 8.5;

        // Render sleek laser bullet with orange glow
        ctx.fillStyle = "#F28C38";
        ctx.fillRect(bullet.x - 2, bullet.y, 4, 12);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(bullet.x - 1, bullet.y + 2, 2, 8);

        // Check collision only when bullet reaches the green contribution dots area
        if (bullet.y <= gridHeight + 6) {
          const cells = cellsRef.current;
          for (let i = 0; i < cells.length; i++) {
            const cell = cells[i];
            if (!cell.className.includes("level")) continue;

            const col = i % COLS;
            const row = Math.floor(i / COLS);

            const cx = col * colWidth + colWidth / 2;
            const cy = row * rowHeight + rowHeight / 2;

            if (
              Math.abs(bullet.x - cx) < colWidth / 2 + 3 &&
              Math.abs(bullet.y - cy) < rowHeight / 2 + 3
            ) {
              cell.className = "github-cell hit";

              setTimeout(() => {
                cell.className = "github-cell";
              }, 250);

              bullets.splice(index, 1);
              scoreRef.current += 10;
              const newScore = scoreRef.current;
              setScore(newScore);

              setHighScore((prev) => {
                if (newScore > prev) {
                  if (typeof window !== "undefined") {
                    localStorage.setItem("aayush-github-shooter-high", newScore.toString());
                  }
                  return newScore;
                }
                return prev;
              });

              break;
            }
          }
        }
      }

      bulletsRef.current = bullets.filter((b) => b.y > 0);

      // Draw Spaceship cleanly positioned in runway below the green dots
      drawSpaceship(playerXRef.current, playerY);

      animationId = requestAnimationFrame(update);
    };

    animationId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      bulletsRef.current = [];
      keysRef.current = {};
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [isOpen, initGridCells]);

  // Mobile / Touch controls
  const handleMobileMoveLeft = () => {
    playerXRef.current = Math.max(20, playerXRef.current - 28);
  };

  const handleMobileMoveRight = () => {
    if (!canvasRef.current) return;
    playerXRef.current = Math.min(canvasRef.current.width - 20, playerXRef.current + 28);
  };

  const handleMobileShoot = () => {
    if (!canvasRef.current) return;
    const playerY = canvasRef.current.height - 24;
    bulletsRef.current.push({
      x: playerXRef.current,
      y: playerY - 18,
    });
  };

  return (
    <section
      id="game"
      className={`hidden md:flex relative w-full flex-col justify-center items-center px-6 sm:px-12 md:px-20 lg:px-28 xl:px-36 select-none transition-[padding] duration-300 ${
        isOpen ? "py-20 sm:py-28" : "py-10 sm:py-12"
      }`}
    >
      <div className="w-full max-w-[1700px]">
        {/* Minimal Section Header & Toggle Button */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <div>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[var(--accent-color)] leading-tight">
                TAKE A BREAK
              </h2>
              <span className="block font-mono text-xs sm:text-sm uppercase tracking-widest text-[var(--muted-color)] font-bold mt-1">
                ( GITHUB VERSION )
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="take-a-break-arena"
              className={`neo-btn inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-3 sm:py-3.5 min-w-[200px] sm:min-w-[230px] border-2 border-black text-sm sm:text-base font-mono font-bold rounded-xs transition-colors ${
                isOpen
                  ? "bg-[var(--surface-color)] text-[var(--heading-color)] hover:bg-[var(--accent-color)] hover:text-black"
                  : "bg-[var(--accent-color)] text-black"
              }`}
            >
              {isOpen ? (
                <>
                  <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  <span>HIDE GAME</span>
                </>
              ) : (
                <>
                  <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.25]" />
                  <span>PLAY MINI-GAME</span>
                </>
              )}
            </button>
          </div>

          {/* Controls Hint & Reset (shown when open) */}
          {isOpen && (
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="hidden md:inline-block font-mono text-xs text-[var(--muted-color)]">
                [ ← ] [ → ] OR [ A ] [ D ] TO MOVE • [ SPACE ] TO SHOOT
              </span>
              <button
                onClick={handleReset}
                className="neo-btn inline-flex items-center gap-2 px-3.5 py-2 bg-[var(--surface-color)] border-2 border-black text-xs font-mono font-bold text-[var(--heading-color)] rounded-xs hover:bg-[var(--accent-color)] hover:text-black transition-colors"
                title="Reset Grid"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESET</span>
              </button>
            </div>
          )}
        </div>

        {/* Collapsible Game Arena with Smooth Height & Fade Animation */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id="take-a-break-arena"
              key="take-a-break-arena"
              initial={{ opacity: 0, height: 0, y: -12 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden -mx-2 px-2"
            >
              <div className="pt-6 pb-2">
                {/* GitHub Contribution Chart Panel */}
                <div className="relative w-full border-2 border-black rounded-2xl bg-[var(--surface-color)] p-5 sm:p-8 md:p-9 shadow-[4px_4px_0px_#000000] overflow-x-auto">
                  <div className="min-w-[680px]">
                    {/* Months Header Bar */}
                    <div className="grid grid-cols-12 ml-[45px] sm:ml-[65px] mb-2.5 font-mono text-xs sm:text-sm md:text-base text-[var(--heading-color)] select-none">
                      {MONTHS.map((month, i) => (
                        <span key={i} className="text-left">
                          {month}
                        </span>
                      ))}
                    </div>

                    {/* Chart Area: Days on Left + (Grid + Open Runway Below) with Overlaid Canvas */}
                    <div className="flex gap-3 sm:gap-4">
                      {/* Days Column: Aligned with the 7 rows of the grid */}
                      <div className="w-10 sm:w-14 flex flex-col justify-around shrink-0 h-[140px] sm:h-[180px] font-mono text-xs sm:text-sm text-[var(--heading-color)] select-none">
                        {DAYS.map((day, i) => (
                          <span key={i}>{day}</span>
                        ))}
                      </div>

                      {/* Arena Wrapper containing Grid on Top, Flight Lane Below, and Canvas */}
                      <div ref={arenaRef} className="relative flex-1 min-w-0 flex flex-col">
                        {/* 52x7 Contribution Grid */}
                        <div
                          ref={gridRef}
                          className="grid grid-cols-[repeat(52,minmax(0,1fr))] grid-rows-[repeat(7,18px)] sm:grid-rows-[repeat(7,23px)] gap-1 sm:gap-1.5 h-[140px] sm:h-[180px]"
                        />

                        {/* Generous Open Flight & Shooting Runway below the green dots */}
                        <div className="w-full h-24 sm:h-28 md:h-32 relative flex items-center justify-center">
                          {/* Subtle flight path horizon line */}
                          <div className="w-full border-t border-dashed border-white/10 [data-theme='light']_:border-black/10 absolute top-3" />
                        </div>

                        {/* Canvas Overlay covering both Grid and Runway */}
                        <canvas
                          ref={canvasRef}
                          className="absolute inset-0 w-full h-full pointer-events-none z-10"
                        />
                      </div>
                    </div>

                    {/* Footer: Score & Legend */}
                    <div className="flex justify-between items-center mt-6 text-sm font-mono text-[var(--muted-color)] select-none">
                      <div className="flex items-center gap-4">
                        <span className="text-[var(--accent-color)] font-bold text-sm sm:text-base tracking-wider">
                          SCORE: {String(score).padStart(3, "0")}
                        </span>
                        <span className="hidden sm:inline text-xs text-[var(--muted-color)] opacity-75">
                          BEST: {String(highScore).padStart(3, "0")}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <span>Less</span>
                        <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs bg-[rgba(180,205,237,0.06)] [data-theme='light']_:bg-[rgba(13,24,33,0.06)] border border-black/40 inline-block" />
                        <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs bg-[#0e4429] inline-block" />
                        <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs bg-[#006d32] inline-block" />
                        <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs bg-[#26a641] inline-block" />
                        <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs bg-[#39d353] inline-block" />
                        <span>More</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile On-Screen Action Controls (touch-friendly) */}
                <div className="flex md:hidden items-center justify-between mt-4 px-2">
                  <div className="flex gap-2">
                    <button
                      onClick={handleMobileMoveLeft}
                      className="neo-btn px-5 py-2.5 bg-[var(--surface-color)] border-2 border-black rounded-xs font-mono font-bold text-sm text-[var(--heading-color)]"
                    >
                      ◀ LEFT
                    </button>
                    <button
                      onClick={handleMobileMoveRight}
                      className="neo-btn px-5 py-2.5 bg-[var(--surface-color)] border-2 border-black rounded-xs font-mono font-bold text-sm text-[var(--heading-color)]"
                    >
                      RIGHT ▶
                    </button>
                  </div>
                  <button
                    onClick={handleMobileShoot}
                    className="neo-btn px-6 py-2.5 bg-[var(--accent-color)] text-black border-2 border-black rounded-xs font-mono font-black text-sm"
                  >
                    FIRE 🚀
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SpaceshipGameSection;

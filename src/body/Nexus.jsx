import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import "./Nexus.css";

import { DarkModeContext } from "../DarkModeContext/DarkModeContext";
import { LanguageContext } from "../LanguageContext/LanguageContext";

/* =========================================
   LANGUAGE TRANSLATIONS
========================================= */

const TRANSLATIONS = {
  en: {
    moods: {
      curious: "Curious",
      happy: "Happy",
      excited: "Excited",
      thinking: "Thinking",
      sleeping: "Sleeping",
      playful: "Playing",
      dragging: "Following",
      jumping: "Jumping",
      flipping: "Flipping"
    },
    hint: "Drag me · 1 click to flip · 2 clicks to play",
    game: {
      brand: "NEXUS PLAY MODE",
      score: "SCORE",
      exit: "✕",
      exitAria: "Exit game",
      moveLeft: "Move left",
      moveRight: "Move right",
      jump: "JUMP",
      instructions: "← → / A D MOVE · SPACE JUMP · DOUBLE CLICK / ESC EXIT"
    }
  },

  ar: {
    moods: {
      curious: "فضولي",
      happy: "سعيد",
      excited: "متحمس",
      thinking: "يفكر",
      sleeping: "نائم",
      playful: "يلعب",
      dragging: "يتبعك",
      jumping: "يقفز",
      flipping: "يتشقلب"
    },
    hint: "اسحبني بالماوس · ضغطة للشقلبة · ضغطتان للعب",
    game: {
      brand: "وضع لعب NEXUS",
      score: "النقاط",
      exit: "✕",
      exitAria: "الخروج من اللعبة",
      moveLeft: "تحرك لليسار",
      moveRight: "تحرك لليمين",
      jump: "اقفز",
      instructions: "← → أو A D للتحرك · SPACE للقفز · ضغطتان / ESC للخروج"
    }
  }
};

/* =========================================
   SECTION BEHAVIORS
========================================= */

const SECTION_BEHAVIORS = {
  home: "curious",
  about: "thinking",
  skills: "curious",
  projects: "playful",
  experience: "thinking",
  certificates: "happy",
  services: "curious",
  contact: "happy"
};

const SECTION_DIRECTIONS = {
  home: 1,
  about: -1,
  skills: 1,
  projects: -1,
  experience: 1,
  certificates: -1,
  services: 1,
  contact: -1
};

const SECTION_MOTION = {
  home: { x: 0.16, y: 0.045, speed: 0.55, tilt: 0.015 },
  about: { x: 0.14, y: 0.05, speed: 0.6, tilt: 0.025 },
  skills: { x: 0.2, y: 0.04, speed: 0.7, tilt: 0.02 },
  projects: { x: 0.22, y: 0.05, speed: 0.65, tilt: 0.025 },
  experience: { x: 0.15, y: 0.04, speed: 0.5, tilt: -0.015 },
  certificates: { x: 0.18, y: 0.05, speed: 0.65, tilt: 0.02 },
  services: { x: 0.2, y: 0.045, speed: 0.58, tilt: 0.015 },
  contact: { x: 0.14, y: 0.04, speed: 0.48, tilt: 0 }
};

const randomBetween = (min, max) => min + Math.random() * (max - min);

/* =========================================
   CREATIVE MINIMALIST MATERIALS
========================================= */

function createCreativeMaterials(theme) {
  const isDark = theme === "dark";

  return {
    shell: new THREE.MeshPhysicalMaterial({
      color: isDark ? "#F8F7F4" : "#F8F7F4",
      metalness: 0.06,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12
    }),

    visor: new THREE.MeshStandardMaterial({
      color: isDark ? "#0F3D2E" : "#1F2937",
      roughness: 0.28,
      metalness: 0.18
    }),

    coreGlow: new THREE.MeshStandardMaterial({
      color: isDark ? "#A7C957" : "#1B5E3F",
      emissive: isDark ? "#A7C957" : "#1B5E3F",
      emissiveIntensity: isDark ? 1.55 : 1.05,
      roughness: 0.25
    }),

    podAccent: new THREE.MeshStandardMaterial({
      color: isDark ? "#F4B183" : "#F8F7F4",
      emissive: isDark ? "#0F3D2E" : "#1B5E3F",
      emissiveIntensity: isDark ? 0.45 : 0.25,
      roughness: 0.3,
      metalness: 0.2
    })
  };
}

/* =========================================
   SIMPLE EXPRESSIVE EYES
========================================= */

function MinimalEyes({ mood, leftEyeRef, rightEyeRef, theme }) {
  const blinkRef = useRef(1);
  const timerRef = useRef(2.8);
  const blinkDurationRef = useRef(0);

  const eyeColor = theme === "dark" ? "#A7C957" : "#1B5E3F";

  useFrame((_, delta) => {
    timerRef.current -= delta;

    if (mood === "sleeping") {
      blinkRef.current = THREE.MathUtils.damp(blinkRef.current, 0.1, 10, delta);
    } else {
      if (timerRef.current <= 0) {
        blinkDurationRef.current = 0.12;
        timerRef.current = randomBetween(3.0, 5.5);
      }

      if (blinkDurationRef.current > 0) {
        blinkDurationRef.current -= delta;
        blinkRef.current = 0.1;
      } else {
        blinkRef.current = THREE.MathUtils.damp(blinkRef.current, 1, 16, delta);
      }
    }

    const happy =
      mood === "happy" ||
      mood === "excited" ||
      mood === "playful" ||
      mood === "flipping";

    [leftEyeRef, rightEyeRef].forEach((eyeRef, idx) => {
      if (!eyeRef.current) return;

      const targetScaleY = happy ? blinkRef.current * 0.65 : blinkRef.current;

      eyeRef.current.scale.y = THREE.MathUtils.damp(
        eyeRef.current.scale.y,
        targetScaleY,
        12,
        delta
      );

      eyeRef.current.rotation.z = THREE.MathUtils.damp(
        eyeRef.current.rotation.z,
        happy ? (idx === 0 ? 0.18 : -0.18) : 0,
        10,
        delta
      );
    });
  });

  return (
    <group position={[0, 0.02, 0.29]}>
      {[-1, 1].map((side) => {
        const eyeRef = side === -1 ? leftEyeRef : rightEyeRef;

        return (
          <group
            key={side}
            ref={eyeRef}
            position={[side * 0.135, 0, 0]}
          >
            <mesh scale={[0.85, 1.2, 0.3]}>
              <capsuleGeometry args={[0.04, 0.04, 8, 16]} />
              <meshBasicMaterial color={eyeColor} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* =========================================
   CREATIVE FLOATING POD ROBOT MODEL
========================================= */

function CreativeMinimalModel({
  mood,
  theme,
  headRef,
  bodyRef,
  coreRef,
  leftArmRef,
  rightArmRef,
  leftEyeRef,
  rightEyeRef
}) {
  const materials = useMemo(() => createCreativeMaterials(theme), [theme]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((material) => {
        material.dispose();
      });
    };
  }, [materials]);

  return (
    <group>
      {/* FLOATING CAPSULE BODY WITH LUMINOUS CORE & SIDE PODS */}
      <group ref={bodyRef} position={[0, -0.25, 0]}>
        <mesh scale={[0.62, 0.56, 0.56]} material={materials.shell}>
          <capsuleGeometry args={[0.36, 0.22, 20, 32]} />
        </mesh>

        <mesh
          ref={coreRef}
          position={[0, 0.02, 0.05]}
          material={materials.coreGlow}
        >
          <octahedronGeometry args={[0.14, 1]} />
        </mesh>

        <mesh
          ref={leftArmRef}
          position={[-0.44, 0.04, 0.04]}
          scale={[0.85, 1.25, 0.85]}
          material={materials.podAccent}
        >
          <sphereGeometry args={[0.075, 24, 24]} />
        </mesh>

        <mesh
          ref={rightArmRef}
          position={[0.44, 0.04, 0.04]}
          scale={[0.85, 1.25, 0.85]}
          material={materials.podAccent}
        >
          <sphereGeometry args={[0.075, 24, 24]} />
        </mesh>
      </group>

      {/* CLEAN SCULPTED HEAD */}
      <group ref={headRef} position={[0, 0.42, 0]}>
        <mesh scale={[0.78, 0.56, 0.62]} material={materials.shell}>
          <capsuleGeometry args={[0.34, 0.14, 16, 28]} />
        </mesh>

        <mesh
          position={[0, 0.01, 0.16]}
          scale={[0.64, 0.42, 0.34]}
          material={materials.visor}
        >
          <sphereGeometry args={[0.44, 36, 36]} />
        </mesh>

        <MinimalEyes
          mood={mood}
          leftEyeRef={leftEyeRef}
          rightEyeRef={rightEyeRef}
          theme={theme}
        />
      </group>
    </group>
  );
}

/* =========================================
   ROBOT CHARACTER (CALM IDLE + FLIP + DRAG + SCROLL)
========================================= */

function RobotCharacter({
  mood,
  activeSection,
  theme,
  language,
  cursorRef,
  pointerClientRef,
  characterRef,
  dragRef,
  flipTriggerRef,
  gameOpen,
  gamePlayerRef,
  onRobotHotChange,
  onSingleClick,
  onDoubleClick
}) {
  const { viewport, camera, size } = useThree();

  const headRef = useRef();
  const bodyRef = useRef();
  const coreRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();

  const smoothScrollRef = useRef(0);
  const lastScrollYRef = useRef(
    typeof window !== "undefined" ? window.scrollY : 0
  );
  const scrollCalmTimerRef = useRef(0);
  const calmPhaseRef = useRef(0);

  const flipProgressRef = useRef(0);
  const flipBaseYRef = useRef(null);

  const parkedAnchorRef = useRef(null);
  const velocityXRef = useRef(0);
  const velocityYRef = useRef(0);

  const planeRef = useRef(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0));
  const intersectionRef = useRef(new THREE.Vector3());
  const offsetRef = useRef(new THREE.Vector3());

  const hoveredRef = useRef(false);
  const pointerDownRef = useRef(false);
  const activePointerIdRef = useRef(null);
  const movedRef = useRef(false);
  const clickTimeoutRef = useRef(null);
  const lastTapTimeRef = useRef(0);
  const nativeDoubleClickFiredRef = useRef(false);

  const downPositionRef = useRef({ x: 0, y: 0 });
  const pointerMoveHandlerRef = useRef(null);
  const pointerUpHandlerRef = useRef(null);

  const languageTilt = language === "ar" ? 0.008 : -0.004;
  const isCompactScreen = size.width <= 1024;
  const isMobileScreen = size.width <= 768;

  const isMouseEvent = useCallback((event) => {
    return event.pointerType === "mouse" || !event.pointerType;
  }, []);

  const syncCursor = useCallback(
    (event) => {
      if (gameOpen || (event && !isMouseEvent(event))) {
        document.body.style.cursor = "";
        return;
      }

      if (dragRef.current || pointerDownRef.current) {
        document.body.style.cursor = "grabbing";
      } else if (hoveredRef.current) {
        document.body.style.cursor = "grab";
      } else {
        document.body.style.cursor = "";
      }
    },
    [gameOpen, dragRef, isMouseEvent]
  );

  const getWorldPosition = useCallback(
    (event) => {
      const canvasX = THREE.MathUtils.clamp(event.clientX, 0, size.width);
      const canvasY = THREE.MathUtils.clamp(event.clientY, 0, size.height);

      const x = (canvasX / size.width) * 2 - 1;
      const y = -(canvasY / size.height) * 2 + 1;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(x, y), camera);

      return raycaster.ray.intersectPlane(
        planeRef.current,
        intersectionRef.current
      );
    },
    [camera, size.width, size.height]
  );

  const clampWorldPosition = useCallback(
    (x, y) => {
      const marginX = isMobileScreen ? 0.45 : isCompactScreen ? 0.5 : 0.55;
      const marginY = isMobileScreen ? 0.52 : isCompactScreen ? 0.58 : 0.62;

      const limitX = Math.max(0, viewport.width / 2 - marginX);
      const limitY = Math.max(0, viewport.height / 2 - marginY);

      return {
        x: THREE.MathUtils.clamp(x, -limitX, limitX),
        y: THREE.MathUtils.clamp(y, -limitY, limitY)
      };
    },
    [viewport.width, viewport.height, isMobileScreen, isCompactScreen]
  );

  const fireDoubleClickOnce = useCallback(() => {
    if (clickTimeoutRef.current) {
      window.clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
    }
    lastTapTimeRef.current = 0;
    onDoubleClick();
  }, [onDoubleClick]);

  const handleR3FDoubleClick = useCallback(
    (event) => {
      if (gameOpen) return;
      event.stopPropagation();
      nativeDoubleClickFiredRef.current = true;
      fireDoubleClickOnce();
      window.setTimeout(() => {
        nativeDoubleClickFiredRef.current = false;
      }, 150);
    },
    [gameOpen, fireDoubleClickOnce]
  );

  const triggerClickActions = useCallback(() => {
    if (nativeDoubleClickFiredRef.current) return;

    const now = Date.now();
    if (now - lastTapTimeRef.current < 360) {
      fireDoubleClickOnce();
      return;
    }

    lastTapTimeRef.current = now;

    if (clickTimeoutRef.current) {
      window.clearTimeout(clickTimeoutRef.current);
    }

    clickTimeoutRef.current = window.setTimeout(() => {
      clickTimeoutRef.current = null;
      lastTapTimeRef.current = 0;
      if (!nativeDoubleClickFiredRef.current) {
        onSingleClick();
      }
    }, 240);
  }, [onSingleClick, fireDoubleClickOnce]);

  const handlePointerOver = useCallback(
    (event) => {
      if (gameOpen) return;
      event.stopPropagation();
      hoveredRef.current = true;
      onRobotHotChange(true);
      syncCursor(event);
    },
    [gameOpen, syncCursor, onRobotHotChange]
  );

  const handlePointerOut = useCallback(
    (event) => {
      event.stopPropagation();
      hoveredRef.current = false;
      if (!dragRef.current && !pointerDownRef.current) {
        onRobotHotChange(false);
      }
      syncCursor(event);
    },
    [syncCursor, dragRef, onRobotHotChange]
  );

  const handlePointerMove = useCallback(
    (event) => {
      if (gameOpen || !pointerDownRef.current || !characterRef.current) {
        return;
      }

      if (
        activePointerIdRef.current !== null &&
        event.pointerId !== undefined &&
        event.pointerId !== activePointerIdRef.current
      ) {
        return;
      }

      const moveThreshold = isMobileScreen ? 5 : 6;
      const distance = Math.hypot(
        event.clientX - downPositionRef.current.x,
        event.clientY - downPositionRef.current.y
      );

      if (distance > moveThreshold) {
        movedRef.current = true;
      }

      if (!movedRef.current) return;

      const point = getWorldPosition(event);
      if (!point) return;

      const targetX = point.x + offsetRef.current.x;
      const targetY = point.y + offsetRef.current.y;

      const bounded = clampWorldPosition(targetX, targetY);

      characterRef.current.position.x = bounded.x;
      characterRef.current.position.y = bounded.y;
      parkedAnchorRef.current = { x: bounded.x, y: bounded.y };
      flipBaseYRef.current = bounded.y;

      if (isMouseEvent(event)) {
        document.body.style.cursor = "grabbing";
      }
    },
    [
      gameOpen,
      characterRef,
      getWorldPosition,
      clampWorldPosition,
      isMobileScreen,
      isMouseEvent
    ]
  );

  const handlePointerUp = useCallback(
    (event) => {
      if (!pointerDownRef.current) return;

      if (
        activePointerIdRef.current !== null &&
        event?.pointerId !== undefined &&
        event.pointerId !== activePointerIdRef.current
      ) {
        return;
      }

      pointerDownRef.current = false;
      activePointerIdRef.current = null;
      dragRef.current = false;

      if (!hoveredRef.current) {
        onRobotHotChange(false);
      }
      syncCursor(event);

      if (!movedRef.current && !gameOpen) {
        triggerClickActions();
      } else if (characterRef.current) {
        const bounded = clampWorldPosition(
          characterRef.current.position.x,
          characterRef.current.position.y
        );
        parkedAnchorRef.current = { x: bounded.x, y: bounded.y };
        flipBaseYRef.current = bounded.y;
      }

      movedRef.current = false;
    },
    [
      dragRef,
      gameOpen,
      triggerClickActions,
      characterRef,
      clampWorldPosition,
      syncCursor,
      onRobotHotChange
    ]
  );

  pointerMoveHandlerRef.current = handlePointerMove;
  pointerUpHandlerRef.current = handlePointerUp;

  const handlePointerDown = useCallback(
    (event) => {
      if (gameOpen) return;

      event.stopPropagation();
      if (!characterRef.current) return;

      hoveredRef.current = true;
      pointerDownRef.current = true;
      activePointerIdRef.current = event.pointerId ?? null;
      movedRef.current = false;
      onRobotHotChange(true);

      downPositionRef.current = {
        x: event.clientX,
        y: event.clientY
      };

      const point = getWorldPosition(event);

      if (point) {
        offsetRef.current.copy(characterRef.current.position).sub(point);
      }

      dragRef.current = true;

      if (isMouseEvent(event)) {
        document.body.style.cursor = "grabbing";
      }
    },
    [gameOpen, characterRef, getWorldPosition, dragRef, onRobotHotChange, isMouseEvent]
  );

  useEffect(() => {
    if (gameOpen) {
      hoveredRef.current = false;
      pointerDownRef.current = false;
      activePointerIdRef.current = null;
      dragRef.current = false;
      onRobotHotChange(false);
      document.body.style.cursor = "";
    }
  }, [gameOpen, dragRef, onRobotHotChange]);

  useEffect(() => {
    const handleWindowMove = (event) => {
      if (!pointerDownRef.current) return;
      pointerMoveHandlerRef.current?.(event);
    };

    const handleWindowUp = (event) => {
      if (!pointerDownRef.current) return;
      pointerUpHandlerRef.current?.(event);
    };

    window.addEventListener("pointermove", handleWindowMove, { passive: true });
    window.addEventListener("pointerup", handleWindowUp);
    window.addEventListener("pointercancel", handleWindowUp);

    return () => {
      window.removeEventListener("pointermove", handleWindowMove);
      window.removeEventListener("pointerup", handleWindowUp);
      window.removeEventListener("pointercancel", handleWindowUp);
      if (clickTimeoutRef.current) {
        window.clearTimeout(clickTimeoutRef.current);
      }
      document.body.style.cursor = "";
    };
  }, []);

  useEffect(() => {
    const handleWindowDoubleClick = (event) => {
      const target = event.target;
      if (
        target instanceof Element &&
        (target.closest(".nexus-game-mobile-controls") ||
          target.closest(".nexus-game-exit"))
      ) {
        return;
      }

      if (gameOpen) {
        event.preventDefault();
        fireDoubleClickOnce();
        return;
      }

      if (!characterRef.current) return;

      const projected = characterRef.current.position.clone().project(camera);
      const robotScreenX = (projected.x * 0.5 + 0.5) * size.width;
      const robotScreenY = (-projected.y * 0.5 + 0.5) * size.height;

      const distanceToRobot = Math.hypot(
        event.clientX - robotScreenX,
        event.clientY - robotScreenY
      );

      const hitRadius = isMobileScreen ? 86 : isCompactScreen ? 80 : 75;
      if (distanceToRobot <= hitRadius) {
        fireDoubleClickOnce();
      }
    };

    let lastGameTapTime = 0;
    let lastGameTapPos = { x: 0, y: 0 };

    const handleGameTouchDoubleTap = (event) => {
      if (!gameOpen) return;
      if (event.pointerType === "mouse") return;

      const target = event.target;
      if (
        target instanceof Element &&
        (target.closest(".nexus-game-mobile-controls") ||
          target.closest(".nexus-game-exit"))
      ) {
        return;
      }

      const now = Date.now();
      const dist = Math.hypot(
        event.clientX - lastGameTapPos.x,
        event.clientY - lastGameTapPos.y
      );

      if (now - lastGameTapTime < 380 && dist < 35) {
        lastGameTapTime = 0;
        fireDoubleClickOnce();
      } else {
        lastGameTapTime = now;
        lastGameTapPos = { x: event.clientX, y: event.clientY };
      }
    };

    window.addEventListener("dblclick", handleWindowDoubleClick);
    window.addEventListener("pointerdown", handleGameTouchDoubleTap, {
      passive: true
    });

    return () => {
      window.removeEventListener("dblclick", handleWindowDoubleClick);
      window.removeEventListener("pointerdown", handleGameTouchDoubleTap);
    };
  }, [
    gameOpen,
    characterRef,
    camera,
    size.width,
    size.height,
    fireDoubleClickOnce,
    isMobileScreen,
    isCompactScreen
  ]);

  useFrame(({ clock }, rawDelta) => {
    if (!characterRef.current) return;

    const delta = Math.min(rawDelta, 0.05);
    const root = characterRef.current;
    const time = clock.elapsedTime;

    const dragging = dragRef.current && !gameOpen;
    const sleeping = mood === "sleeping";

    if (!gameOpen && pointerClientRef.current) {
      const projected = root.position.clone().project(camera);
      const robotScreenX = (projected.x * 0.5 + 0.5) * size.width;
      const robotScreenY = (-projected.y * 0.5 + 0.5) * size.height;

      const dist = Math.hypot(
        pointerClientRef.current.x - robotScreenX,
        pointerClientRef.current.y - robotScreenY
      );

      const proximityRadius = isMobileScreen ? 84 : isCompactScreen ? 78 : 72;
      const nearRobot = dist <= proximityRadius || dragging || pointerDownRef.current;
      onRobotHotChange(nearRobot);

      const isMouse = pointerClientRef.current.pointerType === "mouse";
      if (!isMouse) {
        if (
          document.body.style.cursor === "grab" ||
          document.body.style.cursor === "grabbing"
        ) {
          document.body.style.cursor = "";
        }
      } else if (dragging || pointerDownRef.current) {
        document.body.style.cursor = "grabbing";
      } else if (nearRobot || hoveredRef.current) {
        document.body.style.cursor = "grab";
      } else if (
        document.body.style.cursor === "grab" ||
        document.body.style.cursor === "grabbing"
      ) {
        document.body.style.cursor = "";
      }
    }

    if (flipTriggerRef.current && !gameOpen) {
      flipTriggerRef.current = false;
      flipProgressRef.current = 0.001;
      flipBaseYRef.current = root.position.y;
    }

    const isFlipping = flipProgressRef.current > 0 && flipProgressRef.current < 1;

    if (isFlipping) {
      flipProgressRef.current = Math.min(1, flipProgressRef.current + delta * 1.45);
      if (flipProgressRef.current >= 1) {
        flipProgressRef.current = 0;
        flipBaseYRef.current = null;
      }
    }

    const cursorX = cursorRef.current.x;
    const cursorY = cursorRef.current.y;

    let calmBounceY = 0;
    let flipHopY = 0;
    let flipAngleX = 0;

    if (isFlipping) {
      const p = flipProgressRef.current;
      const eased =
        p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      flipAngleX = -eased * Math.PI * 2;
      flipHopY = Math.sin(p * Math.PI) * 0.24;
    }

    /* 1. GAME MODE MOTION */
    if (gameOpen && gamePlayerRef.current) {
      const player = gamePlayerRef.current;

      const worldX = (player.x / size.width - 0.5) * viewport.width;
      const worldY = (0.5 - player.y / size.height) * viewport.height;

      const bounded = clampWorldPosition(worldX, worldY);

      root.position.x = THREE.MathUtils.damp(root.position.x, bounded.x, 26, delta);
      root.position.y = THREE.MathUtils.damp(root.position.y, bounded.y, 26, delta);

      velocityXRef.current = player.vx * 0.25;
      velocityYRef.current = player.vy * 0.25;
    }

    /* 2. SCROLL GLIDING + CALM STANDSTILL */
    if (!gameOpen && !dragging) {
      const currentScrollY = window.scrollY;
      const scrollDiff = Math.abs(currentScrollY - lastScrollYRef.current);
      lastScrollYRef.current = currentScrollY;

      if (scrollDiff > 0.5) {
        scrollCalmTimerRef.current = 0;
        if (!isFlipping) {
          parkedAnchorRef.current = null;
        }
      } else {
        scrollCalmTimerRef.current += delta;
      }

      if (isFlipping) {
        const baseY =
          flipBaseYRef.current ??
          parkedAnchorRef.current?.y ??
          root.position.y;
        const bounded = clampWorldPosition(root.position.x, baseY + flipHopY);
        root.position.y = THREE.MathUtils.damp(root.position.y, bounded.y, 18, delta);
        velocityXRef.current = 0;
        velocityYRef.current = 0;
      } else if (sleeping) {
        calmPhaseRef.current = 0;
        if (!parkedAnchorRef.current) {
          parkedAnchorRef.current = { x: root.position.x, y: root.position.y };
        }
        const bounded = clampWorldPosition(
          parkedAnchorRef.current.x,
          parkedAnchorRef.current.y + Math.sin(time * 1.0) * 0.012
        );
        root.position.x = THREE.MathUtils.damp(root.position.x, bounded.x, 4, delta);
        root.position.y = THREE.MathUtils.damp(root.position.y, bounded.y, 4, delta);
        velocityXRef.current = 0;
        velocityYRef.current = 0;
      } else if (scrollCalmTimerRef.current > 1.2) {
        calmPhaseRef.current += delta * 1.15;
        calmBounceY = Math.sin(calmPhaseRef.current * 1.4) * 0.025;

        if (!parkedAnchorRef.current) {
          parkedAnchorRef.current = { x: root.position.x, y: root.position.y };
        }

        const bounded = clampWorldPosition(
          parkedAnchorRef.current.x,
          parkedAnchorRef.current.y + calmBounceY
        );

        const prevX = root.position.x;
        const prevY = root.position.y;

        root.position.x = THREE.MathUtils.damp(root.position.x, bounded.x, 4.5, delta);
        root.position.y = THREE.MathUtils.damp(root.position.y, bounded.y, 4.5, delta);

        velocityXRef.current = (root.position.x - prevX) / Math.max(delta, 0.001);
        velocityYRef.current = (root.position.y - prevY) / Math.max(delta, 0.001);
      } else {
        calmPhaseRef.current = 0;

        const docHeight = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );

        const rawProgress = THREE.MathUtils.clamp(currentScrollY / docHeight, 0, 1);

        smoothScrollRef.current = THREE.MathUtils.damp(
          smoothScrollRef.current,
          rawProgress,
          3.8,
          delta
        );

        const sectionDir = SECTION_DIRECTIONS[activeSection] ?? 1;
        const sectionMotion = SECTION_MOTION[activeSection] || SECTION_MOTION.home;

        const scrollWaveX = Math.sin(smoothScrollRef.current * Math.PI * 4);
        const glideFactor = THREE.MathUtils.clamp(
          sectionDir * 0.55 + scrollWaveX * 0.45,
          -1,
          1
        );

        const usableHalfWidth = Math.max(0, viewport.width / 2 - 0.85);
        const scrollWaveY =
          Math.cos(smoothScrollRef.current * Math.PI * 3) *
          (viewport.height * 0.14);

        const desiredX =
          glideFactor * usableHalfWidth +
          Math.sin(time * sectionMotion.speed) * sectionMotion.x;
        const desiredY =
          scrollWaveY +
          Math.sin(time * sectionMotion.speed * 1.2) * sectionMotion.y;

        const bounded = clampWorldPosition(desiredX, desiredY);

        const prevX = root.position.x;
        const prevY = root.position.y;

        root.position.x = THREE.MathUtils.damp(root.position.x, bounded.x, 3.5, delta);
        root.position.y = THREE.MathUtils.damp(root.position.y, bounded.y, 3.5, delta);

        velocityXRef.current = (root.position.x - prevX) / Math.max(delta, 0.001);
        velocityYRef.current = (root.position.y - prevY) / Math.max(delta, 0.001);
      }
    } else if (dragging) {
      velocityXRef.current = 0;
      velocityYRef.current = 0;
    }

    const vx = velocityXRef.current;
    const vy = velocityYRef.current;

    root.rotation.z = THREE.MathUtils.damp(
      root.rotation.z,
      (sleeping ? -0.08 : THREE.MathUtils.clamp(-vx * 0.04, -0.14, 0.14)) +
        languageTilt,
      6,
      delta
    );

    root.rotation.y = THREE.MathUtils.damp(
      root.rotation.y,
      THREE.MathUtils.clamp(vx * 0.07 + cursorX * 0.1, -0.25, 0.25),
      6,
      delta
    );

    if (isFlipping) {
      root.rotation.x = flipAngleX;
    } else {
      root.rotation.x = THREE.MathUtils.damp(
        root.rotation.x,
        THREE.MathUtils.clamp(vy * 0.03 - cursorY * 0.05, -0.14, 0.14),
        7,
        delta
      );
    }

    if (bodyRef.current) {
      bodyRef.current.position.y =
        -0.25 +
        Math.sin(time * (sleeping ? 1.0 : 1.4)) * (sleeping ? 0.006 : 0.012);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = time * (sleeping ? 0.2 : 0.7);
      coreRef.current.rotation.x = Math.sin(time * 0.9) * 0.25;
    }

    if (leftArmRef.current && rightArmRef.current) {
      const armWave =
        Math.sin(time * (sleeping ? 1.0 : 1.6)) * (sleeping ? 0.01 : 0.035);
      leftArmRef.current.position.y = 0.04 + armWave;
      rightArmRef.current.position.y = 0.04 - armWave;
    }

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        sleeping
          ? 0
          : cursorX * 0.15 + THREE.MathUtils.clamp(vx * 0.04, -0.12, 0.12),
        6,
        delta
      );

      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        sleeping ? 0.18 : -cursorY * 0.09,
        6,
        delta
      );

      headRef.current.rotation.z = THREE.MathUtils.damp(
        headRef.current.rotation.z,
        sleeping ? -0.08 : dragging ? 0.06 : Math.sin(time * 0.8) * 0.015,
        5,
        delta
      );
    }

    [leftEyeRef, rightEyeRef].forEach((eyeRef, index) => {
      if (!eyeRef.current) return;
      const baseX = (index === 0 ? -1 : 1) * 0.135;

      eyeRef.current.position.x = THREE.MathUtils.damp(
        eyeRef.current.position.x,
        sleeping ? baseX : baseX + cursorX * 0.018,
        9,
        delta
      );

      eyeRef.current.position.y = THREE.MathUtils.damp(
        eyeRef.current.position.y,
        sleeping ? -0.01 : cursorY * 0.015,
        9,
        delta
      );
    });

    const normalScale = THREE.MathUtils.clamp(
      viewport.width * (isMobileScreen ? 0.082 : isCompactScreen ? 0.072 : 0.066),
      isMobileScreen ? 0.3 : 0.34,
      0.42
    );

    const pixelsPerWorldUnit = size.height / viewport.height;

    const gameScale = THREE.MathUtils.clamp(
      65 / (2.45 * pixelsPerWorldUnit),
      0.14,
      0.36
    );

    const targetScale = gameOpen ? gameScale : normalScale;

    const finalScale = THREE.MathUtils.damp(
      root.scale.x,
      targetScale * (dragging ? 1.04 : isFlipping ? 1.05 : 1),
      8,
      delta
    );

    root.scale.setScalar(finalScale);
  });

  return (
    <group
      ref={characterRef}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={handleR3FDoubleClick}
    >
      <CreativeMinimalModel
        mood={mood}
        theme={theme}
        headRef={headRef}
        bodyRef={bodyRef}
        coreRef={coreRef}
        leftArmRef={leftArmRef}
        rightArmRef={rightArmRef}
        leftEyeRef={leftEyeRef}
        rightEyeRef={rightEyeRef}
      />

      <pointLight
        position={[0, -0.25, 0.5]}
        color={theme === "dark" ? "#A7C957" : "#1B5E3F"}
        intensity={mood === "sleeping" ? 0.15 : theme === "dark" ? 0.45 : 0.3}
        distance={2.0}
      />
    </group>
  );
}

/* =========================================
   CALM PARTICLES
========================================= */

function RobotParticles({ theme }) {
  const particlesRef = useRef();
  const count = 12;

  const positions = useMemo(() => {
    const result = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      result[i * 3] = (Math.random() - 0.5) * 3;
      result[i * 3 + 1] = (Math.random() - 0.5) * 3;
      result[i * 3 + 2] = -0.5;
    }

    return result;
  }, []);

  useFrame(({ clock }) => {
    if (!particlesRef.current) return;

    particlesRef.current.rotation.z =
      Math.sin(clock.elapsedTime * 0.1) * 0.02;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color={theme === "dark" ? "#567410" : "#F4B183"}
        size={0.012}
        transparent
        opacity={theme === "dark" ? 0.18 : 0.14}
        depthWrite={false}
      />
    </points>
  );
}

/* =========================================
   ENVIRONMENT
========================================= */

function RobotEnvironment({ theme }) {
  const isDark = theme === "dark";

  return (
    <>
      <ambientLight intensity={isDark ? 1.0 : 1.55} />

      <directionalLight
        position={[3, 5, 5]}
        intensity={isDark ? 1.45 : 1.85}
        color={isDark ? "#F8F7F4" : "#F8F7F4"}
      />

      <directionalLight
        position={[-3, 1, 2]}
        color={isDark ? "#A7C957" : "#F8F7F4"}
        intensity={isDark ? 0.7 : 0.85}
      />

      <RobotParticles theme={theme} />
    </>
  );
}

/* =========================================
   WALL HOP GAME
========================================= */

const PLATFORM_SELECTORS = [
  ".hero-eyebrow",
  ".hero-description",
  ".hero-buttons",
  ".hero-code-card",
  ".stat-card",
  ".about-content",
  ".education-card-new",
  ".skill-card-new",
  ".project-card-new",
  ".timeline-content-new",
  ".certificate-card-new",
  ".service-card-new",
  ".section-heading-new h2",
  ".contact-content-new"
];

const PLATFORM_VERTICAL_GAP = 88;
const INITIAL_PLATFORM_COUNT = 32;

function createFloatingPlatform(index, width, top, previousLane = null) {
  const platformWidth = THREE.MathUtils.clamp(width * 0.34, 108, 166);
  const lanes = [0.18, 0.39, 0.61, 0.82];

  let laneIndex;

  if (previousLane === null) {
    laneIndex = index % 2 === 0 ? 1 : 2;
  } else {
    const possibleLanes = [
      Math.max(0, previousLane - 1),
      Math.min(lanes.length - 1, previousLane + 1)
    ];

    laneIndex = possibleLanes[Math.floor(Math.random() * possibleLanes.length)];
  }

  const center = width * lanes[laneIndex];

  const left = THREE.MathUtils.clamp(
    center - platformWidth / 2,
    8,
    Math.max(8, width - platformWidth - 8)
  );

  return {
    id: `generated-${index}`,
    left,
    right: left + platformWidth,
    top,
    bottom: top + 8,
    width: platformWidth,
    laneIndex,
    generated: true
  };
}

function generateFloatingPlatforms() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const startY = height - 138;

  const platforms = [];
  let previousLane = null;

  for (let index = 0; index < INITIAL_PLATFORM_COUNT; index++) {
    const platform = createFloatingPlatform(
      index,
      width,
      startY - index * PLATFORM_VERTICAL_GAP,
      previousLane
    );

    platforms.push(platform);
    previousLane = platform.laneIndex;
  }

  return platforms;
}

function WallHopGame({ onClose, gamePlayerRef, language }) {
  const [score, setScore] = useState(0);
  const [platforms, setPlatforms] = useState([]);

  const keysRef = useRef({});
  const platformsRef = useRef([]);
  const generatedPlatformsRef = useRef(null);
  const generatedViewportRef = useRef({ width: 0, height: 0 });

  const scrollOffsetRef = useRef(0);
  const animationRef = useRef(null);
  const lastTimeRef = useRef(0);
  const scoreRef = useRef(0);
  const groundedRef = useRef(false);

  const [touchLeft, setTouchLeft] = useState(false);
  const [touchRight, setTouchRight] = useState(false);

  const playerWidth = 48;
  const playerHeight = 65;

  const isArabic = language === "ar";
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const getFloorY = useCallback(
    () => window.innerHeight - playerHeight / 2 - 10,
    []
  );

  useEffect(() => {
    const player = gamePlayerRef.current;

    player.x = window.innerWidth * 0.5;
    player.y = getFloorY();
    player.vx = 0;
    player.vy = 0;

    groundedRef.current = true;
    scoreRef.current = 0;

    setScore(0);

    return () => {
      keysRef.current = {};
    };
  }, [gamePlayerRef, getFloorY]);

  const refreshPlatforms = useCallback(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const previousViewport = generatedViewportRef.current;

    const viewportChanged =
      !generatedPlatformsRef.current ||
      previousViewport.width !== width ||
      previousViewport.height !== height;

    if (viewportChanged) {
      generatedPlatformsRef.current = generateFloatingPlatforms();
      generatedViewportRef.current = { width, height };
      scrollOffsetRef.current = 0;
    }

    const scrollOffset = scrollOffsetRef.current;

    const elements = document.querySelectorAll(PLATFORM_SELECTORS.join(","));

    const websitePlatforms = [];

    elements.forEach((element, index) => {
      const rect = element.getBoundingClientRect();

      if (
        rect.width < 45 ||
        rect.height < 10 ||
        rect.bottom < -20 ||
        rect.top > window.innerHeight + 20
      ) {
        return;
      }

      const style = window.getComputedStyle(element);

      if (style.display === "none" || style.visibility === "hidden") {
        return;
      }

      websitePlatforms.push({
        id: `website-${index}`,
        left: rect.left,
        right: rect.right,
        top: rect.top + scrollOffset,
        bottom: rect.bottom + scrollOffset,
        width: rect.width,
        generated: false
      });
    });

    const floatingPlatforms = generatedPlatformsRef.current.map((platform) => ({
      ...platform,
      top: platform.top + scrollOffset,
      bottom: platform.bottom + scrollOffset
    }));

    const combined = [...websitePlatforms, ...floatingPlatforms];

    platformsRef.current = combined;
    setPlatforms(combined);
  }, []);

  useEffect(() => {
    refreshPlatforms();

    window.addEventListener("scroll", refreshPlatforms, { passive: true });

    const handleResize = () => {
      generatedPlatformsRef.current = null;
      refreshPlatforms();
    };

    window.addEventListener("resize", handleResize);

    const observer = new MutationObserver(() => {
      refreshPlatforms();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });

    const refreshInterval = window.setInterval(refreshPlatforms, 700);

    return () => {
      window.removeEventListener("scroll", refreshPlatforms);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      window.clearInterval(refreshInterval);
    };
  }, [refreshPlatforms]);

  const addScore = useCallback(() => {
    scoreRef.current += 10;
    setScore(scoreRef.current);
  }, []);

  const jump = useCallback(() => {
    const current = gamePlayerRef.current;
    if (!current || !groundedRef.current) return;

    current.vy = -13.2;
    groundedRef.current = false;
  }, [gamePlayerRef]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;

      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }

      const code = event.code;

      if (
        [
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "Space",
          "KeyA",
          "KeyD",
          "KeyW"
        ].includes(code)
      ) {
        event.preventDefault();
      }

      keysRef.current[code] = true;

      if (!event.repeat && ["Space", "ArrowUp", "KeyW"].includes(code)) {
        jump();
      }

      if (code === "Escape") {
        onClose();
      }
    };

    const handleKeyUp = (event) => {
      keysRef.current[event.code] = false;
    };

    const handleBlur = () => {
      keysRef.current = {};
      setTouchLeft(false);
      setTouchRight(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [jump, onClose]);

  useEffect(() => {
    keysRef.current.ArrowLeft = touchLeft;
  }, [touchLeft]);

  useEffect(() => {
    keysRef.current.ArrowRight = touchRight;
  }, [touchRight]);

  useEffect(() => {
    const hasSupport = (current) => {
      const playerBottom = current.y + playerHeight / 2;
      const floorY = getFloorY();

      if (Math.abs(current.y - floorY) < 4) {
        return true;
      }

      return platformsRef.current.some((platform) => {
        const horizontalOverlap =
          current.x + playerWidth / 2 > platform.left &&
          current.x - playerWidth / 2 < platform.right;

        const verticalMatch = Math.abs(playerBottom - platform.top) < 5;

        return horizontalOverlap && verticalMatch;
      });
    };

    const animate = (time) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = time;
      }

      const delta = Math.min((time - lastTimeRef.current) / 16.67, 2);
      lastTimeRef.current = time;

      const current = gamePlayerRef.current;

      if (!current) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      const movingLeft = keysRef.current.ArrowLeft || keysRef.current.KeyA;
      const movingRight = keysRef.current.ArrowRight || keysRef.current.KeyD;

      if (movingLeft) {
        current.vx -= 1.18 * delta;
      }

      if (movingRight) {
        current.vx += 1.18 * delta;
      }

      current.vx *= Math.pow(0.91, delta);
      current.vx = THREE.MathUtils.clamp(current.vx, -12.5, 12.5);

      if (!movingLeft && !movingRight) {
        current.vx *= Math.pow(0.78, delta);

        if (Math.abs(current.vx) < 0.08) {
          current.vx = 0;
        }
      }

      let previousBottom = current.y + playerHeight / 2;
      const wasGrounded = groundedRef.current;

      current.x += current.vx * delta;

      if (current.x < playerWidth / 2) {
        current.x = playerWidth / 2;
        current.vx = Math.max(0, current.vx);
      }

      if (current.x > window.innerWidth - playerWidth / 2) {
        current.x = window.innerWidth - playerWidth / 2;
        current.vx = Math.min(0, current.vx);
      }

      if (groundedRef.current && !hasSupport(current)) {
        groundedRef.current = false;
        current.vy = 0.5;
      }

      if (!groundedRef.current) {
        current.y += current.vy * delta;
        current.vy += 0.58 * delta;
      } else {
        current.vy = 0;
      }

      const currentBottom = current.y + playerHeight / 2;
      let landed = false;

      if (!groundedRef.current && current.vy > 0) {
        for (const platform of platformsRef.current) {
          const horizontalOverlap =
            current.x + playerWidth / 2 > platform.left &&
            current.x - playerWidth / 2 < platform.right;

          const crossedPlatform =
            previousBottom <= platform.top + 8 &&
            currentBottom >= platform.top;

          if (horizontalOverlap && crossedPlatform) {
            current.y = platform.top - playerHeight / 2;
            current.vy = 0;
            groundedRef.current = true;
            landed = true;
            break;
          }
        }
      }

      const currentFloor = getFloorY();

      if (!groundedRef.current && current.y >= currentFloor) {
        current.y = currentFloor;
        current.vy = 0;
        groundedRef.current = true;
        landed = true;
      }

      const cameraLine = window.innerHeight * 0.38;

      if (current.y < cameraLine) {
        const scrollAmount = cameraLine - current.y;

        current.y += scrollAmount;
        previousBottom += scrollAmount;
        scrollOffsetRef.current += scrollAmount;

        platformsRef.current = platformsRef.current.map((platform) => ({
          ...platform,
          top: platform.top + scrollAmount,
          bottom: platform.bottom + scrollAmount
        }));

        const generated = generatedPlatformsRef.current;

        if (generated && generated.length) {
          let highest = generated[0];

          for (const platform of generated) {
            if (platform.top < highest.top) {
              highest = platform;
            }
          }

          const highestScreenTop = highest.top + scrollOffsetRef.current;

          if (highestScreenTop > -PLATFORM_VERTICAL_GAP) {
            const nextIndex = generated.length;

            const nextPlatform = createFloatingPlatform(
              nextIndex,
              window.innerWidth,
              highest.top - PLATFORM_VERTICAL_GAP,
              highest.laneIndex
            );

            generated.push(nextPlatform);

            platformsRef.current.push({
              ...nextPlatform,
              top: nextPlatform.top + scrollOffsetRef.current,
              bottom: nextPlatform.bottom + scrollOffsetRef.current
            });
          }
        }

        setPlatforms([...platformsRef.current]);
      }

      if (landed) {
        current.vx *= 0.78;

        if (!wasGrounded) {
          addScore();
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      lastTimeRef.current = 0;
    };
  }, [addScore, gamePlayerRef, getFloorY]);

  const handlePointerDown = (direction) => (event) => {
    event.preventDefault();

    if (direction === "left") {
      setTouchLeft(true);
    } else {
      setTouchRight(true);
    }
  };

  const handlePointerUp = (direction) => () => {
    if (direction === "left") {
      setTouchLeft(false);
    } else {
      setTouchRight(false);
    }
  };

  return (
    <div
      className={`nexus-inline-game ${
        isArabic ? "nexus-game-rtl" : "nexus-game-ltr"
      }`}
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
    >
      <div className="nexus-game-hud">
        <div className="nexus-game-hud-brand">
          <span className="nexus-game-live-dot" />
          {t.game.brand}
        </div>

        <div className="nexus-game-score">
          {t.game.score} <strong>{score}</strong>
        </div>

        <button
          type="button"
          className="nexus-game-exit"
          onClick={onClose}
          aria-label={t.game.exitAria}
        >
          {t.game.exit}
        </button>
      </div>

      <div className="nexus-platform-guides">
        {platforms.map((platform) => (
          <div
            key={platform.id}
            className={`nexus-platform-guide ${
              platform.generated
                ? "nexus-generated-platform"
                : "nexus-website-platform"
            }`}
            style={{
              left: platform.left,
              top: platform.top,
              width: platform.width
            }}
          />
        ))}
      </div>

      <div className="nexus-game-mobile-controls">
        <button
          type="button"
          onPointerDown={handlePointerDown("left")}
          onPointerUp={handlePointerUp("left")}
          onPointerCancel={handlePointerUp("left")}
          onPointerLeave={handlePointerUp("left")}
          aria-label={t.game.moveLeft}
        >
          ←
        </button>

        <button
          type="button"
          className="jump"
          onPointerDown={(event) => {
            event.preventDefault();
            jump();
          }}
          aria-label={t.game.jump}
        >
          {t.game.jump}
        </button>

        <button
          type="button"
          onPointerDown={handlePointerDown("right")}
          onPointerUp={handlePointerUp("right")}
          onPointerCancel={handlePointerUp("right")}
          onPointerLeave={handlePointerUp("right")}
          aria-label={t.game.moveRight}
        >
          →
        </button>
      </div>

      <div className="nexus-game-instructions">
        {t.game.instructions}
      </div>
    </div>
  );
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function Nexus({ activeSection = "home" }) {
  const { darkMode } = useContext(DarkModeContext);
  const { language: contextLanguage } = useContext(LanguageContext);

  const language = contextLanguage === "ar" ? "ar" : "en";
  const theme = darkMode ? "dark" : "light";

  const [mood, setMood] = useState("curious");
  const [clickCount, setClickCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const [gameOpen, setGameOpen] = useState(false);
  const [robotHot, setRobotHot] = useState(false);

  const stageRef = useRef(null);
  const characterRef = useRef(null);
  const flipTriggerRef = useRef(false);
  const flipResetTimeoutRef = useRef(null);
  const robotHotRef = useRef(false);

  const gamePlayerRef = useRef({
    x: typeof window !== "undefined" ? window.innerWidth * 0.5 : 500,
    y: typeof window !== "undefined" ? window.innerHeight - 42.5 : 500,
    vx: 0,
    vy: 0
  });

  const cursorRef = useRef({
    x: 0,
    y: 0
  });

  const pointerClientRef = useRef({
    x: -9999,
    y: -9999,
    pointerType: "mouse"
  });

  const dragRef = useRef(false);
  const lastActivityRef = useRef(Date.now());

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isArabic = language === "ar";

  const handleRobotHotChange = useCallback((nextHot) => {
    if (robotHotRef.current !== nextHot) {
      robotHotRef.current = nextHot;
      setRobotHot(nextHot);
    }
  }, []);

  const updateActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
  }, []);

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointerClientRef.current.x = event.clientX;
      pointerClientRef.current.y = event.clientY;
      pointerClientRef.current.pointerType = event.pointerType || "mouse";
      cursorRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      cursorRef.current.y = -(event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handlePointerDownGlobal = (event) => {
      pointerClientRef.current.x = event.clientX;
      pointerClientRef.current.y = event.clientY;
      pointerClientRef.current.pointerType = event.pointerType || "mouse";
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true
    });
    window.addEventListener("pointerdown", handlePointerDownGlobal, {
      passive: true
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDownGlobal);
    };
  }, []);

  const closeGame = useCallback(() => {
    setGameOpen(false);
    dragRef.current = false;
    handleRobotHotChange(false);

    setMood(SECTION_BEHAVIORS[activeSection] || "curious");
    lastActivityRef.current = Date.now();

    if (gamePlayerRef.current) {
      gamePlayerRef.current.vx = 0;
      gamePlayerRef.current.vy = 0;
    }

    document.body.style.cursor = "";
  }, [activeSection, handleRobotHotChange]);

  const handleSingleClick = useCallback(() => {
    if (gameOpen) return;

    updateActivity();
    setClickCount((count) => count + 1);
    flipTriggerRef.current = true;
    setMood("flipping");

    if (flipResetTimeoutRef.current) {
      window.clearTimeout(flipResetTimeoutRef.current);
    }

    flipResetTimeoutRef.current = window.setTimeout(() => {
      setMood((current) =>
        current === "flipping"
          ? SECTION_BEHAVIORS[activeSection] || "curious"
          : current
      );
    }, 750);
  }, [gameOpen, updateActivity, activeSection]);

  const handleDoubleClick = useCallback(() => {
    updateActivity();
    if (flipResetTimeoutRef.current) {
      window.clearTimeout(flipResetTimeoutRef.current);
    }

    if (gameOpen) {
      closeGame();
      return;
    }

    setClickCount((count) => count + 1);
    setMood("playful");
    setGameOpen(true);
  }, [gameOpen, updateActivity, closeGame]);

  useEffect(() => {
    if (gameOpen) return;

    setMood((current) =>
      current === "sleeping" || current === "flipping"
        ? current
        : SECTION_BEHAVIORS[activeSection] || "curious"
    );
    lastActivityRef.current = Date.now();
  }, [activeSection, gameOpen]);

  useEffect(() => {
    if (gameOpen) {
      setMood("playful");
    } else {
      setMood(SECTION_BEHAVIORS[activeSection] || "curious");
    }
  }, [gameOpen, activeSection]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (gameOpen || dragRef.current) return;

      const inactiveFor = Date.now() - lastActivityRef.current;

      if (inactiveFor > 25000) {
        setMood((current) => (current === "flipping" ? current : "sleeping"));
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [gameOpen]);

  useEffect(() => {
    const handleVisibility = () => {
      setVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (flipResetTimeoutRef.current) {
        window.clearTimeout(flipResetTimeoutRef.current);
      }
      document.body.style.cursor = "";
    };
  }, []);

  const moodLabel = gameOpen
    ? t.moods.playful
    : t.moods[mood] || t.moods.curious;

  return (
    <>
      <div
        ref={stageRef}
        className={`nexus-stage ${gameOpen ? "nexus-playing" : ""} ${
          robotHot && !gameOpen ? "nexus-robot-hot" : ""
        }`}
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
      >
        <Canvas
          eventPrefix="client"
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.25]}
          camera={{
            position: [0, 0, 8],
            fov: 35,
            near: 0.1,
            far: 100
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
          }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            background: "transparent",
            pointerEvents: robotHot && !gameOpen ? "auto" : "none"
          }}
        >
          <RobotEnvironment theme={theme} />

          <RobotCharacter
            mood={mood}
            activeSection={activeSection}
            theme={theme}
            language={language}
            cursorRef={cursorRef}
            pointerClientRef={pointerClientRef}
            characterRef={characterRef}
            dragRef={dragRef}
            flipTriggerRef={flipTriggerRef}
            gameOpen={gameOpen}
            gamePlayerRef={gamePlayerRef}
            onRobotHotChange={handleRobotHotChange}
            onSingleClick={handleSingleClick}
            onDoubleClick={handleDoubleClick}
          />
        </Canvas>

        <div
          className={`nexus-status ${
            isArabic ? "nexus-status-rtl" : "nexus-status-ltr"
          }`}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <span className={`nexus-status-dot mood-${mood}`} />

          <div className="nexus-status-info">
            <span className="nexus-name">NEXUS</span>
            <span className="nexus-mood">{moodLabel}</span>
          </div>

          <span className="nexus-click-count">{clickCount}</span>
        </div>

        {!gameOpen && (
          <div
            className={`nexus-hint ${
              isArabic ? "nexus-hint-rtl" : "nexus-hint-ltr"
            }`}
            dir={isArabic ? "rtl" : "ltr"}
          >
            <span className="nexus-hint-dot" />
            {t.hint}
          </div>
        )}
      </div>

      {gameOpen && (
        <WallHopGame
          onClose={closeGame}
          gamePlayerRef={gamePlayerRef}
          language={language}
        />
      )}
    </>
  );
}
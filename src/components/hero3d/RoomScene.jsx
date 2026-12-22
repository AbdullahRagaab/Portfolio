import { Suspense, memo, useMemo, useRef } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { HERO_THEMES } from './theme';
import { createLinearTexture, createRadialTexture } from './textures';

const PORTRAIT_URL = { high: '/portrait.webp', low: '/portrait-sm.webp' };
const PORTRAIT_HEIGHT = 1.78;

// The camera pulls back on narrow viewports so the room keeps the same
// composition instead of cropping the desk away.
const FIT_HALF_WIDTH = { high: 4.2, low: 2.1 };
const MIN_DISTANCE = { high: 7.2, low: 4.7 };

function CameraRig({ progress, pointer, quality, animate }) {
  const { camera, size } = useThree();
  const first = useRef(true);
  const desired = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const aspect = Math.max(size.width / size.height, 0.55);
    const halfFov = (camera.fov * Math.PI) / 360;
    const fit = FIT_HALF_WIDTH[quality] / (Math.tan(halfFov) * aspect);
    const base = Math.max(fit, MIN_DISTANCE[quality]);
    const t = animate ? progress.current : 0;
    const eased = t * t * (3 - 2 * t);
    const dolly = quality === 'high' ? 2.2 : 1.4;
    const px = animate ? pointer.current.x : 0;
    const py = animate ? pointer.current.y : 0;
    const camX = quality === 'high' ? 0.3 : 1;

    desired.set(
      camX + px * 0.36,
      1.86 + eased * 0.18 + py * 0.12,
      base - eased * dolly
    );

    const k = first.current || !animate ? 1 : 1 - Math.exp(-6 * delta);
    first.current = false;
    camera.position.lerp(desired, k);
    look.set(1 + eased * 0.5, 1.02 + eased * 0.26, -0.5);
    camera.lookAt(look);
  });

  return null;
}

function Lights({ theme, quality }) {
  return (
    <>
      <ambientLight intensity={theme.ambient} />
      <directionalLight position={[-4.5, 6.2, 4]} intensity={theme.key} color="#eef1ff" />
      <pointLight
        position={[1.4, 2.3, 1.5]}
        intensity={theme.fill}
        distance={9}
        decay={2}
        color={theme.accent}
      />
      <pointLight
        position={[3.6, 2.2, -2.2]}
        intensity={theme.rimLight}
        distance={8}
        decay={2}
        color={theme.rim}
      />
      {quality === 'high' && (
        <pointLight
          position={[1.1, 1.25, 0.4]}
          intensity={theme.screenLight}
          distance={4}
          decay={2}
          color={theme.screenGlow}
        />
      )}
    </>
  );
}

function Room({ theme }) {
  const wallBase = useMemo(
    () =>
      createLinearTexture([
        [0, 'rgba(26,24,44,0)'],
        [1, 'rgba(26,24,44,0.42)'],
      ]),
    []
  );
  const floorShade = useMemo(
    () =>
      createRadialTexture([
        [0, 'rgba(28,26,48,0.55)'],
        [0.55, 'rgba(28,26,48,0.22)'],
        [1, 'rgba(28,26,48,0)'],
      ]),
    []
  );

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[34, 34]} />
        <meshStandardMaterial color={theme.floor} roughness={0.95} metalness={0.02} />
      </mesh>

      <mesh position={[0, 4.6, -4.4]}>
        <planeGeometry args={[34, 9.2]} />
        <meshStandardMaterial color={theme.wall} roughness={1} />
      </mesh>

      <mesh position={[-6.4, 4.6, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[34, 9.2]} />
        <meshStandardMaterial color={theme.wallSide} roughness={1} />
      </mesh>

      <mesh position={[4.7, 4.6, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[34, 9.2]} />
        <meshStandardMaterial color={theme.wallSide} roughness={1} />
      </mesh>

      <mesh position={[0, 0.62, -4.33]}>
        <planeGeometry args={[34, 1.25]} />
        <meshBasicMaterial map={wallBase} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.3, 0.008, 0.7]}>
        <planeGeometry args={[4.6, 3]} />
        <meshBasicMaterial map={floorShade} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0.06, -4.36]}>
        <boxGeometry args={[34, 0.12, 0.07]} />
        <meshStandardMaterial color={theme.baseboard} roughness={0.8} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.1, 0.006, 1.85]}>
        <circleGeometry args={[1.85, 48]} />
        <meshStandardMaterial color={theme.rug} roughness={1} />
      </mesh>
    </group>
  );
}

function Window({ theme }) {
  const pane = useMemo(
    () =>
      createLinearTexture([
        [0, theme.windowPane],
        [1, theme.windowPaneLow],
      ]),
    [theme.windowPane, theme.windowPaneLow]
  );

  return (
    <group position={[3.35, 2.62, -4.35]}>
      <mesh position={[0, 0, 0.01]}>
        <boxGeometry args={[1.28, 1.5, 0.06]} />
        <meshStandardMaterial color={theme.frame} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.16, 1.38]} />
        <meshStandardMaterial
          map={pane}
          emissiveMap={pane}
          emissive="#ffffff"
          emissiveIntensity={theme.windowEmissive}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[0.04, 1.38, 0.02]} />
        <meshStandardMaterial color={theme.frame} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[1.16, 0.04, 0.02]} />
        <meshStandardMaterial color={theme.frame} roughness={0.55} />
      </mesh>
    </group>
  );
}

function Desk({ theme }) {
  return (
    <group position={[1.25, 0, 0.55]}>
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.85]} />
        <meshStandardMaterial color={theme.deskTop} roughness={0.42} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.715, 0.425]}>
        <boxGeometry args={[1.9, 0.04, 0.02]} />
        <meshStandardMaterial color={theme.deskEdge} roughness={0.5} />
      </mesh>
      <mesh position={[-0.92, 0.36, 0]}>
        <boxGeometry args={[0.05, 0.72, 0.8]} />
        <meshStandardMaterial color={theme.deskPanel} roughness={0.6} />
      </mesh>
      <mesh position={[0.92, 0.36, 0]}>
        <boxGeometry args={[0.05, 0.72, 0.8]} />
        <meshStandardMaterial color={theme.deskPanel} roughness={0.6} />
      </mesh>
      <mesh position={[0.5, 0.66, 0.02]}>
        <boxGeometry args={[0.58, 0.11, 0.74]} />
        <meshStandardMaterial color={theme.deskPanel} roughness={0.55} />
      </mesh>
    </group>
  );
}

function Monitor({ theme }) {
  const screenTexture = useMemo(
    () =>
      createLinearTexture([
        [0, theme.screen],
        [0.5, theme.screen],
        [1, theme.screenGlow],
      ]),
    [theme.screen, theme.screenGlow]
  );

  const lines = useMemo(
    () => [
      { w: 0.2, x: -0.16, y: 0.11, color: theme.screenLine, opacity: 0.9 },
      { w: 0.3, x: -0.11, y: 0.07, color: theme.screenLine, opacity: 0.55 },
      { w: 0.24, x: -0.14, y: 0.03, color: theme.accent2, opacity: 0.7 },
      { w: 0.33, x: -0.09, y: -0.01, color: theme.screenLine, opacity: 0.45 },
      { w: 0.17, x: -0.18, y: -0.05, color: theme.rim, opacity: 0.65 },
      { w: 0.28, x: -0.12, y: -0.09, color: theme.screenLine, opacity: 0.4 },
    ],
    [theme]
  );

  return (
    <group position={[1.05, 0.78, 0.2]} rotation={[0, -0.05, 0]}>
      <mesh position={[0, 0.008, 0]}>
        <boxGeometry args={[0.24, 0.016, 0.15]} />
        <meshStandardMaterial color={theme.metal} roughness={0.35} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.1, -0.04]}>
        <boxGeometry args={[0.05, 0.18, 0.035]} />
        <meshStandardMaterial color={theme.metal} roughness={0.35} metalness={0.6} />
      </mesh>
      <group position={[0, 0.36, -0.02]} rotation={[-0.05, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.68, 0.44, 0.03]} />
          <meshStandardMaterial color={theme.chairDeep} roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[0.62, 0.38]} />
          <meshStandardMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#ffffff"
            emissiveIntensity={theme.screenEmissive}
            toneMapped={false}
          />
        </mesh>
        {lines.map((line, index) => (
          <mesh key={index} position={[line.x + line.w / 2, line.y, 0.021]}>
            <planeGeometry args={[line.w, 0.011]} />
            <meshBasicMaterial
              color={line.color}
              transparent
              opacity={line.opacity}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Keyboard({ theme }) {
  return (
    <group position={[1.02, 0.785, 0.62]} rotation={[0, 0.03, 0]}>
      <mesh>
        <boxGeometry args={[0.44, 0.018, 0.15]} />
        <meshStandardMaterial color={theme.chairDeep} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.011, 0]}>
        <boxGeometry args={[0.4, 0.004, 0.11]} />
        <meshStandardMaterial color={theme.deskPanel} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Mug({ theme }) {
  return (
    <group position={[1.98, 0.795, 0.5]}>
      <mesh>
        <cylinderGeometry args={[0.045, 0.038, 0.09, 20]} />
        <meshStandardMaterial color={theme.accent} roughness={0.45} />
      </mesh>
      <mesh position={[0.055, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.03, 0.008, 8, 16]} />
        <meshStandardMaterial color={theme.accent} roughness={0.45} />
      </mesh>
    </group>
  );
}

function Chair({ theme }) {
  return (
    <group position={[0.42, 0, -0.18]} rotation={[0, 0.4, 0]}>
      <mesh position={[0, 0.44, 0]}>
        <boxGeometry args={[0.46, 0.07, 0.44]} />
        <meshStandardMaterial color={theme.chair} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.78, -0.19]} rotation={[-0.14, 0, 0]}>
        <boxGeometry args={[0.44, 0.6, 0.06]} />
        <meshStandardMaterial color={theme.chair} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 12]} />
        <meshStandardMaterial color={theme.metal} roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.25, 0.27, 0.04, 20]} />
        <meshStandardMaterial color={theme.chairDeep} roughness={0.5} />
      </mesh>
    </group>
  );
}

function Plant({ theme }) {
  return (
    <group position={[3.72, 0, 0.3]}>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.15, 0.11, 0.32, 18]} />
        <meshStandardMaterial color={theme.pot} roughness={0.85} />
      </mesh>
      {[
        { p: [0, 0.62, 0], s: [0.3, 0.46, 0.3], r: 0 },
        { p: [-0.16, 0.5, 0.06], s: [0.22, 0.34, 0.22], r: 0.4 },
        { p: [0.15, 0.46, -0.05], s: [0.2, 0.3, 0.2], r: -0.5 },
        { p: [0.04, 0.36, 0.14], s: [0.16, 0.24, 0.16], r: 0.9 },
      ].map((leaf, index) => (
        <mesh key={index} position={leaf.p} scale={leaf.s} rotation={[leaf.r, leaf.r, leaf.r]}>
          <sphereGeometry args={[0.5, 12, 10]} />
          <meshStandardMaterial color={theme.leaf} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

function Portrait({ theme, quality }) {
  const texture = useLoader(THREE.TextureLoader, PORTRAIT_URL[quality] || PORTRAIT_URL.high);

  const { width, height } = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = quality === 'high' ? 8 : 4;
    const image = texture.image || { width: 794, height: 1500 };
    const height = PORTRAIT_HEIGHT;
    return { width: height * (image.width / image.height), height };
  }, [texture, quality]);

  return (
    <group position={[2.12, 0.5 + height / 2, -0.85]}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.02}
          toneMapped={false}
          color={theme.portraitTint}
        />
      </mesh>
    </group>
  );
}

function Glow({ theme }) {
  const soft = useMemo(
    () =>
      createRadialTexture([
        [0, 'rgba(255,255,255,0.95)'],
        [0.42, 'rgba(255,255,255,0.4)'],
        [1, 'rgba(255,255,255,0)'],
      ]),
    []
  );

  return (
    <group>
      <mesh position={[1.9, 1.95, -4.3]}>
        <planeGeometry args={[7.6, 4.6]} />
        <meshBasicMaterial
          map={soft}
          color={theme.accent}
          transparent
          opacity={theme.glow}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[2.3, 1.45, -0.62]}>
        <planeGeometry args={[2.6, 2.9]} />
        <meshBasicMaterial
          map={soft}
          color={theme.accent2}
          transparent
          opacity={theme.portraitGlow}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

const RoomScene = memo(function RoomScene({ darkMode, quality, progress, pointer, animate }) {
  const theme = HERO_THEMES[darkMode ? 'dark' : 'light'];
  const full = quality === 'high';

  return (
    <>
      <CameraRig progress={progress} pointer={pointer} quality={quality} animate={animate} />
      <Lights theme={theme} quality={quality} />
      <Room theme={theme} />
      <Window theme={theme} />
      <Glow theme={theme} />
      <Desk theme={theme} />
      <Monitor theme={theme} />
      <Keyboard theme={theme} />
      <Mug theme={theme} />
      {full && <Chair theme={theme} />}
      {full && <Plant theme={theme} />}
      <Suspense fallback={null}>
        <Portrait theme={theme} quality={quality} />
      </Suspense>
      {full && (
        <ContactShadows
          key={darkMode ? 'dark' : 'light'}
          position={[1.2, 0.015, 0.4]}
          scale={9}
          resolution={512}
          blur={2}
          far={4}
          frames={2}
          opacity={theme.shadowOpacity}
          color={theme.shadow}
        />
      )}
    </>
  );
});

export default RoomScene;

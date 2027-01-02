declare module "vanta/dist/vanta.net.min" {
  import type * as THREE from "three";

  export interface VantaNetOptions {
    el: HTMLElement | string;
    THREE?: typeof THREE;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number | string;
    backgroundColor?: number | string;
    backgroundAlpha?: number;
    points?: number;
    maxDistance?: number;
    spacing?: number;
    showDots?: boolean;
  }

  export interface VantaEffectInstance {
    destroy: () => void;
    resize: () => void;
    setOptions: (options: Partial<VantaNetOptions>) => void;
  }

  const NET: (options: VantaNetOptions) => VantaEffectInstance;
  export default NET;
}

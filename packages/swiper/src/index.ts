import Hero from "./hero";
import HeroContainer from "./hero-container";

export { default as Hero } from "./hero";
export type { HeroProps } from "./hero";
export { default as HeroContainer } from "./hero-container";
export type { HeroContainerProps, HeroContainerState } from "./hero-container";

export const swiperComponents = { Hero, HeroContainer };

export default HeroContainer;

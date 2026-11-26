import lightAnimation from '../assets/json/animation.json';
import darkAnimation from '../assets/json/animation-dark.json';

export const lightAnimationConf = {
  loop: true,
  autoplay: true,
  animationData: lightAnimation,
  renderer: 'svg'
};

export const darkAnimationConf = {
  loop: true,
  autoplay: true,
  animationData: darkAnimation,
  renderer: 'svg'
};

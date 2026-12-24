import React from 'react';
import { Circle, Path } from 'react-native-svg';

// Desenhos de docs/ui-ux/tokens/icones.json.
export const iconDrawings = {
  home: (
    <>
      <Path d="M4 11.5 12 4l8 7.5" />
      <Path d="M6 10v10h4.5v-5h3v5H18V10" />
    </>
  ),
  bag: (
    <>
      <Path d="M5 8h14l-1 12H6z" />
      <Path d="M9 8V6.8a3 3 0 0 1 6 0V8" />
    </>
  ),
  gift: (
    <>
      <Path d="M4.5 11h15v9h-15z" />
      <Path d="M3 7.5h18V11H3z" />
      <Path d="M12 7.5V20" />
      <Path d="M12 7.5C10.5 3.5 7 4 7.5 5.8S12 7.5 12 7.5Zm0 0c1.5-4 5-3.5 4.5-1.7S12 7.5 12 7.5Z" />
    </>
  ),
  user: (
    <>
      <Circle cx={12} cy={8} r={4} />
      <Path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
    </>
  ),
  search: (
    <>
      <Circle cx={11} cy={11} r={6.5} />
      <Path d="m16 16 4.5 4.5" />
    </>
  ),
  cart: (
    <>
      <Path d="M3 4h2.2l2.2 11h10.1l2-8H6" />
      <Circle cx={9} cy={19.5} r={1.4} />
      <Circle cx={17} cy={19.5} r={1.4} />
    </>
  ),
  star: (
    <Path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.3-4.1 5.9-.8z" />
  ),
  back: (
    <>
      <Path d="M19 12H5" />
      <Path d="m11 6-6 6 6 6" />
    </>
  ),
  next: <Path d="m9 5 7 7-7 7" />,
  down: <Path d="m5 9 7 7 7-7" />,
  plus: <Path d="M12 5v14M5 12h14" />,
  minus: <Path d="M5 12h14" />,
  trash: (
    <>
      <Path d="M4 7h16" />
      <Path d="M9 7V4.5h6V7" />
      <Path d="m6.5 7 .8 13h9.4l.8-13" />
      <Path d="M10 11v5M14 11v5" />
    </>
  ),
  close: <Path d="M6 6l12 12M18 6 6 18" />,
  check: <Path d="m4.5 12.5 5 5 10-11" />,
  sliders: (
    <>
      <Path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <Circle cx={16} cy={7} r={2} />
      <Circle cx={10} cy={17} r={2} />
    </>
  ),
  sort: (
    <>
      <Path d="M7 4v16" />
      <Path d="m4 17 3 3 3-3" />
      <Path d="M17 20V4" />
      <Path d="m14 7 3-3 3 3" />
    </>
  ),
  ticket: (
    <>
      <Path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z" />
      <Path d="M14 7v1.5M14 11.2v1.6M14 15.5V17" />
    </>
  ),
  eye: (
    <>
      <Path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <Circle cx={12} cy={12} r={3} />
    </>
  ),
  lock: (
    <>
      <Path d="M6 11h12v9H6z" />
      <Path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  truck: (
    <>
      <Path d="M3 6h11v10H3z" />
      <Path d="M14 10h4l3 3v3h-7" />
      <Circle cx={7} cy={17.5} r={1.6} />
      <Circle cx={17} cy={17.5} r={1.6} />
    </>
  ),
  shield: <Path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6z" />,
  refresh: (
    <>
      <Path d="M19.5 9A8 8 0 0 0 5 8" />
      <Path d="M5 4v4h4" />
      <Path d="M4.5 15A8 8 0 0 0 19 16" />
      <Path d="M19 20v-4h-4" />
    </>
  ),
  wifiOff: (
    <>
      <Path d="M3 3l18 18" />
      <Path d="M8.5 15.5a5 5 0 0 1 6 -.5" />
      <Path d="M5 12a10 10 0 0 1 4-2.4M19 12a10 10 0 0 0-4.5-2.6" />
      <Path d="M2.5 8.5A15 15 0 0 1 6 6.3M21.5 8.5A15 15 0 0 0 11 5" />
      <Path d="M12 19.5h.01" />
    </>
  ),
  plug: (
    <>
      <Path d="M9 3v5M15 3v5" />
      <Path d="M6 8h12v3a6 6 0 0 1-12 0z" />
      <Path d="M12 17v4" />
    </>
  ),
  logout: (
    <>
      <Path d="M10 4H5v16h5" />
      <Path d="m14 8 4 4-4 4M18 12H9" />
    </>
  ),
  info: (
    <>
      <Circle cx={12} cy={12} r={9} />
      <Path d="M12 11v6M12 7.5h.01" />
    </>
  ),
  alert: (
    <>
      <Path d="M12 4 2.5 20h19z" />
      <Path d="M12 10v4M12 17h.01" />
    </>
  ),
  clock: (
    <>
      <Circle cx={12} cy={12} r={8.5} />
      <Path d="M12 7.5V12l3 2" />
    </>
  ),
  layers: (
    <>
      <Path d="m12 3 9 5-9 5-9-5z" />
      <Path d="m3 13 9 5 9-5" />
    </>
  ),
  phone: (
    <>
      <Path d="M7 3h10v18H7z" />
      <Path d="M11 18h2" />
    </>
  ),
  laptop: (
    <>
      <Path d="M5 5h14v10H5z" />
      <Path d="M2.5 18.5h19" />
    </>
  ),
  headphones: (
    <>
      <Path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <Path d="M4 14h3.5v6H5a1 1 0 0 1-1-1zM20 14h-3.5v6H19a1 1 0 0 0 1-1z" />
    </>
  ),
  shoe: <Path d="M3 17V9l4 1 3 3 6 1.5c3 .7 5 1.5 5 3.5H3z" />,
  handbag: (
    <>
      <Path d="M5 9h14l1 11H4z" />
      <Path d="M8.5 12V7.5a3.5 3.5 0 0 1 7 0V12" />
    </>
  ),
  spark: (
    <Path d="M12 3c.8 5 3 8 9 9-6 1-8.200 4-9 9-.8-5-3-8-9-9 6-1 8.200-4 9-9Z" />
  ),
};

export type IconName = keyof typeof iconDrawings;

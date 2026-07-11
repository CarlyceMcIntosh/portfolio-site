/**
 * Transparent device frame PNGs in /public/images/mockups/
 * Screen insets measured from each PNG's transparent cutout.
 *
 * To swap frames: replace the PNG and update the inset fractions if needed.
 */
export const deviceFrames = {
  phone: {
    src: '/images/mockups/iphone-15-pro-black-titanium.png',
    alt: '',
    width: 1474,
    height: 3195,
    // Measured directly from the PNG's transparent screen cutout
    // (bbox 147,320 -> 1325,2875 on a 1474x3195 canvas). The mask now
    // matches the opening exactly so the video can't slip past the frame.
    screenLeft: 0.0997,
    screenTop: 0.1002,
    screenWidth: 0.7999,
    screenHeight: 0.8,
    screenInsetX: 0,
    screenInsetY: 0,
    // Opening corner radius is 171px ≈ 0.145 of the screen width.
    screenRadius: 0.145,
    contentFit: 'cover',
  },
  laptop: {
    src: '/images/mockups/macbook-pro-16-silver.png',
    alt: '',
    width: 4893,
    height: 3164,
    // Measured directly from the PNG's transparent screen cutout
    // (bbox 817,530 -> 4076,2634 on a 4893x3164 canvas).
    screenLeft: 0.167,
    screenTop: 0.1675,
    screenWidth: 0.6663,
    screenHeight: 0.6653,
    screenInsetX: 0,
    screenInsetY: 0,
    // Opening corner radius is 24px ≈ 0.0074 of the screen width.
    screenRadius: 0.0074,
    contentFit: 'cover',
  },
};

export const getDeviceFrame = (frameType) =>
  frameType === 'phone' ? deviceFrames.phone : deviceFrames.laptop;

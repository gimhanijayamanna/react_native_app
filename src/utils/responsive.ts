import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (design was based on standard phone size)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

/**
 * Width percentage to DP
 * @param widthPercent - percentage of screen width
 */
export const wp = (widthPercent: number): number => {
    const elemWidth = typeof widthPercent === 'number' ? widthPercent : parseFloat(widthPercent);
    return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * elemWidth) / 100);
};

/**
 * Height percentage to DP
 * @param heightPercent - percentage of screen height
 */
export const hp = (heightPercent: number): number => {
    const elemHeight = typeof heightPercent === 'number' ? heightPercent : parseFloat(heightPercent);
    return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * elemHeight) / 100);
};

/**
 * Scale font size based on screen width
 * @param size - base font size
 */
export const scaleFont = (size: number): number => {
    const scale = SCREEN_WIDTH / BASE_WIDTH;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Scale size based on screen width (for consistent spacing, padding, etc.)
 * @param size - base size
 */
export const scale = (size: number): number => {
    const scale = SCREEN_WIDTH / BASE_WIDTH;
    return Math.round(size * scale);
};

/**
 * Scale size vertically based on screen height
 * @param size - base size
 */
export const verticalScale = (size: number): number => {
    const scale = SCREEN_HEIGHT / BASE_HEIGHT;
    return Math.round(size * scale);
};

/**
 * Moderate scale - scales with a factor (less aggressive scaling)
 * @param size - base size
 * @param factor - scaling factor (default 0.5)
 */
export const moderateScale = (size: number, factor: number = 0.5): number => {
    return Math.round(size + (scale(size) - size) * factor);
};

// Export screen dimensions
export const SCREEN = {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
};

// Export helper to check device type
export const isSmallDevice = SCREEN_WIDTH < 375;
export const isTablet = SCREEN_WIDTH >= 768;

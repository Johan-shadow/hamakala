export const SHIPPING_FEE = 45_000;
export const MAX_CART_QUANTITY = 20;
export const OTP_TTL_SECONDS = 120;
export const OTP_MAX_ATTEMPTS = 5;

export const CART_COOKIE_NAME = process.env.CART_COOKIE_NAME ?? 'hamakala_cart';
export const SESSION_COOKIE_NAME = process.env.SESSION_COOKIE_NAME ?? 'hamakala_session';
export const SESSION_TTL_DAYS = Number(process.env.SESSION_TTL_DAYS ?? 14);

export const ORDER_CODE_PREFIX = 'HK-';
export const PENDING_ORDER_TTL_MINUTES = 45;

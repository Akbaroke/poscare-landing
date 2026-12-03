// Phosphor icons (regular weight), inlined at build time: no icon font, no runtime script.
// Add an icon by importing its SVG here and listing it in RAW.
import ArrowRight from '@phosphor-icons/core/assets/regular/arrow-right.svg?raw';
import ArrowUpRight from '@phosphor-icons/core/assets/regular/arrow-up-right.svg?raw';
import ArrowLeft from '@phosphor-icons/core/assets/regular/arrow-left.svg?raw';
import CheckCircle from '@phosphor-icons/core/assets/regular/check-circle.svg?raw';
import X from '@phosphor-icons/core/assets/regular/x.svg?raw';
import Plus from '@phosphor-icons/core/assets/regular/plus.svg?raw';
import Stack from '@phosphor-icons/core/assets/regular/stack.svg?raw';
import QrCode from '@phosphor-icons/core/assets/regular/qr-code.svg?raw';
import DeviceMobile from '@phosphor-icons/core/assets/regular/device-mobile.svg?raw';
import ChartLineUp from '@phosphor-icons/core/assets/regular/chart-line-up.svg?raw';
import Storefront from '@phosphor-icons/core/assets/regular/storefront.svg?raw';
import CalendarCheck from '@phosphor-icons/core/assets/regular/calendar-check.svg?raw';
import Receipt from '@phosphor-icons/core/assets/regular/receipt.svg?raw';
import ShieldCheck from '@phosphor-icons/core/assets/regular/shield-check.svg?raw';
import WhatsappLogo from '@phosphor-icons/core/assets/regular/whatsapp-logo.svg?raw';
import EnvelopeSimple from '@phosphor-icons/core/assets/regular/envelope-simple.svg?raw';

const RAW = {
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  'arrow-left': ArrowLeft,
  'check-circle': CheckCircle,
  x: X,
  plus: Plus,
  stack: Stack,
  'qr-code': QrCode,
  'device-mobile': DeviceMobile,
  'chart-line-up': ChartLineUp,
  storefront: Storefront,
  'calendar-check': CalendarCheck,
  receipt: Receipt,
  'shield-check': ShieldCheck,
  'whatsapp-logo': WhatsappLogo,
  'envelope-simple': EnvelopeSimple,
};

export type IconName = keyof typeof RAW;
const inner = (svg: string) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
export const ICONS = Object.fromEntries(
  Object.entries(RAW).map(([k, v]) => [k, inner(v)]),
) as Record<IconName, string>;

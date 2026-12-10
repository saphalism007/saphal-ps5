import type { GearItem } from '../types';

/*
  The owner's setup.

  Two rules this file exists to enforce:

  1. No specification is invented. A field is only pre-filled where the item
     itself is a known product with a published figure, such as the DualSense
     battery, or where the owner has confirmed the value themselves, in which
     case it carries `confirmed` and says where it came from. Everything else
     that would depend on reading a photograph is left blank and editable so
     the owner fills it in. The tests enforce this.

  2. Photographs are the owner's own. Each item names the files it expects
     under public/photos. Until a file is there the card shows a placeholder
     that says so, rather than a stock image of somebody else's console.
*/

export const GEAR: GearItem[] = [
  {
    id: 'console',
    name: 'PlayStation 5',
    kind: 'Console',
    photos: ['console-1.jpg'],
    fields: [
      { id: 'model', label: 'Model', value: '', editable: true },
      { id: 'storage', label: 'Storage', value: '', editable: true },
      { id: 'extra-ssd', label: 'Expansion drive', value: '', editable: true },
      { id: 'stand', label: 'Orientation and stand', value: '', editable: true },
      { id: 'firmware', label: 'System software', value: '', editable: true },
    ],
    note:
      'Model and storage are left blank on purpose. Fill them in from Settings, System, Console Information rather than from a photograph. The label in the picture carries your serial number, so think before sharing that image anywhere.',
  },
  {
    id: 'controller',
    name: 'DualSense wireless controller',
    kind: 'Controller',
    photos: ['controller-1.jpg'],
    fields: [
      { id: 'colour', label: 'Colour', value: '', editable: true },
      { id: 'count', label: 'How many', value: '', editable: true },
      { id: 'battery', label: 'Battery', value: 'Built in rechargeable, charges over USB-C', editable: false },
      { id: 'triggers', label: 'Adaptive triggers', value: 'L2 and R2 vary resistance when a game asks them to', editable: false },
      { id: 'haptics', label: 'Haptic feedback', value: 'Replaces the older rumble motors', editable: false },
      { id: 'trigger-effect', label: 'Trigger effect setting', value: '', editable: true },
    ],
    note:
      'The three fixed fields describe the DualSense as a product. Everything about your particular units is yours to fill in.',
  },
  {
    id: 'display',
    name: 'Monitor',
    kind: 'Display',
    photos: ['monitor-1.jpg'],
    fields: [
      {
        id: 'make', label: 'Make and model', value: 'MSI Optix G27CQ4',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      {
        id: 'size', label: 'Size', value: '27 inch, 1500R curve',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      {
        id: 'resolution', label: 'Resolution', value: '2560 by 1440',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      {
        id: 'refresh', label: 'Refresh rate', value: '165 Hz',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      { id: 'hdr', label: 'HDR', value: '', editable: true },
      {
        id: 'vrr', label: 'Variable refresh rate', value: 'AMD FreeSync',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      {
        id: 'input-lag', label: 'Game mode and input lag', value: '1 ms response',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      { id: 'cable', label: 'Cable in use', value: '', editable: true },
    ],
    note:
      'These came off the box, at your word, and they are what the box claims rather than what you are getting. Three of them need a second look. A PlayStation 5 sends at most 120 Hz, so the 165 is headroom you cannot use: Video Output Information on the console tells you the real number. FreeSync does nothing until VRR is also on at the console. And a 1 ms response time is not input lag, which is Game Mode in the monitor\u2019s own menu. HDR and the cable are still blank because a box cannot answer either one.',
  },
  {
    id: 'audio',
    name: 'Speakers and audio',
    kind: 'Audio',
    photos: ['audio-1.jpg', 'audio-2.jpg', 'audio-3.jpg'],
    fields: [
      {
        id: 'speakers', label: 'Speakers',
        value: 'Havit HV-SK518',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      {
        id: 'connection', label: 'How they connect',
        value: 'USB power, 3.5 mm jack',
        editable: true, confirmed: true, confirmedFrom: 'the box',
      },
      { id: 'headset', label: 'Headset', value: '', editable: true },
      { id: 'output', label: 'PS5 audio output setting', value: '', editable: true },
      { id: '3d-audio', label: '3D audio', value: '', editable: true },
    ],
    note:
      'The box rates them at 3 W by 2 RMS into 4 ohm, over 90 Hz to 20 kHz, which is small desk speaker territory and worth knowing before you blame the console for thin sound. The speakers and the way they connect come from the box, filled in at your word. What the box cannot show is where that 3.5 mm jack actually ends up, and on a PlayStation 5 that is the part that matters: into the monitor, into a headset socket on the controller, or into something else. Note it here once you have looked.',
  },
  {
    id: 'desk',
    name: 'Desk and seating',
    kind: 'Space',
    photos: ['setup-1.jpg'],
    fields: [
      { id: 'desk', label: 'Desk', value: '', editable: true },
      { id: 'chair', label: 'Chair', value: '', editable: true },
      { id: 'distance', label: 'Viewing distance', value: '', editable: true },
      { id: 'lighting', label: 'Lighting', value: '', editable: true },
    ],
  },
  {
    id: 'accessories',
    name: 'Accessories',
    kind: 'Accessories',
    photos: ['accessories-1.jpg'],
    fields: [
      { id: 'charging', label: 'Charging station', value: '', editable: true },
      { id: 'storage', label: 'Game storage', value: '', editable: true },
      { id: 'network', label: 'Network', value: '', editable: true },
      { id: 'other', label: 'Anything else', value: '', editable: true },
    ],
  },
];

/** Where the owner drops their own photographs. */
export const PHOTO_DIR = 'photos';

export function photoSrc(file: string): string {
  // Relative so it works from disk, from a LAN address and from a project page.
  return `${PHOTO_DIR}/${file}`;
}

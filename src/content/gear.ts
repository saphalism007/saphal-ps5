import type { GearItem } from '../types';

/*
  The owner's setup.

  Two rules this file exists to enforce:

  1. No specification is invented. A field is only pre-filled where the item
     itself is a known product with a published figure, such as the DualSense
     battery. Everything that would depend on reading a photograph, model
     numbers, panel sizes, speaker models, cable types, is left blank and
     editable so the owner fills it in.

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
      { id: 'make', label: 'Make and model', value: '', editable: true },
      { id: 'size', label: 'Size', value: '', editable: true },
      { id: 'resolution', label: 'Resolution', value: '', editable: true },
      { id: 'refresh', label: 'Refresh rate', value: '', editable: true },
      { id: 'hdr', label: 'HDR', value: '', editable: true },
      { id: 'vrr', label: 'Variable refresh rate', value: '', editable: true },
      { id: 'input-lag', label: 'Game mode and input lag', value: '', editable: true },
      { id: 'cable', label: 'Cable in use', value: '', editable: true },
    ],
    note:
      'The box in the photograph names the monitor and prints its headline figures. None of them are copied in here, because what the box claims and what the PlayStation 5 actually drives over your cable are two different things. Fill these in from the monitor\u2019s own menu and from Settings, Screen and Video on the console.',
  },
  {
    id: 'audio',
    name: 'Speakers and audio',
    kind: 'Audio',
    photos: ['audio-1.jpg', 'audio-2.jpg', 'audio-3.jpg'],
    fields: [
      { id: 'speakers', label: 'Speakers', value: '', editable: true },
      { id: 'connection', label: 'How they connect', value: '', editable: true },
      { id: 'headset', label: 'Headset', value: '', editable: true },
      { id: 'output', label: 'PS5 audio output setting', value: '', editable: true },
      { id: '3d-audio', label: '3D audio', value: '', editable: true },
    ],
    note:
      'The box names the speakers, but a picture cannot show what they are plugged into, and on a PlayStation 5 that is the part that matters. Note where the cable actually goes.',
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

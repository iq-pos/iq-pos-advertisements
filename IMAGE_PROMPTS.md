# Image prompts

The "In use" section shows our own drawings. These prompts make photos to replace them.

## How to add a photo

1. Generate the image and check it against the list at the end.
2. Place a real IQ POS screenshot on the blank screen in an image editor.
3. Save it as WebP, 1600 px wide and under 250 KB, in `public/photos/`.
4. Set `src` in `src/config/photos.ts`, for example `'/photos/counter.webp'`.

## Shared style

Add this to the end of every prompt:

> Natural daylight from the upper left, bright and clean, white and light mint surroundings with small green accents, realistic photo, 35 mm lens, sharp focus on the device. Every device screen is completely blank, plain flat light grey, evenly lit, with no reflections, text, icons or interface. No logos, no brand names, no readable text anywhere, no watermark.

## 1. POS terminal on a counter

Slot: `counter`. Shape: 12:11, about 1600 x 1467.

> A cashier in a green T-shirt and dark apron at the counter of a small Indian juice shop, one hand near a large countertop touchscreen terminal that is angled towards the camera. A compact receipt printer stands beside it. Two fresh juices in clear glasses are ready to serve. Shelves of oranges, lemons and mangoes in the background, softly out of focus. The whole terminal screen is visible.

## 2. Customer ordering by phone

Slot: `table`. Shape: 8:5, 1600 x 1000.

> A customer sitting at a clean table in a casual Indian restaurant, holding a smartphone upright with its screen turned towards the camera. A small table stand with a blank white card is beside a glass of juice. Warm pendant light and plants in the background, softly out of focus. The whole phone screen is visible.

Put a real table QR code on the blank card afterwards. Do not ask the generator for a QR code, because it will not scan.

## 3. Cashier with a barcode scanner

Slot: `retail`. Shape: 8:5, 1600 x 1000.

> A cashier in a dark polo shirt at the checkout of a small Indian grocery shop, scanning a plain product box with a handheld barcode scanner. A countertop touchscreen terminal faces the camera at a slight angle, with a small label printer next to it and a strip of blank white labels coming out. Neat shelves of plain, unbranded packages in the background, softly out of focus.

## Check before using

- Screens are blank and fully visible, so a screenshot can be placed on them.
- Hands and fingers look natural.
- There are no logos, brand names or invented text.
- The people are not recognisable public figures.

---
format: mmp240-design-system
version: 1
project: 4
name: NYC Through My Lens
settings:
  bodyFont: Source Sans 3
  headingFont: Playfair Display
  bodyWeight: '400'
  headingWeight: '700'
  minWidth: '320'
  rootSize: '16'
  typeScale: '1.2'
  maxWidth: '1200'
  wideRootSize: '18'
  wideTypeScale: '1.333'
  lineHeight: '1.5'
  headingLineHeight: '1.15'
  h1: xxxl
  h2: xxl
  h3: xl
  h4: lg
  h5: md
  h6: sm
  role-primary-background: '@neutral-seed'
  role-primary-text: '@primary-seed'
  role-alternate-background: '@secondary-seed'
  role-alternate-text: primary-900
  space: '4'
  pageWidth: '1120'
  gridGap: '4'
  contentPadding: '4'
  sectionSpacing: '8'
  wideContentPadding: '8'
  wideSectionSpacing: '16'
  useShadow: false
  shadowPreset: light
  shadowValue: rgba(149, 157, 165, 0.2) 0px 8px 24px
  useBorder: true
  borderWidth: '1'
  borderStyle: solid
  role-card-border: neutral-400
  useRadius: false
  radiusSmall: '8'
  radiusLarge: '16'
  iconLibrary: none
  iconName: ''
  iconUrl: ''
  role-action: '@action-seed'
  role-action-hover: action-600
  role-alternate-action: action-700
  role-alternate-action-hover: action-900
  role-focus-ring: accent-800
  role-button-background: '@action-seed'
  role-button-text: greyscale-100
  role-button-hover-background: action-600
  role-button-hover-text: greyscale-100
  role-nav-background: '@primary-background'
  role-nav-text: '@action'
  role-nav-hover: '@action-hover'
  role-nav-current: neutral-700
  role-card-background: '@accent-seed'
  role-card-text: '@primary-text'
  role-icon-color: '@primary-text'
seeds:
  - name: primary
    value: '#1A1C1E'
  - name: secondary
    value: '#B0A099'
  - name: action
    value: '#362417'
  - name: accent
    value: '#D7C1A7'
  - name: neutral
    value: '#FCFAF9'
  - name: brand
    value: '#362417'
shades:
  - name: primary
    values:
      - step: 100
        value: '#E3E5E7'
      - step: 200
        value: '#BDBFC1'
      - step: 300
        value: '#999B9D'
      - step: 400
        value: '#76787A'
      - step: 500
        value: '#555759'
      - step: 600
        value: '#36383B'
      - step: 700
        value: '#1A1C1E'
      - step: 800
        value: '#121416'
      - step: 900
        value: '#0B0D0F'
  - name: secondary
    values:
      - step: 100
        value: '#EEE2DC'
      - step: 200
        value: '#CEC0BA'
      - step: 300
        value: '#B0A099'
      - step: 400
        value: '#9D8D87'
      - step: 500
        value: '#8A7B75'
      - step: 600
        value: '#786963'
      - step: 700
        value: '#665852'
      - step: 800
        value: '#544842'
      - step: 900
        value: '#433832'
  - name: action
    values:
      - step: 100
        value: '#F2E1D5'
      - step: 200
        value: '#D0BEB2'
      - step: 300
        value: '#AF9C90'
      - step: 400
        value: '#8F7C6F'
      - step: 500
        value: '#705D50'
      - step: 600
        value: '#523F32'
      - step: 700
        value: '#362417'
      - step: 800
        value: '#2B1A0E'
      - step: 900
        value: '#201106'
  - name: accent
    values:
      - step: 100
        value: '#F2E2CF'
      - step: 200
        value: '#D7C1A7'
      - step: 300
        value: '#C1AC93'
      - step: 400
        value: '#AB977F'
      - step: 500
        value: '#96836B'
      - step: 600
        value: '#826F58'
      - step: 700
        value: '#6E5C46'
      - step: 800
        value: '#5A4934'
      - step: 900
        value: '#473724'
  - name: neutral
    values:
      - step: 100
        value: '#FCFAF9'
      - step: 200
        value: '#E2E0DF'
      - step: 300
        value: '#C8C6C5'
      - step: 400
        value: '#AEADAC'
      - step: 500
        value: '#969493'
      - step: 600
        value: '#7E7C7C'
      - step: 700
        value: '#676565'
      - step: 800
        value: '#514F4E'
      - step: 900
        value: '#3B3A39'
  - name: brand
    values:
      - step: 100
        value: '#F2E1D5'
      - step: 200
        value: '#D0BEB2'
      - step: 300
        value: '#AF9C90'
      - step: 400
        value: '#8F7C6F'
      - step: 500
        value: '#705D50'
      - step: 600
        value: '#523F32'
      - step: 700
        value: '#362417'
      - step: 800
        value: '#2B1A0E'
      - step: 900
        value: '#201106'
additional_colors: []
---

# Design system

## Overview

I want my site to feel like flipping through my NYC photo journal. I’ll use large photos, bold headings, and short captions about the details that caught my eye.

## Colors

I’m using warm browns and soft neutrals throughout my photo journal. The main background is off-white with charcoal text. Taupe separates sections, tan adds small accents, and I use the same deep brown for my site title, links, and buttons.

## Typography

I use Playfair Display for bold headings and Source Sans 3 for my captions and body text. The headings get larger on wider screens, and the captions stay simple so the photos stand out.

## Layout

I want the homepage to open with one large NYC photo and a short intro. As you scroll, each photo will have a short caption about what caught my eye.

## Responsive layout

On phones, I’ll keep the side margins small so there’s more room for each photo. On wider screens, I’ll leave more space around the photos and between sections.

## Elevation and Depth

I’ll use thin, solid borders and square corners to frame my photo cards. I want them to feel like prints laid out on a page.

## Interaction, components and icons

When someone hovers over a photo, a short description appears about what caught my eye when I took it.

## Component notes

I’ll use this on the Buildings and Street Views pages. The description shows on hover and hides when the pointer leaves. On a phone, visitors can tap the photo to show or hide it. Keyboard users can see the description when they tab to the photo.

## Icon usage



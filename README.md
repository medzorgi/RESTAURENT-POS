# Restaurant POS Desktop Application

A cross-platform desktop Point of Sale (POS) system for restaurants, built with Electron.

## Features

- **PIN-based Login**: Secure access with Admin and Staff roles
- **Menu Management**: Browse items by category (Starters, Mains, Pizza, Drinks, Desserts)
- **Order Management**: Add/remove items, adjust quantities
- **Payment Processing**: Cash, Card, and Mobile payment options
- **Admin Settings**: Configure tax rates, change PINs, view sales summary
- **Role-based Permissions**: Admin-only access to settings and discounts

## System Requirements

- **Windows**: Windows 10 or later
- **macOS**: macOS 10.13 (High Sierra) or later
- **Linux**: Modern distributions (Ubuntu 18.04+, Fedora 28+, etc.)

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

### Setup

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Mode

Run the application in development mode:

```bash
npm start
```

This launches the app with DevTools available (View > Toggle DevTools).

### Default Login PINs

- **Admin**: `1234`
- **Staff**: `0000`

## Building for Distribution

### Build for Current Platform

```bash
npm run build
```

### Build for Specific Platforms

```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux
```

Build outputs are placed in the `build/` directory.

## Project Structure

```
restaurant-pos-desktop/
├── main.js           # Electron main process
├── preload.js        # Preload script for security
├── package.json      # Project configuration
├── src/
│   └── index.html    # POS interface
├── assets/
│   └── icon.svg      # Application icon
└── build/            # Build output (generated)
```

## Application Menu

- **File**
  - Quit (Ctrl+Q / Cmd+Q)
- **View**
  - Reload (Ctrl+R / Cmd+R)
  - Toggle DevTools (Ctrl+Shift+I / Cmd+Option+I)
  - Zoom controls
  - Toggle Fullscreen

## Security

- Node.js integration is disabled in the renderer process
- Context isolation is enabled
- External navigation is blocked (opens in default browser)

## Customization

### Application Icon

Replace `assets/icon.png` with your own icon (256x256 pixels or larger recommended).

### Menu Items

Edit the `menuItems` array in `src/index.html` to customize the menu.

### Tax Rate

Default tax rate is 10%. Admin users can change this in Settings.

## Troubleshooting

### App won't start

1. Ensure Node.js is installed: `node --version`
2. Reinstall dependencies: `rm -rf node_modules && npm install`
3. Check for errors in the console

### Build fails

1. Ensure you have sufficient disk space
2. Try clearing the build cache: `rm -rf build/`
3. Update electron-builder: `npm update electron-builder`

## License

MIT License

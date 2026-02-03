# OraLaunch

A lightweight desktop application for launching Oracle Forms seamlessly on Windows, macOS, and Linux.

## Overview

OraLaunch is a cross-platform Electron-based application designed to provide an easy-to-use interface for accessing Oracle Forms. Built specifically for the Ministry of Health (MOH), it simplifies the process of launching Oracle Form-based applications through a native desktop experience.

## Features

- **Cross-platform Support** - Works on Windows, macOS, and Linux
- **Oracle Forms Integration** - Seamless integration with Oracle Forms using custom protocol handling (`oracleform://`)
- **Fast Launch** - Lightweight and optimized for quick application startup
- **Auto-update Ready** - Built-in support for automatic updates via electron-builder

## Tech Stack

- **Electron** 36.2.0 - Cross-platform desktop framework
- **Node.js/JavaScript** - Runtime and development
- **electron-builder** 26.0.12 - Application packaging and distribution

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/evoglad/OraLaunch.git
   cd OraLaunch
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development

### Running the Application

To start the application in development mode:

```bash
npm start
```

This will launch the Electron app with the main process.

## Building

### Build for Distribution

To build the application for distribution:

```bash
npm run build
```

The built application will be available in the `dist/` directory.

## Project Structure

```
OraLaunch/
├── main.js              # Electron main process entry point
├── package.json         # Project configuration and dependencies
├── build/               # Build configuration files
├── dist/                # Built application output
└── src/                 # Source code (if applicable)
```

## Protocol Handler

OraLaunch registers a custom protocol handler for `oracleform://` URIs. This allows other applications to launch Oracle Forms directly through OraLaunch.

Example usage:
```
oracleform://form-name
```

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## License

ISC

## Support

For issues, questions, or suggestions, please create an issue on GitHub.

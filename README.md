# Synesthesia Metadata Editor

A lightweight GUI application for creating and editing Synesthesia song and pak metadata without requiring the full Godot editor.

## Features

- 🎵 **Song Editor**: Edit SongData resources
  - Metadata (title, artist, genre, source, description)
  - Audio track configuration with MIDI mapping
  - Instrument assignment (drums, bass, melody, synth, vocals)
  - Checkpoint management
  
- 📦 **Pak Editor**: Edit PakData resources

- 📂 **Drag & Drop**: Simply drag `.tres` files onto the window

- 💾 **Live Editing**: Direct `.tres` file parsing and serialization

## Getting Started

### Prerequisites
- Node.js 16+
- npm

### Installation

```bash
git clone https://github.com/lunarlabs/synesthesia-metadata-editor
cd synesthesia-metadata-editor
npm install
```

### Development

```bash
npm run dev        # Start Electron app with hot reload
npm run build      # Build UI assets
```

### Production Build

```bash
npm run dist       # Creates standalone executables
```

Look in the `out/` directory for platform-specific installers:
- Windows: `.exe` installer
- macOS: `.dmg` disk image
- Linux: `.AppImage`

## File Format

The editor reads and writes Godot `.tres` (Text Resource) format. Current support:

- `SongData`: Full editor with all fields
- `PakData`: Basic metadata editor

## Usage

1. **Open a file**: Drag a `.tres` file onto the window or use "Browse Files"
2. **Edit**: Modify fields in the editor
3. **Save**: Click "Save" to write changes back to the `.tres` file
4. **Close**: Click "Close" to load a different file

### Audio Track Configuration

When editing songs, configure tracks by:
1. Setting the **MIDI Track Name** (must match the track name in your MIDI file)
2. Specifying the **Audio File** path (typically `user://song/SONGNAME/filename.ogg`)
3. Assigning an **Instrument** type (affects visual representation)

## Architecture

### `.tres` Parser (`src/lib/tres-parser.ts`)

Handles parsing and serialization of Godot resource files:
- Reads text-based `.tres` format
- Resolves ExtResource and SubResource references
- Serializes back to valid Godot format
- Supports nested resources and arrays

### Components

- **FileDropZone**: Drag-and-drop file loader
- **SongEditor**: Full SongData editor with track management
- **TrackEditor**: Individual track configuration (MIDI, audio, instrument)
- **PakEditor**: Pak metadata editor (stub)

### IPC Bridge

Electron IPC handles file operations:
- `load-tres-file`: Read and parse `.tres` file
- `save-tres-file`: Serialize and write `.tres` file
- `open-file-dialog`: Native file browser

## Contributing

Contributions welcome! Areas of interest:
- Enhanced `.tres` parser for more complex resource types
- Improved UI/UX for track editing
- Waveform preview
- Audio file validation

## License

MIT

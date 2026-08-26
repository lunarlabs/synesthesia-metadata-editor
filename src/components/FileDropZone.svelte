<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import type { TresFile } from '../lib/tres-parser';

  const dispatch = createEventDispatcher();
  let isDragging = false;

  async function handleFileOpen() {
    const filePath = await (window as any).electronAPI.openFileDialog();
    if (filePath) {
      loadFile(filePath);
    }
  }

  async function loadFile(filePath: string) {
    const result = await (window as any).electronAPI.loadTresFile(filePath);
    if (result.success) {
      dispatch('file-loaded', { data: result.data, path: filePath });
    } else {
      alert('Error loading file: ' + result.error);
    }
  }

  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    isDragging = true;
  }

  function handleDragLeave() {
    isDragging = false;
  }

  async function handleDrop(e: DragEvent) {
    e.preventDefault();
    isDragging = false;
    const files = e.dataTransfer?.files;
    if (files?.[0]) {
      loadFile(files[0].path);
    }
  }
</script>

<div
  class="drop-zone"
  class:dragging={isDragging}
  on:dragover={handleDragOver}
  on:dragleave={handleDragLeave}
  on:drop={handleDrop}
>
  <div class="content">
    <h2>📁 Drag & Drop .tres File</h2>
    <p>or</p>
    <button on:click={handleFileOpen}>Browse Files</button>
    <p class="hint">Supports SongData and PakData resources</p>
  </div>
</div>

<style>
  .drop-zone {
    border: 2px dashed #0e639c;
    border-radius: 8px;
    padding: 4rem 2rem;
    text-align: center;
    background: #2d2d2d;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 300px;
  }

  .drop-zone.dragging {
    background: #3d4d5c;
    border-color: #1177bb;
  }

  .content {
    pointer-events: none;
  }

  h2 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }

  p {
    margin: 0.5rem 0;
    color: #b0b0b0;
  }

  .hint {
    font-size: 0.85rem;
    margin-top: 1.5rem;
    color: #888;
  }

  button {
    pointer-events: all;
    background: #0e639c;
    color: white;
    border: none;
    padding: 0.75rem 2rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    margin: 1rem 0;
  }

  button:hover {
    background: #1177bb;
  }
</style>

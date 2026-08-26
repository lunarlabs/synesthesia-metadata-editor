<script lang="ts">
  import SongEditor from './components/SongEditor.svelte';
  import PakEditor from './components/PakEditor.svelte';
  import FileDropZone from './components/FileDropZone.svelte';
  import type { TresFile } from './lib/tres-parser';

  let currentFile: TresFile | null = null;
  let filePath: string | null = null;
  let editorType: 'song' | 'pak' | null = null;
  let isSaving = false;

  async function handleFileLoaded(event: CustomEvent<{ data: TresFile; path: string }>) {
    const { data, path } = event.detail;
    currentFile = data;
    filePath = path;
    
    // Detect type based on resource script class
    if (data.gd_resource.script_class === 'SongData') {
      editorType = 'song';
    } else if (data.gd_resource.script_class === 'PakData') {
      editorType = 'pak';
    }
  }

  async function saveFile() {
    if (!currentFile || !filePath) return;
    isSaving = true;
    try {
      const result = await (window as any).electronAPI.saveTresFile(filePath, currentFile);
      if (result.success) {
        alert('File saved successfully!');
      } else {
        alert('Error saving file: ' + result.error);
      }
    } catch (error) {
      alert('Error: ' + (error as Error).message);
    } finally {
      isSaving = false;
    }
  }

  function closeFile() {
    currentFile = null;
    filePath = null;
    editorType = null;
  }
</script>

<main>
  <header>
    <h1>Synesthesia Metadata Editor</h1>
    {#if filePath}
      <div class="file-info">
        <span>{filePath.split('/').pop()}</span>
        <button on:click={saveFile} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save'}
        </button>
        <button on:click={closeFile}>Close</button>
      </div>
    {/if}
  </header>

  <div class="container">
    {#if !currentFile}
      <FileDropZone on:file-loaded={handleFileLoaded} />
    {:else if editorType === 'song'}
      <SongEditor bind:data={currentFile} />
    {:else if editorType === 'pak'}
      <PakEditor bind:data={currentFile} />
    {:else}
      <div class="error">
        <p>Unknown resource type: {currentFile.gd_resource.script_class}</p>
        <button on:click={closeFile}>Close</button>
      </div>
    {/if}
  </div>
</main>

<style>
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(body) {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, sans-serif;
    background: #1e1e1e;
    color: #e0e0e0;
  }

  main {
    height: 100vh;
    display: flex;
    flex-direction: column;
  }

  header {
    background: #2d2d2d;
    padding: 1rem 2rem;
    border-bottom: 1px solid #3d3d3d;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  h1 {
    font-size: 1.5rem;
    font-weight: 600;
  }

  .file-info {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .file-info span {
    background: #3d3d3d;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.9rem;
  }

  button {
    background: #0e639c;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
  }

  button:hover:not(:disabled) {
    background: #1177bb;
  }

  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .container {
    flex: 1;
    overflow: auto;
    padding: 2rem;
  }

  .error {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;
    background: #3d2d2d;
    border-radius: 8px;
    max-width: 500px;
  }
</style>

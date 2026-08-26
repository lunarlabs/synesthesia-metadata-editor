<script lang="ts">
  import type { TresFile } from '../lib/tres-parser';
  import TrackEditor from './TrackEditor.svelte';

  export let data: TresFile;

  let songData = data.resource || {};
  let tracks: any[] = [];

  $: if (data && data.sub_resources) {
    tracks = Array.from(data.sub_resources.values());
  }

  function addTrack() {
    const newId = `Resource_${Math.random().toString(36).substr(2, 8)}`;
    const newTrack = {
      id: newId,
      type: 'Resource',
      properties: {
        script: data.ext_resources.get('3_273vd'),
        midi_track_name: '',
        audio_file: '',
        instrument: 0
      }
    };
    data.sub_resources.set(newId, newTrack);
    tracks = Array.from(data.sub_resources.values());
  }

  function deleteTrack(id: string) {
    data.sub_resources.delete(id);
    tracks = Array.from(data.sub_resources.values());
  }
</script>

<div class="song-editor">
  <section class="metadata">
    <h2>Song Metadata</h2>
    <div class="form-group">
      <label>Title</label>
      <input type="text" bind:value={songData.title} />
    </div>
    <div class="form-group">
      <label>Artist</label>
      <input type="text" bind:value={songData.artist} />
    </div>
    <div class="form-group">
      <label>Genre</label>
      <input type="text" bind:value={songData.genre} />
    </div>
    <div class="form-group">
      <label>Source</label>
      <input type="text" bind:value={songData.source} />
    </div>
    <div class="form-group">
      <label>Description</label>
      <textarea bind:value={songData.description} rows="4" />
    </div>
    <div class="form-group">
      <label>Playable Measures</label>
      <input type="number" bind:value={songData.playable_measures} />
    </div>
    <div class="form-group">
      <label>MIDI File</label>
      <input type="text" bind:value={songData.midi_file} placeholder="user://song/..." />
    </div>
  </section>

  <section class="audio-files">
    <h2>Audio Files</h2>
    <div class="form-group">
      <label>Click Track</label>
      <input type="text" bind:value={songData.click_track} placeholder="user://song/.../bg_click.ogg" />
    </div>
    <div class="form-group">
      <label>Preview Audio</label>
      <input type="text" bind:value={songData.preview_audio} placeholder="user://song/.../preview.ogg" />
    </div>
    <div class="form-group">
      <label>Selection Audio</label>
      <input type="text" bind:value={songData.selection_audio} placeholder="res://assets/transition.mp3" />
    </div>
  </section>

  <section class="tracks">
    <div class="section-header">
      <h2>Audio Tracks</h2>
      <button on:click={addTrack} class="add-btn">+ Add Track</button>
    </div>

    {#each tracks as track (track.id)}
      <TrackEditor bind:track on:delete={() => deleteTrack(track.id)} />
    {/each}
  </section>
</div>

<style>
  .song-editor {
    max-width: 900px;
  }

  section {
    background: #2d2d2d;
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 2rem;
  }

  h2 {
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #3d3d3d;
    padding-bottom: 0.5rem;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .form-group {
    margin-bottom: 1rem;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    color: #b0b0b0;
    font-weight: 500;
  }

  input,
  textarea {
    width: 100%;
    background: #1e1e1e;
    border: 1px solid #3d3d3d;
    color: #e0e0e0;
    padding: 0.5rem;
    border-radius: 4px;
    font-family: inherit;
    font-size: 0.9rem;
  }

  input:focus,
  textarea:focus {
    outline: none;
    border-color: #0e639c;
    box-shadow: 0 0 0 2px rgba(14, 99, 156, 0.2);
  }

  .add-btn {
    background: #0e639c;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .add-btn:hover {
    background: #1177bb;
  }
</style>

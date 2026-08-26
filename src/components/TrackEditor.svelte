<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();
  export let track: any;

  const instruments = [
    { id: 0, name: 'Drums' },
    { id: 1, name: 'Bass' },
    { id: 2, name: 'Melody' },
    { id: 3, name: 'Synth' },
    { id: 4, name: 'Vocals' }
  ];
</script>

<div class="track">
  <div class="track-header">
    <h3>{track.properties.midi_track_name || 'New Track'}</h3>
    <button on:click={() => dispatch('delete')} class="delete-btn">×</button>
  </div>

  <div class="track-content">
    <div class="form-group">
      <label>MIDI Track Name</label>
      <input type="text" bind:value={track.properties.midi_track_name} />
    </div>

    <div class="form-group">
      <label>Audio File</label>
      <input type="text" bind:value={track.properties.audio_file} placeholder="user://song/.../track.ogg" />
    </div>

    <div class="form-group">
      <label>Instrument</label>
      <select bind:value={track.properties.instrument}>
        {#each instruments as inst}
          <option value={inst.id}>{inst.name}</option>
        {/each}
      </select>
    </div>
  </div>
</div>

<style>
  .track {
    background: #1e1e1e;
    border: 1px solid #3d3d3d;
    border-radius: 6px;
    overflow: hidden;
    margin-bottom: 1rem;
  }

  .track-header {
    background: #252525;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #3d3d3d;
  }

  h3 {
    font-size: 1rem;
    margin: 0;
  }

  .track-content {
    padding: 1rem;
  }

  .form-group {
    margin-bottom: 1rem;
  }

  .form-group:last-child {
    margin-bottom: 0;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.85rem;
    color: #999;
    font-weight: 500;
  }

  input,
  select {
    width: 100%;
    background: #2d2d2d;
    border: 1px solid #3d3d3d;
    color: #e0e0e0;
    padding: 0.5rem;
    border-radius: 4px;
    font-family: inherit;
    font-size: 0.9rem;
  }

  input:focus,
  select:focus {
    outline: none;
    border-color: #0e639c;
    box-shadow: 0 0 0 2px rgba(14, 99, 156, 0.2);
  }

  .delete-btn {
    background: #8b3c3c;
    color: white;
    border: none;
    width: 32px;
    height: 32px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }

  .delete-btn:hover {
    background: #a94a4a;
  }
</style>

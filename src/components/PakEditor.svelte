<script lang="ts">
  import type { TresFile } from '../lib/tres-parser';

  export let data: TresFile;

  let pakData = data.resource || {};
</script>

<div class="pak-editor">
  <section class="metadata">
    <h2>Pak Metadata</h2>
    <div class="form-group">
      <label>Name</label>
      <input type="text" bind:value={pakData.name} />
    </div>
    <div class="form-group">
      <label>Description</label>
      <textarea bind:value={pakData.description} rows="4" />
    </div>
  </section>
</div>

<style>
  .pak-editor {
    max-width: 600px;
  }

  section {
    background: #2d2d2d;
    border-radius: 8px;
    padding: 1.5rem;
  }

  h2 {
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #3d3d3d;
    padding-bottom: 0.5rem;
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
</style>

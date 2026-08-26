/**
 * Godot .tres (Text Resource) Parser
 * Parses and serializes Godot resource files
 */

export interface ExtResource {
  id: string;
  type: string;
  path: string;
}

export interface SubResource {
  id: string;
  type: string;
  properties: Record<string, any>;
}

export interface TresFile {
  gd_resource: {
    type: string;
    script_class?: string;
    format: number;
  };
  ext_resources: Map<string, ExtResource>;
  sub_resources: Map<string, SubResource>;
  resource: Record<string, any>;
}

/**
 * Parse a .tres file string into structured data
 */
export function parseThres(content: string): TresFile {
  const lines = content.split('\n');
  const result: TresFile = {
    gd_resource: { type: '', format: 3 },
    ext_resources: new Map(),
    sub_resources: new Map(),
    resource: {}
  };

  let currentSection = '';
  let currentResourceId = '';
  let currentProps: Record<string, any> = {};

  for (const line of lines) {
    const trimmed = line.trim();

    // gd_resource header
    if (trimmed.startsWith('[gd_resource')) {
      const match = trimmed.match(/type="([^"]+)"/);
      const scriptMatch = trimmed.match(/script_class="([^"]+)"/);
      const formatMatch = trimmed.match(/format=(\d+)/);
      if (match) result.gd_resource.type = match[1];
      if (scriptMatch) result.gd_resource.script_class = scriptMatch[1];
      if (formatMatch) result.gd_resource.format = parseInt(formatMatch[1]);
    }

    // ext_resource
    if (trimmed.startsWith('[ext_resource')) {
      currentSection = 'ext_resource';
      const typeMatch = trimmed.match(/type="([^"]+)"/);
      const pathMatch = trimmed.match(/path="([^"]+)"/);
      const idMatch = trimmed.match(/id="([^"]+)"/);
      if (idMatch && typeMatch && pathMatch) {
        result.ext_resources.set(idMatch[1], {
          id: idMatch[1],
          type: typeMatch[1],
          path: pathMatch[1]
        });
      }
    }

    // sub_resource
    if (trimmed.startsWith('[sub_resource')) {
      if (currentResourceId) {
        result.sub_resources.set(currentResourceId, {
          id: currentResourceId,
          type: 'Resource',
          properties: currentProps
        });
      }
      currentSection = 'sub_resource';
      const idMatch = trimmed.match(/id="([^"]+)"/);
      if (idMatch) {
        currentResourceId = idMatch[1];
        currentProps = {};
      }
    }

    // [resource] - main resource
    if (trimmed === '[resource]') {
      if (currentResourceId) {
        result.sub_resources.set(currentResourceId, {
          id: currentResourceId,
          type: 'Resource',
          properties: currentProps
        });
      }
      currentSection = 'resource';
      currentResourceId = '';
      currentProps = {};
    }

    // Parse properties (key = value format)
    if (currentSection && trimmed && !trimmed.startsWith('[')) {
      parseProperty(trimmed, currentProps, result);
      if (currentSection === 'resource') {
        result.resource[Object.keys(currentProps).pop() || ''] = currentProps[Object.keys(currentProps).pop() || ''];
      }
    }
  }

  // Final resource
  if (currentResourceId && Object.keys(currentProps).length) {
    result.sub_resources.set(currentResourceId, {
      id: currentResourceId,
      type: 'Resource',
      properties: currentProps
    });
  }

  return result;
}

function parseProperty(line: string, props: Record<string, any>, context: TresFile): void {
  const match = line.match(/^([\w_]+)\s*=\s*(.+)$/);
  if (!match) return;

  const key = match[1];
  const value = match[2].trim();

  props[key] = parseValue(value, context);
}

function parseValue(val: string, context: TresFile): any {
  // String
  if (val.startsWith('"') && val.endsWith('"')) {
    return val.slice(1, -1);
  }

  // ExtResource reference
  if (val.startsWith('ExtResource(')) {
    const idMatch = val.match(/ExtResource\("([^"]+)"\)/);
    if (idMatch) {
      const extRes = context.ext_resources.get(idMatch[1]);
      return extRes ? extRes.path : idMatch[1];
    }
  }

  // SubResource reference
  if (val.startsWith('SubResource(')) {
    const idMatch = val.match(/SubResource\("([^"]+)"\)/);
    return idMatch ? idMatch[1] : val;
  }

  // Array
  if (val.startsWith('Array[') && val.endsWith('])')) {
    const innerMatch = val.match(/Array\[[^\]]*\]\(\[(.+)\]\)/);
    if (innerMatch) {
      return innerMatch[1]
        .split(',')
        .map(item => parseValue(item.trim(), context));
    }
  }

  // Int array
  if (val.startsWith('[') && val.endsWith(']')) {
    return val
      .slice(1, -1)
      .split(',')
      .map(item => {
        const num = parseInt(item.trim());
        return isNaN(num) ? item.trim() : num;
      });
  }

  // Number
  const num = parseFloat(val);
  if (!isNaN(num)) return num;

  // Boolean
  if (val === 'true') return true;
  if (val === 'false') return false;

  return val;
}

/**
 * Serialize structured data back to .tres format
 */
export function serializeThres(data: TresFile): string {
  const lines: string[] = [];

  // Header
  let header = `[gd_resource type="${data.gd_resource.type}"`;
  if (data.gd_resource.script_class) {
    header += ` script_class="${data.gd_resource.script_class}"`;
  }
  header += ` format=${data.gd_resource.format}]`;
  lines.push(header);
  lines.push('');

  // ExtResources
  for (const [id, res] of data.ext_resources) {
    lines.push(`[ext_resource type="${res.type}" path="${res.path}" id="${id}"]`);
  }
  if (data.ext_resources.size > 0) lines.push('');

  // SubResources
  for (const [id, res] of data.sub_resources) {
    lines.push(`[sub_resource type="${res.type}" id="${id}"]`);
    for (const [key, value] of Object.entries(res.properties)) {
      lines.push(`${key} = ${serializeValue(value)}`);
    }
    lines.push('');
  }

  // Main resource
  lines.push('[resource]');
  for (const [key, value] of Object.entries(data.resource)) {
    lines.push(`${key} = ${serializeValue(value)}`);
  }

  return lines.join('\n');
}

function serializeValue(value: any): string {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'string') return `"${value.replace(/"/g, '\\"')}"`;
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return String(value);
  if (Array.isArray(value)) {
    if (value.every(v => typeof v === 'number')) {
      return `[${value.join(', ')}]`;
    }
    return `Array[Resource]([${value.map(v => serializeValue(v)).join(', ')}])`;
  }
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

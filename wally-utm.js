// wally-utm.js
window.WallyUTM = {
  // Architectural unit sanitizer (ready to fold directly into wally-core.js)
  sanitizeText(raw, unitMode = 'inches') {
    let text = raw
      .replace(/\r\n?/g, '\n')
      .replace(/\u00a0/g, ' ')
      .replace(/[’′]/g, "'")
      .replace(/[”″]/g, '"')
      .split('\n')
      .map(line => line.replace(/(#|\/\/|;).*$/, '').trim())
      .filter(Boolean)
      .join('\n');

    if (unitMode !== 'raw') {
      text = text.replace(
        /(-?\d+(?:\.\d+)?)\s*'\s*-?\s*(\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+))?\s*"?/g,
        (_, ftStr, inStr, num, den) => {
          const sign = ftStr.startsWith('-') ? -1 : 1;
          const ft = Math.abs(parseFloat(ftStr));
          const frac = (num && den) ? parseFloat(num) / parseFloat(den) : 0;
          const totalInches = sign * (ft * 12 + parseFloat(inStr) + frac);
          const val = unitMode === 'feet' ? totalInches / 12 : totalInches;
          return Number(val.toFixed(4)).toString();
        }
      );
      text = text.replace(/(-?\d+(?:\.\d+)?)\s*'/g, (_, ftStr) => {
        const val = unitMode === 'feet' ? parseFloat(ftStr) : parseFloat(ftStr) * 12;
        return Number(val.toFixed(4)).toString();
      });
      text = text
        .replace(/(-?\d+(?:\.\d+)?)\s*(?:"|px|in|ft|mm|cm|m|deg)\b/gi, '$1')
        .replace(/(-?\d+(?:\.\d+)?)"/g, '$1');
    }
    return text;
  },

  parse(raw, unitMode = 'inches') {
    const clean = this.sanitizeText(raw, unitMode);
    if (!clean) return { tokens: [], sourceType: 'empty', rejected: 0 };

    // Delegate to wally-core.js if loaded on the page
    if (window.Wally && typeof window.Wally.parseData === 'function') {
      const coreResult = window.Wally.parseData(clean);
      if (Array.isArray(coreResult)) {
        return { tokens: coreResult.flat().map(String), sourceType: 'wally-core', rejected: 0 };
      }
    }

    // Standalone fallback: JSON, Tuples, SDJ, .WALLY
    if (/^[\[\{]/.test(clean)) {
      try {
        const parsed = JSON.parse(clean);
        const flat = [];
        const walk = n => {
          if (Array.isArray(n)) n.forEach(walk);
          else if (n && typeof n === 'object') {
            if ('x' in n && 'y' in n) {
              flat.push(String(n.x), String(n.y));
              if ('z' in n) flat.push(String(n.z));
            } else Object.values(n).forEach(walk);
          } else if (n !== null && n !== undefined) flat.push(String(n));
        };
        walk(parsed);
        return { tokens: flat, sourceType: 'JSON', rejected: 0 };
      } catch (e) {}
    }

    const sourceType = /\([^)]+\)/.test(clean) ? 'Tuples' : 'SDJ/.WALLY';
    const rawTokens = clean
      .replace(/[()[\]{}]/g, ' ')
      .replace(/[\t,;]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const tokens = [];
    let rejected = 0;
    for (const tok of rawTokens) {
      if (/^-?\d*\.?\d+(e[-+]?\d+)?$/i.test(tok) || /^[A-Z_][A-Z0-9_]*$/i.test(tok)) {
        tokens.push(tok);
      } else rejected++;
    }
    return { tokens, sourceType, rejected };
  },

  format(tokens, format = 'sdj', delimKey = 'space', arity = 2) {
    const joiner = delimKey === 'comma' ? ', ' : delimKey === 'commaCompact' ? ',' : ' ';
    if (format === 'json') {
      const rows = [];
      for (let i = 0; i < tokens.length; i += arity) {
        rows.push(tokens.slice(i, i + arity).map(v => (isNaN(Number(v)) ? v : Number(v))));
      }
      return JSON.stringify(rows, null, 2);
    }
    const lines = [];
    for (let i = 0; i < tokens.length; i += arity) {
      const chunk = tokens.slice(i, i + arity);
      if (format === 'tuples2' || format === 'tuples3') lines.push('(' + chunk.join(joiner) + ')');
      else if (format === 'wally') lines.push(chunk.join(', '));
      else lines.push(chunk.join(joiner));
    }
    return lines.join('\n');
  },

  convert(raw, { unitMode = 'inches', format = 'sdj', delimKey = 'space', arity = 2 } = {}) {
    const { tokens, sourceType, rejected } = this.parse(raw, unitMode);
    return { output: this.format(tokens, format, delimKey, arity), tokens, sourceType, rejected };
  }
};

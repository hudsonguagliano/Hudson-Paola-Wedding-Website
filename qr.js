// Tiny QR code generator: no outside services or libraries.
// Byte mode, error correction level M, versions 1-10 (up to ~200 characters,
// plenty for a registry link). Follows the QR Code spec (ISO/IEC 18004),
// structured after Project Nayuki's public QR Code generator.
//
// Usage: QR.toSvg("https://example.com") returns an <svg> string.

(function () {
  // Error correction level M tables, indexed by version (1-10).
  var ECC_PER_BLOCK = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  var NUM_BLOCKS = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  var MAX_VERSION = 10;
  var FORMAT_BITS_M = 0;

  function getBit(x, i) { return ((x >>> i) & 1) !== 0; }

  function numRawDataModules(ver) {
    var result = (16 * ver + 128) * ver + 64;
    if (ver >= 2) {
      var numAlign = Math.floor(ver / 7) + 2;
      result -= (25 * numAlign - 10) * numAlign - 55;
      if (ver >= 7) result -= 36;
    }
    return result;
  }

  function numDataCodewords(ver) {
    return Math.floor(numRawDataModules(ver) / 8) - ECC_PER_BLOCK[ver] * NUM_BLOCKS[ver];
  }

  // --- Reed-Solomon over GF(256) ---

  function gfMultiply(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      z ^= ((y >>> i) & 1) * x;
    }
    return z & 0xff;
  }

  function rsDivisor(degree) {
    var result = [];
    for (var i = 0; i < degree - 1; i++) result.push(0);
    result.push(1);
    var root = 1;
    for (var i2 = 0; i2 < degree; i2++) {
      for (var j = 0; j < result.length; j++) {
        result[j] = gfMultiply(result[j], root);
        if (j + 1 < result.length) result[j] ^= result[j + 1];
      }
      root = gfMultiply(root, 0x02);
    }
    return result;
  }

  function rsRemainder(data, divisor) {
    var result = divisor.map(function () { return 0; });
    data.forEach(function (b) {
      var factor = b ^ result.shift();
      result.push(0);
      divisor.forEach(function (coef, i) { result[i] ^= gfMultiply(coef, factor); });
    });
    return result;
  }

  // --- Encoding ---

  function utf8Bytes(text) {
    return Array.prototype.slice.call(new TextEncoder().encode(text));
  }

  function encodeData(bytes) {
    var ver;
    for (ver = 1; ver <= MAX_VERSION; ver++) {
      var countBits = ver < 10 ? 8 : 16;
      if (4 + countBits + bytes.length * 8 <= numDataCodewords(ver) * 8) break;
    }
    if (ver > MAX_VERSION) throw new Error("Text too long for QR code");

    var bits = [];
    function append(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    append(0x4, 4);                          // byte mode
    append(bytes.length, ver < 10 ? 8 : 16); // character count
    bytes.forEach(function (b) { append(b, 8); });

    var capacity = numDataCodewords(ver) * 8;
    append(0, Math.min(4, capacity - bits.length)); // terminator
    append(0, (8 - bits.length % 8) % 8);           // pad to a byte
    for (var pad = 0xec; bits.length < capacity; pad ^= 0xec ^ 0x11) append(pad, 8);

    var codewords = [];
    for (var i = 0; i < bits.length; i += 8) {
      var b = 0;
      for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      codewords.push(b);
    }
    return { version: ver, codewords: codewords };
  }

  function addEccAndInterleave(ver, data) {
    var numBlocks = NUM_BLOCKS[ver];
    var blockEccLen = ECC_PER_BLOCK[ver];
    var rawCodewords = Math.floor(numRawDataModules(ver) / 8);
    var numShortBlocks = numBlocks - rawCodewords % numBlocks;
    var shortBlockLen = Math.floor(rawCodewords / numBlocks);
    var divisor = rsDivisor(blockEccLen);

    var blocks = [];
    for (var i = 0, k = 0; i < numBlocks; i++) {
      var dat = data.slice(k, k + shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1));
      k += dat.length;
      var ecc = rsRemainder(dat, divisor);
      if (i < numShortBlocks) dat.push(0);
      blocks.push(dat.concat(ecc));
    }

    var result = [];
    for (var n = 0; n < blocks[0].length; n++) {
      blocks.forEach(function (block, j) {
        if (n !== shortBlockLen - blockEccLen || j >= numShortBlocks) result.push(block[n]);
      });
    }
    return result;
  }

  // --- Drawing the symbol ---

  function makeQr(text) {
    var enc = encodeData(utf8Bytes(text));
    var ver = enc.version;
    var size = ver * 4 + 17;
    var modules = [], isFunction = [];
    for (var r = 0; r < size; r++) {
      modules.push(new Array(size).fill(false));
      isFunction.push(new Array(size).fill(false));
    }

    function setFunction(x, y, dark) { modules[y][x] = dark; isFunction[y][x] = true; }

    function drawFinder(x, y) {
      for (var dy = -4; dy <= 4; dy++) {
        for (var dx = -4; dx <= 4; dx++) {
          var dist = Math.max(Math.abs(dx), Math.abs(dy));
          var xx = x + dx, yy = y + dy;
          if (xx >= 0 && xx < size && yy >= 0 && yy < size) setFunction(xx, yy, dist !== 2 && dist !== 4);
        }
      }
    }

    function drawAlignment(x, y) {
      for (var dy = -2; dy <= 2; dy++)
        for (var dx = -2; dx <= 2; dx++)
          setFunction(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }

    function alignmentPositions() {
      if (ver === 1) return [];
      var numAlign = Math.floor(ver / 7) + 2;
      var step = Math.ceil((size - 13) / (numAlign * 2 - 2)) * 2;
      var result = [6];
      for (var pos = size - 7; result.length < numAlign; pos -= step) result.splice(1, 0, pos);
      return result;
    }

    function drawFormatBits(mask) {
      var data = (FORMAT_BITS_M << 3) | mask;
      var rem = data;
      for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      var bits = ((data << 10) | rem) ^ 0x5412;

      for (var a = 0; a <= 5; a++) setFunction(8, a, getBit(bits, a));
      setFunction(8, 7, getBit(bits, 6));
      setFunction(8, 8, getBit(bits, 7));
      setFunction(7, 8, getBit(bits, 8));
      for (var b = 9; b < 15; b++) setFunction(14 - b, 8, getBit(bits, b));

      for (var c = 0; c < 8; c++) setFunction(size - 1 - c, 8, getBit(bits, c));
      for (var d = 8; d < 15; d++) setFunction(8, size - 15 + d, getBit(bits, d));
      setFunction(8, size - 8, true); // always-dark module
    }

    function drawVersion() {
      if (ver < 7) return;
      var rem = ver;
      for (var i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      var bits = (ver << 12) | rem;
      for (var j = 0; j < 18; j++) {
        var dark = getBit(bits, j);
        var a = size - 11 + (j % 3), b = Math.floor(j / 3);
        setFunction(a, b, dark);
        setFunction(b, a, dark);
      }
    }

    // Function patterns
    for (var t = 0; t < size; t++) {
      setFunction(6, t, t % 2 === 0);
      setFunction(t, 6, t % 2 === 0);
    }
    drawFinder(3, 3);
    drawFinder(size - 4, 3);
    drawFinder(3, size - 4);
    var pos = alignmentPositions();
    for (var i = 0; i < pos.length; i++) {
      for (var j = 0; j < pos.length; j++) {
        var corner = (i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0);
        if (!corner) drawAlignment(pos[i], pos[j]);
      }
    }
    drawFormatBits(0); // reserve the area; real bits drawn after masking
    drawVersion();

    // Data, in the zigzag order
    var data = addEccAndInterleave(ver, enc.codewords);
    var bitIndex = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var k = 0; k < 2; k++) {
          var x = right - k;
          var upward = ((right + 1) & 2) === 0;
          var y = upward ? size - 1 - vert : vert;
          if (!isFunction[y][x] && bitIndex < data.length * 8) {
            modules[y][x] = getBit(data[bitIndex >>> 3], 7 - (bitIndex & 7));
            bitIndex++;
          }
        }
      }
    }

    function applyMask(mask) {
      for (var y = 0; y < size; y++) {
        for (var x = 0; x < size; x++) {
          var invert;
          switch (mask) {
            case 0: invert = (x + y) % 2 === 0; break;
            case 1: invert = y % 2 === 0; break;
            case 2: invert = x % 3 === 0; break;
            case 3: invert = (x + y) % 3 === 0; break;
            case 4: invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
            case 5: invert = (x * y) % 2 + (x * y) % 3 === 0; break;
            case 6: invert = ((x * y) % 2 + (x * y) % 3) % 2 === 0; break;
            default: invert = ((x + y) % 2 + (x * y) % 3) % 2 === 0;
          }
          if (!isFunction[y][x] && invert) modules[y][x] = !modules[y][x];
        }
      }
    }

    // Penalty scoring, to pick the mask that scans most reliably
    function addHistory(runLength, history) {
      if (history[0] === 0) runLength += size;
      history.pop();
      history.unshift(runLength);
    }
    function countFinderLike(history) {
      var n = history[1];
      var core = n > 0 && history[2] === n && history[3] === n * 3 && history[4] === n && history[5] === n;
      return (core && history[0] >= n * 4 && history[6] >= n ? 1 : 0) +
             (core && history[6] >= n * 4 && history[0] >= n ? 1 : 0);
    }
    function terminateAndCount(runColor, runLength, history) {
      if (runColor) { addHistory(runLength, history); runLength = 0; }
      runLength += size;
      addHistory(runLength, history);
      return countFinderLike(history);
    }
    function penalty() {
      var score = 0;
      for (var pass = 0; pass < 2; pass++) {
        for (var a = 0; a < size; a++) {
          var runColor = false, runLen = 0, history = [0, 0, 0, 0, 0, 0, 0];
          for (var b = 0; b < size; b++) {
            var cell = pass === 0 ? modules[a][b] : modules[b][a];
            if (cell === runColor) {
              runLen++;
              if (runLen === 5) score += 3;
              else if (runLen > 5) score++;
            } else {
              addHistory(runLen, history);
              if (!runColor) score += countFinderLike(history) * 40;
              runColor = cell;
              runLen = 1;
            }
          }
          score += terminateAndCount(runColor, runLen, history) * 40;
        }
      }
      var dark = 0;
      for (var y = 0; y < size; y++) {
        for (var x = 0; x < size; x++) {
          if (modules[y][x]) dark++;
          if (y < size - 1 && x < size - 1) {
            var c = modules[y][x];
            if (c === modules[y][x + 1] && c === modules[y + 1][x] && c === modules[y + 1][x + 1]) score += 3;
          }
        }
      }
      var total = size * size;
      score += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
      return score;
    }

    var bestMask = 0, bestScore = Infinity;
    for (var m = 0; m < 8; m++) {
      applyMask(m);
      drawFormatBits(m);
      var s = penalty();
      if (s < bestScore) { bestScore = s; bestMask = m; }
      applyMask(m); // undo (masking is its own inverse)
    }
    applyMask(bestMask);
    drawFormatBits(bestMask);

    return modules;
  }

  function toSvg(text, opts) {
    opts = opts || {};
    var dark = opts.dark || "#000";
    var light = opts.light || "#fff";
    var modules = makeQr(text);
    var border = 4;
    var size = modules.length + border * 2;
    var path = "";
    for (var y = 0; y < modules.length; y++)
      for (var x = 0; x < modules.length; x++)
        if (modules[y][x]) path += "M" + (x + border) + "," + (y + border) + "h1v1h-1z";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + " " + size +
      '" shape-rendering="crispEdges" role="img" aria-label="QR code for our registry">' +
      '<rect width="100%" height="100%" fill="' + light + '"/>' +
      '<path d="' + path + '" fill="' + dark + '"/></svg>';
  }

  window.QR = { toSvg: toSvg, _matrix: makeQr };
})();

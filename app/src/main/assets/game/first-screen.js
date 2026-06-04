var e = {
    alpha: !1,
    antialias: !0,
    depth: !0,
    stencil: !0,
    premultipliedAlpha: !1,
    preserveDrawingBuffer: !1,
    powerPreference: "default",
    failIfMajorPerformanceCaveat: !1
  },
  r = null,
  t = null,
  n = null,
  a = null,
  o = null,
  i = null,
  T = null,
  u = null,
  _ = null,
  E = null,
  l = null,
  R = 0,
  A = [61 / 255, 197 / 255, 222 / 255, 1],
  f = [100 / 255, 111 / 255, 118 / 255, 1],
  c = null,
  d = [0, 0, 0, 1];

function s(e, t) {
  return function(e, t) {
    var n = P(r.VERTEX_SHADER, e),
      a = P(r.FRAGMENT_SHADER, t),
      o = r.createProgram();
    if (r.attachShader(o, n), r.attachShader(o, a), r.linkProgram(o), !r.getProgramParameter(o, r.LINK_STATUS)) {
      var i = r.getProgramInfoLog(o);
      console.log("Failed to link program: " + i), r.deleteProgram(o), o = null
    }
    return r.deleteShader(a), r.deleteShader(n), o
  }(e, t)
}

function P(e, t) {
  var n = r.createShader(e);
  if (r.shaderSource(n, t), r.compileShader(n), !r.getShaderParameter(n, r.COMPILE_STATUS)) {
    var a = r.getShaderInfoLog(n);
    return console.log("Failed to compile shader: " + a), r.deleteShader(n), null
  }
  return n
}

function g(e, r, t, n, a) {
  e.useProgram(r), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, t);
  var o = e.getUniformLocation(r, "u_Sampler");
  e.uniform1i(o, 0);
  var i = e.getUniformLocation(r, "u_flip");
  e.uniform1f(i, 1), e.bindBuffer(e.ARRAY_BUFFER, n);
  var T = e.getAttribLocation(r, "a_Position");
  e.enableVertexAttribArray(T), e.vertexAttribPointer(T, 2, e.FLOAT, !1, 4 * a, 0);
  var u = e.getAttribLocation(r, "a_TexCoord");
  e.enableVertexAttribArray(u), e.vertexAttribPointer(u, 2, e.FLOAT, !1, 4 * a, 2 * a), e.drawArrays(e.TRIANGLE_STRIP, 0, 4)
}

function m() {
  i = requestAnimationFrame((function() {
    r.enable(r.BLEND), r.blendFunc(r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.clearColor(d[0], d[1], d[2], d[3]), r.clear(r.COLOR_BUFFER_BIT), g(r, a, u, E, 4),
      function(e, r, t, n, a, o, i) {
        e.useProgram(r);
        var T = e.getUniformLocation(r, "u_CurrentProgress");
        e.uniform1f(T, a);
        var u = e.getUniformLocation(r, "u_ProgressBarColor");
        e.uniform4fv(u, o);
        var _ = e.getUniformLocation(r, "u_ProgressBackground");
        e.uniform4fv(_, i), e.bindBuffer(e.ARRAY_BUFFER, t);
        var E = e.getAttribLocation(r, "a_Position");
        e.enableVertexAttribArray(E), e.vertexAttribPointer(E, 2, e.FLOAT, !1, 12, 0);
        var l = e.getAttribLocation(r, "a_Progress");
        e.enableVertexAttribArray(l), e.vertexAttribPointer(l, 1, e.FLOAT, !1, 12, 8), e.drawArrays(e.TRIANGLE_STRIP, 0, 4)
      }(r, o, l, 0, R, A, f), m(), c && (c(), c = null)
  }))
}

function v(e) {
  return R = e, new Promise((function(e, r) {
    c = function() {
      e()
    }
  }))
}
module.exports = {
  start: function(n, i, R) {
    var A, f, c, d;
    return e.alpha = "true" === n, e.antialias = "false" !== i, "true" === R && (r = window.canvas.getContext("webgl2", e)), r ? window.WebGL2RenderingContext = !0 : (window.WebGL2RenderingContext = !1, r = window.canvas.getContext("webgl", e)), A = 2 / canvas.width, f = 2 / canvas.height, c = new Float32Array([A, f + .225, 1, 1, A, f + .225, 1, 0, -A, f + .225, 0, 1, -A, f + .225, 0, 0]), _ = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, _), r.bufferData(r.ARRAY_BUFFER, c, r.STATIC_DRAW),
      function() {
        var e = new Float32Array([1, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0]);
        E = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, E), r.bufferData(r.ARRAY_BUFFER, e, r.STATIC_DRAW)
      }(),
      function() {
        var e = (window.devicePixelRatio >= 2 ? 6 : 3) / canvas.height * 1.35,
          t = new Float32Array([.5, -.8 - e, 1, .5, -.8 + e, 1, -.5, -.8 - e, 0, -.5, -.8 + e, 0]);
        l = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, l), r.bufferData(r.ARRAY_BUFFER, t, r.STATIC_DRAW)
      }(), T = r.createTexture(), r.activeTexture(r.TEXTURE0), r.bindTexture(r.TEXTURE_2D, T), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, 2, 2, 0, r.RGBA, r.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255])), u = r.createTexture(), r.activeTexture(r.TEXTURE0), r.bindTexture(r.TEXTURE_2D, u), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, 2, 2, 0, r.RGBA, r.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255])), a = s("\nattribute vec4 a_Position;\nattribute vec2 a_TexCoord;\nvarying vec2 v_TexCoord;\nvoid main() {\n    gl_Position = a_Position;  \n    v_TexCoord = a_TexCoord;\n}", "\nprecision mediump float;\nuniform sampler2D u_Sampler;\nuniform float u_flip;\nvarying vec2 v_TexCoord;\nvoid main() {\n    vec2 texCoord = v_TexCoord;\n    if(u_flip > 0.5) {\n        texCoord.y = 1.0 - texCoord.y;\n    }\n    gl_FragColor = texture2D(u_Sampler, texCoord);\n}"), o = s("\nprecision mediump float;\nattribute vec4 a_Position;\nattribute float a_Progress;\nvarying float v_Progress;\nvoid main() {\n    gl_Position = a_Position;  \n    v_Progress = a_Progress;\n}", "\nprecision mediump float;\nuniform float u_CurrentProgress;\nvarying float v_Progress;\nuniform vec4 u_ProgressBarColor;\nuniform vec4 u_ProgressBackground;\nvoid main() {\n    gl_FragColor = v_Progress <= u_CurrentProgress ? u_ProgressBarColor : u_ProgressBackground;\n}"), m(), Promise.all([!1, (d = "background.jpg", new Promise((function(e, r) {
        (t = new Image).premultiplyAlpha = !1, t.onload = function() {
          e(t)
        }, t.onerror = function(e) {
          r(e)
        }, t.src = d.replace("#", "%23")
      }))).then((function() {
        ! function() {
          var e = 1,
            n = 1;
          e = canvas.width, n = canvas.width / t.width * t.height, e /= canvas.width, n /= canvas.height;
          var a = new Float32Array([e, n, 1, 1, e, -n, 1, 0, -e, n, 0, 1, -e, -n, 0, 0]);
          r.bindBuffer(r.ARRAY_BUFFER, E), r.bufferData(r.ARRAY_BUFFER, a, r.STATIC_DRAW)
        }(), r.activeTexture(r.TEXTURE0), r.bindTexture(r.TEXTURE_2D, u), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, t)
      }))]).then((function() {
        return v(0)
      }))
  },
  end: function() {
    return v(1).then((function() {
      cancelAnimationFrame(i), r.useProgram(null), r.bindTexture(r.TEXTURE_2D, null), r.bindBuffer(r.ARRAY_BUFFER, null), r.deleteTexture(u), r.deleteBuffer(_), r.deleteBuffer(E), r.deleteBuffer(l), r.deleteProgram(n), r.deleteProgram(a), r.deleteProgram(o)
    }))
  },
  setProgress: v
};
var e, t;
System.register("chunks:///_virtual/builtin-pipeline-settings.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./builtin-pipeline-types.ts"], (function(e) {
  var t, a, i, n, r, o, s, l, d, h, p, c, u, g, m, f, S;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, a = e.inheritsLoose, i = e.initializerDefineProperty, n = e.assertThisInitialized, r = e.createClass
    }, function(e) {
      o = e.cclegacy, s = e._decorator, l = e.Camera, d = e.CCBoolean, h = e.CCInteger, p = e.CCFloat, c = e.Material, u = e.Texture2D, g = e.rendering, m = e.Component
    }, function(e) {
      f = e.fillRequiredPipelineSettings, S = e.makePipelineSettings
    }],
    execute: function() {
      var b, _, P, w, M, R, y, v, E, C, T, A, x, D, L, F, O, N, B, G, Q, H, z, I, k, W, U, V;
      o._RF.push({}, "de1c2EHcMhAIYRZY5nyTQHG", "builtin-pipeline-settings", void 0);
      var j = s.ccclass,
        X = s.disallowMultiple,
        q = s.executeInEditMode,
        Y = s.menu,
        K = s.property,
        Z = s.requireComponent;
      s.type, e("BuiltinPipelineSettings", (b = j("BuiltinPipelineSettings"), _ = Y("Rendering/BuiltinPipelineSettings"), P = Z(l), w = K(d), M = K({
        displayName: "Editor Preview (Experimental)",
        type: d
      }), R = K({
        group: {
          id: "MSAA",
          name: "Multisample Anti-Aliasing"
        },
        type: d
      }), y = K({
        group: {
          id: "MSAA",
          name: "Multisample Anti-Aliasing",
          style: "section"
        },
        type: h,
        range: [2, 4, 2]
      }), v = K({
        group: {
          id: "ShadingScale",
          name: "ShadingScale",
          style: "section"
        },
        type: d
      }), E = K({
        tooltip: "i18n:postprocess.shadingScale",
        group: {
          id: "ShadingScale",
          name: "ShadingScale"
        },
        type: p,
        range: [.01, 4, .01],
        slide: !0
      }), C = K({
        group: {
          id: "Bloom",
          name: "Bloom (PostProcessing)",
          style: "section"
        },
        type: d
      }), T = K({
        group: {
          id: "Bloom",
          name: "Bloom (PostProcessing)",
          style: "section"
        },
        type: c
      }), A = K({
        tooltip: "i18n:bloom.enableAlphaMask",
        group: {
          id: "Bloom",
          name: "Bloom (PostProcessing)",
          style: "section"
        },
        type: d
      }), x = K({
        tooltip: "i18n:bloom.iterations",
        group: {
          id: "Bloom",
          name: "Bloom (PostProcessing)",
          style: "section"
        },
        type: h,
        range: [1, 6, 1],
        slide: !0
      }), D = K({
        tooltip: "i18n:bloom.threshold",
        group: {
          id: "Bloom",
          name: "Bloom (PostProcessing)",
          style: "section"
        },
        type: p,
        min: 0
      }), L = K({
        group: {
          id: "Color Grading",
          name: "ColorGrading (LDR) (PostProcessing)",
          style: "section"
        },
        type: d
      }), F = K({
        group: {
          id: "Color Grading",
          name: "ColorGrading (LDR) (PostProcessing)",
          style: "section"
        },
        type: c
      }), O = K({
        tooltip: "i18n:color_grading.contribute",
        group: {
          id: "Color Grading",
          name: "ColorGrading (LDR) (PostProcessing)",
          style: "section"
        },
        type: p,
        range: [0, 1, .01],
        slide: !0
      }), N = K({
        tooltip: "i18n:color_grading.originalMap",
        group: {
          id: "Color Grading",
          name: "ColorGrading (LDR) (PostProcessing)",
          style: "section"
        },
        type: u
      }), B = K({
        group: {
          id: "FXAA",
          name: "Fast Approximate Anti-Aliasing (PostProcessing)",
          style: "section"
        },
        type: d
      }), G = K({
        group: {
          id: "FXAA",
          name: "Fast Approximate Anti-Aliasing (PostProcessing)",
          style: "section"
        },
        type: c
      }), Q = K({
        group: {
          id: "FSR",
          name: "FidelityFX Super Resolution",
          style: "section"
        },
        type: d
      }), H = K({
        group: {
          id: "FSR",
          name: "FidelityFX Super Resolution",
          style: "section"
        },
        type: c
      }), z = K({
        group: {
          id: "FSR",
          name: "FidelityFX Super Resolution",
          style: "section"
        },
        type: p,
        range: [0, 1, .01],
        slide: !0
      }), I = K({
        group: {
          id: "ToneMapping",
          name: "ToneMapping",
          style: "section"
        },
        type: c
      }), b(k = _(k = P(k = X(k = q((U = t((W = function(e) {
        function t() {
          for (var t, a = arguments.length, r = new Array(a), o = 0; o < a; o++) r[o] = arguments[o];
          return t = e.call.apply(e, [this].concat(r)) || this, i(t, "_settings", U, n(t)), i(t, "_editorPreview", V, n(t)), t
        }
        a(t, e);
        var o = t.prototype;
        return o.getPipelineSettings = function() {
          return this._settings
        }, o.onEnable = function() {
          f(this._settings), this.getComponent(l).camera.pipelineSettings = this._settings
        }, o.onDisable = function() {
          this.getComponent(l).camera.pipelineSettings = null
        }, o._tryEnableEditorPreview = function() {
          void 0 !== g && (this._editorPreview ? g.setEditorPipelineSettings(this._settings) : this._disableEditorPreview())
        }, o._disableEditorPreview = function() {
          void 0 !== g && g.getEditorPipelineSettings() === this._settings && g.setEditorPipelineSettings(null)
        }, r(t, [{
          key: "editorPreview",
          get: function() {
            return this._editorPreview
          },
          set: function(e) {
            this._editorPreview = e
          }
        }, {
          key: "MsaaEnable",
          get: function() {
            return this._settings.msaa.enabled
          },
          set: function(e) {
            this._settings.msaa.enabled = e
          }
        }, {
          key: "msaaSampleCount",
          get: function() {
            return this._settings.msaa.sampleCount
          },
          set: function(e) {
            e = Math.pow(2, Math.ceil(Math.log2(Math.max(e, 2)))), e = Math.min(e, 4), this._settings.msaa.sampleCount = e
          }
        }, {
          key: "shadingScaleEnable",
          get: function() {
            return this._settings.enableShadingScale
          },
          set: function(e) {
            this._settings.enableShadingScale = e
          }
        }, {
          key: "shadingScale",
          get: function() {
            return this._settings.shadingScale
          },
          set: function(e) {
            this._settings.shadingScale = e
          }
        }, {
          key: "bloomEnable",
          get: function() {
            return this._settings.bloom.enabled
          },
          set: function(e) {
            this._settings.bloom.enabled = e
          }
        }, {
          key: "bloomMaterial",
          get: function() {
            return this._settings.bloom.material
          },
          set: function(e) {
            this._settings.bloom.material !== e && (this._settings.bloom.material = e)
          }
        }, {
          key: "bloomEnableAlphaMask",
          get: function() {
            return this._settings.bloom.enableAlphaMask
          },
          set: function(e) {
            this._settings.bloom.enableAlphaMask = e
          }
        }, {
          key: "bloomIterations",
          get: function() {
            return this._settings.bloom.iterations
          },
          set: function(e) {
            this._settings.bloom.iterations = e
          }
        }, {
          key: "bloomThreshold",
          get: function() {
            return this._settings.bloom.threshold
          },
          set: function(e) {
            this._settings.bloom.threshold = e
          }
        }, {
          key: "bloomIntensity",
          get: function() {
            return this._settings.bloom.intensity
          },
          set: function(e) {
            this._settings.bloom.intensity = e
          }
        }, {
          key: "colorGradingEnable",
          get: function() {
            return this._settings.colorGrading.enabled
          },
          set: function(e) {
            this._settings.colorGrading.enabled = e
          }
        }, {
          key: "colorGradingMaterial",
          get: function() {
            return this._settings.colorGrading.material
          },
          set: function(e) {
            this._settings.colorGrading.material !== e && (this._settings.colorGrading.material = e)
          }
        }, {
          key: "colorGradingContribute",
          get: function() {
            return this._settings.colorGrading.contribute
          },
          set: function(e) {
            this._settings.colorGrading.contribute = e
          }
        }, {
          key: "colorGradingMap",
          get: function() {
            return this._settings.colorGrading.colorGradingMap
          },
          set: function(e) {
            this._settings.colorGrading.colorGradingMap = e
          }
        }, {
          key: "fxaaEnable",
          get: function() {
            return this._settings.fxaa.enabled
          },
          set: function(e) {
            this._settings.fxaa.enabled = e
          }
        }, {
          key: "fxaaMaterial",
          get: function() {
            return this._settings.fxaa.material
          },
          set: function(e) {
            this._settings.fxaa.material !== e && (this._settings.fxaa.material = e)
          }
        }, {
          key: "fsrEnable",
          get: function() {
            return this._settings.fsr.enabled
          },
          set: function(e) {
            this._settings.fsr.enabled = e
          }
        }, {
          key: "fsrMaterial",
          get: function() {
            return this._settings.fsr.material
          },
          set: function(e) {
            this._settings.fsr.material !== e && (this._settings.fsr.material = e)
          }
        }, {
          key: "fsrSharpness",
          get: function() {
            return this._settings.fsr.sharpness
          },
          set: function(e) {
            this._settings.fsr.sharpness = e
          }
        }, {
          key: "toneMappingMaterial",
          get: function() {
            return this._settings.toneMapping.material
          },
          set: function(e) {
            this._settings.toneMapping.material !== e && (this._settings.toneMapping.material = e)
          }
        }]), t
      }(m)).prototype, "_settings", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return S()
        }
      }), V = t(W.prototype, "_editorPreview", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), t(W.prototype, "editorPreview", [M], Object.getOwnPropertyDescriptor(W.prototype, "editorPreview"), W.prototype), t(W.prototype, "MsaaEnable", [R], Object.getOwnPropertyDescriptor(W.prototype, "MsaaEnable"), W.prototype), t(W.prototype, "msaaSampleCount", [y], Object.getOwnPropertyDescriptor(W.prototype, "msaaSampleCount"), W.prototype), t(W.prototype, "shadingScaleEnable", [v], Object.getOwnPropertyDescriptor(W.prototype, "shadingScaleEnable"), W.prototype), t(W.prototype, "shadingScale", [E], Object.getOwnPropertyDescriptor(W.prototype, "shadingScale"), W.prototype), t(W.prototype, "bloomEnable", [C], Object.getOwnPropertyDescriptor(W.prototype, "bloomEnable"), W.prototype), t(W.prototype, "bloomMaterial", [T], Object.getOwnPropertyDescriptor(W.prototype, "bloomMaterial"), W.prototype), t(W.prototype, "bloomEnableAlphaMask", [A], Object.getOwnPropertyDescriptor(W.prototype, "bloomEnableAlphaMask"), W.prototype), t(W.prototype, "bloomIterations", [x], Object.getOwnPropertyDescriptor(W.prototype, "bloomIterations"), W.prototype), t(W.prototype, "bloomThreshold", [D], Object.getOwnPropertyDescriptor(W.prototype, "bloomThreshold"), W.prototype), t(W.prototype, "colorGradingEnable", [L], Object.getOwnPropertyDescriptor(W.prototype, "colorGradingEnable"), W.prototype), t(W.prototype, "colorGradingMaterial", [F], Object.getOwnPropertyDescriptor(W.prototype, "colorGradingMaterial"), W.prototype), t(W.prototype, "colorGradingContribute", [O], Object.getOwnPropertyDescriptor(W.prototype, "colorGradingContribute"), W.prototype), t(W.prototype, "colorGradingMap", [N], Object.getOwnPropertyDescriptor(W.prototype, "colorGradingMap"), W.prototype), t(W.prototype, "fxaaEnable", [B], Object.getOwnPropertyDescriptor(W.prototype, "fxaaEnable"), W.prototype), t(W.prototype, "fxaaMaterial", [G], Object.getOwnPropertyDescriptor(W.prototype, "fxaaMaterial"), W.prototype), t(W.prototype, "fsrEnable", [Q], Object.getOwnPropertyDescriptor(W.prototype, "fsrEnable"), W.prototype), t(W.prototype, "fsrMaterial", [H], Object.getOwnPropertyDescriptor(W.prototype, "fsrMaterial"), W.prototype), t(W.prototype, "fsrSharpness", [z], Object.getOwnPropertyDescriptor(W.prototype, "fsrSharpness"), W.prototype), t(W.prototype, "toneMappingMaterial", [I], Object.getOwnPropertyDescriptor(W.prototype, "toneMappingMaterial"), W.prototype), k = W)) || k) || k) || k) || k) || k)), o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/builtin-pipeline-types.ts", ["cc"], (function(e) {
  var t, a;
  return {
    setters: [function(e) {
      t = e.cclegacy, a = e.gfx
    }],
    execute: function() {
      e({
        fillRequiredBloom: o,
        fillRequiredColorGrading: s,
        fillRequiredFSR: l,
        fillRequiredFXAA: d,
        fillRequiredHBAO: function(e) {
          void 0 === e.enabled && (e.enabled = !1), void 0 === e.radiusScale && (e.radiusScale = 1), void 0 === e.angleBiasDegree && (e.angleBiasDegree = 10), void 0 === e.blurSharpness && (e.blurSharpness = 3), void 0 === e.aoSaturation && (e.aoSaturation = 1), void 0 === e.needBlur && (e.needBlur = !1)
        },
        fillRequiredMSAA: r,
        fillRequiredPipelineSettings: function(e) {
          e.msaa ? r(e.msaa) : e.msaa = n(), void 0 === e.enableShadingScale && (e.enableShadingScale = !1), void 0 === e.shadingScale && (e.shadingScale = .5), e.bloom ? o(e.bloom) : e.bloom = {
            enabled: !1,
            material: null,
            enableAlphaMask: !1,
            iterations: 3,
            threshold: .8,
            intensity: 2.3
          }, e.toneMapping ? h(e.toneMapping) : e.toneMapping = {
            material: null
          }, e.colorGrading ? s(e.colorGrading) : e.colorGrading = {
            enabled: !1,
            material: null,
            contribute: 1,
            colorGradingMap: null
          }, e.fsr ? l(e.fsr) : e.fsr = {
            enabled: !1,
            material: null,
            sharpness: .8
          }, e.fxaa ? d(e.fxaa) : e.fxaa = {
            enabled: !1,
            material: null
          }
        },
        fillRequiredToneMapping: h,
        makeBloom: function() {
          return {
            enabled: !1,
            material: null,
            enableAlphaMask: !1,
            iterations: 3,
            threshold: .8,
            intensity: 2.3
          }
        },
        makeColorGrading: function() {
          return {
            enabled: !1,
            material: null,
            contribute: 1,
            colorGradingMap: null
          }
        },
        makeFSR: function() {
          return {
            enabled: !1,
            material: null,
            sharpness: .8
          }
        },
        makeFXAA: function() {
          return {
            enabled: !1,
            material: null
          }
        },
        makeHBAO: function() {
          return {
            enabled: !1,
            radiusScale: 1,
            angleBiasDegree: 10,
            blurSharpness: 3,
            aoSaturation: 1,
            needBlur: !1
          }
        },
        makeMSAA: n,
        makePipelineSettings: function() {
          return {
            msaa: n(),
            enableShadingScale: !1,
            shadingScale: .5,
            bloom: {
              enabled: !1,
              material: null,
              enableAlphaMask: !1,
              iterations: 3,
              threshold: .8,
              intensity: 2.3
            },
            toneMapping: {
              material: null
            },
            colorGrading: {
              enabled: !1,
              material: null,
              contribute: 1,
              colorGradingMap: null
            },
            fsr: {
              enabled: !1,
              material: null,
              sharpness: .8
            },
            fxaa: {
              enabled: !1,
              material: null
            }
          }
        },
        makeToneMapping: function() {
          return {
            material: null
          }
        }
      }), t._RF.push({}, "cbf30kCUX9A3K+QpVC6wnzx", "builtin-pipeline-types", void 0);
      var i = a.SampleCount;

      function n() {
        return {
          enabled: !1,
          sampleCount: i.X4
        }
      }

      function r(e) {
        void 0 === e.enabled && (e.enabled = !1), void 0 === e.sampleCount && (e.sampleCount = i.X4)
      }

      function o(e) {
        void 0 === e.enabled && (e.enabled = !1), void 0 === e.material && (e.material = null), void 0 === e.enableAlphaMask && (e.enableAlphaMask = !1), void 0 === e.iterations && (e.iterations = 3), void 0 === e.threshold && (e.threshold = .8), void 0 === e.intensity && (e.intensity = 2.3)
      }

      function s(e) {
        void 0 === e.enabled && (e.enabled = !1), void 0 === e.material && (e.material = null), void 0 === e.contribute && (e.contribute = 1), void 0 === e.colorGradingMap && (e.colorGradingMap = null)
      }

      function l(e) {
        void 0 === e.enabled && (e.enabled = !1), void 0 === e.material && (e.material = null), void 0 === e.sharpness && (e.sharpness = .8)
      }

      function d(e) {
        void 0 === e.enabled && (e.enabled = !1), void 0 === e.material && (e.material = null)
      }

      function h(e) {
        void 0 === e.material && (e.material = null)
      }
      t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/builtin-pipeline.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./env", "./builtin-pipeline-types.ts"], (function(e) {
  var t, a, i, n, r, o, s, l, d, h, p, c, u, g, m, f, S, b;
  return {
    setters: [function(e) {
      t = e.createForOfIteratorHelperLoose
    }, function(e) {
      a = e.cclegacy, i = e.geometry, n = e.gfx, r = e.renderer, o = e.Vec2, s = e.Vec4, l = e.rendering, d = e.assert, h = e.clamp, p = e.Vec3, c = e.Material, u = e.Layers, g = e.PipelineEventType, m = e.sys, f = e.pipeline
    }, function(e) {
      S = e.DEBUG
    }, function(e) {
      b = e.makePipelineSettings
    }],
    execute: function() {
      e("getPingPongRenderTarget", k), a._RF.push({}, "ff9b0GZzgRM/obMbHGfCNbk", "builtin-pipeline", void 0);
      var _ = i.AABB,
        P = i.Sphere,
        w = i.intersect,
        M = n.ClearFlagBit,
        R = n.Color,
        y = n.Format,
        v = n.FormatFeatureBit,
        E = n.LoadOp,
        C = n.StoreOp,
        T = n.TextureType,
        A = n.Viewport,
        x = r.scene,
        D = x.CameraUsage,
        L = x.CSMLevel,
        F = x.LightType;

      function O(e) {
        return !!(e.clearFlag & (M.COLOR | M.STENCIL << 1))
      }

      function N(e, t, a, i, n, r) {
        e.shadowFixedArea || e.csmLevel === L.LEVEL_1 ? (n.left = 0, n.top = 0, n.width = Math.trunc(t), n.height = Math.trunc(a)) : (n.left = Math.trunc(i % 2 * .5 * t), n.top = r > 0 ? Math.trunc(.5 * (1 - Math.floor(i / 2)) * a) : Math.trunc(.5 * Math.floor(i / 2) * a), n.width = Math.trunc(.5 * t), n.height = Math.trunc(.5 * a)), n.left = Math.max(0, n.left), n.top = Math.max(0, n.top), n.width = Math.max(1, n.width), n.height = Math.max(1, n.height)
      }
      var B = e("PipelineConfigs", (function() {
        this.isWeb = !1, this.isWebGL1 = !1, this.isWebGPU = !1, this.isMobile = !1, this.isHDR = !1, this.useFloatOutput = !1, this.toneMappingType = 0, this.shadowEnabled = !1, this.shadowMapFormat = y.R32F, this.shadowMapSize = new o(1, 1), this.usePlanarShadow = !1, this.screenSpaceSignY = 1, this.supportDepthSample = !1, this.mobileMaxSpotLightShadowMaps = 1, this.platform = new s(0, 0, 0, 0)
      }));

      function G(e, t) {
        var a = v.SAMPLED_TEXTURE | v.LINEAR_FILTER,
          i = e.device;
        t.isWeb = !m.isNative, t.isWebGL1 = i.gfxAPI === n.API.WEBGL, t.isWebGPU = i.gfxAPI === n.API.WEBGPU, t.isMobile = m.isMobile, t.isHDR = e.pipelineSceneData.isHDR, t.useFloatOutput = e.getMacroBool("CC_USE_FLOAT_OUTPUT"), t.toneMappingType = e.pipelineSceneData.postSettings.toneMappingType;
        var o = e.pipelineSceneData.shadows;
        t.shadowEnabled = o.enabled, t.shadowMapFormat = f.supportsR32FloatTexture(e.device) ? y.R32F : y.RGBA8, t.shadowMapSize.set(o.size), t.usePlanarShadow = o.enabled && o.type === r.scene.ShadowType.Planar, t.screenSpaceSignY = e.device.capabilities.screenSpaceSignY, t.supportDepthSample = (e.device.getFormatFeatures(y.DEPTH_STENCIL) & a) === a;
        var s = i.capabilities.screenSpaceSignY;
        t.platform.x = t.isMobile ? 1 : 0, t.platform.w = .5 * s + .5 << 1 | .5 * i.capabilities.clipSpaceSignY + .5
      }
      var Q = b(),
        H = e("CameraConfigs", (function() {
          this.settings = Q, this.isMainGameWindow = !1, this.renderWindowId = 0, this.colorName = "", this.depthStencilName = "", this.enableFullPipeline = !1, this.enableProfiler = !1, this.remainingPasses = 0, this.enableShadingScale = !1, this.shadingScale = 1, this.nativeWidth = 1, this.nativeHeight = 1, this.width = 1, this.height = 1, this.enableHDR = !1, this.radianceFormat = n.Format.RGBA8, this.copyAndTonemapMaterial = null, this.enableStoreSceneDepth = !1
        })),
        z = new R(0, 0, 0, 0);

      function I(e, t, a, i) {
        d(!!a.copyAndTonemapMaterial);
        var n = e.addRenderPass(a.nativeWidth, a.nativeHeight, "cc-tone-mapping");
        return n.addRenderTarget(a.colorName, E.CLEAR, C.STORE, z), n.addTexture(i, "inputTexture"), n.setVec4("g_platform", t.platform), n.addQueue(l.QueueHint.OPAQUE).addFullscreenQuad(a.copyAndTonemapMaterial, 1), n
      }

      function k(e, t, a) {
        return e.startsWith(t) ? "" + t + (1 - Number(e.charAt(t.length))) + "_" + a : t + "0_" + a
      }
      var W = function() {
          function e() {
            this.lights = [], this.shadowEnabledSpotLights = [], this._sphere = P.create(0, 0, 0, 1), this._boundingBox = new _, this._rangedDirLightBoundingBox = new _(0, 0, 0, .5, .5, .5)
          }
          var a = e.prototype;
          return a.cullLights = function(e, a, i) {
            this.lights.length = 0, this.shadowEnabledSpotLights.length = 0;
            for (var n, r = t(e.spotLights); !(n = r()).done;) {
              var o = n.value;
              o.baked || (P.set(this._sphere, o.position.x, o.position.y, o.position.z, o.range), w.sphereFrustum(this._sphere, a) && (o.shadowEnabled ? this.shadowEnabledSpotLights.push(o) : this.lights.push(o)))
            }
            for (var s, l = t(e.sphereLights); !(s = l()).done;) {
              var d = s.value;
              d.baked || (P.set(this._sphere, d.position.x, d.position.y, d.position.z, d.range), w.sphereFrustum(this._sphere, a) && this.lights.push(d))
            }
            for (var h, c = t(e.pointLights); !(h = c()).done;) {
              var u = h.value;
              u.baked || (P.set(this._sphere, u.position.x, u.position.y, u.position.z, u.range), w.sphereFrustum(this._sphere, a) && this.lights.push(u))
            }
            for (var g, m = t(e.rangedDirLights); !(g = m()).done;) {
              var f = g.value;
              _.transform(this._boundingBox, this._rangedDirLightBoundingBox, f.node.getWorldMatrix()), w.aabbFrustum(this._boundingBox, a) && this.lights.push(f)
            }
            i && this.shadowEnabledSpotLights.sort((function(e, t) {
              return p.squaredDistance(i, e.position) - p.squaredDistance(i, t.position)
            }))
          }, a._addLightQueues = function(e, a) {
            for (var i, n = t(this.lights); !(i = n()).done;) {
              var r = i.value,
                o = a.addQueue(l.QueueHint.BLEND, "forward-add");
              switch (r.type) {
                case F.SPHERE:
                  o.name = "sphere-light";
                  break;
                case F.SPOT:
                  o.name = "spot-light";
                  break;
                case F.POINT:
                  o.name = "point-light";
                  break;
                case F.RANGED_DIRECTIONAL:
                  o.name = "ranged-directional-light";
                  break;
                default:
                  o.name = "unknown-light"
              }
              o.addScene(e, l.SceneFlags.BLEND, r)
            }
          }, a.addSpotlightShadowPasses = function(e, a, i) {
            for (var n, r = 0, o = t(this.shadowEnabledSpotLights); !(n = o()).done;) {
              var s = n.value,
                d = e.pipelineSceneData.shadows.size,
                h = e.addRenderPass(d.x, d.y, "default");
              if (h.name = "SpotLightShadowPass" + r, h.addRenderTarget("SpotShadowMap" + r, E.CLEAR, C.STORE, new R(1, 1, 1, 1)), h.addDepthStencil("SpotShadowDepth" + r, E.CLEAR, C.DISCARD), h.addQueue(l.QueueHint.NONE, "shadow-caster").addScene(a, l.SceneFlags.OPAQUE | l.SceneFlags.MASK | l.SceneFlags.SHADOW_CASTER).useLightFrustum(s), ++r >= i) break
            }
          }, a.addLightQueues = function(e, a, i) {
            this._addLightQueues(a, e);
            for (var n, r = 0, o = t(this.shadowEnabledSpotLights); !(n = o()).done;) {
              var s = n.value;
              if (e.addTexture("SpotShadowMap" + r, "cc_spotShadowMap"), e.addQueue(l.QueueHint.BLEND, "forward-add").addScene(a, l.SceneFlags.BLEND, s), ++r >= i) break
            }
          }, a.addLightPasses = function(e, a, i, n, r, o, s, d, h, p) {
            this._addLightQueues(s, p);
            for (var c, u = 0, g = h.pipelineSceneData.shadows.size, m = t(this.shadowEnabledSpotLights); !(c = m()).done;) {
              var f = c.value,
                S = h.addRenderPass(g.x, g.y, "default");
              S.name = "SpotlightShadowPass", S.addRenderTarget("ShadowMap" + n, E.CLEAR, C.STORE, new R(1, 1, 1, 1)), S.addDepthStencil("ShadowDepth" + n, E.CLEAR, C.DISCARD), S.addQueue(l.QueueHint.NONE, "shadow-caster").addScene(s, l.SceneFlags.OPAQUE | l.SceneFlags.MASK | l.SceneFlags.SHADOW_CASTER).useLightFrustum(f);
              var b = ++u === this.shadowEnabledSpotLights.length ? i : C.STORE;
              (p = h.addRenderPass(r, o, "default")).name = "SpotlightWithShadowMap", p.setViewport(d), p.addRenderTarget(e, E.LOAD), p.addDepthStencil(a, E.LOAD, b), p.addTexture("ShadowMap" + n, "cc_spotShadowMap"), p.addQueue(l.QueueHint.BLEND, "forward-add").addScene(s, l.SceneFlags.BLEND, f)
            }
            return p
          }, a.isMultipleLightPassesNeeded = function() {
            return this.shadowEnabledSpotLights.length > 0
          }, e
        }(),
        U = e("BuiltinForwardPassBuilder", function() {
          function e() {
            this.forwardLighting = new W, this._viewport = new A, this._clearColor = new R(0, 0, 0, 1), this._reflectionProbeClearColor = new p(0, 0, 0)
          }
          var i = e.prototype;
          return i.getConfigOrder = function() {
            return e.ConfigOrder
          }, i.getRenderOrder = function() {
            return e.RenderOrder
          }, i.configCamera = function(e, t, a) {
            a.enableMainLightShadowMap = t.shadowEnabled && !t.usePlanarShadow && !!e.scene && !!e.scene.mainLight && e.scene.mainLight.shadowEnabled, a.enableMainLightPlanarShadowMap = t.shadowEnabled && t.usePlanarShadow && !!e.scene && !!e.scene.mainLight && e.scene.mainLight.shadowEnabled, a.enablePlanarReflectionProbe = a.isMainGameWindow || e.cameraUsage === D.SCENE_VIEW || e.cameraUsage === D.GAME_VIEW, a.enableMSAA = a.settings.msaa.enabled && !a.enableStoreSceneDepth && !t.isWeb && !t.isWebGL1, a.enableSingleForwardPass = t.isMobile || a.enableMSAA, ++a.remainingPasses
          }, i.windowResize = function(e, t, a, i, n, r, o) {
            var s = l.ResourceFlags,
              d = l.ResourceResidency,
              h = i.renderWindowId,
              p = a.settings,
              c = a.enableShadingScale ? Math.max(Math.floor(r * a.shadingScale), 1) : r,
              u = a.enableShadingScale ? Math.max(Math.floor(o * a.shadingScale), 1) : o;
            if (a.enableMSAA && (a.enableHDR ? e.addTexture("MsaaRadiance" + h, T.TEX2D, a.radianceFormat, c, u, 1, 1, 1, p.msaa.sampleCount, s.COLOR_ATTACHMENT, d.MEMORYLESS) : e.addTexture("MsaaRadiance" + h, T.TEX2D, y.RGBA8, c, u, 1, 1, 1, p.msaa.sampleCount, s.COLOR_ATTACHMENT, d.MEMORYLESS), e.addTexture("MsaaDepthStencil" + h, T.TEX2D, y.DEPTH_STENCIL, c, u, 1, 1, 1, p.msaa.sampleCount, s.DEPTH_STENCIL_ATTACHMENT, d.MEMORYLESS)), e.addRenderTarget("ShadowMap" + h, t.shadowMapFormat, t.shadowMapSize.x, t.shadowMapSize.y), e.addDepthStencil("ShadowDepth" + h, y.DEPTH_STENCIL, t.shadowMapSize.x, t.shadowMapSize.y), a.enableSingleForwardPass)
              for (var g = t.mobileMaxSpotLightShadowMaps, m = 0; m !== g; ++m) e.addRenderTarget("SpotShadowMap" + m, t.shadowMapFormat, t.shadowMapSize.x, t.shadowMapSize.y), e.addDepthStencil("SpotShadowDepth" + m, y.DEPTH_STENCIL, t.shadowMapSize.x, t.shadowMapSize.y)
          }, i.setup = function(e, t, a, i, n) {
            var r = i.window.renderWindowId,
              o = i.scene,
              s = o.mainLight;
            --a.remainingPasses, d(a.remainingPasses >= 0), this.forwardLighting.cullLights(o, i.frustum), a.enableMainLightShadowMap && (d(!!s), this._addCascadedShadowMapPass(e, t, r, s, i)), a.enableSingleForwardPass && this.forwardLighting.addSpotlightShadowPasses(e, i, t.mobileMaxSpotLightShadowMaps), this._tryAddReflectionProbePasses(e, a, r, s, i.scene), a.remainingPasses > 0 || a.enableShadingScale ? (n.colorName = a.enableShadingScale ? "ScaledRadiance0_" + r : "Radiance0_" + r, n.depthStencilName = a.enableShadingScale ? "ScaledSceneDepth_" + r : "SceneDepth_" + r) : (n.colorName = a.colorName, n.depthStencilName = a.depthStencilName);
            var l = this._addForwardRadiancePasses(e, t, a, r, i, a.width, a.height, s, n.colorName, n.depthStencilName, !a.enableMSAA, a.enableStoreSceneDepth ? C.STORE : C.DISCARD);
            return a.enableStoreSceneDepth || (n.depthStencilName = ""), 0 === a.remainingPasses && a.enableShadingScale ? I(e, t, a, n.colorName) : l
          }, i._addCascadedShadowMapPass = function(e, t, a, i, n) {
            var r = l.QueueHint,
              o = l.SceneFlags,
              s = e.pipelineSceneData.shadows.size,
              d = s.x,
              h = s.y,
              p = this._viewport;
            p.left = p.top = 0, p.width = d, p.height = h;
            var c = e.addRenderPass(d, h, "default");
            c.name = "CascadedShadowMap", c.addRenderTarget("ShadowMap" + a, E.CLEAR, C.STORE, new R(1, 1, 1, 1)), c.addDepthStencil("ShadowDepth" + a, E.CLEAR, C.DISCARD);
            for (var u = e.pipelineSceneData.csmSupported ? i.csmLevel : 1, g = 0; g !== u; ++g) {
              N(i, d, h, g, this._viewport, t.screenSpaceSignY);
              var m = c.addQueue(r.NONE, "shadow-caster");
              t.isWebGPU || m.setViewport(this._viewport), m.addScene(n, o.OPAQUE | o.MASK | o.SHADOW_CASTER).useLightFrustum(i, g)
            }
          }, i._tryAddReflectionProbePasses = function(e, i, o, s, d) {
            var h = a.internal.reflectionProbeManager;
            if (h)
              for (var p, c = l.ResourceResidency, u = h.getProbes(), g = 0, m = t(u); !(p = m()).done;) {
                var f = p.value;
                if (f.needRender) {
                  var S = f.renderArea(),
                    b = Math.max(Math.floor(S.x), 1),
                    _ = Math.max(Math.floor(S.y), 1);
                  if (f.probeType === r.scene.ProbeType.PLANAR) {
                    if (!i.enablePlanarReflectionProbe) continue;
                    var P = f.realtimePlanarTexture.window,
                      w = "PlanarProbeRT" + g,
                      M = "PlanarProbeDS" + g;
                    e.addRenderWindow(w, i.radianceFormat, b, _, P), e.addDepthStencil(M, n.Format.DEPTH_STENCIL, b, _, c.MEMORYLESS);
                    var R = e.addRenderPass(b, _, "default");
                    R.name = "PlanarReflectionProbe" + g, this._buildReflectionProbePass(R, i, o, f.camera, w, M, s, d)
                  }
                  if (4 == ++g) break
                }
              }
          }, i._buildReflectionProbePass = function(e, t, a, i, n, r, o, s) {
            void 0 === s && (s = null);
            var d = l.QueueHint,
              h = l.SceneFlags,
              p = t.enableMSAA ? C.DISCARD : C.STORE;
            if (O(i)) {
              this._reflectionProbeClearColor.x = i.clearColor.x, this._reflectionProbeClearColor.y = i.clearColor.y, this._reflectionProbeClearColor.z = i.clearColor.z;
              var c = l.packRGBE(this._reflectionProbeClearColor);
              this._clearColor.x = c.x, this._clearColor.y = c.y, this._clearColor.z = c.z, this._clearColor.w = c.w, e.addRenderTarget(n, E.CLEAR, p, this._clearColor)
            } else e.addRenderTarget(n, E.LOAD, p);
            i.clearFlag & M.DEPTH_STENCIL ? e.addDepthStencil(r, E.CLEAR, C.DISCARD, i.clearDepth, i.clearStencil, i.clearFlag & M.DEPTH_STENCIL) : e.addDepthStencil(r, E.LOAD, C.DISCARD), t.enableMainLightShadowMap && e.addTexture("ShadowMap" + a, "cc_shadowMap"), e.addQueue(d.NONE, "reflect-map").addScene(i, h.OPAQUE | h.MASK | h.REFLECTION_PROBE, o || void 0, s || void 0)
          }, i._addForwardRadiancePasses = function(e, t, a, i, n, r, o, s, h, p, c, u) {
            void 0 === c && (c = !1), void 0 === u && (u = C.DISCARD);
            var g = l.QueueHint,
              m = l.SceneFlags,
              f = n.clearColor;
            this._clearColor.x = f.x, this._clearColor.y = f.y, this._clearColor.z = f.z, this._clearColor.w = f.w;
            var S = n.viewport;
            this._viewport.left = Math.round(S.x * r), this._viewport.top = Math.round(S.y * o), this._viewport.width = Math.max(Math.round(S.width * r), 1), this._viewport.height = Math.max(Math.round(S.height * o), 1);
            var b = !c && a.enableMSAA;
            d(!b || a.enableSingleForwardPass);
            var _ = a.enableSingleForwardPass ? this._addForwardSingleRadiancePass(e, t, a, i, n, b, r, o, s, h, p, u) : this._addForwardMultipleRadiancePasses(e, a, i, n, r, o, s, h, p, u);
            a.enableMainLightPlanarShadowMap && this._addPlanarShadowQueue(n, s, _);
            var P = m.BLEND | (n.geometryRenderer ? m.GEOMETRY : m.NONE);
            return _.addQueue(g.BLEND).addScene(n, P, s || void 0), _
          }, i._addForwardSingleRadiancePass = function(e, t, a, i, n, r, o, s, l, h, p, c) {
            var u;
            if (d(a.enableSingleForwardPass), r) {
              var g = "MsaaRadiance" + i,
                m = "MsaaDepthStencil" + i,
                f = a.settings.msaa.sampleCount,
                S = e.addMultisampleRenderPass(o, s, f, 0, "default");
              S.name = "MsaaForwardPass", this._buildForwardMainLightPass(S, a, i, n, g, m, C.DISCARD, l), S.resolveRenderTarget(g, h), u = S
            } else(u = e.addRenderPass(o, s, "default")).name = "ForwardPass", this._buildForwardMainLightPass(u, a, i, n, h, p, c, l);
            return d(void 0 !== u), this.forwardLighting.addLightQueues(u, n, t.mobileMaxSpotLightShadowMaps), u
          }, i._addForwardMultipleRadiancePasses = function(e, t, a, i, n, r, o, s, l, h) {
            d(!t.enableSingleForwardPass);
            var p = e.addRenderPass(n, r, "default");
            p.name = "ForwardPass";
            var c = this.forwardLighting.isMultipleLightPassesNeeded() ? C.STORE : h;
            return this._buildForwardMainLightPass(p, t, a, i, s, l, c, o), this.forwardLighting.addLightPasses(s, l, h, a, n, r, i, this._viewport, e, p)
          }, i._buildForwardMainLightPass = function(e, t, a, i, n, r, o, s, d) {
            void 0 === d && (d = null);
            var h = l.QueueHint,
              p = l.SceneFlags;
            e.setViewport(this._viewport);
            var c = t.enableMSAA ? C.DISCARD : C.STORE;
            O(i) ? e.addRenderTarget(n, E.CLEAR, c, this._clearColor) : e.addRenderTarget(n, E.LOAD, c), i.clearFlag & M.DEPTH_STENCIL ? e.addDepthStencil(r, E.CLEAR, o, i.clearDepth, i.clearStencil, i.clearFlag & M.DEPTH_STENCIL) : e.addDepthStencil(r, E.LOAD, o), t.enableMainLightShadowMap && e.addTexture("ShadowMap" + a, "cc_shadowMap"), e.addQueue(h.NONE).addScene(i, p.OPAQUE | p.MASK, s || void 0, d || void 0)
          }, i._addPlanarShadowQueue = function(e, t, a) {
            var i = l.QueueHint,
              n = l.SceneFlags;
            a.addQueue(i.BLEND, "planar-shadow").addScene(e, n.SHADOW_CASTER | n.PLANAR_SHADOW | n.BLEND, t || void 0)
          }, e
        }());
      U.ConfigOrder = 100, U.RenderOrder = 100;
      var V = e("BuiltinBloomPassBuilder", function() {
          function e() {
            this._clearColorTransparentBlack = new R(0, 0, 0, 0), this._bloomParams = new s(0, 0, 0, 0), this._bloomTexSize = new s(0, 0, 0, 0), this._bloomWidths = [], this._bloomHeights = [], this._bloomTexNames = []
          }
          var t = e.prototype;
          return t.getConfigOrder = function() {
            return 0
          }, t.getRenderOrder = function() {
            return 200
          }, t.configCamera = function(e, t, a) {
            a.enableBloom = a.settings.bloom.enabled && !!a.settings.bloom.material, a.enableBloom && ++a.remainingPasses
          }, t.windowResize = function(e, t, a, i) {
            if (a.enableBloom)
              for (var n = i.renderWindowId, r = a.width, o = a.height, s = 0; s !== a.settings.bloom.iterations + 1; ++s) r = Math.max(Math.floor(r / 2), 1), o = Math.max(Math.floor(o / 2), 1), e.addRenderTarget("BloomTex" + n + "_" + s, a.radianceFormat, r, o)
          }, t.setup = function(e, t, a, i, n, r) {
            if (!a.enableBloom) return r;
            --a.remainingPasses, d(a.remainingPasses >= 0);
            var o = i.window.renderWindowId;
            return d(!!a.settings.bloom.material), this._addKawaseDualFilterBloomPasses(e, t, a, a.settings, a.settings.bloom.material, o, a.width, a.height, n.colorName)
          }, t._addKawaseDualFilterBloomPasses = function(e, t, a, i, n, r, o, s, d) {
            var h = l.QueueHint,
              p = i.bloom.iterations,
              c = p + 1;
            this._bloomWidths.length = c, this._bloomHeights.length = c, this._bloomWidths[0] = Math.max(Math.floor(o / 2), 1), this._bloomHeights[0] = Math.max(Math.floor(s / 2), 1);
            for (var u = 1; u !== c; ++u) this._bloomWidths[u] = Math.max(Math.floor(this._bloomWidths[u - 1] / 2), 1), this._bloomHeights[u] = Math.max(Math.floor(this._bloomHeights[u - 1] / 2), 1);
            this._bloomTexNames.length = c;
            for (var g = 0; g !== c; ++g) this._bloomTexNames[g] = "BloomTex" + r + "_" + g;
            this._bloomParams.x = t.useFloatOutput ? 1 : 0, this._bloomParams.x = 0, this._bloomParams.z = i.bloom.threshold, this._bloomParams.w = i.bloom.enableAlphaMask ? 1 : 0;
            var m = e.addRenderPass(this._bloomWidths[0], this._bloomHeights[0], "cc-bloom-prefilter");
            m.addRenderTarget(this._bloomTexNames[0], E.CLEAR, C.STORE, this._clearColorTransparentBlack), m.addTexture(d, "inputTexture"), m.setVec4("g_platform", t.platform), m.setVec4("bloomParams", this._bloomParams), m.addQueue(h.OPAQUE).addFullscreenQuad(n, 0);
            for (var f = 1; f !== c; ++f) {
              var S = e.addRenderPass(this._bloomWidths[f], this._bloomHeights[f], "cc-bloom-downsample");
              S.addRenderTarget(this._bloomTexNames[f], E.CLEAR, C.STORE, this._clearColorTransparentBlack), S.addTexture(this._bloomTexNames[f - 1], "bloomTexture"), this._bloomTexSize.x = this._bloomWidths[f - 1], this._bloomTexSize.y = this._bloomHeights[f - 1], S.setVec4("g_platform", t.platform), S.setVec4("bloomTexSize", this._bloomTexSize), S.addQueue(h.OPAQUE).addFullscreenQuad(n, 1)
            }
            for (var b = p; b-- > 0;) {
              var _ = e.addRenderPass(this._bloomWidths[b], this._bloomHeights[b], "cc-bloom-upsample");
              _.addRenderTarget(this._bloomTexNames[b], E.CLEAR, C.STORE, this._clearColorTransparentBlack), _.addTexture(this._bloomTexNames[b + 1], "bloomTexture"), this._bloomTexSize.x = this._bloomWidths[b + 1], this._bloomTexSize.y = this._bloomHeights[b + 1], _.setVec4("g_platform", t.platform), _.setVec4("bloomTexSize", this._bloomTexSize), _.addQueue(h.OPAQUE).addFullscreenQuad(n, 2)
            }
            var P = e.addRenderPass(o, s, "cc-bloom-combine");
            return P.addRenderTarget(d, E.LOAD, C.STORE), P.addTexture(this._bloomTexNames[0], "bloomTexture"), P.setVec4("g_platform", t.platform), P.setVec4("bloomParams", this._bloomParams), P.addQueue(h.BLEND).addFullscreenQuad(n, 3), 0 === a.remainingPasses ? I(e, t, a, d) : P
          }, e
        }()),
        j = e("BuiltinToneMappingPassBuilder", function() {
          function e() {
            this._colorGradingTexSize = new o(0, 0)
          }
          var t = e.prototype;
          return t.getConfigOrder = function() {
            return 0
          }, t.getRenderOrder = function() {
            return 300
          }, t.configCamera = function(e, t, a) {
            var i = a.settings;
            a.enableColorGrading = i.colorGrading.enabled && !!i.colorGrading.material && !!i.colorGrading.colorGradingMap, a.enableToneMapping = a.enableHDR || a.enableColorGrading, a.enableToneMapping && ++a.remainingPasses
          }, t.windowResize = function(e, t, a) {
            a.enableColorGrading && (d(!!a.settings.colorGrading.material), a.settings.colorGrading.material.setProperty("colorGradingMap", a.settings.colorGrading.colorGradingMap))
          }, t.setup = function(e, t, a, i, n, r) {
            if (!a.enableToneMapping) return r;
            if (--a.remainingPasses, d(a.remainingPasses >= 0), 0 === a.remainingPasses) return this._addCopyAndTonemapPass(e, t, a, a.width, a.height, n.colorName, a.colorName);
            var o = a.renderWindowId,
              s = a.enableShadingScale ? "ScaledLdrColor" : "LdrColor",
              l = k(n.colorName, s, o),
              h = n.colorName;
            return n.colorName = l, this._addCopyAndTonemapPass(e, t, a, a.width, a.height, h, l)
          }, t._addCopyAndTonemapPass = function(e, t, a, i, n, r, o) {
            var s, h = a.settings;
            if (a.enableColorGrading) {
              d(!!h.colorGrading.material), d(!!h.colorGrading.colorGradingMap);
              var p = h.colorGrading.colorGradingMap;
              this._colorGradingTexSize.x = p.width, this._colorGradingTexSize.y = p.height;
              var c = p.width === p.height;
              (s = c ? e.addRenderPass(i, n, "cc-color-grading-8x8") : e.addRenderPass(i, n, "cc-color-grading-nx1")).addRenderTarget(o, E.CLEAR, C.STORE, z), s.addTexture(r, "sceneColorMap"), s.setVec4("g_platform", t.platform), s.setVec2("lutTextureSize", this._colorGradingTexSize), s.setFloat("contribute", h.colorGrading.contribute), s.addQueue(l.QueueHint.OPAQUE).addFullscreenQuad(h.colorGrading.material, c ? 1 : 0)
            } else(s = e.addRenderPass(i, n, "cc-tone-mapping")).addRenderTarget(o, E.CLEAR, C.STORE, z), s.addTexture(r, "inputTexture"), s.setVec4("g_platform", t.platform), h.toneMapping.material ? s.addQueue(l.QueueHint.OPAQUE).addFullscreenQuad(h.toneMapping.material, 0) : (d(!!a.copyAndTonemapMaterial), s.addQueue(l.QueueHint.OPAQUE).addFullscreenQuad(a.copyAndTonemapMaterial, 0));
            return s
          }, e
        }()),
        X = e("BuiltinFXAAPassBuilder", function() {
          function e() {
            this._fxaaParams = new s(0, 0, 0, 0)
          }
          var t = e.prototype;
          return t.getConfigOrder = function() {
            return 0
          }, t.getRenderOrder = function() {
            return 400
          }, t.configCamera = function(e, t, a) {
            a.enableFXAA = a.settings.fxaa.enabled && !!a.settings.fxaa.material, a.enableFXAA && ++a.remainingPasses
          }, t.setup = function(e, t, a, i, n, r) {
            if (!a.enableFXAA) return r;
            --a.remainingPasses, d(a.remainingPasses >= 0);
            var o = a.renderWindowId,
              s = a.enableShadingScale ? "ScaledLdrColor" : "LdrColor",
              l = k(n.colorName, s, o);
            if (d(!!a.settings.fxaa.material), 0 === a.remainingPasses) return a.enableShadingScale ? (this._addFxaaPass(e, t, a.settings.fxaa.material, a.width, a.height, n.colorName, l), I(e, t, a, l)) : (d(a.width === a.nativeWidth), d(a.height === a.nativeHeight), this._addFxaaPass(e, t, a.settings.fxaa.material, a.width, a.height, n.colorName, a.colorName));
            var h = n.colorName;
            return n.colorName = l, this._addFxaaPass(e, t, a.settings.fxaa.material, a.width, a.height, h, l)
          }, t._addFxaaPass = function(e, t, a, i, n, r, o) {
            this._fxaaParams.x = i, this._fxaaParams.y = n, this._fxaaParams.z = 1 / i, this._fxaaParams.w = 1 / n;
            var s = e.addRenderPass(i, n, "cc-fxaa");
            return s.addRenderTarget(o, E.CLEAR, C.STORE, z), s.addTexture(r, "sceneColorMap"), s.setVec4("g_platform", t.platform), s.setVec4("texSize", this._fxaaParams), s.addQueue(l.QueueHint.OPAQUE).addFullscreenQuad(a, 0), s
          }, e
        }()),
        q = e("BuiltinFsrPassBuilder", function() {
          function e() {
            this._fsrParams = new s(0, 0, 0, 0), this._fsrTexSize = new s(0, 0, 0, 0)
          }
          var t = e.prototype;
          return t.getConfigOrder = function() {
            return 0
          }, t.getRenderOrder = function() {
            return 500
          }, t.configCamera = function(e, t, a) {
            a.enableFSR = a.settings.fsr.enabled && !!a.settings.fsr.material && a.enableShadingScale && a.shadingScale < 1, a.enableFSR && ++a.remainingPasses
          }, t.setup = function(e, t, a, i, n, r) {
            if (!a.enableFSR) return r;
            --a.remainingPasses;
            var o = n.colorName,
              s = 0 === a.remainingPasses ? a.colorName : k(n.colorName, "UiColor", a.renderWindowId);
            return n.colorName = s, d(!!a.settings.fsr.material), this._addFsrPass(e, t, a, a.settings, a.settings.fsr.material, a.renderWindowId, a.width, a.height, o, a.nativeWidth, a.nativeHeight, s)
          }, t._addFsrPass = function(e, t, a, i, n, r, o, s, d, p, c, u) {
            this._fsrTexSize.x = o, this._fsrTexSize.y = s, this._fsrTexSize.z = p, this._fsrTexSize.w = c, this._fsrParams.x = h(1 - i.fsr.sharpness, .02, .98);
            var g = k(u, "UiColor", r),
              m = e.addRenderPass(p, c, "cc-fsr-easu");
            m.addRenderTarget(g, E.CLEAR, C.STORE, z), m.addTexture(d, "outputResultMap"), m.setVec4("g_platform", t.platform), m.setVec4("fsrTexSize", this._fsrTexSize), m.addQueue(l.QueueHint.OPAQUE).addFullscreenQuad(n, 0);
            var f = e.addRenderPass(p, c, "cc-fsr-rcas");
            return f.addRenderTarget(u, E.CLEAR, C.STORE, z), f.addTexture(g, "outputResultMap"), f.setVec4("g_platform", t.platform), f.setVec4("fsrTexSize", this._fsrTexSize), f.setVec4("fsrParams", this._fsrParams), f.addQueue(l.QueueHint.OPAQUE).addFullscreenQuad(n, 1), f
          }, e
        }()),
        Y = e("BuiltinUiPassBuilder", function() {
          function e() {}
          var t = e.prototype;
          return t.getConfigOrder = function() {
            return 0
          }, t.getRenderOrder = function() {
            return 1e3
          }, t.setup = function(e, t, a, i, n, r) {
            d(!!r);
            var o = l.SceneFlags.UI;
            return a.enableProfiler && (o |= l.SceneFlags.PROFILER, r.showStatistics = !0), r.addQueue(l.QueueHint.BLEND, "default", "default").addScene(i, o), r
          }, e
        }());
      if (l) {
        var K = l.QueueHint,
          Z = l.SceneFlags,
          J = function() {
            function e() {
              this._pipelineEvent = a.director.root.pipelineEvent, this._forwardPass = new U, this._bloomPass = new V, this._toneMappingPass = new j, this._fxaaPass = new X, this._fsrPass = new q, this._uiPass = new Y, this._clearColor = new R(0, 0, 0, 1), this._viewport = new A, this._configs = new B, this._cameraConfigs = new H, this._copyAndTonemapMaterial = new c, this._initialized = !1, this._passBuilders = []
            }
            var i = e.prototype;
            return i._setupPipelinePreview = function(e, t) {
              if (e.cameraUsage === D.SCENE_VIEW || e.cameraUsage === D.PREVIEW) {
                var a = l.getEditorPipelineSettings();
                t.settings = a || Q
              } else e.pipelineSettings ? t.settings = e.pipelineSettings : t.settings = Q
            }, i._preparePipelinePasses = function(e) {
              var a = this._passBuilders;
              a.length = 0;
              var i = e.settings;
              if (i._passes) {
                for (var n, r = t(i._passes); !(n = r()).done;) {
                  var o = n.value;
                  a.push(o)
                }
                d(a.length === i._passes.length)
              }
              a.push(this._forwardPass), i.bloom.enabled && a.push(this._bloomPass), a.push(this._toneMappingPass), i.fxaa.enabled && a.push(this._fxaaPass), i.fsr.enabled && a.push(this._fsrPass), a.push(this._uiPass)
            }, i._setupBuiltinCameraConfigs = function(e, t, a) {
              var i = e.window,
                r = e.cameraUsage === D.GAME && !!i.swapchain;
              a.isMainGameWindow = r, a.renderWindowId = i.renderWindowId, a.colorName = i.colorName, a.depthStencilName = i.depthStencilName, a.enableFullPipeline = 0 != (e.visibility & u.Enum.DEFAULT), a.enableProfiler = S, a.remainingPasses = 0, a.shadingScale = a.settings.shadingScale, a.enableShadingScale = a.settings.enableShadingScale && 1 !== a.shadingScale, a.nativeWidth = Math.max(Math.floor(i.width), 1), a.nativeHeight = Math.max(Math.floor(i.height), 1), a.width = a.enableShadingScale ? Math.max(Math.floor(a.nativeWidth * a.shadingScale), 1) : a.nativeWidth, a.height = a.enableShadingScale ? Math.max(Math.floor(a.nativeHeight * a.shadingScale), 1) : a.nativeHeight, a.enableHDR = a.enableFullPipeline && t.useFloatOutput, a.radianceFormat = a.enableHDR ? n.Format.RGBA16F : n.Format.RGBA8, a.copyAndTonemapMaterial = this._copyAndTonemapMaterial, a.enableStoreSceneDepth = !1
            }, i._setupCameraConfigs = function(e, a, i) {
              this._setupPipelinePreview(e, i), this._preparePipelinePasses(i), this._passBuilders.sort((function(e, t) {
                return e.getConfigOrder() - t.getConfigOrder()
              })), this._setupBuiltinCameraConfigs(e, a, i);
              for (var n, r = t(this._passBuilders); !(n = r()).done;) {
                var o = n.value;
                o.configCamera && o.configCamera(e, a, i)
              }
            }, i.windowResize = function(e, a, i, n, r) {
              G(e, this._configs), this._setupCameraConfigs(i, this._configs, this._cameraConfigs);
              var o = a.renderWindowId;
              e.addRenderWindow(this._cameraConfigs.colorName, y.RGBA8, n, r, a, this._cameraConfigs.depthStencilName);
              var s = this._cameraConfigs.width,
                l = this._cameraConfigs.height;
              this._cameraConfigs.enableShadingScale ? (e.addDepthStencil("ScaledSceneDepth_" + o, y.DEPTH_STENCIL, s, l), e.addRenderTarget("ScaledRadiance0_" + o, this._cameraConfigs.radianceFormat, s, l), e.addRenderTarget("ScaledRadiance1_" + o, this._cameraConfigs.radianceFormat, s, l), e.addRenderTarget("ScaledLdrColor0_" + o, y.RGBA8, s, l), e.addRenderTarget("ScaledLdrColor1_" + o, y.RGBA8, s, l)) : (e.addDepthStencil("SceneDepth_" + o, y.DEPTH_STENCIL, s, l), e.addRenderTarget("Radiance0_" + o, this._cameraConfigs.radianceFormat, s, l), e.addRenderTarget("Radiance1_" + o, this._cameraConfigs.radianceFormat, s, l), e.addRenderTarget("LdrColor0_" + o, y.RGBA8, s, l), e.addRenderTarget("LdrColor1_" + o, y.RGBA8, s, l)), e.addRenderTarget("UiColor0_" + o, y.RGBA8, n, r), e.addRenderTarget("UiColor1_" + o, y.RGBA8, n, r);
              for (var d, h = t(this._passBuilders); !(d = h()).done;) {
                var p = d.value;
                p.windowResize && p.windowResize(e, this._configs, this._cameraConfigs, a, i, n, r)
              }
            }, i.setup = function(e, a) {
              if (!this._initMaterials(a))
                for (var i, n = t(e); !(i = n()).done;) {
                  var r = i.value;
                  r.scene && r.window && (this._setupCameraConfigs(r, this._configs, this._cameraConfigs), this._pipelineEvent.emit(g.RENDER_CAMERA_BEGIN, r), this._cameraConfigs.enableFullPipeline ? this._buildForwardPipeline(a, r, r.scene, this._passBuilders) : this._buildSimplePipeline(a, r), this._pipelineEvent.emit(g.RENDER_CAMERA_END, r))
                }
            }, i._buildSimplePipeline = function(e, t) {
              var a = Math.max(Math.floor(t.window.width), 1),
                i = Math.max(Math.floor(t.window.height), 1),
                n = this._cameraConfigs.colorName,
                r = this._cameraConfigs.depthStencilName,
                o = t.viewport;
              this._viewport.left = Math.round(o.x * a), this._viewport.top = Math.round(o.y * i), this._viewport.width = Math.max(Math.round(o.width * a), 1), this._viewport.height = Math.max(Math.round(o.height * i), 1);
              var s = t.clearColor;
              this._clearColor.x = s.x, this._clearColor.y = s.y, this._clearColor.z = s.z, this._clearColor.w = s.w;
              var l = e.addRenderPass(a, i, "default");
              O(t) ? l.addRenderTarget(n, E.CLEAR, C.STORE, this._clearColor) : l.addRenderTarget(n, E.LOAD, C.STORE), t.clearFlag & M.DEPTH_STENCIL ? l.addDepthStencil(r, E.CLEAR, C.DISCARD, t.clearDepth, t.clearStencil, t.clearFlag & M.DEPTH_STENCIL) : l.addDepthStencil(r, E.LOAD, C.DISCARD), l.setViewport(this._viewport), l.addQueue(K.OPAQUE).addScene(t, Z.OPAQUE);
              var d = Z.BLEND | Z.UI;
              this._cameraConfigs.enableProfiler && (d |= Z.PROFILER, l.showStatistics = !0), l.addQueue(K.BLEND).addScene(t, d)
            }, i._buildForwardPipeline = function(e, a, i, n) {
              ! function(e) {
                e.sort((function(e, t) {
                  return e.getRenderOrder() - t.getRenderOrder()
                }))
              }(n);
              for (var r, o = {
                  colorName: "",
                  depthStencilName: ""
                }, s = void 0, l = t(n); !(r = l()).done;) {
                var h = r.value;
                h.setup && (s = h.setup(e, this._configs, this._cameraConfigs, a, o, s))
              }
              d(0 === this._cameraConfigs.remainingPasses)
            }, i._initMaterials = function(e) {
              return this._initialized ? 0 : (G(e, this._configs), this._copyAndTonemapMaterial._uuid = "builtin-pipeline-tone-mapping-material", this._copyAndTonemapMaterial.initialize({
                effectName: "pipeline/post-process/tone-mapping"
              }), this._copyAndTonemapMaterial.effectAsset && (this._initialized = !0), this._initialized ? 0 : 1)
            }, e
          }();
        l.setCustomPipeline("Builtin", new J)
      }
      a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/internal", ["./builtin-pipeline-settings.ts", "./builtin-pipeline-types.ts", "./builtin-pipeline.ts"], (function() {
  return {
    setters: [null, null, null],
    execute: function() {}
  }
})), e = "virtual:///prerequisite-imports/internal", t = "chunks:///_virtual/internal", System.register(e, [t], (function(e, t) {
  return {
    setters: [function(t) {
      var a = {};
      for (var i in t) "default" !== i && "__esModule" !== i && (a[i] = t[i]);
      e(a)
    }],
    execute: function() {}
  }
}));
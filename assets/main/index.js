require("../../@babel/runtime/helpers/Objectvalues"), require("../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../@babel/runtime/helpers/typeof");
require("../../@babel/runtime/helpers/Objectentries");
var t, n, i = require("../../@babel/runtime/helpers/regeneratorRuntime");
System.register("chunks:///_virtual/AdConstant.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "61037ublUdLmLZeseUtTKm4", "AdConstant", void 0), e("RewardVideoEvent", function(e) {
        return e[e.PlaySuccess = 0] = "PlaySuccess", e[e.PlayErr = 1] = "PlayErr", e[e.Close = 2] = "Close", e[e.CloseReward = 3] = "CloseReward", e
      }({})), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/addCoinPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./UserData.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameAudioDef, f = e.GameConstant
    }, function(e) {
      p = e.default
    }],
    execute: function() {
      var m, v, y, w;
      a._RF.push({}, "41987Jv+0dLQZYWMfX8rmpq", "addCoinPop", void 0);
      var b = s.ccclass,
        C = s.property;
      e("default", (m = C({
        type: r,
        tooltip: ""
      }), b((w = t((y = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "Label", w, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.Label.getComponent(c).string = "+" + d.getInstance().gameconfig[0].adgoldnumber
        }, a.sureAdd = function() {
          var e = this;
          g.btn.play(), h.instance.showRewardVideo((function(t) {
            t && (p.getInstance().coin += d.getInstance().gameconfig[0].adgoldnumber, l.getInstance().enableView(e.node, !1))
          }), this, "添加金币", f.isNoVideo, d.getInstance().SceneName)
        }, a.closeView = function() {
          g.btn.play(), l.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "Label", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), v = y)) || v)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/addDeskPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts", "./UserData.ts", "./SpriteFrame.ts", "./gameModel.ts", "./sdk-manager.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GameViewDef, h = e.GameAudioDef, g = e.GameConstant, f = e.GameEvent
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default, y = e.daojuTypeName, w = e.daojufrom
    }, function(e) {
      b = e.SdkManager
    }, function(e) {
      C = e.default
    }],
    execute: function() {
      var I, N, _, S, x, B;
      a._RF.push({}, "80b35v9wydD4rG3C2HYQEcN", "addDeskPop", void 0);
      var L = s.ccclass,
        k = s.property;
      e("default", (I = k({
        type: r,
        tooltip: "奖励"
      }), N = k({
        type: r,
        tooltip: "按钮"
      }), L((x = t((S = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", x, o(t)), i(t, "Btn", B, o(t)), t.type = 1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          d.addDeskPop.data && (2 == d.addDeskPop.data.type ? (this.type = 2, this.Btn.getChildByName("wenzi").getComponent(m).setFrameByIndex(1)) : (this.type = 1, this.Btn.getChildByName("wenzi").getComponent(m).setFrameByIndex(0)))
        }, a.start = function() {
          this.showReward()
        }, a.showReward = function() {
          var e = v.getInstance().gameconfig[0].jiazhuo.split(",");
          this.item.getChildByName("img").getComponent(m).setFrameByIndex(Number(e[0]) - 1), this.item.getChildByName("Label").getComponent(c).string = "+" + e[1]
        }, a.addDesk = function() {
          if (h.btn.play(), 1 == this.type) b.instance.reportCustomEvent("opEvent", {
            version: g.version,
            LVid: v.getInstance().gamelv,
            gamemode: v.getInstance().SceneName,
            success: "加桌",
            ab_test: p.getInstance().userType
          }), this.closeView();
          else {
            p.getInstance().dayDeskReward = !0;
            var e = v.getInstance().gameconfig[0].jiazhuo.split(",");
            1 == Number(e[0]) ? b.instance.reportCustomEvent("Itemget", {
              version: g.version,
              LVid: v.getInstance().gamelv,
              gamemode: v.getInstance().SceneName,
              itemtype: y.timeStop,
              from: w.adddesk,
              ab_test: p.getInstance().userType
            }) : b.instance.reportCustomEvent("Itemget", {
              version: g.version,
              LVid: v.getInstance().gamelv,
              gamemode: v.getInstance().SceneName,
              itemtype: y.Tip,
              from: w.adddesk,
              ab_test: p.getInstance().userType
            }), v.getInstance().changeDaoju(Number(e[0]) - 1, Number(e[1])), p.getInstance().save(), C.getInstance().emit(f.getRew), this.closeView()
          }
        }, a.closeView = function() {
          h.btn.play(), l.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "item", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), B = t(S.prototype, "Btn", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _ = S)) || _)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/addTiliPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./Tools.ts", "./UserData.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameAudioDef, f = e.GameViewDef, p = e.GameSceneName, m = e.GameConstant
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }],
    execute: function() {
      var w, b, C, I;
      a._RF.push({}, "834ee3JqgVNgLbHx/Y1/QUI", "addTiliPop", void 0);
      var N = s.ccclass,
        _ = s.property;
      e("default", (w = _({
        type: r,
        tooltip: "中间显示的体力"
      }), N((I = t((C = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "Label", I, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          y.getInstance().getGszVit(), this.Label.getComponent(c).string = "+" + d.getInstance().getTiliMax()
        }, a.sureAdd = function() {
          var e = this;
          g.btn.play(), h.instance.showRewardVideo((function(t) {
            t && (y.getInstance().setGszVit(d.getInstance().getTiliMax()), l.getInstance().enableView(e.node, !1), 2 == f.addTiliPop.data.type && (y.getInstance().setGszVit(-1), v.startGame(p.gameScene)))
          }), this, "添加体力", m.isNoVideo, d.getInstance().SceneName)
        }, a.closeView = function() {
          g.btn.play(), l.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "Label", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), b = C)) || b)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AdEventComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.Component
    }],
    execute: function() {
      n._RF.push({}, "d8bf4ifmVFBe5FLA3DpkyUx", "AdEventComponent", void 0), e("default", function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._events = {}, t
        }
        t(n, e);
        var i = n.prototype;
        return i.on = function(e, t, n) {
          null == this._events[e] && (this._events[e] = []), this._events[e].push({
            callback: t,
            target: n
          })
        }, i.off = function(e, t, n) {
          for (var i = this._events[e], o = i.length - 1; o >= 0; o--) {
            var a = i[o];
            if (n == a.target && t.toString() == a.callback.toString()) {
              i.splice(o, 1);
              break
            }
          }
          0 == i.length && delete this._events[e]
        }, i.emit = function(e) {
          var t = this._events[e];
          if (null != t && null != t) {
            for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) i[o - 1] = arguments[o];
            for (var a = 0; a < t.length; a++) {
              var s, r = t[a];
              (s = r.callback).call.apply(s, [r.target].concat(i))
            }
          }
        }, i.clear = function(e) {
          for (var t in this._events) {
            var n = this._events[t];
            if (n) {
              for (var i = 0; i < n.length;) n[i].target == e && (n[i] = null, n.splice(i, 1), i--), i++;
              0 == n.length && delete this._events[t]
            }
          }
        }, n
      }(i)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AdInterface.ts", ["cc"], (function() {
  var e;
  return {
    setters: [function(t) {
      e = t.cclegacy
    }],
    execute: function() {
      e._RF.push({}, "b3bd9pGp49A/KU7x8P+np1w", "AdInterface", void 0), e._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AdManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Random.ts", "./UserData.ts", "./sdk-manager.ts", "./AdConstant.ts", "./AdEventComponent.ts", "./ApiBD.ts", "./AdUtils.ts", "./ApiWX.ts", "./GameConstant.ts", "./gameModel.ts", "./getPlugin.mjs_cjs=&original=.js", "./Tools.ts", "./GlobalEventManager.ts", "./UmSdk.ts"], (function(e) {
  var t, n, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x;
  return {
    setters: [function(e) {
      t = e.createClass, n = e.applyDecoratedDescriptor, o = e.inheritsLoose, a = e.initializerDefineProperty, s = e.assertThisInitialized, r = e.asyncToGenerator
    }, function(e) {
      c = e.cclegacy, u = e.JsonAsset, l = e._decorator, d = e.sys, h = e.game
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.SdkManager
    }, function(e) {
      m = e.RewardVideoEvent
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.GameConstant, I = e.GameEvent
    }, function(e) {
      N = e.default
    }, null, function(e) {
      _ = e.default
    }, function(e) {
      S = e.default
    }, function(e) {
      x = e.UmSdk
    }],
    execute: function() {
      var B, L, k, D, P, A, T;
      c._RF.push({}, "e0ea9Oqk8dDWr40drDGpv84", "AdManager", void 0);
      var z = l,
        M = z.ccclass,
        R = z.property,
        F = e("PlatformEvent", function(e) {
          return e.VideoShowing = "VideoShowing", e.VideoShowOver = "VideoShowOver", e.VideoErr = "VideoIsErr", e.ShareErr = "ShareErr", e
        }({})),
        G = e("GameReportTyep", function(e) {
          return e.first = "-玩家", e.open = "-进入", e.close = "-time", e.video = "-AD", e.custom = "", e.win = "-成功通关", e
        }({})),
        U = e("Platform", function() {
          function e(e) {
            var t, n;
            this.adConfig = void 0, this._interface = void 0, this.adConfig = e, this.isDouyin && (this._interface = new y(null == (t = this.adConfig) ? void 0 : t.GameName)), this.isWx && d.platform === d.Platform.WECHAT_GAME && (console.log("is微信！！！"), this._interface = new b(null == (n = this.adConfig) ? void 0 : n.GameName))
          }
          return t(e, [{
            key: "isDouyin",
            get: function() {
              return !!window.tt
            }
          }, {
            key: "isWx",
            get: function() {
              return !!window.wx
            }
          }, {
            key: "isQQ",
            get: function() {
              return !!window.qq
            }
          }, {
            key: "isKS",
            get: function() {
              return !!window.ks
            }
          }, {
            key: "isMomoyu",
            get: function() {
              var e;
              return d.isNative && "momoyu" == (null == (e = this.adConfig) ? void 0 : e.Channel)
            }
          }, {
            key: "IsTwoTwoThree",
            get: function() {
              var e;
              return d.isNative && "233" == (null == (e = this.adConfig) ? void 0 : e.Channel)
            }
          }, {
            key: "interface",
            get: function() {
              return this._interface
            }
          }, {
            key: "douyin",
            get: function() {
              return this._interface
            }
          }]), e
        }());
      e("AdConfig", (function() {
        this.GameName = void 0, this.Banner = void 0, this.RewardVideo = void 0, this.Interstitial = void 0, this.TemplateId = void 0, this.Channel = void 0
      })), e("default", (B = R(u), L = R({
        tooltip: "看视频时是否调用全局暂停，动画暂停"
      }), M(((T = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return t = e.call.apply(e, [this].concat(i)) || this, a(t, "config", P, s(t)), a(t, "isVideoPause", A, s(t)), t._platform = void 0, t.adConfig = void 0, t.vibrateEnabled = !0, t.videoIndex = 0, t.interstitialAd_time = 0, t.inAd = void 0, t.GridGamePanelIsShow = !1, t.isShowVideo = !1, t
        }
        o(n, e);
        var c = n.prototype;
        return c.onLoad = function() {
          n.instance = this, this.init()
        }, c.init = function() {
          this.adConfig = this.config.json, this._platform = new U(this.adConfig), this.interstitialAd_time = Date.now()
        }, c.showInterstitialAd = function(e, t) {
          var n = this;
          if (!this.isShowVideo) {
            var i = this.adConfig.Interstitial[g.range(0, this.adConfig.Interstitial.length - 1)];
            if (!window.tt || "" == i) return console.log("调用插屏11111", Date.now()), void(null == e || e.call(t, !1));
            this.inAd && this.inAd.destroy();
            var o = function i() {
              null == e || e.call(t, !0), n.inAd.offClose(i), n.inAd.destroy()
            };
            this.scheduleOnce((function() {
              n.inAd = window.tt.createInterstitialAd({
                adUnitId: i
              }), console.log("调用插屏22222", Date.now()), n.inAd.onClose(o), n.inAd.load().then((function() {
                n.inAd.show().then((function() {
                  n.interstitialAd_time = Date.now()
                })).catch((function(n) {
                  null == e || e.call(t, !1)
                }))
              })).catch((function(n) {
                null == e || e.call(t, !1)
              }))
            }), 0)
          }
        }, c.initGridGamePanel = function(e, t) {
          var i = this;
          if (window.tt && !n.oneGridGamePanel) try {
            n.oneGridGamePanel = window.tt.createGridGamePanel({
              gridCount: "one",
              size: "large",
              query: {},
              position: {
                top: e,
                left: t
              }
            }), this.GridGamePanelIsShow || n.oneGridGamePanel.show().then((function() {
              i.GridGamePanelIsShow = !0
            })).catch((function(e) {}))
          } catch (e) {
            console.error("", e)
          }
        }, c.setGridGamePanelPos = function(e, t) {
          var i = this;
          console.log(""), n.oneGridGamePanel && (n.oneGridGamePanel.position = {
            top: e,
            left: e
          }, n.oneGridGamePanel.show().then((function() {
            console.log(""), i.GridGamePanelIsShow = !0
          })).catch((function(e) {
            console.error("", e)
          })))
        }, c.GridGamePanelHide = function() {
          n.oneGridGamePanel && this.GridGamePanelIsShow && (n.oneGridGamePanel.hide(), this.GridGamePanelIsShow = !1)
        }, c.GridGamePanelsShow = function() {
          var e = this;
          n.oneGridGamePanel && (this.GridGamePanelIsShow || n.oneGridGamePanel.show().then((function() {
            e.GridGamePanelIsShow = !0, console.log("")
          })).catch((function(e) {
            console.error("", e)
          })))
        }, c.showRewardVideo = function(e, t, n, i, o, a) {
          i = true;
          var s, r, c = this;
          void 0 === i && (i = !1), void 0 === o && (o = ""), this.isShowVideo = !0;
          var u = f.getInstance().adData.find((function(e) {
            return e.gift_scene == o && e.gift_name == n
          }));
          if (u ? u.gift_value += 1 : (u = {
              gift_scene: o,
              gift_name: n,
              gift_value: 1,
              gift_value_success: 0
            }, f.getInstance().adData.push(u)), f.getInstance().save(), null == (s = this.platform.interface) || !s.video || i) return this.isShowVideo = !1, void(null == e || e.call(t, !0));
          var l = this.adConfig.RewardVideo;
          if (l && !(l.length <= 0)) {
            var d = (new Date).getTime(),
              g = l[this.videoIndex];
            this.videoIndex++, this.videoIndex >= l.length && (this.videoIndex = 0);
            var v = null;
            a && (v = a), p.instance.reportCustomEvent("video_start", {
              version_id: C.version,
              level_id: f.getInstance().gameLv,
              game_mode: N.getInstance().SceneName,
              video_type: n,
              ab_test: f.getInstance().userType,
              level_version: C.versionName,
              level_time: Math.floor(N.getInstance().gameTime)
            }), null == (r = this.platform.interface) || r.video.play(g, (function(i) {
              var a;
              switch (i) {
                case m.CloseReward:
                  c.rewardVideoClose(), c.isShowVideo = !1, null == e || e.call(t, !0), c.reportVideoEvent(n, 0, d, g), "" == o ? c.report("inLevel", {
                    type: n
                  }) : c.gameInLevelReport(o, G.video, n), p.instance.reportCustomEvent("video_renjun"), f.getInstance().firstHour > 0 && p.instance.reportCustomEvent("video_1hour"), u.gift_value_success += 1, f.getInstance().save(), setTimeout((function() {
                    c.getUserLabel(o, n)
                  }), 3e4), f.getInstance().videoNum += 1, p.instance.userSet({
                    video_total: f.getInstance().videoNum
                  }), p.instance.reportCustomEvent("video_end", {
                    version_id: C.version,
                    level_id: f.getInstance().gameLv,
                    game_mode: N.getInstance().SceneName,
                    video_type: n,
                    ab_test: f.getInstance().userType,
                    level_version: C.versionName,
                    level_time: Math.floor(N.getInstance().gameTime)
                  });
                  break;
                case m.PlayErr:
                  c.isShowVideo = !1, c.rewardVideoClose();
                  for (var s = arguments.length, r = new Array(s > 1 ? s - 1 : 0), l = 1; l < s; l++) r[l - 1] = arguments[l];
                  (a = c.onRewardVideoErrListener).call.apply(a, [c].concat(r));
                  break;
                case m.Close:
                  c.isShowVideo = !1, c.rewardVideoClose(), null == e || e.call(t, !1);
                  break;
                case m.PlaySuccess:
                  c.isShowVideo = !1, c.isVideoPause && (w.pauseAllAnims(), h.pause()), null != C.dangwei && -1 != C.dangwei ? p.instance.reportAdEvent1(g, C.dangwei, f.getInstance().videoNum) : p.instance.reportAdEvent1(g, 0, f.getInstance().videoNum), c.reportVideoEvent(n, 2, d, g)
              }
            }), v), this.emit(F.VideoShowing), this.reportVideoEvent(n, 1, d, g)
          }
        }, c.getUserLabel = function(e, t) {
          if (console.log("获取用户标签", e, t), e && t) {
            console.log("获取用户111");
            var n = f.getInstance().adData.find((function(n) {
              return n.gift_scene == e && n.gift_name == t
            }));
            console.log("获取用户222", n), n || (n = {
              gift_scene: e,
              gift_name: t,
              gift_value: 1,
              gift_value_success: 0
            }, f.getInstance().adData.push(n)), console.log(JSON.stringify(n), "20260122")
          }
        }, c.jiemi = function() {
          var e = r(i().mark((function e(t) {
            var n, o, a;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return console.log(d.localStorage.getItem("umsdk:auth:10503"), "数据"), window.wx.checkSession({
                    success: function() {
                      console.log("session_key 未过期，并且在本生命周期一直有效")
                    },
                    fail: function() {
                      console.log("session_key 已经失效，需要重新执行登录流程")
                    }
                  }), e.next = 3, x.instance.decryptData(t.encryptedData, t.iv);
                case 3:
                  (n = e.sent) && JSON.parse(n) ? (o = JSON.parse(n).value, C.dangwei = Number(o), console.log("有参数", JSON.parse(n)), p.instance.userSet({
                    userfenji: C.dangwei
                  }), p.instance.userSet({
                    value_id: C.dangwei
                  }), p.instance.userSet({
                    today_play_duration: JSON.parse(n).today_play_duration
                  }), p.instance.userSet({
                    weekly_login_cnt: JSON.parse(n).weekly_login_cnt
                  }), p.instance.userSet({
                    continuous_login_days: JSON.parse(n).continuous_login_days
                  }), a = {
                    event_type: "microgame_ecpm",
                    context: {
                      ad: {
                        callback: C.inSceneId
                      }
                    },
                    properties: {
                      ecpm_position: C.dangwei
                    },
                    timestamp: (new Date).getTime()
                  }, _.http_post("https://analytics.oceanengine.com/api/v2/conversion", a).then((function(e) {
                    return console.log(e)
                  })).catch((function(e) {
                    return console.error("请求失败:", e.message)
                  }))) : console.log("数据解密失败！！！");
                case 5:
                case "end":
                  return e.stop()
              }
            }), e)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }(), c.onRewardVideoErrListener = function(e, t) {
          this.emit(F.VideoErr, "视频拉取失败，请稍候再试")
        }, c.rewardVideoClose = function() {
          this.isVideoPause && (h.resume(), w.resumeAllAnims(), S.getInstance().emit(I.resetGame)), this.emit(F.VideoShowOver)
        }, c.startRecord = function(e) {
          var t;
          null == (t = this.platform.interface) || null == (t = t.share) || t.startRecord(e)
        }, c.stopRecord = function() {
          var e;
          null == (e = this.platform.interface) || null == (e = e.share) || e.stopRecord()
        }, c.pauseRecord = function() {
          var e;
          null == (e = this.platform.interface) || null == (e = e.share) || e.pauseRecord()
        }, c.resumeRecord = function() {
          var e;
          null == (e = this.platform.interface) || null == (e = e.share) || e.resumeRecord()
        }, c.shareVideo = function(e, t) {
          var n, i, o;
          null != (n = this.platform.interface) && n.share && (null != (i = this.platform.interface) && i.share.canShare() ? null == (o = this.platform.interface) || o.share.shareRecordVideo(e, t) : this.emit(F.ShareErr, "正在加载中..."))
        }, c.getRecordState = function() {
          var e;
          return null == (e = this.platform.interface) || null == (e = e.share) ? void 0 : e.getRecordState()
        }, c.getRecordTime = function() {
          var e;
          return null == (e = this.platform.interface) || null == (e = e.share) ? void 0 : e.getRecordTime()
        }, c.report = function(e, t) {
          var n;
          null == (n = this.platform.interface) || null == (n = n.open) || n.report(e, t)
        }, c.canShare = function() {
          var e;
          return null == (e = this.platform.interface) ? void 0 : e.share.canShare()
        }, c.shareTemplate = function(e, t) {
          var n;
          t || (t = this.adConfig.TemplateId), null == (n = this.platform.interface) || null == (n = n.share) || n.shareTemplate(t, e)
        }, c.reportVideoEvent = function(e, t, n, i) {
          e && this.report(["rewardvideo", "rewardvideoclick", "rewardvideoshow"][t], {
            scene: e,
            timestamp: n,
            adid: i
          })
        }, c.gameInLevelReport = function(e, t, n) {
          void 0 === n && (n = "");
          var i = "";
          if ("" != n && (n = "-" + n), i = e + t + n, t == G.custom) {
            var o = i.split("-");
            i = "[other]", o.forEach((function(e) {
              i += "[" + e + "]"
            })), i += "-other"
          }
          this.report("inLevel", {
            type: i
          })
        }, c.checkShortcut = function(e, t) {
          var n;
          null == (n = this.platform.interface) || null == (n = n.open) || n.checkShortcut(e, t)
        }, c.addShortcut = function(e, t) {
          var n;
          null == (n = this.platform.interface) || null == (n = n.open) || n.addShortcut(e, t)
        }, c.alert = function(e, t) {
          var n;
          null == (n = this.platform.interface) || null == (n = n.open) || n.alert(e, t)
        }, c.vibrate = function(e) {
          void 0 === e && (e = !1), f.getInstance().data.zhengdon && (d.isBrowser || this.vibrateEnabled && x.instance.shake(e))
        }, c.enableVibrate = function(e) {
          this.vibrateEnabled = e
        }, c.checkForUpdate = function() {
          var e;
          null == (e = this.platform.interface) || null == (e = e.update) || e.checkForUpdate()
        }, c.login = function(e) {
          var t, n;
          null != (t = this.platform.interface) && t.login ? e && e(null) : null == (n = this.platform.interface) || null == (n = n.login) || n.login(e)
        }, c.canUseFollow = function() {
          var e, t;
          return !(!this.platform.interface || !this.platform.interface.follow) && null != (e = null == (t = this.platform.interface) || null == (t = t.follow) ? void 0 : t.canUseFollow()) && e
        }, c.follow = function(e) {
          var t, n, i, o, a = this;
          null != (t = this.platform.interface) && t.follow ? null != (n = this.platform.interface) && n.login.isLogin() ? null == (i = this.platform.interface) || null == (i = i.follow) || i.follow(e) : null == (o = this.platform.interface) || o.login.login((function(t) {
            var n;
            t ? null == (n = a.platform.interface) || null == (n = n.follow) || n.follow(e) : e && e(!0)
          })) : e && e(!1)
        }, c.commitRank = function(e, t, n, i) {
          var o;
          void 0 === i && (i = "userGroup"), null == (o = this.platform.interface) || null == (o = o.rank) || o.commit(e, t, n, i)
        }, c.initRank = function() {
          var e;
          null == (e = this.platform.interface) || null == (e = e.rank) || e.init()
        }, c.emitRank = function(e, t) {
          var n;
          null == (n = this.platform.interface) || null == (n = n.rank) || n.emit(e, t)
        }, c.joinGroup = function(e, t) {
          var n;
          null == (n = this.platform.interface) || n.group.joinGroup(e, t)
        }, c.quit = function() {
          var e;
          null == (e = this.platform.interface) || e.quit()
        }, t(n, [{
          key: "platform",
          get: function() {
            return this._platform
          }
        }, {
          key: "gameName",
          get: function() {
            return this.adConfig.GameName
          }
        }, {
          key: "isSupportJoinGroup",
          get: function() {
            var e, t;
            return null != (e = null == (t = this.platform.interface) || null == (t = t.group) ? void 0 : t.isSupport) && e
          }
        }]), n
      }(v)).instance = void 0, T.oneGridGamePanel = void 0, P = n((D = T).prototype, "config", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), A = n(D.prototype, "isVideoPause", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), k = D)) || k)), c._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AdUtils.ts", ["cc"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.cclegacy, n = e.director, i = e.Animation
    }],
    execute: function() {
      t._RF.push({}, "640ceb4Qn9C550C20pXAE+O", "AdUtils", void 0), e("default", function() {
        function e() {}
        return e.pauseAllAnims = function() {
          n.getScene().getComponentsInChildren(i).forEach((function(e) {
            e.pause()
          }))
        }, e.resumeAllAnims = function() {
          n.getScene().getComponentsInChildren(i).forEach((function(e) {
            e.resume()
          }))
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ApiBD.ts", ["cc", "./RewardVideoBD.ts", "./FollowDB.ts", "./GroupDB.ts", "./LoginDB.ts", "./OpenBD.ts", "./RankDB.ts", "./ShareBD.ts", "./UpdateBD.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }, function(e) {
      n = e.default
    }, function(e) {
      i = e.default
    }, function(e) {
      o = e.default
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.default
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.default
    }],
    execute: function() {
      t._RF.push({}, "9ea12bemKJEFp6cmCseo5B0", "ApiBD", void 0), e("default", function() {
        function e(e) {
          this.banner = void 0, this.video = void 0, this.interstitial = void 0, this.share = void 0, this.open = void 0, this.update = void 0, this.follow = void 0, this.login = void 0, this.rank = void 0, this.group = void 0, this.env = window.tt, this.open = new s(e), this.video = new n, this.share = new c, this.update = new u, this.follow = new i, this.login = new a, this.rank = new r, this.group = new o(this.login)
        }
        return e.prototype.quit = function() {
          this.env.exitMiniProgram()
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ApiWX.ts", ["cc", "./RewardVideoWX.ts", "./FollowWX.ts", "./GroupWX.ts", "./LoginWX.ts", "./OpenWX.ts", "./RankWX.ts", "./ShareWX.ts", "./UpdateWX.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }, function(e) {
      n = e.default
    }, function(e) {
      i = e.default
    }, function(e) {
      o = e.default
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.default
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.default
    }],
    execute: function() {
      t._RF.push({}, "d5a72fFxz1NCYZr22RNeCFx", "ApiWX", void 0), e("default", function() {
        function e(e) {
          this.banner = void 0, this.video = void 0, this.interstitial = void 0, this.share = void 0, this.open = void 0, this.update = void 0, this.follow = void 0, this.login = void 0, this.rank = void 0, this.group = void 0, this.env = window.wx, this.open = new s(e), this.video = new n, this.share = new c, this.update = new u, this.follow = new i, this.login = new a, this.rank = new r, this.group = new o(this.login), this.env.onShow((function() {
            console.log("onShow")
          }))
        }
        return e.prototype.quit = function() {
          this.env.exitMiniProgram()
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AStar.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.extends
    }, function(e) {
      n = e.cclegacy, i = e._decorator
    }],
    execute: function() {
      var o;
      n._RF.push({}, "77367t2Kt9PZZ5c/VD0kP8b", "AStar", void 0);
      var a = i,
        s = a.ccclass;
      a.property, e("Point", (function(e, t) {
        this.x = void 0, this.y = void 0, this.G = 0, this.H = 0, this.F = 0, this.father = null, this.is_close = !1, this.x = e, this.y = t
      })), e("default", s(o = function() {
        function e() {
          this.start = null, this.end = null, this.map = null, this.size = null, this.arr_open = [], this.pppp = null, this.is_find = !1
        }
        var n = e.prototype;
        return n.getRoute = function(e, n, i, o) {
          var a = this;
          this.is_find = !1, this.arr_open = [], this.pppp = null, this.start = t({}, e), this.end = t({}, n), this.map = new Map, i.forEach((function(e, n) {
            a.map.set(n, t({}, e))
          })), this.size = o, this.map.get(this.start.x + this.start.y * this.size.width).G = 0;
          var s = new Array;
          try {
            this.search(this.start)
          } catch (e) {
            return console.log(e), console.error("位置错误", this.start, this.end), s
          }
          return this.pppp && this.getFather(this.pppp, s), s
        }, n.search = function(e) {
          var t = this;
          if (e.x == this.end.x && e.y == this.end.y) return this.is_find = !0, void(this.pppp = e);
          this.getAround(e).forEach((function(n) {
            t.setFather(n, e)
          })), this.arr_open.sort(this.compare), this.arr_open.forEach((function(e, n, i) {
            e.is_close && i.splice(n, 1), t.is_find || t.search(e)
          }))
        }, n.getAround = function(e) {
          e.is_close = !0;
          var t, n, i = new Array;
          return 0 != e.y && (t = e.x + (e.y - 1) * this.size.width, (n = this.map.get(t)) && !n.is_close && (i.push(this.map.get(t)), this.arr_open.indexOf(this.map.get(t)) < 0 && this.arr_open.push(this.map.get(t)))), e.y + 1 != this.size.height && (t = e.x + (e.y + 1) * this.size.width, (n = this.map.get(t)) && !n.is_close && (i.push(this.map.get(t)), this.arr_open.indexOf(this.map.get(t)) < 0 && this.arr_open.push(this.map.get(t)))), 0 != e.x && (t = e.x - 1 + e.y * this.size.width, (n = this.map.get(t)) && !n.is_close && (i.push(this.map.get(t)), this.arr_open.indexOf(this.map.get(t)) < 0 && this.arr_open.push(this.map.get(t)))), e.x + 1 != this.size.width && (t = e.x + 1 + e.y * this.size.width, (n = this.map.get(t)) && !n.is_close && (i.push(this.map.get(t)), this.arr_open.indexOf(this.map.get(t)) < 0 && this.arr_open.push(this.map.get(t)))), i
        }, n.setFather = function(e, t) {
          (!e.father || e.father.G > t.G) && (e.father = t, e.G = e.father.G + 1, e.H = Math.abs(e.x - this.end.x) + Math.abs(e.y - this.end.y), e.F = e.G + e.H)
        }, n.compare = function(e, t) {
          return e.F > t.F ? 1 : -1
        }, n.getFather = function(e, t) {
          var n = e.father;
          n && this.getFather(n, t), t.push(e)
        }, e
      }()) || o), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Audio.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./UserVariable.ts"], (function(e) {
  var t, n, i, o, a;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, n = e.createClass
    }, function(e) {
      i = e.cclegacy
    }, function(e) {
      o = e.default
    }, function(e) {
      a = e.default
    }],
    execute: function() {
      i._RF.push({}, "f84ff9gc/FEE5JIood5GvNV", "Audio", void 0);
      var s = function() {
        this.longVolume = 1, this.shotVolume = 1, this.musicVolume = 1, this.effVolume = 1, this.musicMute = !0, this.effectMute = !0
      };
      e("default", function(e) {
        function i() {
          var t;
          return (t = e.call(this, "UserAudioData", i.defaultValue()) || this).data = void 0, t.data = t.value, t
        }
        return t(i, e), i.getInstance = function() {
          return i._instance || (i._instance = new i), i._instance
        }, i.defaultValue = function() {
          var e = new s;
          return e.longVolume = 1, e.shotVolume = 1, e.musicVolume = 1, e.effVolume = 1, e.musicMute = !0, e.effectMute = !0, e
        }, n(i, [{
          key: "longVolume",
          get: function() {
            return this.data.longVolume
          },
          set: function(e) {
            var t = Math.max(0, e);
            t = Math.min(1, t), this.data.longVolume = t, this.save(), console.log("data longVolume ", this.data.longVolume), o.getInstance().emit("changeVolume_long")
          }
        }, {
          key: "shotVolume",
          get: function() {
            return this.data.shotVolume
          },
          set: function(e) {
            var t = Math.max(0, e);
            t = Math.min(1, t), this.data.shotVolume = t, this.save(), o.getInstance().emit("changeVolume_shot")
          }
        }]), i
      }(a))._instance = void 0, i._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AudioComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./AudioManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.initializerDefineProperty, i = e.inheritsLoose, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Enum, c = e.AudioClip, u = e.CCBoolean, l = e.Component
    }, function(e) {
      d = e.AudioType, h = e.default
    }],
    execute: function() {
      var g, f, p, m, v, y, w, b, C, I, N, _, S, x;
      a._RF.push({}, "76062uECLJKrqOegaxFOcmp", "AudioComponent", void 0);
      var B = s.ccclass,
        L = s.property,
        k = s.menu,
        D = (g = B("AudioData"), f = L({
          type: r(d)
        }), p = L(c), m = L({
          type: u
        }), g((w = t((y = function() {
          n(this, "audioType", w, this), n(this, "clip", b, this), n(this, "loop", C, this)
        }).prototype, "audioType", [f], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function() {
            return d.Effect
          }
        }), b = t(y.prototype, "clip", [p], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function() {
            return null
          }
        }), C = t(y.prototype, "loop", [m], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: null
        }), v = y)) || v);
      e("default", (I = k("Audio/AudioComponent"), N = L([D]), B(_ = I((x = t((S = function(e) {
        function t() {
          for (var t, i = arguments.length, a = new Array(i), s = 0; s < i; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, n(t, "audios", x, o(t)), t.idMap = new Map, t
        }
        i(t, e);
        var a = t.prototype;
        return a.play = function(e, t) {
          void 0 === t && (t = !0);
          var n, i = this.audios.find((function(t) {
            var n;
            return (null == t || null == (n = t.clip) ? void 0 : n.name) == e
          }));
          return i ? t ? this.playAudio(i) : null != (n = this.idMap.get(i)) ? n : -1 : -1
        }, a.playByIndex = function(e, t) {
          var n;
          if (void 0 === t && (t = !0), e < 0 || e >= this.audios.length) return -1;
          var i = null == (n = this.audios[e]) || null == (n = n.clip) ? void 0 : n.name;
          return i ? this.play(i, t) : -1
        }, a.playAudio = function(e) {
          return e.audioType == d.Effect ? h.getInstance().playOneShot(e.clip) : e.audioType == d.Music && h.getInstance().play(e.clip), this.idMap.set(e, -1), -1
        }, t
      }(l)).prototype, "audios", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), _ = S)) || _) || _)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AudioConfig.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Tools.ts", "./Audio.ts", "./GlobalEventManager.ts", "./gameModel.ts", "./AdManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.createClass
    }, function(e) {
      n = e.cclegacy, i = e.Node, o = e.AudioSource, a = e.director, s = e.assetManager, r = e.resources
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }],
    execute: function() {
      n._RF.push({}, "02484tR+qdI7KyXrv1a8J3k", "AudioConfig", void 0);
      var g = e("SoundType", function(e) {
        return e.shot = "shot", e.long = "long", e
      }({}));
      e("AudioConfig", function() {
        function e(e, t) {
          this._url = "", this._soundType = void 0, this._audioClip = null, this._volume = 1, this._audioSource = void 0, this._audioNode = null, this._url = e, this._soundType = t
        }
        var n = e.prototype;
        return n.addNode = function() {
          var e = this;
          this._audioNode = new i;
          var t = this._url.split("/"),
            n = t[t.length - 1].split(".")[0];
          switch (this._audioNode.name = "__" + n + "__", this._audioNode.addComponent(o), a.getScene().addChild(this._audioNode), this._audioSource = this._audioNode.getComponent(o), this._soundType) {
            case g.long:
              this.volume = u.getInstance().longVolume, l.getInstance().on("changeVolume_long", (function() {
                e.volume = u.getInstance().longVolume
              }), this._audioNode);
              break;
            case g.shot:
              this.volume = u.getInstance().shotVolume, l.getInstance().on("changeVolume_shot", (function() {
                e.volume = u.getInstance().shotVolume
              }), this._audioNode)
          }
        }, n.play = function(e, t) {
          var n = this;
          void 0 === e && (e = !0), void 0 === t && (t = !0), !e && this.playing || (this.addNode(), this._audioClip ? this._soundType == g.shot ? (this._audioSource.playOneShot(this._audioClip), this._audioSource.volume = this._volume, "__btn__" == this._audioNode.name && h.instance.vibrate()) : (this._audioSource.clip = this._audioClip, this._audioSource.loop = t, this._audioSource.play(), this._audioSource.volume = this._volume) : this.isNet ? s.loadRemote(this._url, (function(i, o) {
            i ? c.log(i) : (n._audioClip = o, d.getInstance().allAudio.push(n._audioClip), n.play(e, t))
          })) : r.load(this._url, (function(i, o) {
            i ? c.log(i) : (n._audioClip = o, n.play(e, t))
          })))
        }, n.stop = function() {
          this._audioSource && this._audioSource.stop()
        }, n.pause = function() {
          this._audioSource && this._audioSource.pause()
        }, n.resume = function() {
          this._audioSource.play()
        }, t(e, [{
          key: "volume",
          set: function(e) {
            this._volume = e, this._audioNode && (this._audioSource.volume = this._volume)
          }
        }, {
          key: "isNet",
          get: function() {
            return "http" == this._url.slice(0, 4)
          }
        }, {
          key: "audioSource",
          get: function() {
            return this._audioSource
          }
        }, {
          key: "currentTime",
          get: function() {
            return this._audioSource.currentTime
          }
        }, {
          key: "duration",
          get: function() {
            return this._audioSource.duration
          }
        }, {
          key: "playing",
          get: function() {
            return this._audioSource && this._audioSource.playing
          }
        }]), e
      }()), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/AudioManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Singleton.ts", "./Audio.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, n = e.createClass
    }, function(e) {
      i = e.cclegacy, o = e.AudioClip, a = e.resources, s = e.Node, r = e.director, c = e.AudioSource
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }],
    execute: function() {
      i._RF.push({}, "876e7/9H1lC7KFWetzGKnwT", "AudioManager", void 0), e("AudioType", function(e) {
        return e[e.Music = 0] = "Music", e[e.Effect = 1] = "Effect", e
      }({})), e("default", function(e) {
        function i() {
          var t;
          (t = e.call(this) || this)._audioSource = void 0;
          var n = new s;
          return n.name = "__AudioManager__", r.getScene().addChild(n), r.addPersistRootNode(n), t._audioSource = n.addComponent(c), d.getInstance().on("changeVolume_long", (function() {
            t._audioSource.volume = l.getInstance().longVolume
          }), n), d.getInstance().on("changeVolume_shot", (function() {
            t._audioSource.volume = l.getInstance().shotVolume
          }), n), t
        }
        t(i, e);
        var u = i.prototype;
        return u.playOneShot = function(e, t) {
          var n = this;
          void 0 === t && (t = 1), e instanceof o ? this._audioSource.playOneShot(e, t) : a.load(e, (function(e, i) {
            e ? console.log(e) : n._audioSource.playOneShot(i, t)
          }))
        }, u.play = function(e, t, n) {
          void 0 === t && (t = 1), void 0 === n && (n = !0), e instanceof o && (this._audioSource.clip = e, this._audioSource.play(), this._audioSource.volume = t, this._audioSource.loop = n)
        }, u.stop = function() {
          this._audioSource.stop()
        }, u.pause = function() {
          this._audioSource.pause()
        }, u.resume = function() {
          this._audioSource.play()
        }, n(i, [{
          key: "audioSource",
          get: function() {
            return this._audioSource
          }
        }], [{
          key: "Instance",
          get: function() {
            return null == this._inst && (this._inst = new i), this._inst
          }
        }]), i
      }(u))._inst = void 0, i._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/bottomdiScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./GameConstant.ts", "./UserData.ts", "./SpriteFrame.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.Node, o = e._decorator, a = e.Component
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.GameEvent
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.default
    }],
    execute: function() {
      var l;
      n._RF.push({}, "106e84C4EFClJ8pz9hPRgOT", "bottomdiScript", void 0);
      var d = o,
        h = d.ccclass;
      d.property, e("bottomdiScript", h("bottomdiScript")(l = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).isKong = !0, t._index = null, t
        }
        t(n, e);
        var o = n.prototype;
        return o.onLoad = function() {
          this.node.on(i.EventType.TOUCH_END, this.touchEnd, this)
        }, o.start = function() {}, o.setLockUI = function(e) {
          e ? 1 == c.getInstance().nowSkin ? this.node.getChildByName("di").getComponent(u).setFrameByIndex(1) : 2 == c.getInstance().nowSkin ? this.node.getChildByName("di").getComponent(u).setFrameByIndex(3) : 3 == c.getInstance().nowSkin && this.node.getChildByName("di").getComponent(u).setFrameByIndex(5) : 1 == c.getInstance().nowSkin ? this.node.getChildByName("di").getComponent(u).setFrameByIndex(0) : 2 == c.getInstance().nowSkin ? this.node.getChildByName("di").getComponent(u).setFrameByIndex(2) : 3 == c.getInstance().nowSkin && this.node.getChildByName("di").getComponent(u).setFrameByIndex(4)
        }, o.setIndex = function(e) {
          this._index = e
        }, o.showHave = function() {
          this.isKong = !0
        }, o.hideHave = function() {
          this.isKong = !1
        }, o.touchEnd = function() {
          if (this.isKong) {
            var e = this.node.parent.parent.children.indexOf(this.node.parent);
            s.getInstance().emit(r.touchBottom, {
              _index: e
            })
          } else s.getInstance().emit(r.touchDou, {
            _index: this._index,
            _x: -1,
            _y: -1
          }, this)
        }, n
      }(a)) || l), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/bottomItemScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./GameConstant.ts", "./AdManager.ts", "./gameModel.ts", "./bottomdiScript.ts", "./imgScript.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.Component
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.GameAudioDef, d = e.GameEvent, h = e.GameConstant
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.bottomdiScript
    }, function(e) {
      m = e.imgScript
    }],
    execute: function() {
      var v, y, w, b, C, I, N, _, S;
      a._RF.push({}, "1c1a0or0qJHHKK1+NMklZ0E", "bottomItemScript", void 0);
      var x = r,
        B = x.ccclass,
        L = x.property;
      e("bottomItemScript", (v = B("bottomItemScript"), y = L({
        type: s,
        tooltip: "item"
      }), w = L({
        type: s,
        tooltip: "imgNode"
      }), b = L({
        type: s,
        tooltip: "mask"
      }), v((N = t((I = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", N, o(t)), i(t, "imgNode", _, o(t)), i(t, "mask", S, o(t)), t.isLock = !1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.setIsLock = function(e) {
          var t = this;
          this.isLock = e, this.item.children.forEach((function(e) {
            e.getComponent(p).setLockUI(t.isLock)
          }))
        }, a.getAllKong = function() {
          var e = [];
          return this.item.children.forEach((function(t) {
            t.getComponent(p).isKong && e.push(t)
          })), e
        }, a.getAllItme = function() {
          var e = [];
          return this.item.children.forEach((function(t) {
            e.push(t)
          })), e
        }, a.getAllNode = function() {
          var e = [];
          return this.imgNode.children.forEach((function(t) {
            t.getComponent(m)._index && e.push(t)
          })), e
        }, a.getByColor = function(e) {
          var t = [];
          return this.imgNode.children.forEach((function(n) {
            n.getComponent(m)._index == e && t.push(n)
          })), t
        }, a.touchVideoUnlock = function() {
          var e = this;
          l.btn.play(), g.instance.showRewardVideo((function(t) {
            t && (e.mask.active = !1, e.setIsLock(!1), e.node.getChildByName("Particle2D_heng").active = !0, e.scheduleOnce((function() {
              e.node.getChildByName("Particle2D_heng") && (e.node.getChildByName("Particle2D_heng").active = !1)
            }), .5), l.unlock.play(), u.getInstance().emit(d.touchUnlockBottom))
          }), this, "解锁格子", h.isNoVideo, f.getInstance().SceneName)
        }, t
      }(c)).prototype, "item", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _ = t(I.prototype, "imgNode", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), S = t(I.prototype, "mask", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), C = I)) || C)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/bottomScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./GameConstant.ts", "./bottomItemScript.ts", "./UserData.ts", "./imgScript.ts", "./bottomdiScript.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.sys, u = e.ScrollView, l = e.Layout, d = e.instantiate, h = e.Component
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameEvent
    }, function(e) {
      p = e.bottomItemScript
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.imgScript
    }, function(e) {
      y = e.bottomdiScript
    }],
    execute: function() {
      var w, b, C, I, N, _, S, x, B;
      a._RF.push({}, "6ead4B0Xi1FV4NJj/cr8UhB", "bottomScript", void 0);
      var L = r,
        k = L.ccclass,
        D = L.property;
      e("bottomScript", (w = k("bottomScript"), b = D({
        type: s,
        tooltip: "ScrollView"
      }), C = D({
        type: s,
        tooltip: "mainNode"
      }), I = D({
        type: s,
        tooltip: "bottomItem"
      }), w((S = t((_ = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "ScrollView", S, o(t)), i(t, "mainNode", x, o(t)), i(t, "bottomItem", B, o(t)), t.unlockNum = 1, t.pointNum = 0, t.maxNum = 3, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          c.isBrowser && window.location && "https:" == window.location.protocol ? 1 == m.getInstance().gameLv ? (this.ScrollView.getComponent(u).enabled = !1, this.mainNode.parent = this.node, this.mainNode.y = 0) : (this.maxNum = 999, this.mainNode.getComponent(l).paddingTop = 45) : (this.ScrollView.getComponent(u).enabled = !1, this.mainNode.parent = this.node, this.mainNode.y = 0), g.getInstance().on(f.touchUnlockBottom, this.showUnlock, this);
          for (var e = 0; e < this.unlockNum + 1; e++) {
            var t = d(this.bottomItem);
            t.active = !0, t.parent = this.mainNode, e == this.unlockNum ? (t.getComponent(p).setIsLock(!0), t.getChildByName("mask").active = !0) : t.getComponent(p).setIsLock(!1)
          }
          for (var n = 0; n < this.unlockNum; n++) this.pointNum += this.node.children[n].children.length
        }, a.start = function() {}, a.showUnlock = function() {
          if (this.unlockNum += 1, this.unlockNum < this.maxNum) {
            var e = d(this.bottomItem);
            e.active = !0, e.parent = this.mainNode, e.getChildByName("mask").active = !0, e.getComponent(p).setIsLock(!0), this.pointNum += this.node.children[0].children.length
          }
        }, a.getAllKongNum = function() {
          for (var e = 0, t = 0; t < this.unlockNum; t++) e += this.mainNode.children[t].getComponent(p).getAllKong().length;
          return e
        }, a.getAllNode = function() {
          for (var e = [], t = 0; t < this.unlockNum; t++)
            for (var n = this.mainNode.children[t].getComponent(p).getAllNode(), i = 0; i < n.length; i++) e.push(n[i]);
          return e
        }, a.getAlldiNode = function() {
          for (var e = [], t = 0; t < this.unlockNum; t++)
            for (var n = this.mainNode.children[t].getComponent(p).getAllItme(), i = 0; i < n.length; i++) e.push(n[i]);
          return e
        }, a.showNodeTween = function(e) {
          console.log(e.length, "232345566");
          var t = this.getAllNode();
          t = t.concat(e);
          var n = this.getAlldiNode(),
            i = new Map,
            o = [];
          t.forEach((function(e) {
            var t = e.getComponent(v)._index;
            i.has(t) || (i.set(t, []), o.push(t)), i.get(t).push(e)
          }));
          var a = [];
          o.forEach((function(e) {
            var t = i.get(e);
            t && a.push.apply(a, t)
          }));
          var s = [],
            r = [];
          (t = a).forEach((function(t, n) {
            e.indexOf(t) < 0 && (s.push(n), r.push(t.getComponent(v).bottomNode))
          }));
          var c = [];
          return n.forEach((function(e, n) {
            n < t.length && c.push(e)
          })), r.forEach((function(e) {
            e && e.getComponent(y).showHave()
          })), {
            gotoNode: t,
            diNode: c,
            nowNode: s
          }
        }, a.getNodeByNum = function(e) {
          for (var t = [], n = 0; n < this.unlockNum; n++)
            for (var i = this.mainNode.children[n].getComponent(p).getAllKong(), o = 0; o < i.length; o++) t.length < e && t.push(i[o]);
          return t
        }, a.getNodeByColor = function(e) {
          for (var t = [], n = 0; n < this.unlockNum; n++)
            for (var i = this.mainNode.children[n].getComponent(p).getByColor(e), o = 0; o < i.length; o++) t.push(i[o]);
          return t
        }, t
      }(h)).prototype, "ScrollView", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = t(_.prototype, "mainNode", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), B = t(_.prototype, "bottomItem", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), N = _)) || N)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/btnScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./GlobalEventManager.ts", "./GameConstant.ts", "./AdManager.ts", "./UserData.ts", "./sdk-manager.ts", "./bottomScript.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.Label, u = e.Component
    }, function(e) {
      l = e.daojuType, d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameConstant, f = e.GameAudioDef, p = e.GameEvent
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.SdkManager
    }, function(e) {
      w = e.bottomScript
    }, function(e) {
      b = e.default
    }],
    execute: function() {
      var C, I, N, _, S, x, B, L, k, D, P;
      a._RF.push({}, "5e9d67Yw5hPDIgwwUqwLBQd", "btnScript", void 0);
      var A = r,
        T = A.ccclass,
        z = A.property;
      e("btnScript", (C = T("btnScript"), I = z({
        type: s,
        tooltip: "魔法棒"
      }), N = z({
        type: s,
        tooltip: "扫把"
      }), _ = z({
        type: s,
        tooltip: "吸铁石"
      }), S = z({
        type: s,
        tooltip: "bottom"
      }), C((L = t((B = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "mobang", L, o(t)), i(t, "saoba", k, o(t)), i(t, "xitieshi", D, o(t)), i(t, "bottom", P, o(t)), t.arr = [l.mfb, l.saoba, l.xts], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.showUI()
        }, a.showUI = function() {
          var e = this;
          this.node.children.forEach((function(t, n) {
            var i = d.getInstance().getDaojuNum(e.arr[n]);
            i > 0 ? (t.getChildByName("icon").active = !0, t.getChildByName("icon").getChildByName("Label").getComponent(c).string = i + "", t.getChildByName("ad").active = !1) : (t.getChildByName("icon").active = !1, t.getChildByName("ad").active = !0)
          }))
        }, a.touchMfb = function() {
          g.gameEnd || (this.mobang.getChildByName("ad").active ? (f.btn.play(), m.instance.showRewardVideo((function(e) {
            e && (h.getInstance().emit(p.useMobang), y.instance.reportCustomEvent("use_prop", {
              version_id: g.version,
              level_id: v.getInstance().gameLv,
              game_mode: d.getInstance().SceneName,
              prop_type: "魔法棒",
              ab_test: v.getInstance().userType,
              level_version: g.versionName,
              level_time: Math.floor(d.getInstance().gameTime)
            }))
          }), this, "魔法棒", g.isNoVideo, d.getInstance().SceneName)) : (d.getInstance().changeDaoju(this.arr[0], -1), this.showUI(), y.instance.reportCustomEvent("use_prop", {
            version_id: g.version,
            level_id: v.getInstance().gameLv,
            game_mode: d.getInstance().SceneName,
            prop_type: "魔法棒",
            ab_test: v.getInstance().userType,
            level_version: g.versionName,
            level_time: Math.floor(d.getInstance().gameTime)
          }), h.getInstance().emit(p.useMobang)))
        }, a.touchQc = function() {
          this.bottom.getComponent(w).getAllNode().length <= 0 ? b.instance.showTip("槽位已空") : g.gameEnd || (this.saoba.getChildByName("ad").active ? (f.btn.play(), m.instance.showRewardVideo((function(e) {
            e && (y.instance.reportCustomEvent("use_prop", {
              version_id: g.version,
              level_id: v.getInstance().gameLv,
              game_mode: d.getInstance().SceneName,
              prop_type: "扫把",
              ab_test: v.getInstance().userType,
              level_version: g.versionName,
              level_time: Math.floor(d.getInstance().gameTime)
            }), h.getInstance().emit(p.useSaoba))
          }), this, "扫把", g.isNoVideo, d.getInstance().SceneName)) : (d.getInstance().changeDaoju(this.arr[1], -1), this.showUI(), y.instance.reportCustomEvent("use_prop", {
            version_id: g.version,
            level_id: v.getInstance().gameLv,
            game_mode: d.getInstance().SceneName,
            prop_type: "扫把",
            ab_test: v.getInstance().userType,
            level_version: g.versionName,
            level_time: Math.floor(d.getInstance().gameTime)
          }), h.getInstance().emit(p.useSaoba)))
        }, a.touchXts = function() {
          g.gameEnd || (this.xitieshi.getChildByName("ad").active ? (f.btn.play(), m.instance.showRewardVideo((function(e) {
            e && (y.instance.reportCustomEvent("use_prop", {
              version_id: g.version,
              level_id: v.getInstance().gameLv,
              game_mode: d.getInstance().SceneName,
              prop_type: "吸铁石",
              ab_test: v.getInstance().userType,
              level_version: g.versionName,
              level_time: Math.floor(d.getInstance().gameTime)
            }), h.getInstance().emit(p.useXts))
          }), this, "吸铁石", g.isNoVideo, d.getInstance().SceneName)) : (d.getInstance().changeDaoju(this.arr[2], -1), this.showUI(), y.instance.reportCustomEvent("use_prop", {
            version_id: g.version,
            level_id: v.getInstance().gameLv,
            game_mode: d.getInstance().SceneName,
            prop_type: "吸铁石",
            ab_test: v.getInstance().userType,
            level_version: g.versionName,
            level_time: Math.floor(d.getInstance().gameTime)
          }), h.getInstance().emit(p.useXts)))
        }, t
      }(u)).prototype, "mobang", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), k = t(B.prototype, "saoba", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), D = t(B.prototype, "xitieshi", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), P = t(B.prototype, "bottom", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = B)) || x)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/collectBigPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Tween, u = e.Vec3, l = e.UIOpacity, d = e.tween, h = e.v3, g = e.Sprite, f = e.Component
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.GameViewDef, v = e.GameAudioDef
    }],
    execute: function() {
      var y, w, b, C;
      a._RF.push({}, "d7a2belmGlKGq0d68Enx6Cg", "collectBigPop", void 0);
      var I = s.ccclass,
        N = s.property;
      e("default", (y = N({
        type: r,
        tooltip: ""
      }), I((C = t((b = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "img", C, o(t)), t.popInDuration = .3, t.allspriteFrame = [], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.onEnable = function() {
          this.popIn()
        }, a.popIn = function() {
          c.stopAllByTarget(this.node), this.node.scale = new u(0, 0, 1), this.node.getComponent(l).opacity = 0, d(this.node).to(this.popInDuration, {
            scale: new u(1, 1, 1),
            position: h(0, 0, 0)
          }, {
            easing: "backOut"
          }).start(), d(this.node.getComponent(l)).to(this.popInDuration, {
            opacity: 255
          }).start()
        }, a.start = function() {
          this.img.getComponent(g).spriteFrame = m.collectBigPop.data.spriteFrame
        }, a.closeView = function() {
          var e = this;
          this.node.getChildByName("rect").active = !1, v.btn.play(), c.stopAllByTarget(this.node), this.node.scale = new u(1, 1, 1), this.node.getComponent(l).opacity = 255;
          var t = m.collectBigPop.data.wpos;
          d(this.node).to(this.popInDuration, {
            scale: new u(0, 0, 1),
            worldPosition: t
          }).start(), d(this.node.getComponent(l)).to(this.popInDuration, {
            opacity: 0
          }).call((function() {
            p.getInstance().enableView(e.node, !1)
          })).start()
        }, t
      }(f)).prototype, "img", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), w = b)) || w)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/collectInfoPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./GameConstant.ts", "./UserData.ts", "./SpriteFrame.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Tween, u = e.Vec3, l = e.UIOpacity, d = e.tween, h = e.v3, g = e.UITransform, f = e.assetManager, p = e.Component, m = e.instantiate, v = e.Label, y = e.SpriteFrame, w = e.Texture2D, b = e.Sprite, C = e.Layout
    }, function(e) {
      I = e.default
    }, function(e) {
      N = e.default
    }, function(e) {
      _ = e.GameViewDef, S = e.GameAudioDef, x = e.GameConstant
    }, function(e) {
      B = e.default
    }, function(e) {
      L = e.default
    }],
    execute: function() {
      var k, D, P, A, T, z, M, R, F, G;
      a._RF.push({}, "80b44IT7SFGXqFZsxbvYfeo", "collectInfoPop", void 0);
      var U = s.ccclass,
        E = s.property;
      e("default", (k = E({
        type: r,
        tooltip: ""
      }), D = E({
        type: r,
        tooltip: ""
      }), P = E({
        type: r,
        tooltip: ""
      }), A = E({
        type: r,
        tooltip: ""
      }), U((M = t((z = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", M, o(t)), i(t, "item1", R, o(t)), i(t, "content", F, o(t)), i(t, "lvLb", G, o(t)), t.popInDuration = .3, t.allimageAsset = [], t.pageId = 0, t.allspriteFrame = [], t.allLvid = [], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          _.collectInfoPop.data && (this.pageId = _.collectInfoPop.data.pageId, this.node.getChildByName("Node").setWorldPosition(_.collectInfoPop.data.pos))
        }, a.onEnable = function() {
          this.popIn()
        }, a.popIn = function() {
          c.stopAllByTarget(this.node.getChildByName("Node")), this.node.getChildByName("Node").scale = new u(.1, .1, 1), this.node.getChildByName("Node").getComponent(l).opacity = 255, d(this.node.getChildByName("Node")).to(this.popInDuration, {
            scale: new u(.3, .3, 1),
            y: this.node.getChildByName("Node").y + 1e3
          }).to(this.popInDuration / 2, {
            scale: new u(1, 1, 1),
            position: h(0, 0, 0)
          }, {
            easing: "backOut"
          }).start()
        }, a.start = function() {
          this.initCollect()
        }, a.initCollect = function() {
          for (var e = this, t = N.getInstance().getPageByZj(this.pageId), n = function(n) {
              e.scheduleOnce((function() {
                var i = m(e.item1);
                i.parent = e.content, i.active = !0, i.setSiblingIndex(0), e.allLvid.push(t[n].Lvid), i.getChildByName("mask").getChildByName("img").active = !0, i.getChildByName("Label").getComponent(v).string = t[n].Description, f.loadRemote(x.imgUrl + "level_main/" + t[n].foldername + "/" + t[n].resname + ".jpg?t=" + Date.now(), (function(n, o) {
                  if (!n && e.node && e.node.isValid) {
                    var a = new y,
                      s = new w;
                    s.image = o, e.allimageAsset.push(o), a.texture = s, i.getChildByName("mask").getChildByName("img").getComponent(b).spriteFrame = a, t.length
                  }
                })), n <= 1 ? (i.getComponent(l).opacity = 255, 1 == n && (i.getChildByName("Label").active = !1, e.scheduleOnce((function() {
                  d(i).to(.2, {
                    y: i.y - 501.5 + 50
                  }).call((function() {
                    i.getChildByName("Label").active = !0, e.content.children.reverse(), e.content.getComponent(C).enabled = !0, e.onShowImg(), e.node.getChildByName("Node").getChildByName("close").active = !0
                  })).start()
                }), .4))) : i.getComponent(l).opacity = 0, t[n].Lvid < B.getInstance().gameLv || (i.getChildByName("di").getComponent(L).setFrameByIndex(1), i.getChildByName("mask").getChildByName("img").active = !1)
              }), .05)
            }, i = 0; i < t.length; i++) n(i)
        }, a.touchend = function(e) {}, a.onShowImg = function() {
          this.content.children.forEach((function(e) {
            var t = e.parent.parent.getComponent(g).convertToNodeSpaceAR(e.getWorldPosition());
            t.y < -1300 || t.y > 1300 ? e.getComponent(l).opacity = 0 : e.getComponent(l).opacity = 255
          }))
        }, a.closeView = function() {
          var e = this;
          S.btn.play(), c.stopAllByTarget(this.node.getChildByName("Node")), this.node.getChildByName("Node").scale = new u(1, 1, 1), this.node.getChildByName("Node").getComponent(l).opacity = 255;
          var t = _.collectInfoPop.data.pos;
          d(this.node.getChildByName("Node")).to(this.popInDuration, {
            scale: new u(0, 0, 1),
            worldPosition: t
          }).start(), d(this.node.getChildByName("Node").getComponent(l)).to(this.popInDuration, {
            opacity: 0
          }).call((function() {
            I.getInstance().enableView(e.node, !1)
          })).start()
        }, a.onDestroy = function() {
          this.allimageAsset.forEach((function(e) {
            f.releaseAsset(e)
          }))
        }, t
      }(p)).prototype, "item", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), R = t(z.prototype, "item1", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), F = t(z.prototype, "content", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), G = t(z.prototype, "lvLb", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), T = z)) || T)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/collectItem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserData.ts", "./gameModel.ts", "./GlobalEventManager.ts", "./AdManager.ts", "./GameConstant.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.assetManager, u = e.SpriteFrame, l = e.Texture2D, d = e.Sprite, h = e.Label, g = e.color, f = e.tween, p = e.UIOpacity, m = e.Component
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.GameConstant, I = e.GameAudioDef, N = e.GameEvent
    }, function(e) {
      _ = e.default
    }],
    execute: function() {
      var S, x, B, L, k, D, P, A, T, z, M, R, F, G, U, E, V, O;
      a._RF.push({}, "c615azAnSZL2ppkTHi9Mx8A", "collectItem", void 0);
      var j = s.ccclass,
        H = s.property;
      e("default", (S = H({
        type: r,
        tooltip: "nameLb"
      }), x = H({
        type: r,
        tooltip: "nameLb"
      }), B = H({
        type: r,
        tooltip: "yuan1"
      }), L = H({
        type: r,
        tooltip: "yuan"
      }), k = H({
        type: r,
        tooltip: "suo"
      }), D = H({
        type: r,
        tooltip: "touchBtn"
      }), P = H({
        type: r,
        tooltip: "videoBtn"
      }), A = H({
        type: r,
        tooltip: "coinBtn"
      }), j((M = t((z = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "img", M, o(t)), i(t, "nameLb", R, o(t)), i(t, "yuan1", F, o(t)), i(t, "yuan", G, o(t)), i(t, "suo", U, o(t)), i(t, "touchBtn", E, o(t)), i(t, "videoBtn", V, o(t)), i(t, "coinBtn", O, o(t)), t.zhutiData = null, t.SpriteFrame = null, t.imageAsset = null, t.imageAsset1 = null, t.SpriteFrame1 = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.init = function(e) {
          var t = this;
          this.zhutiData = e;
          var n = C.imgUrl + "zhutibao/" + this.zhutiData.foldername + "/" + this.zhutiData.resname;
          v.getInstance().colletLockArr.indexOf(this.zhutiData.id) < 0 && (n = C.imgUrl + "zhutibao/" + this.zhutiData.foldername + "/" + this.zhutiData.unluckname), c.loadRemote(n + ".png?t=" + Date.now(), (function(e, n) {
            if (!e && t.node && t.node.isValid) {
              var i = new u,
                o = new l;
              o.image = n, t.imageAsset = n, i.texture = o, t.SpriteFrame = i, t.img.getComponent(d).spriteFrame = t.SpriteFrame
            }
          })), this.nameLb.getComponent(h).string = this.zhutiData.name;
          var i = y.getInstance().getPageByZj(this.zhutiData.id);
          if (this.touchBtn.active = !1, this.videoBtn.active = !1, this.coinBtn.active = !1, 0 == this.zhutiData.unlucktype && v.getInstance().colletLockArr.indexOf(this.zhutiData.id) < 0 && (v.getInstance().data.colletLockArr.push(this.zhutiData.id), v.getInstance().save()), v.getInstance().colletLockArr.indexOf(this.zhutiData.id) < 0) this.nameLb.getComponent(h).outlineColor = g().fromHEX("#666666"), this.node.getChildByName("zhuti").active = !1, this.suo.active = !0, this.yuan.active = !1, this.yuan1.active = !1, 1 == this.zhutiData.unlucktype ? (this.videoBtn.active = !0, v.getInstance().colletVideoNumArr[this.zhutiData.id] || (v.getInstance().colletVideoNumArr[this.zhutiData.id] = 0), this.videoBtn.getChildByName("Label").getComponent(h).string = "(" + v.getInstance().colletVideoNumArr[this.zhutiData.id] + "/" + this.zhutiData.need.split(";")[0] + ")") : 2 == this.zhutiData.unlucktype && (this.coinBtn.active = !0, this.coinBtn.getChildByName("Label").getComponent(h).string = this.zhutiData.need.split(";")[1], v.getInstance().coin >= Number(this.zhutiData.need.split(";")[1]) ? this.coinBtn.getChildByName("Label").getComponent(h).color = g().fromHEX("#FFffff") : this.coinBtn.getChildByName("Label").getComponent(h).color = g().fromHEX("#574463")), this.img.getComponent(d).grayscale = !0;
          else {
            this.nameLb.getComponent(h).outlineColor = g().fromHEX("#000000"), this.node.getChildByName("zhuti").active = !0;
            var o = v.getInstance().colletPassArr[this.zhutiData.id] / i.length;
            this.suo.active = !1, this.yuan.active = !0, this.yuan1.active = !0, this.touchBtn.active = !0, this.videoBtn.active = !1, this.yuan.getChildByName("Label").getComponent(h).string = Math.floor(100 * o) + "%", this.yuan.getComponent(d).fillRange = o, this.img.getComponent(d).grayscale = !1
          }
        }, a.onDestroy = function() {
          this.clearImg()
        }, a.clearImg = function() {
          var e, t;
          this.imageAsset && c.releaseAsset(this.imageAsset), this.SpriteFrame && (null == (e = this.SpriteFrame.texture) || e.destroy(), this.SpriteFrame.destroy(), this.SpriteFrame = null), this.imageAsset1 && c.releaseAsset(this.imageAsset1), this.SpriteFrame1 && (null == (t = this.SpriteFrame1.texture) || t.destroy(), this.SpriteFrame1.destroy(), this.SpriteFrame1 = null)
        }, a.videoTouch = function() {
          var e = this;
          I.btn.play(), b.instance.showRewardVideo((function(t) {
            t && (v.getInstance().colletVideoNumArr[e.zhutiData.id] += 1, e.videoBtn.getChildByName("Label").getComponent(h).string = "(" + v.getInstance().colletVideoNumArr[e.zhutiData.id] + "/" + e.zhutiData.need.split(";")[0] + ")", v.getInstance().colletVideoNumArr[e.zhutiData.id] >= Number(e.zhutiData.need.split(";")[0]) && (v.getInstance().data.colletLockArr.push(e.zhutiData.id), v.getInstance().colletPassArr[e.zhutiData.id] || (v.getInstance().colletPassArr[e.zhutiData.id] = 0), v.getInstance().save(), e.showUnlock()))
          }), this, "解锁故事包", C.isNoVideo, y.getInstance().SceneName)
        }, a.coinTouch = function() {
          I.btn.play(), v.getInstance().coin >= Number(this.zhutiData.need.split(";")[1]) ? (v.getInstance().coin -= Number(this.zhutiData.need.split(";")[1]), v.getInstance().data.colletLockArr.push(this.zhutiData.id), v.getInstance().colletPassArr[this.zhutiData.id] || (v.getInstance().colletPassArr[this.zhutiData.id] = 0), v.getInstance().save(), this.showUnlock()) : _.instance.showTip("金币不足")
        }, a.showUnlock = function() {
          var e = this;
          this.node.getChildByName("sb").active = !0, f(this.node.getChildByName("sb").getComponent(p)).delay(.1).to(.1, {
            opacity: 255
          }).to(.1, {
            opacity: 0
          }).call((function() {
            e.node.getChildByName("sb").active = !1
          })).start();
          var t = y.getInstance().getPageByZj(this.zhutiData.id);
          this.node.getChildByName("zhuti").active = !0, this.nameLb.getComponent(h).outlineColor = g().fromHEX("#000000");
          var n = v.getInstance().colletPassArr[this.zhutiData.id] / t.length;
          this.suo.active = !1, this.yuan.active = !0, this.yuan1.active = !0, this.touchBtn.active = !0, this.videoBtn.active = !1, this.yuan.getChildByName("Label").getComponent(h).string = Math.floor(n) + "%", this.yuan.getComponent(d).fillRange = Math.floor(n) / 100, this.img.getComponent(d).grayscale = !1;
          var i = C.imgUrl + "zhutibao/" + this.zhutiData.foldername + "/" + this.zhutiData.resname;
          c.loadRemote(i + ".png?t=" + Date.now(), (function(t, n) {
            if (!t && e.node && e.node.isValid) {
              var i = new u,
                o = new l;
              o.image = n, e.imageAsset1 = n, i.texture = o, e.SpriteFrame1 = i, e.img.getComponent(d).spriteFrame = e.SpriteFrame1
            }
          }))
        }, a.touchEnd = function() {
          I.btn.play(), w.getInstance().emit(N.xzStory, this.zhutiData.id)
        }, t
      }(m)).prototype, "img", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), R = t(z.prototype, "nameLb", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), F = t(z.prototype, "yuan1", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), G = t(z.prototype, "yuan", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), U = t(z.prototype, "suo", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), E = t(z.prototype, "touchBtn", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), V = t(z.prototype, "videoBtn", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), O = t(z.prototype, "coinBtn", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), T = z)) || T)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/collectItem1.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./UserData.ts", "./gameModel.ts", "./Tools.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.SpriteFrame, u = e.Label, l = e.assetManager, d = e.Texture2D, h = e.Sprite, g = e.Component
    }, function(e) {
      f = e.GameConstant, p = e.GameAudioDef, m = e.gameType, v = e.GameSceneName
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }],
    execute: function() {
      var I, N, _, S, x, B, L, k, D, P;
      a._RF.push({}, "b3c55kOR1lKLp/M7VbBsHQV", "collectItem1", void 0);
      var A = s.ccclass,
        T = s.property;
      e("default", (I = T({
        type: r,
        tooltip: "img"
      }), N = T({
        type: r,
        tooltip: "nameLb"
      }), _ = T({
        type: r,
        tooltip: "mask"
      }), S = T({
        type: c,
        tooltip: "SpriteFrameMr"
      }), A((L = t((B = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "img", L, o(t)), i(t, "nameLb", k, o(t)), i(t, "mask", D, o(t)), i(t, "SpriteFrameMr", P, o(t)), t.zhutilevel = null, t.SpriteFrame = null, t.imageAsset = null, t._index = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.init = function(e, t) {
          var n = this;
          this.zhutilevel = e, this._index = t, this.nameLb.getComponent(u).string = this.zhutilevel.picname, console.log(y.getInstance().colletPassArr[this.zhutilevel.belong], this._index), y.getInstance().colletPassArr[this.zhutilevel.belong] < this._index ? this.mask.active = !0 : (this.mask.active = !1, l.loadRemote(f.imgUrl + "zhutibao/" + this.zhutilevel.foldername + "/" + this.zhutilevel.resname + ".jpg?t=" + Date.now(), (function(e, t) {
            if (e) n.SpriteFrame = n.SpriteFrameMr;
            else if (n.node && n.node.isValid) {
              var i = new c,
                o = new d;
              o.image = t, n.imageAsset = t, i.texture = o, n.SpriteFrame = i, n.img.getComponent(h).spriteFrame = n.SpriteFrame
            }
          })), y.getInstance().colletPassArr[this.zhutilevel.belong] == this._index || (this.node.getChildByName("title").active = !0))
        }, a.onDestroy = function() {
          var e;
          this.imageAsset && l.releaseAsset(this.imageAsset), this.SpriteFrame && this.SpriteFrame != this.SpriteFrameMr && (null == (e = this.SpriteFrame.texture) || e.destroy(), this.SpriteFrame.destroy(), this.SpriteFrame = null)
        }, a.touchItem = function() {
          p.btn.play(), this.mask.active ? C.instance.showTip("完成上一案件后解锁") : (f.gameType = m.story, w.getInstance().nowgameLv = this.zhutilevel.Lvid, b.startGame(v.gameScene))
        }, t
      }(g)).prototype, "img", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), k = t(B.prototype, "nameLb", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), D = t(B.prototype, "mask", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), P = t(B.prototype, "SpriteFrameMr", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = B)) || x)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/collectPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./ResManager.ts", "./GameConstant.ts", "./UserData.ts", "./Tools.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.UITransform, u = e.UIOpacity, l = e.Sprite, d = e.assetManager, h = e.SpriteFrame, g = e.Texture2D, f = e.Component, p = e.instantiate
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.GameSceneName, w = e.GameConstant
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }],
    execute: function() {
      var I, N, _, S, x, B;
      a._RF.push({}, "51d7dvOvlBE3bAgc6caU1tC", "collectPop", void 0);
      var L = s.ccclass,
        k = s.property;
      e("default", (I = k({
        type: r,
        tooltip: "item"
      }), N = k({
        type: r,
        tooltip: "content"
      }), L((x = t((S = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", x, o(t)), i(t, "content", B, o(t)), t.imageAsset = [], t.SpriteFrame = [], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.showUI()
        }, a.showUI = function() {
          for (var e = this, t = m.getInstance().configFm[0].levelNumber, n = function(t) {
              var n = t + 1,
                i = p(e.item);
              i.parent = e.content, i.active = !0, i.name = n + "";
              var o = i.getChildByName("img").getComponent(l);
              b.getInstance().gameLv <= t + 1 && !m.getInstance().checkIsOpenUser() ? (i.getChildByName("img").active = !1, i.getChildByName("noLock").active = !0) : t < 20 ? (i.getChildByName("img").active = !0, d.loadRemote(w.imgUrl + m.getInstance().fileName + "/" + n + ".png?t=" + Date.now(), (function(n, i) {
                if (!n && e.node && e.node.isValid) {
                  var a = new h,
                    s = new g;
                  s.image = i, e.imageAsset[t] = i, a.texture = s, e.SpriteFrame[t] = a, o.spriteFrame = a
                }
              }))) : i.getChildByName("img").active = !1, m.getInstance().checkIsOpenUser() && i.on(r.EventType.TOUCH_END, e.touchend, e)
            }, i = 0; i < t; i++) n(i);
          this.scheduleOnce((function() {
            e.onShowImg()
          }))
        }, a.touchend = function(e) {
          var t = e.target,
            n = Number(t.name);
          if (b.getInstance().gameLv = n, 1 == b.getInstance().nowSkin || m.getInstance().skinAsset) C.startGame(y.gameScene);
          else {
            var i = "img1";
            3 == b.getInstance().nowSkin && (i = "img2"), v.getInstance().loadRes("texture/" + i, "", (function(e, t) {
              e || (m.getInstance().skinAsset = t, C.startGame(y.gameScene))
            }), this)
          }
        }, a.onShowImg = function() {
          var e = this;
          this.content.children.forEach((function(t) {
            var n = t.parent.parent.getComponent(c).convertToNodeSpaceAR(t.getWorldPosition());
            if (n.y < -720 || n.y > 720) t.getComponent(u).opacity = 0;
            else {
              t.getComponent(u).opacity = 255;
              var i = Number(t.name) - 1,
                o = t.getChildByName("img").getComponent(l);
              !i || t.getChildByName("noLock").active || t.getChildByName("img").active || d.loadRemote(w.imgUrl + m.getInstance().fileName + "/" + t.name + ".png?t=" + Date.now(), (function(t, n) {
                if (!t && e.node && e.node.isValid) {
                  o.node.active = !0;
                  var a = new h,
                    s = new g;
                  s.image = n, e.imageAsset[i] = n, a.texture = s, e.SpriteFrame[i] = a, o.spriteFrame = a
                }
              }))
            }
          }))
        }, a.onDestroy = function() {
          this.imageAsset.forEach((function(e) {
            d.releaseAsset(e)
          })), this.SpriteFrame.forEach((function(e) {
            var t;
            null == (t = e.texture) || t.destroy(), e.destroy(), e = null
          }))
        }, t
      }(f)).prototype, "item", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), B = t(S.prototype, "content", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _ = S)) || _)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ConfigManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Singleton.ts", "./ResManager.ts", "./FMConfig.ts", "./Utils.ts"], (function(e) {
  var t, n, i, o, a, s, r, c;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.JsonAsset, o = e.assetManager
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.default
    }, function(e) {
      c = e.default
    }],
    execute: function() {
      n._RF.push({}, "36d6b3cFzhImIgzdCkPZjAA", "ConfigManager", void 0), e("Config", (function() {
        this.url = void 0, this.cls = void 0, this.bundle = void 0, this.name = void 0, this.localUrl = void 0, this.localPrefer = void 0
      }));
      var u = "config/framework/",
        l = [{
          name: "fm",
          url: u + "fm",
          cls: r,
          bundle: null,
          localUrl: u + "fm",
          localPrefer: !0
        }];
      e("default", function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).data = {}, t
        }
        t(n, e);
        var a = n.prototype;
        return a.loadConfigs = function(e, t) {
          this.loadSpecConfigs(l, e, t)
        }, a.loadSpecConfigs = function(e, t, n) {
          var i = this;
          if (e && 0 != e.length)
            for (var o = 0, a = [], s = function() {
                var s = e[r];
                if (!s.url || "" == s.url.trim()) return ++o == e.length && (null == t || t.call(n)), 1;
                a[r] = function(a, r) {
                  var c;
                  a && s.localUrl ? i.loadLocalConfig(s, (function(a, r) {
                    var c;
                    o++, !a && r.json && "" != r.json.toString() && (null == (c = s.cls) || c.getInstance().init(r.json), null != s.name && (i.data[s.name] = r.json)), o == e.length && (null == t || t.call(n))
                  }), i, s.localUrl) : (o++, !a && r.json && "" != r.json.toString() && (null == (c = s.cls) || c.getInstance().init(r.json), null != s.name && (i.data[s.name] = r.json)), o == e.length && (null == t || t.call(n)))
                }, !s.localPrefer && c.isRemoteUrl(s.url) ? i.loadRemoteConfig(s, a[r]) : i.loadLocalConfig(s, a[r], i, s.localUrl)
              }, r = 0; r < e.length; r++) s();
          else null == t || t.call(n)
        }, a.clearData = function(e) {
          this.data[e] && delete this.data[e]
        }, a.loadLocalConfig = function(e, t, n, o) {
          s.getInstance().loadRes(null != o ? o : e.url, e.bundle, t, n, i)
        }, a.loadRemoteConfig = function(e, t) {
          var n = e.url;
          console.log(window.location.href, window.location.href.includes("8080")), window.location.href.includes("8080") ? o.loadRemote(n.replace("https", "http") + "?t=" + Date.now(), t) : o.loadRemote(e.url + "?t=" + Date.now(), t)
        }, n
      }(a)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/configs.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "6da0bLB+jZOtIM1XlpE2zVp", "configs", void 0), e("LevelConfigs", [{
        Lvid: 1,
        group: ["水果", "餐具", "交通工具"],
        answer: [
          ["苹果", "香蕉", "梨子", "凤梨"],
          ["筷子", "碗", "勺子", "刀叉"],
          ["自行车", "飞机", "火车", "轮船"]
        ]
      }, {
        Lvid: 2,
        group: ["凡人修仙传", "甄嬛传", "金属工具", "球类"],
        answer: [
          ["韩立", "南宫婉", "厉飞雨", "紫灵仙子"],
          ["甄嬛", "华妃", "沈眉庄", "乌雅成璧"],
          ["钢锤", "扳手", "钳子", "锯"],
          ["乒乓球", "篮球", "足球", "网球"]
        ]
      }, {
        Lvid: 3,
        group: ["褒义词", "贬义词", "家人", "洗漱用品"],
        answer: [
          ["善良", "勤奋", "积极", "优秀"],
          ["腐败", "受贿", "堕落", "顽固"],
          ["父亲", "母亲", "哥哥", "姐姐"],
          ["牙膏", "香皂", "洗发露", "护发素"]
        ]
      }, {
        Lvid: 4,
        group: ["可回收垃圾", "动物", "液体", "气体"],
        answer: [
          ["饮料瓶", "亚克力板", "皮带", "锅"],
          ["老虎", "狮子", "大象", "猫"],
          ["水", "油", "酒精", "果汁"],
          ["空气", "氮气", "氧气", "二氧化碳"]
        ]
      }, {
        Lvid: 5,
        group: ["周杰伦", "林俊杰", "金融行业", "四大名著"],
        answer: [
          ["饮料瓶", "亚克力板", "皮带", "锅"],
          ["老虎", "狮子", "大象", "猫"],
          ["水", "油", "酒精", "果汁"],
          ["空气", "氮气", "氧气", "二氧化碳"]
        ]
      }]), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/CryptoExt.ts", ["cc", "./index.mjs_cjs=&original=.js", "./index.js"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }, null, function(e) {
      n = e.default
    }],
    execute: function() {
      t._RF.push({}, "e7326L4TwRD16YmZe8ak300", "CryptoExt", void 0);
      var i = e("CryptoExt", function() {
        function e() {}
        return e.aesEncrypt = function(e) {
          var t = n.enc.Utf8.parse(this.key),
            i = n.enc.Utf8.parse(this.iv);
          return n.AES.encrypt(e, t, {
            iv: i,
            mode: n.mode.CBC,
            padding: n.pad.Pkcs7
          }).toString()
        }, e.aesDecrypt = function(e) {
          var t = n.enc.Utf8.parse(this.key),
            i = n.enc.Utf8.parse(this.iv);
          return n.AES.decrypt(e, t, {
            iv: i,
            mode: n.mode.CBC,
            padding: n.pad.Pkcs7
          }).toString(n.enc.Utf8)
        }, e
      }());
      i.key = "cl1NOrtWJU0gmVrA", i.iv = "X1KiSYx17wufTOkZ", t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/DataDef.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "6f6c0kwRjhHTZB69KpjDPdV", "DataDef", void 0), e("GameconfigData", (function() {
        this.powermax = void 0, this.jiazhuo = void 0, this.shoucang = void 0, this.dingyue = void 0, this.powertime = void 0, this.powernumber = void 0, this.goldnumber = void 0, this.cebianlan = void 0, this.share = void 0, this.adgoldnumber = void 0, this.adtime = void 0
      })), e("LevelData", (function() {
        this.id = void 0, this.levelData = void 0, this.levelData1 = void 0, this.time = void 0, this.type = void 0, this.gold = void 0
      })), e("leveldayData", (function() {
        this.id = void 0, this.day = void 0, this.level1 = void 0, this.level2 = void 0, this.level3 = void 0, this.level4 = void 0, this.level5 = void 0, this.level6 = void 0, this.level7 = void 0, this.price1 = void 0, this.price2 = void 0, this.price3 = void 0, this.price4 = void 0, this.price5 = void 0, this.price6 = void 0, this.price7 = void 0, this.gift1 = void 0, this.gift2 = void 0, this.gift3 = void 0, this.gift4 = void 0, this.gift5 = void 0, this.gift6 = void 0, this.gift7 = void 0
      })), e("skinData", (function() {
        this.id = void 0, this.name = void 0, this.type = void 0, this.number = void 0
      })), e("itemData", (function() {
        this.id = void 0, this.name = void 0
      })), e("configfmData", (function() {
        this.id = void 0, this.versionName = void 0, this.priority = void 0, this.pngName = void 0, this.URL = void 0, this.check = void 0, this.skin = void 0, this.power = void 0, this.note = void 0, this.mode = void 0, this.levelNumber = void 0, this.ttAdTime = void 0
      })), e("CheckData", (function() {
        this.id = void 0, this.reward = void 0
      })), e("dayPuzzleGiftData", (function() {
        this.id = void 0, this.day = void 0, this.gift = void 0, this.doc = void 0
      })), e("URL_dayData", (function() {
        this.id = void 0, this.day = void 0, this.gift = void 0, this.doc = void 0
      })), e("URL_subData", (function() {
        this.id = void 0, this.tpye = void 0
      })), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/daychallenge.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./SpriteFrame.ts", "./Tools.ts", "./RewardItem.ts", "./ResManager.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.UITransform, l = e.instantiate, d = e.color, h = e.Layout, g = e.Component
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.GameConstant, v = e.GameAudioDef, y = e.GameEvent, w = e.GameSceneName
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.default
    }, function(e) {
      N = e.default
    }, function(e) {
      _ = e.RewardItem
    }, function(e) {
      S = e.default
    }, function(e) {
      x = e.default
    }],
    execute: function() {
      var B, L, k, D, P, A, T, z, M, R, F, G, U, E, V, O, j, H, W, K, Y, q, X, Z, J, Q;
      a._RF.push({}, "30398oAObBAmIGQdm4x7Qel", "daychallenge", void 0);
      var $ = s.ccclass,
        ee = s.property;
      e("default", (B = ee({
        type: r,
        tooltip: "每日挑战的item"
      }), L = ee({
        type: r,
        tooltip: ""
      }), k = ee({
        type: r,
        tooltip: "开始挑战按钮"
      }), D = ee({
        type: r,
        tooltip: "补卡按钮"
      }), P = ee({
        type: r,
        tooltip: "下方的累积奖励node"
      }), A = ee({
        type: r,
        tooltip: "进度条"
      }), T = ee({
        type: r,
        tooltip: "累计奖励的item的 Node"
      }), z = ee({
        type: r,
        tooltip: "月"
      }), M = ee({
        type: r,
        tooltip: "年"
      }), R = ee({
        type: r,
        tooltip: "rewardItem"
      }), F = ee({
        type: r,
        tooltip: "rewardPop"
      }), G = ee({
        type: r,
        tooltip: "rewardNode"
      }), $((V = t((E = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", V, o(t)), i(t, "mainNode", O, o(t)), i(t, "starttz", j, o(t)), i(t, "buka", H, o(t)), i(t, "dayNode", W, o(t)), i(t, "line", K, o(t)), i(t, "itemNode", Y, o(t)), i(t, "dayLabel", q, o(t)), i(t, "monthLb", X, o(t)), i(t, "rewardItem", Z, o(t)), i(t, "rewardPop", J, o(t)), i(t, "rewardNode", Q, o(t)), t.nowId = 0, t.lastItme = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          this.starttz.on(r.EventType.TOUCH_START, this.touchStart, this), this.starttz.on(r.EventType.TOUCH_CANCEL, this.touchHUifu, this), this.starttz.on(r.EventType.TOUCH_END, this.startTzBtn, this), this.buka.on(r.EventType.TOUCH_START, this.touchStart1, this), this.buka.on(r.EventType.TOUCH_CANCEL, this.touchHUifu1, this), this.buka.on(r.EventType.TOUCH_END, this.bukaTzBtn, this)
        }, a.start = function() {
          this.showUI(), this.showReward()
        }, a.showReward = function() {
          var e = f.getInstance().dayPuzzleGift;
          console.log(f.getInstance().dayPuzzleGift);
          for (var t = 0, n = !1, i = 0; i < e.length; i++) {
            var o = this.itemNode.children[i];
            e[i].day;
            var a = 0;
            i && (a = e[i - 1].day), o.name = i + "";
            var s = 129.4 / (e[i].day - a);
            o.getChildByName("Label").getComponent(c).string = e[i].day + "", C.getInstance().dayTzArr.length >= e[i].day ? (t += 129.4, C.getInstance().dayTzRewardArr.indexOf(e[i].day) >= 0 ? o.getChildByName("gou").active = !0 : o.on(r.EventType.TOUCH_END, this.touchReward, this)) : (n || (n = !0, t += 0 == i ? s * C.getInstance().dayTzArr.length : s * (C.getInstance().dayTzArr.length - e[i - 1].day)), o.on(r.EventType.TOUCH_END, this.touchShowReward, this))
          }
          console.log(t, "1111111111"), this.line.getComponent(u).width = t
        }, a.touchReward = function(e) {
          for (var t = e.target, n = t.name, i = f.getInstance().dayPuzzleGift[n], o = i.gift, a = [], s = 0; s < o.length; s++) {
            var c = o[s].split(";");
            switch (c[0]) {
              case "1":
              case "2":
              case "3":
                f.getInstance().changeDaoju(Number(c[0]) - 1, 1 * Number(c[1])), a.push({
                  type: Number(c[0]),
                  num: 1 * Number(c[1])
                });
                break;
              case "4":
                C.getInstance().setGszVit(1 * Number(c[1])), a.push({
                  type: Number(c[0]),
                  num: 1 * Number(c[1])
                });
                break;
              case "5":
                C.getInstance().coin += 1 * Number(c[1]), a.push({
                  type: Number(c[0]),
                  num: 1 * Number(c[1])
                })
            }
          }
          var u = "恭喜获得";
          a.forEach((function(e, t) {
            var n = f.getInstance().getDjNameByItem(e.type);
            t == a.length - 1 ? u += n + "x" + e.num : u += n + "x" + e.num + ","
          })), x.instance.showTip(u), t.getChildByName("gou").active = !0, C.getInstance().data.dayTzRewardArr.push(i.day), C.getInstance().save(), t.off(r.EventType.TOUCH_END, this.touchReward, this)
        }, a.touchShowReward = function(e) {
          for (var t = e.target, n = t.name, i = f.getInstance().dayPuzzleGift[n].gift.split(","), o = [], a = 0; a < i.length; a++) {
            var s = i[a].split(";");
            switch (console.log(s, "1111", i[a]), s[0]) {
              case "1":
              case "2":
              case "3":
                f.getInstance().changeDaoju(Number(s[0]) - 1, 1 * Number(s[1])), o.push({
                  type: Number(s[0]),
                  num: 1 * Number(s[1])
                });
                break;
              case "4":
                C.getInstance().setGszVit(1 * Number(s[1])), o.push({
                  type: Number(s[0]),
                  num: 1 * Number(s[1])
                });
                break;
              case "5":
                C.getInstance().coin += 1 * Number(s[1]), o.push({
                  type: Number(s[0]),
                  num: 1 * Number(s[1])
                })
            }
          }
          this.rewardPop.active = !0, this.rewardPop.setWorldPosition(t.getWorldPosition()), this.rewardPop.y = -154, this.rewardPop.getChildByName("tiao_ku2").x = 0, t.parent.children.indexOf(t) == t.parent.children.length - 1 && (this.rewardPop.x -= 100, this.rewardPop.getChildByName("tiao_ku2").x = 100), this.rewardNode.removeAllChildren();
          for (var r = 0; r < o.length; r++) {
            var c = l(this.rewardItem);
            c.parent = this.rewardNode, c.active = !0, console.log(o[r]), c.getComponent(_).init(o[r])
          }
        }, a.showUI = function() {
          this.mainNode.removeAllChildren();
          var e = new Date,
            t = e.getFullYear(),
            n = e.getMonth() + 1;
          this.monthLb.getComponent(c).string = String(t).slice(-2) + "";
          var i = new Date(t, n, 0).getDate(),
            o = new Date(t, e.getMonth(), 1).getDay(),
            a = (new Date).getDate();
          this.dayLabel.getComponent(c).string = n + "", m.nowTzDay = a;
          for (var s = 0; s < i + o; s++) {
            var u = l(this.item);
            u.active = !0, s < o ? (u.name = "0", u.children.forEach((function(e) {
              e.active = !1
            }))) : (u.getChildByName("di").getComponent(I).setFrameByIndex(0), u.getChildByName("di").active = !0, u.name = s - o + 1 + "", C.getInstance().dayTzArr.indexOf(s - o + 1) >= 0 && (u.getChildByName("gou").active = !0, u.getChildByName("di").active = !1), u.on(r.EventType.TOUCH_START, this.touchitem, this), u.getChildByName("Label").getComponent(c).enableOutline = !0, u.getChildByName("Label").getComponent(c).outlineColor = d().fromHEX("#6d80b3"), u.getChildByName("Label").getComponent(c).color = d().fromHEX("#ffffff"), s - o + 1 > a ? (u.getChildByName("di").active = !1, u.getChildByName("Label").getComponent(c).enableOutline = !1, u.getChildByName("Label").getComponent(c).color = d().fromHEX("#B6B6B6")) : s - o + 1 == a && (u.getChildByName("di").getComponent(I).setFrameByIndex(1), u.getChildByName("Label").getComponent(c).enableOutline = !0, u.getChildByName("Label").getComponent(c).color = d().fromHEX("#ffffff"), u.getChildByName("Label").getComponent(c).outlineColor = d().fromHEX("#6d80b3"), this.lastItme = u, this.nowId = C.getInstance().dayNum + a, console.log(this.nowId, "1111"), f.getInstance().dayGameLv = this.nowId)), u.getChildByName("Label").getComponent(c).string = s - o + 1 + "", u.parent = this.mainNode
          }
          this.mainNode.getComponent(h).updateLayout(), this.starttz.active = C.getInstance().dayTzArr.indexOf(m.nowTzDay) < 0, this.buka.active = !1
        }, a.touchitem = function(e) {
          v.btn.play();
          var t = e.target,
            n = Number(t.name),
            i = (new Date).getDate();
          if (C.getInstance().dayTzArr.indexOf(n) < 0) {
            var o = Number(this.lastItme.name);
            this.lastItme != t && (t.getChildByName("di").getComponent(I).setFrameByIndex(1), this.lastItme.getChildByName("di").getComponent(I).setFrameByIndex(0), o == i || o < i ? (this.lastItme.getChildByName("Label").getComponent(c).enableOutline = !0, this.lastItme.getChildByName("Label").getComponent(c).color = d().fromHEX("#ffffff"), this.lastItme.getChildByName("Label").getComponent(c).outlineColor = d().fromHEX("#667ab1")) : (this.lastItme.getChildByName("Label").getComponent(c).enableOutline = !1, this.lastItme.getChildByName("Label").getComponent(c).color = d().fromHEX("#B6B6B6")), this.lastItme = t), !t.getChildByName("gou").active && n <= i ? n == i ? (m.nowTzDay = i, this.starttz.active = !0, this.buka.active = !1) : n < i && (m.nowTzDay = n, this.buka.active = !0, this.starttz.active = !1) : (this.buka.active = !1, this.starttz.active = !1), this.nowId = C.getInstance().dayNum + n, console.log(this.nowId, "2222"), f.getInstance().dayGameLv = this.nowId
          }
        }, a.bukaTzBtn = function() {
          var e = this;
          p.instance.showRewardVideo((function(t) {
            if (t)
              if (m.gameType = 2, 1 == C.getInstance().nowSkin || f.getInstance().skinAsset) N.startGame(w.gameScene);
              else {
                var n = "img1";
                3 == C.getInstance().nowSkin && (n = "img2"), S.getInstance().loadRes("texture/" + n, "", (function(e, t) {
                  e || (f.getInstance().skinAsset = t, b.getInstance().emit(y.showGc), N.startGame(w.gameScene))
                }), e)
              }
          }), this, "每日挑战视频补签", m.isNoVideo, f.getInstance().SceneName)
        }, a.startTzBtn = function() {
          if (m.gameType = 2, 1 == C.getInstance().nowSkin || f.getInstance().skinAsset) N.startGame(w.gameScene);
          else {
            var e = "img1";
            3 == C.getInstance().nowSkin && (e = "img2"), S.getInstance().loadRes("texture/" + e, "", (function(e, t) {
              e || (f.getInstance().skinAsset = t, b.getInstance().emit(y.showGc), N.startGame(w.gameScene))
            }), this)
          }
        }, a.touchStart = function() {
          v.btn.play(), this.scheduleOnce((function() {
            p.instance.vibrate()
          }), .1), p.instance.vibrate()
        }, a.touchHUifu = function() {}, a.touchStart1 = function() {
          v.btn.play(), this.scheduleOnce((function() {
            p.instance.vibrate()
          }), .1), p.instance.vibrate()
        }, a.touchHUifu1 = function() {}, t
      }(g)).prototype, "item", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), O = t(E.prototype, "mainNode", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), j = t(E.prototype, "starttz", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), H = t(E.prototype, "buka", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), W = t(E.prototype, "dayNode", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), K = t(E.prototype, "line", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Y = t(E.prototype, "itemNode", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), q = t(E.prototype, "dayLabel", [z], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), X = t(E.prototype, "monthLb", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Z = t(E.prototype, "rewardItem", [R], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), J = t(E.prototype, "rewardPop", [F], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Q = t(E.prototype, "rewardNode", [G], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), U = E)) || U)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/daylvitem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./SpriteFrame.ts", "./Tools.ts", "./ResManager.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.tween, l = e.Tween, d = e.assetManager, h = e.SpriteFrame, g = e.Texture2D, f = e.Sprite, p = e.Component
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.GameAudioDef, b = e.GameConstant, C = e.GameEvent, I = e.GameSceneName, N = e.GameViewDef
    }, function(e) {
      _ = e.default
    }, function(e) {
      S = e.default
    }, function(e) {
      x = e.default
    }, function(e) {
      B = e.default
    }, function(e) {
      L = e.default
    }, function(e) {
      k = e.default
    }],
    execute: function() {
      var D, P, A, T, z, M, R, F, G, U, E, V, O, j, H, W;
      a._RF.push({}, "6dadffks7VGSJkrb1oFtJ6s", "daylvitem", void 0);
      var K = s.ccclass,
        Y = s.property;
      e("default", (D = Y({
        type: r,
        tooltip: "img"
      }), P = Y({
        type: r,
        tooltip: "weizhi"
      }), A = Y({
        type: r,
        tooltip: "reward"
      }), T = Y({
        type: r,
        tooltip: "freeBtn"
      }), z = Y({
        type: r,
        tooltip: "videoBtn"
      }), M = Y({
        type: r,
        tooltip: "videoBtn"
      }), R = Y({
        type: r,
        tooltip: "Content"
      }), K((U = t((G = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "img", U, o(t)), i(t, "weizhi", E, o(t)), i(t, "reward", V, o(t)), i(t, "freeBtn", O, o(t)), i(t, "videoBtn", j, o(t)), i(t, "videoBtn1", H, o(t)), i(t, "Content", W, o(t)), t._index = null, t.dateStr = null, t.imageAsset = null, t.SpriteFrame = null, t.isNowDay = !1, t.noBtn = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          this.noBtn = this.node.getChildByName("noBtn"), this.noBtn.on(r.EventType.TOUCH_END, this.isPass, this)
        }, a.start = function() {
          this.videoBtn.on(r.EventType.TOUCH_END, this.unlockBtn, this), this.freeBtn.on(r.EventType.TOUCH_END, this.gotoGame, this), this.videoBtn1.on(r.EventType.TOUCH_END, this.videoUnlock, this)
        }, a.init = function(e, t, n) {
          void 0 === n && (n = !1), this._index = e, this.isNowDay = n, this.dateStr = t, this.showUI()
        }, a.showUI = function() {
          var e = this;
          this.reward.active = !1;
          var t = S.getInstance().getDataByDay(this.dateStr.day);
          if (this.videoBtn.active = !1, this.videoBtn1.active = !1, this.freeBtn.active = !0, t.state[this._index] <= 1) {
            this.freeBtn.active = !1, this.isNowDay ? this.videoBtn1.active = !0 : this.videoBtn.active = !0, this.weizhi.active = !0;
            var n = this.dateStr["price" + (this._index + 1)].split(",");
            if ("4" == n[0] ? (this.videoBtn.getChildByName("video").active = !0, this.videoBtn.getChildByName("coin").active = !1) : (this.videoBtn.getChildByName("video").active = !1, this.videoBtn.getChildByName("coin").active = !0), this.videoBtn.getChildByName("Label").getComponent(c).string = n[1], 6 == this._index) {
              var i = t.state.filter((function(e) {
                return e > 1
              })).length;
              i >= 6 ? (this.isNowDay ? this.videoBtn1.active = !0 : this.videoBtn.active = !0, this.node.getChildByName("suo").active = !1) : (this.node.getChildByName("Node").getChildByName("Label").getComponent(c).string = i + "", this.videoBtn1.active = !1, this.videoBtn.active = !1, this.node.getChildByName("suo").active = !0, this.node.on(r.EventType.TOUCH_END, this.touchUnlock, this))
            }
          } else 2 == t.state[this._index] ? (this.freeBtn.active = !1, this.reward.active = !0, this.noBtn.active = !0, this.reward.getComponent(x).setFrameByIndex(0), this.reward.on(r.EventType.TOUCH_END, this.touchReward, this), u(this.reward).to(.3, {
            angle: 10
          }).to(.3, {
            angle: -10
          }).union().repeatForever().start()) : 3 == t.state[this._index] && (this.freeBtn.active = !1, this.reward.active = !0, this.noBtn.active = !0, this.reward.getComponent(x).setFrameByIndex(1), this.reward.angle = 0, l.stopAllByTarget(this.reward));
          if (this.img.active = !0, this.weizhi.active = !1, d.loadRemote("https://cs.umgame.cn/PerlerBeads/level_day/" + this.dateStr["level" + (this._index + 1)] + ".png?t=" + Date.now(), (function(t, n) {
              if (!t && e.node && e.node.isValid) {
                var i = new h,
                  o = new g;
                o.image = n, e.imageAsset = n, i.texture = o, e.SpriteFrame = i, e.img.getComponent(f).spriteFrame = e.SpriteFrame
              }
            })), 6 == this._index) {
            var o = t.state.filter((function(e) {
              return e > 1
            })).length;
            o > 6 && (o = 6, this.node.getChildByName("suo").active = !1), this.node.getChildByName("Node").getChildByName("Label").getComponent(c).string = o + ""
          }
        }, a.gotoGame = function() {
          if (w.btn.play(), b.gameType = 2, v.getInstance().type2Arr.day = this.dateStr, v.getInstance().type2Arr._index = this._index, v.getInstance().dayGameLv = this._index + 1, 1 == S.getInstance().nowSkin || v.getInstance().skinAsset) B.startGame(I.gameScene);
          else {
            var e = "img1";
            3 == S.getInstance().nowSkin && (e = "img2"), L.getInstance().loadRes("texture/" + e, "", (function(e, t) {
              e || (v.getInstance().skinAsset = t, _.getInstance().emit(C.showGc), B.startGame(I.gameScene))
            }), this)
          }
        }, a.touchReward = function() {
          w.btn.play();
          var e = [],
            t = this.dateStr["gift" + (this._index + 1)].split(",");
          switch (t[0]) {
            case "1":
            case "2":
            case "3":
              v.getInstance().changeDaoju(Number(t[0]) - 1, 1 * Number(t[1])), e.push({
                type: Number(t[0]),
                num: 1 * Number(t[1])
              });
              break;
            case "4":
              S.getInstance().setGszVit(1 * Number(t[1])), e.push({
                type: Number(t[0]),
                num: 1 * Number(t[1])
              });
              break;
            case "5":
              S.getInstance().coin += 1 * Number(t[1]), e.push({
                type: Number(t[0]),
                num: 1 * Number(t[1])
              })
          }
          S.getInstance().setDataByDay(this.dateStr.day, this._index, 3);
          var n = "恭喜获得";
          e.forEach((function(t, i) {
            var o = v.getInstance().getDjNameByItem(t.type);
            i == e.length - 1 ? n += o + "x" + t.num : n += o + "x" + t.num + ","
          })), k.instance.showTip(n), this.reward.getComponent(x).setFrameByIndex(1), this.reward.off(r.EventType.TOUCH_END, this.touchReward, this), this.reward.angle = 0, l.stopAllByTarget(this.reward)
        }, a.isPass = function() {
          k.instance.showTip("此关已通过")
        }, a.unlockBtn = function() {
          w.btn.play();
          var e = this.dateStr["price" + (this._index + 1)].split(","),
            t = Number(e[1]);
          if ("4" == e[0])
            if (S.getInstance().getGszVit().vit >= t) {
              S.getInstance().setDataByDay(this.dateStr.day, this._index, 1), S.getInstance().setGszVit(-t), v.getInstance().type2Arr.day = this.dateStr, v.getInstance().type2Arr._index = this._index, v.getInstance().dayGameLv = this._index + 1;
              var n = {
                type: 1,
                nodePos: this.Content.getChildByName("bg").getWorldPosition(),
                gotoPos: this.videoBtn.getWorldPosition(),
                index: this._index
              };
              _.getInstance().emit(C.changeItem, n)
            } else m.getInstance().show(N.addTiliPop);
          else if (console.log(S.getInstance().coin, t, "11111111"), S.getInstance().coin >= t) {
            S.getInstance().setDataByDay(this.dateStr.day, this._index, 1), S.getInstance().coin -= t, v.getInstance().type2Arr.day = this.dateStr, v.getInstance().type2Arr._index = this._index, v.getInstance().dayGameLv = this._index + 1;
            var i = {
              type: 2,
              nodePos: this.Content.getChildByName("coin").getWorldPosition(),
              gotoPos: this.videoBtn.getWorldPosition(),
              index: this._index
            };
            _.getInstance().emit(C.changeItem, i)
          } else m.getInstance().show(N.addCoinPop)
        }, a.videoUnlock = function() {
          var e = this;
          w.btn.play(), y.instance.showRewardVideo((function(t) {
            t && (e.gotoGame(), S.getInstance().setDataByDay(e.dateStr.day, e._index, 1), e.showUI())
          }), this, "重新解锁", b.isNoVideo, v.getInstance().SceneName)
        }, a.touchUnlock = function() {
          w.btn.play(), this.node.getChildByName("suo") && this.node.getChildByName("suo").active && k.instance.showTip("需通关前6关解锁")
        }, a.onDestroy = function() {
          var e;
          this.imageAsset && d.releaseAsset(this.imageAsset), this.SpriteFrame && (null == (e = this.SpriteFrame.texture) || e.destroy(), this.SpriteFrame.destroy(), this.SpriteFrame = null)
        }, t
      }(p)).prototype, "img", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), E = t(G.prototype, "weizhi", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), V = t(G.prototype, "reward", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), O = t(G.prototype, "freeBtn", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), j = t(G.prototype, "videoBtn", [z], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), H = t(G.prototype, "videoBtn1", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), W = t(G.prototype, "Content", [R], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), F = G)) || F)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/dayNewChallenge.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./Tools.ts", "./ResManager.ts", "./dayNewChallengeItem.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.instantiate, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GameEvent, h = e.GameAudioDef, g = e.GameConstant, f = e.GameSceneName
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }],
    execute: function() {
      var b, C, I, N, _, S;
      a._RF.push({}, "a1df1Kk7dRN3ZoNbYWKNYVN", "dayNewChallenge", void 0);
      var x = s.ccclass,
        B = s.property;
      e("default", (b = B({
        type: r,
        tooltip: "content"
      }), C = B({
        type: r,
        tooltip: "item"
      }), x((_ = t((N = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "content", _, o(t)), i(t, "item", S, o(t)), t.dateArr = [], t.nowId = 0, t.lastItme = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          var e = this;
          p.getInstance().on(d.shwoItemEnd, (function(t) {
            if (t && t._index >= 0)
              if (h.btn.play(), g.gameType = 2, 1 == m.getInstance().nowSkin || l.getInstance().skinAsset) v.startGame(f.gameScene);
              else {
                var n = "img1";
                3 == m.getInstance().nowSkin && (n = "img2"), y.getInstance().loadRes("texture/" + n, "", (function(e, t) {
                  e || (l.getInstance().skinAsset = t, p.getInstance().emit(d.showGc), v.startGame(f.gameScene))
                }), e)
              }
          }), this)
        }, a.start = function() {
          this.showUI()
        }, a.showUI = function() {
          for (var e = l.getInstance().getNowDayChallenge(), t = 0; t < e.length; t++) {
            var n = c(this.item);
            n.active = !0, n.parent = this.content, n.getComponent(w).init(t, e[t])
          }
        }, t
      }(u)).prototype, "content", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), S = t(N.prototype, "item", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), I = N)) || I)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/dayNewChallengeItem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserData.ts", "./SpriteFrame.ts", "./daylvitem.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }],
    execute: function() {
      var g, f, p, m, v, y, w, b;
      a._RF.push({}, "94bad49pvxGi6jVrm2cPCVt", "dayNewChallengeItem", void 0);
      var C = s.ccclass,
        I = s.property;
      e("default", (g = I({
        type: r,
        tooltip: "Node 日期node"
      }), f = I({
        type: r,
        tooltip: "pointNode 7日icon"
      }), p = I({
        type: r,
        tooltip: "itemNode"
      }), C((y = t((v = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "dateNode", y, o(t)), i(t, "pointNode", w, o(t)), i(t, "itemNode", b, o(t)), t.nowId = 0, t.lastItme = null, t.dateArr = [], t._index = 0, t.dateStr = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.init = function(e, t) {
          this._index = e, this.dateStr = t, l.getInstance().getDataByDay(this.dateStr.day) || l.getInstance().dayChanllengeData.push({
            day: this.dateStr.day,
            state: [0, 0, 0, 0, 0, 0, 0]
          }), this.showUI()
        }, a.showUI = function() {
          var e = this;
          console.log("44444444");
          var t = l.getInstance().getDataByDay(this.dateStr.day),
            n = this.dateStr.day.split(".");
          this.dateNode.children[0].getComponent(c).string = n[0], this.dateNode.children[2].getComponent(c).string = n[1], this.dateNode.children[4].getComponent(c).string = n[2], this._index > 0 && (this.dateNode.children[this.dateNode.children.length - 1].active = !0), this.pointNode.children.forEach((function(n, i) {
            n.getChildByName("Label").getComponent(c).string = i + 1 + "", n.getComponent(d).setFrameByIndex(0), i == e.pointNode.children.length - 1 && (n.getChildByName("rewardIcon").active = !0), t.state[i] > 1 && (n.getComponent(d).setFrameByIndex(1), n.getChildByName("huizhang").active = !0, i == e.pointNode.children.length - 1 && (n.getComponent(d).setFrameByIndex(2), n.getChildByName("rewardIcon").active = !1))
          })), this.itemNode.children.forEach((function(t, n) {
            t.getComponent(h).init(n, e.dateStr, 0 != e._index)
          }))
        }, t
      }(u)).prototype, "dateNode", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), w = t(v.prototype, "pointNode", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), b = t(v.prototype, "itemNode", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), m = v)) || m)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/dinyuePop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts", "./UserData.ts", "./SpriteFrame.ts", "./gameModel.ts", "./sdk-manager.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GameConstant, h = e.GameAudioDef, g = e.GameEvent
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default, v = e.daojuTypeName, y = e.daojufrom
    }, function(e) {
      w = e.SdkManager
    }, function(e) {
      b = e.default
    }],
    execute: function() {
      var C, I, N, _, S, x;
      a._RF.push({}, "06370I4n2pHlZ0nVgtKu6gz", "dinyuePop", void 0);
      var B = s.ccclass,
        L = s.property;
      e("default", (C = L({
        type: r,
        tooltip: ""
      }), I = L({
        type: r,
        tooltip: "奖励"
      }), B((S = t((_ = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "btn", S, o(t)), i(t, "item", x, o(t)), t.type = 1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          if (this.btn.active = !0, this.btn.getChildByName("wenzi").getComponent(p).setFrameByIndex(0), this.type = 1, window.tt && window.tt.canIUse("checkFeedSubscribeStatus")) {
            var e = this;
            window.tt.checkFeedSubscribeStatus({
              type: "play",
              scene: 3,
              success: function(t) {
                console.log(t, t.status), t && (0 == t.status ? (e.btn.active = !0, e.btn.getChildByName("wenzi").getComponent(p).setFrameByIndex(0), e.type = 1) : f.getInstance().isGetDingyue || (e.btn.active = !0, e.btn.getChildByName("wenzi").getComponent(p).setFrameByIndex(1), e.type = 2))
              },
              fail: function(e) {
                console.log(e.errMsg)
              }
            })
          } else this.btn.active = !0, this.btn.getChildByName("wenzi").getComponent(p).setFrameByIndex(0), this.type = 1
        }, a.start = function() {
          w.instance.reportCustomEvent("subscribe_show", {
            version_id: d.version,
            level_id: f.getInstance().gameLv,
            game_mode: m.getInstance().SceneName
          }), this.showReward()
        }, a.showReward = function() {
          var e = m.getInstance().gameconfig[0].dingyue.split(",");
          this.item.getChildByName("img").getComponent(p).setFrameByIndex(Number(e[0]) - 1), this.item.getChildByName("Label").getComponent(c).string = "+" + e[1]
        }, a.touchBtn = function() {
          if (h.btn.play(), 2 == this.type) {
            var e = m.getInstance().gameconfig[0].dingyue.split(",");
            1 == Number(e[0]) ? w.instance.reportCustomEvent("Itemget", {
              version: d.version,
              LVid: m.getInstance().gamelv,
              gamemode: m.getInstance().SceneName,
              itemtype: v.timeStop,
              from: y.dingyue,
              ab_test: f.getInstance().userType
            }) : w.instance.reportCustomEvent("Itemget", {
              version: d.version,
              LVid: m.getInstance().gamelv,
              gamemode: m.getInstance().SceneName,
              itemtype: v.Tip,
              from: y.dingyue,
              ab_test: f.getInstance().userType
            }), m.getInstance().changeDaoju(Number(e[0]) - 1, Number(e[1])), f.getInstance().isGetDingyue = !0, f.getInstance().save(), b.getInstance().emit(g.dingyuegetReward), b.getInstance().emit(g.showDinyue), l.getInstance().enableView(this.node, !1)
          } else if (window.tt && window.tt.canIUse("requestFeedSubscribe")) {
            var t = this;
            window.tt.requestFeedSubscribe({
              type: "play",
              scene: 3,
              contentIDs: ["CONTENT13405443330"],
              success: function(e) {
                console.log(e, e.succes, "1111111111"), w.instance.reportCustomEvent("subscribe_success", {
                  version_id: d.version,
                  level_id: f.getInstance().gameLv,
                  game_mode: m.getInstance().SceneName
                }), w.instance.reportCustomEvent("opEvent", {
                  version: d.version,
                  LVid: m.getInstance().gamelv,
                  gamemode: m.getInstance().SceneName,
                  success: y.dingyue,
                  ab_test: f.getInstance().userType
                }), e.success && !f.getInstance().isGetDingyue && (t.btn.active = !0, t.btn.getChildByName("wenzi").getComponent(p).setFrameByIndex(1), t.type = 2)
              },
              fail: function(e) {
                console.log(e.errMsg)
              }
            })
          }
        }, a.closeView = function() {
          h.btn.play(), b.getInstance().emit(g.showDinyue), l.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "btn", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), x = t(_.prototype, "item", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), N = _)) || N)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/diScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./GlobalEventManager.ts", "./GameConstant.ts", "./UserData.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.Sprite, o = e.color, a = e.Node, s = e.UIOpacity, r = e._decorator, c = e.Component
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GameEvent
    }, function(e) {
      h = e.default
    }],
    execute: function() {
      var g;
      n._RF.push({}, "1b69dJwe6lFB5YKxgiwGHXR", "diScript", void 0);
      var f = r,
        p = f.ccclass;
      f.property, e("diScript", p("diScript")(g = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._index = null, t._x = null, t._y = null, t.isKong = !1, t.isWc = !1, t
        }
        t(n, e);
        var r = n.prototype;
        return r.onLoad = function() {}, r.start = function() {}, r.init = function(e, t, n) {
          this._index = e, this._x = t, this._y = n, this._index ? (2 == h.getInstance().nowSkin ? (this.node.getChildByName("img").getComponent(i).color = o().fromHEX(u.getInstance().colorArr[this._index]), this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame("柱子")) : (1 == h.getInstance().nowSkin || 3 == h.getInstance().nowSkin) && (this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame(u.getInstance().imgName[this._index] + "3")), this.node.on(a.EventType.TOUCH_END, this.touchEnd, this)) : (this.node.getComponent(s).opacity = 0, this.node.getChildByName("img").active = !1)
        }, r.setIsok = function() {
          this._index && this.node.off(a.EventType.TOUCH_END, this.touchEnd, this), 2 == h.getInstance().nowSkin ? (this.node.getChildByName("img").getComponent(i).color = o().fromHEX("#ffffff"), this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame(u.getInstance().imgName[this._index] + "1")) : 1 == h.getInstance().nowSkin ? this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame(u.getInstance().imgName[this._index] + "1") : 3 == h.getInstance().nowSkin && (this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame(u.getInstance().imgName[this._index] + "2")), this.isWc = !0
        }, r.showYundou = function() {
          this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame(u.getInstance().imgName[this._index] + "4")
        }, r.touchEnd = function() {
          console.log("touchidi"), l.getInstance().emit(d.touchDou, {
            _index: u.getInstance().imgColorArr[this._x][this._y],
            _x: this._x,
            _y: this._y
          }, this)
        }, r.isHavePoint = function() {
          u.getInstance().imgColorArr[this._x][this._y] ? this.isKong = !1 : this.isKong = !0
        }, r.isOk = function() {
          return this.isWc
        }, n
      }(c)) || g), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Encrypter.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "08caasPepNJu5MJgCk1bWmB", "Encrypter", void 0);
      var n = "oV17IPNRbPmladlE2Y2FCEK7xvfWujq74LKOHD6fIy0wN0BvVDIln1AwCzpTg9DHPovD7SrSZqZos2MN6g5HwXEm5nWPrUlZ9wJ+V/eYlhZscC4mdZ1IadrWeOTEoyRf",
        i = [1, 9, 10, 20, 30, 50, 8, 11, 90, 120, 110, 105, 33, 40, 46, 60],
        o = [8, 4, 11, 44, 66, 32, 8, 15, 74, 111, 108, 105, 58, 94, 73, 57];
      e("default", function() {
        function e() {}
        return e.aesEncode = function(e) {
          return e
        }, e.aesDecode = function(e) {
          return e
        }, e.md5 = function(e) {}, e.base64Encode = function(e) {}, e.base64Decode = function(e) {}, e.getPrivateKey = function() {
          var e = "";
          return i.forEach((function(t) {
            return e += n[t]
          })), e
        }, e.getIV = function() {
          var e = "";
          return o.forEach((function(t) {
            return e += n[t]
          })), e
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FloatingTipComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.Label, u = e.Tween, l = e.tween, d = e.Vec3, h = e.Component
    }],
    execute: function() {
      var g, f, p, m, v;
      a._RF.push({}, "b9506FsbxBJY7Ve8zA6Iy61", "FloatingTipComponent", void 0);
      var y = r,
        w = y.ccclass,
        b = y.property;
      e("default", (g = b({
        type: s,
        displayName: ""
      }), w((m = t((p = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "defaultLayerOrder", m, o(t)), i(t, "gameNode", v, o(t)), t.labelTip = void 0, t.srcY = void 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          this.init()
        }, a.init = function() {
          this.labelTip = this.gameNode.getComponentInChildren(c), this.srcY = 0
        }, a.show = function(e) {
          var t = this;
          this.labelTip || this.init(), console.log(e, "1111111"), this.labelTip.string = e, console.log(this.labelTip.node.active, this.labelTip.string, this.labelTip.node.getPosition()), this.gameNode.setPosition(this.gameNode.position.x, this.srcY, 0), u.stopAllByTarget(this.gameNode), l(this.gameNode).show().to(.25, {}).delay(1.5).to(.4, {
            position: new d(this.gameNode.position.x, this.srcY + 80, 0)
          }).hide().call((function() {
            t.node.active = !1
          })).start()
        }, t
      }(h)).prototype, "defaultLayerOrder", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 2
        }
      }), v = t(p.prototype, "gameNode", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), f = p)) || f)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FMConfig.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Singleton.ts"], (function(e) {
  var t, n, i, o;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, n = e.createClass
    }, function(e) {
      i = e.cclegacy
    }, function(e) {
      o = e.default
    }],
    execute: function() {
      i._RF.push({}, "4c7c7t/KHJAXJ9wan7Edd2r", "FMConfig", void 0);
      var a = e("FMConfigData", (function() {
        this.bundlesNeedPreload = [], this.configsNeedPreload = []
      }));
      e("default", function(e) {
        function i() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._data = new a, t
        }
        return t(i, e), i.prototype.init = function(e) {
          this._data = e
        }, n(i, [{
          key: "data",
          get: function() {
            return this._data
          }
        }]), i
      }(o)), i._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FollowDB.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "4908do1WKpGsLBkckImQNI1", "FollowDB", void 0), e("default", function() {
        function e() {
          this.env = window.tt
        }
        var t = e.prototype;
        return t.canUseFollow = function() {
          var e = this.env.getSystemInfoSync(!0).appName.toLowerCase();
          return "douyin_lite" == e || "douyin" == e
        }, t.follow = function(e) {
          var t;
          null == (t = this.env) || t.openAwemeUserProfile({
            success: function(t) {
              e && e(!0)
            },
            fail: function(t) {
              console.error("follow ", t), e && e(!1)
            }
          })
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/FollowWX.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "b299drTFOJIE7BgO7ejv+b7", "FollowWX", void 0), e("default", function() {
        function e() {
          this.env = window.wx
        }
        var t = e.prototype;
        return t.canUseFollow = function() {
          var e = this.env.getSystemInfoSync(!0).appName.toLowerCase();
          return "douyin_lite" == e || "douyin" == e
        }, t.follow = function(e) {
          var t;
          null == (t = this.env) || t.openAwemeUserProfile({
            success: function(t) {
              e && e(!0)
            },
            fail: function(t) {
              console.error("follow ", t), e && e(!1)
            }
          })
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/fuhuoPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./Tools.ts", "./sdk-manager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Label, c = e.Component
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.GameConstant, g = e.GameAudioDef, f = e.GameEvent, p = e.GameViewDef, m = e.GameSceneName
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.SdkManager
    }],
    execute: function() {
      var C, I, N, _, S, x;
      a._RF.push({}, "60f6dUFPrFE+o6TYepGnpRm", "fuhuoPop", void 0);
      var B = s.ccclass,
        L = s.property;
      e("default", (C = L({
        type: r,
        tooltip: "时间"
      }), I = L({
        type: r,
        tooltip: "进度"
      }), B((S = t((_ = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "timeLb", S, o(t)), i(t, "Label", x, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          var e = this;
          b.instance.reportCustomEvent("enter_relive", {
            version_id: h.version,
            level_id: y.getInstance().gameLv,
            game_mode: l.getInstance().SceneName,
            level_time: Math.floor(l.getInstance().gameTime),
            lose_type: "计时结束",
            level_version: h.versionName
          }), this.timeLb.string = "+" + l.getInstance().gameconfig[0].adtime, this.Label.string = 100 - Math.floor(l.getInstance().gameJinDu / l.getInstance().gameAllNum * 100) + "%", l.getInstance().isZidon && this.scheduleOnce((function() {
            e.touchFuhuo()
          }), 1.5)
        }, a.touchFuhuo = function() {
          var e = this;
          g.btn.play(), d.instance.showRewardVideo((function(t) {
            t && (v.getInstance().emit(f.gameFuhuo), e.closeView())
          }), this, "复活", h.isNoVideo, l.getInstance().SceneName)
        }, a.closeFuhuo = function() {
          g.btn.play(), u.getInstance().show(p.sureReStart), u.getInstance().enableView(this.node, !1)
        }, a.gotoLobby = function() {
          g.btn.play(), w.startGame(m.Lobby)
        }, a.closeView = function() {
          g.btn.play(), u.getInstance().enableView(this.node, !1)
        }, t
      }(c)).prototype, "timeLb", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), x = t(_.prototype, "Label", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), N = _)) || N)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GameConstant.ts", ["cc", "./AudioConfig.ts", "./ViewConstant.ts"], (function(e) {
  var t, n, i, o, a, s;
  return {
    setters: [function(e) {
      t = e.cclegacy, n = e.assetManager, i = e.Texture2D
    }, function(e) {
      o = e.AudioConfig, a = e.SoundType
    }, function(e) {
      s = e.ViewConfig
    }],
    execute: function() {
      t._RF.push({}, "514aajCi2ZCvYQBJgOVHD9V", "GameConstant", void 0);
      var r = e("GameConstant", (function() {}));
      r.resUrl = "https://cs.umgame.cn/play_bundle1/0.0.2_huanpi/", r.imgUrl = "https://cs.umgame.cn/PerlerBeads/", r.mubiaoImgUrl = "", r.soundUrl = "", r.prefabsUrl1 = "", r.gameScene = null, r.ttUserData = null, r.load_tt = !1, r.inSceneId = null, r.GAMENAME = "pindou_0402_wx_gz_wf", r.gameTime = 0, r.gameIndex = 0, r.gameSceneName = "", r.gameStop = !1, r.gameEnd = !1, r.isSceneRew = !1, r.configData = [], r.map_point = new Map, r.posArr = [
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        []
      ], r.planA = !1, r.isNoVideo = 1, r.startJs = !1, r.gameType = 1, r.loadSceneName = null, r.isFeedJoin = !1, r.feedNum = 3, r.isShoweDsk = !1, r.isShowZb = 1, r.version = "1.0.4", r.versionName = "", r.nowTzDay = null, r.canOption = !0, r.dangwei = -1;
      var c = e("gameType", function(e) {
          return e[e.game = 1] = "game", e[e.gamedayChallenge = 2] = "gamedayChallenge", e[e.gamePlay1 = 3] = "gamePlay1", e[e.gamePlay2 = 4] = "gamePlay2", e[e.gamePlay3 = 5] = "gamePlay3", e[e.story = 6] = "story", e
        }({})),
        u = (e("GameUIDef", (function() {})), e("SceneDef", (function() {})), e("gameScene", function(e) {
          return e.gameScene = "主游戏", e
        }({})), e("GameSceneName", function(e) {
          return e.gameScene = "gameScene", e.pindouScene = "pindouScene", e.Lobby = "Lobby", e
        }({})), e("GameViewDef", (function() {})));
      u.settingPop = new s("set_game", "prefabs_pop"), u.settingHomePop = new s("set_home", "prefabs_pop"), u.tipPop = new s("tipPop", "prefabs_pop"), u.fuhuoPop = new s("fuhuoPop", "prefabs_pop"), u.losePop = new s("losePop", "prefabs_pop"), u.winPop = new s("winPop", "prefabs_pop"), u.moreGamePop = new s("moreGamePop", "prefabs_pop"), u.reduceTiliPop = new s("reduceTiliPop", "prefabs_pop"), u.reduceHpPop = new s("reduceHpPop", "prefabs_pop"), u.addTiliPop = new s("addTiliPop", "prefabs_pop"), u.addCoinPop = new s("addCoinPop", "prefabs_pop"), u.addDeskPop = new s("gongneng_jjz", "prefabs_pop"), u.sceneRewPop = new s("gongneng_cbl", "prefabs_pop"), u.sharePop = new s("gongneng_share", "prefabs_pop"), u.dingyuePop = new s("gongneng_dingyue", "prefabs_pop"), u.daychallenge = new s("daychallenge", "prefabs_pop"), u.collectBigPop = new s("collectBigPop", "prefabs_pop"), u.collectInfoPop = new s("collectInfoPop", "prefabs_pop"), u.rankPop = new s("rankPop", "prefabs_pop"), u.RewardPop = new s("RewardPop", "prefabs_pop"), u.signPop = new s("signPop", "prefabs_pop"), u.levelPop = new s("levelPop", "prefabs_pop"), u.sureReStart = new s("sureReStart", "prefabs_pop"), u.skinPop = new s("skinPop", "prefabs_pop"), u.pindouPop = new s("pindouPop", "prefabs_pop"), u.xsflPop = new s("xsflPop", "prefabs_pop"), e("GameEvent", function(e) {
        return e.resetUI = "resetUI", e.initSdkSuccess = "initSdkSuccess", e.gameFuhuo = "gameFuhuo", e.hideGc = "hideGc", e.showGc = "showGc", e.startLuo = "startLuo", e.getRew = "getRew", e.shareGetReward = "shareGetReward", e.changeRedPoint = "changeRedPoint", e.opitem = "opitem", e.tipStr = "tipStr", e.showMain = "showMain", e.dingyuegetReward = "dingyuegetReward", e.onshow = "onshow", e.subAct = "subAct", e.showDinyue = "showDinyue", e.exchangeCoin = "exchangeCoin", e.gameLose = "gameLose", e.tzRank = "tzRank", e.openView = "openView", e.hideView = "hideView", e.resetGame = "resetGame", e.xzStory = "xzStory", e.closePage2 = "closePage2", e.tiaozhuan = "tiaozhuan", e.unlockLevel = "unlockLevel", e.touchDou = "touchDou", e.touchBottom = "touchBottom", e.touchUnlockBottom = "touchUnlockBottom", e.showSG = "showSG", e.useMobang = "useMobang", e.useSaoba = "useSaoba", e.useXts = "useXts", e.colorShowlight = "colorShowlight", e.showSkin = "showSkin", e.spineEnd = "spineEnd", e.touchBottomDou = "touchBottomDou", e.checkDouzi = "checkDouzi", e.openZidon = "openZidon", e.colseRank = "colseRank", e.openWin = "openWin", e.changeItem = "changeItem", e.shwoItemEnd = "shwoItemEnd", e
      }({})), e("SysEvent", function(e) {
        return e.changeVolume_long = "changeVolume_long", e.changeVolume_shot = "changeVolume_shot", e
      }({}));
      var l = e("GameAudioDef", (function() {}));
      l.bgm = new o("audio/bgm_home", a.long), l.bgm1 = new o("audio/bgm_game", a.long), l.btn = new o("audio/btn", a.shot), l.close = new o("audio/close", a.shot), l.select = new o("audio/select", a.shot), l.home1 = new o("audio/home1", a.shot), l.slot1 = new o("audio/slot1", a.shot), l.home2 = new o("audio/home2", a.shot), l.slot2 = new o("audio/slot2", a.shot), l.wand = new o("audio/wand", a.shot), l.broom = new o("audio/broom", a.shot), l.magnet = new o("audio/magnet", a.shot), l.unlock = new o("audio/unlock", a.shot), l.revive = new o("audio/relive", a.shot), l.win = new o("audio/win", a.shot), l.fish = new o("audio/fish", a.shot), l.djs = new o("audio/djs", a.long), l.over = new o("audio/over", a.long), l.qyz_bgm = new o("audio/qyz_bgm", a.long), e("audioList", {}), c = e("gameType", c || {}), e("ViedoType", {}), e("gameData", (function() {}));
      var d = e("headImgExt", ".head");
      e("headImg", function() {
        function e() {}
        return e.registerHeadImgLoader = function() {
          n.downloader.register(d, (function(e, t, n) {
            n(null, e)
          })), n.parser.register(d, e.downloadDomImage), n.factory.register(d, (function(e, t, n, o) {
            var a = null,
              s = null;
            try {
              (a = new i)._uuid = e, a._nativeUrl = e, a._nativeAsset = t
            } catch (e) {
              s = e
            }
            o && o(s, a)
          }))
        }, e.downloadDomImage = function(e, t, n) {
          var i = new Image;

          function o() {
            i.removeEventListener("load", o), i.removeEventListener("error", a), n && n(null, i)
          }

          function a() {
            i.removeEventListener("load", o), i.removeEventListener("error", a), n && n(new Error(e))
          }
          return "file:" !== window.location.protocol && (i.crossOrigin = "anonymous"), i.addEventListener("load", o), i.addEventListener("error", a), i.src = e, i
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/gameModel.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ConfigManager.ts", "./Singleton.ts", "./GameConstant.ts", "./UserData.ts", "./Tools.ts", "./Random.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, n = e.createForOfIteratorHelperLoose, i = e.extends, o = e.createClass
    }, function(e) {
      a = e.cclegacy, s = e.UITransform, r = e.Rect, c = e.sys, u = e.Vec3, l = e._decorator
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameConstant
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }],
    execute: function() {
      var v;
      a._RF.push({}, "4153aVb1UtLzbRxO8Pe0gwO", "gameModel", void 0);
      var y = function(e) {
          return e[e.Up = 0] = "Up", e[e.Down = 1] = "Down", e[e.Left = 2] = "Left", e[e.Right = 3] = "Right", e[e.LeftUp = 4] = "LeftUp", e[e.RightUp = 5] = "RightUp", e[e.LeftDown = 6] = "LeftDown", e[e.RightDown = 7] = "RightDown", e
        }(y || {}),
        w = (e("itemtype", function(e) {
          return e[e.addTime = 1] = "addTime", e[e.Tip = 2] = "Tip", e[e.wuxian = 3] = "wuxian", e[e.coin = 4] = "coin", e[e.fuhuo = 5] = "fuhuo", e[e.addTili = 6] = "addTili", e[e.fuhuoTili = 7] = "fuhuoTili", e
        }({})), e("daojuType", function(e) {
          return e[e.mfb = 0] = "mfb", e[e.saoba = 1] = "saoba", e[e.xts = 2] = "xts", e
        }({})), e("daojuTypeName", function(e) {
          return e.timeStop = "时停", e.Tip = "提示", e.Img = "提示", e
        }({})), e("daojufrom", function(e) {
          return e.video = "视频", e.cbl = "侧栏", e.adddesk = "加桌", e.dingyue = "订阅", e.share = "分享", e
        }({})), l),
        b = w.ccclass;
      w.property, e("default", b(v = function(e) {
        function a() {
          var t;
          return (t = e.call(this) || this).gameType = 0, t._code = null, t.nowgameLv = 1, t.isZidonPlay = !1, t.isShowChapin = null, t.isHttpSdkInit = !1, t.initSdkSuccess = !1, t.copyisNewUser = !1, t.isHuifuCunDang = !1, t.nowArr = [], t.tureArr = [], t.kuaiNum = 4, t.blockSizeX = 512, t.blockSizeY = 768, t.item = [], t.level = [], t.gameconfig = [], t.sign = [], t.dayPuzzleGift = [], t.URL_day = [], t.URL_sub = [], t.URL_p = [], t.skin = [], t.levelDay = null, t.configFm = [], t.gmConfig = [], t.isShowFp = !1, t.allAudio = [], t.dayUnlockLv = 3, t.dayGameLv = 1, t.colorArr = ["", "#6161e3", "#fe4235", "#9a4252", "#20a8da", "#f4ede3", "#575da6", "#4eebe9", "#fff2c8", "#45be30", "#fe8a11", "#f9c811", "#8431cd", "#ec4f92", "#545454", "#8b8b8b", "#a9db24", "#efb1bc", "#b75c23", "#208364", "#ecea1b", "#fbdbce", "#c65f97"], t.imgName = [], t.imgName1 = ["", "lan", "hong", "shenhong", "tianlan", "bai", "shenlan", "baolan", "naibai", "lv", "ju", "huang", "zi", "fen", "hei", "hui", "caolv", "qianfen", "zong", "shenlv", "lianghuang", "jufen", "blue"], t.imgName2 = ["", "lan", "hong", "shenhong", "tianlan", "bai", "shenlan", "baolan", "naibai", "lv", "ju", "huang", "zi", "fen", "hei", "hui", "caolv", "qianfen", "zong", "shenlv", "lianghuang", "jufen", "meihong"], t.imgName3 = ["", "lan", "hong", "shenhong", "tianlan", "bai", "shenlan", "baolan", "naibai", "lv", "ju", "huang", "zi", "fen", "hei", "hui", "caolv", "qianfen", "zong", "shenlv", "lianghuang", "jufen", "meifen"], t.diColorArr = [], t.diNodeArr = [], t.imgNodeArr = [], t.imgColorArr = [], t.gameColorArr = [], t.gameColorNodeArr = [], t.allOpNode = [], t.gameTime = 0, t.daylvid = 0, t.wuxianTime = !1, t.isShowGmNum = !1, t.gameNowLv = null, t.gameJinDu = 0, t.gameAllNum = 0, t.fileName = "ylt", t.skinAsset = null, t.nowGameConfigNum = 0, t.type2Arr = {
            day: null,
            _index: null
          }, t.isZidon = !1, t.zhibojianJoin = !1, t.initSuccess = !1, t.sdkConfig = {
            accessToken: "Id0czOot6TrorQFnXehlemaGH94ktD8u",
            autoTrack: {
              appLaunch: !0
            },
            name: "ge",
            enablePersistence: !1,
            debugMode: "none",
            enable_sync_attribution: !0,
            version: 2
          }, t.showGuochangEnd = !1, t._authBtn = null, t
        }
        t(a, e);
        var l = a.prototype;
        return l.init = function() {
          this.configFm = d.getInstance().data.configfm, this.level = d.getInstance().data.level, this.gameconfig = d.getInstance().data.power, this.gmConfig = d.getInstance().data.gmConfig, this.sign = d.getInstance().data.check, this.item = d.getInstance().data.item, this.dayPuzzleGift = d.getInstance().data.dayPuzzleGift, this.URL_day = d.getInstance().data.URL_day, this.URL_sub = d.getInstance().data.URL_sub, this.URL_p = d.getInstance().data.URL_p, this.skin = d.getInstance().data.skin, this.initSuccess = !0, console.log("init config", "初始化")
        }, l.isShowLobbyS = function() {
          //return !1
          return !0
        }, l.checkNowSkin = function() {
          for (var e = 0; e < this.skin.length; e++)
            if (1 == this.skin[e].type) {
              f.getInstance().nowSkin = this.skin[e].id;
              break
            }
        }, l.createWXAuthBtn = function(e, t) {
          window.wx && window.wx.getSetting({
            success: function(n) {
              if (n.authSetting["scope.userInfo"]) a.getInstance().clearAuthBtn();
              else if (a.getInstance()._authBtn) a.getInstance()._authBtn.show();
              else {
                var i = a.getInstance().getWxButtonRect(e);
                a.getInstance()._authBtn = window.wx.createUserInfoButton({
                  type: "text",
                  text: "",
                  style: {
                    left: i.x,
                    top: i.y,
                    width: i.width,
                    height: i.height,
                    lineHeight: i.height,
                    color: "#000000",
                    textAlign: "center",
                    fontSize: 16,
                    borderRadius: 4
                  }
                }), a.getInstance()._authBtn.onTap((function(e) {
                  console.log(e), e.userInfo && (a.getInstance().clearAuthBtn(), t())
                }))
              }
            },
            fail: function(e) {
              console.log(e)
            }
          })
        }, l.clearAuthBtn = function() {
          a.getInstance()._authBtn && (a.getInstance()._authBtn.destroy(), a.getInstance()._authBtn = null)
        }, l.hideAuthBtn = function() {
          a.getInstance()._authBtn && a.getInstance()._authBtn.hide()
        }, l.showAuthBtn = function() {
          a.getInstance()._authBtn && a.getInstance()._authBtn.show()
        }, l.getWxButtonRect = function(e) {
          if (!window.wx) return null;
          var t = window.wx.getSystemInfoSync(),
            n = t.screenWidth,
            i = t.screenHeight,
            o = n / 750,
            a = e.getComponent(s).contentSize,
            c = e.worldPosition,
            u = a.width * o,
            l = a.height * o,
            d = c.x * o - u / 2,
            h = i - c.y * o - l / 2;
          return new r(d, h, u, l)
        }, l.checkLevel = function() {}, l.getDjNameByItem = function(e) {
          for (var t = 0; t < this.item.length; t++)
            if (this.item[t].id == e) return this.item[t].name
        }, l.checkIsOpenUser = function() {
          if (c.isBrowser) return !0;
          for (var e = 0; e < this.gmConfig.length; e++)
            if (this.gmConfig[e] == f.getInstance().openId) return !0;
          //return !1 检查是否为白名单，自动免广告弹出GM作弊面板
          return !0

        }, l.getSuijiImg = function() {
          var e = m.range(0, this.level.length - 1);
          return this.level[e]
        }, l.getImgById = function(e) {
          console.log(this.level, "主线关卡游戏配置");
          for (var t = 0; t < this.level.length; t++)
            if (this.level[t].id == e) return this.level[t];
          return this.level[m.range(0, this.level.length - 1)]
        }, l.getPinDouById = function(e) {
          for (var t = 0; t < this.URL_p.length; t++)
            if (this.URL_p[t].id == e) return this.URL_p[t];
          return null
        }, l.getDayChallenge = function() {
          return this.levelDay
        }, l.getDayDataByName = function(e) {
          console.log(e);
          for (var t = 0; t < this.URL_day.length; t++) {
            if (console.log(e, this.URL_day[t].level1), this.URL_day[t].level1 == e) return {
              dateStr: this.URL_day[t],
              _index: 0
            };
            if (this.URL_day[t].level2 == e) return {
              dateStr: this.URL_day[t],
              _index: 1
            };
            if (this.URL_day[t].level3 == e) return {
              dateStr: this.URL_day[t],
              _index: 2
            };
            if (this.URL_day[t].level4 == e) return {
              dateStr: this.URL_day[t],
              _index: 3
            };
            if (this.URL_day[t].level5 == e) return {
              dateStr: this.URL_day[t],
              _index: 4
            };
            if (this.URL_day[t].level6 == e) return {
              dateStr: this.URL_day[t],
              _index: 5
            };
            if (this.URL_day[t].level7 == e) return {
              dateStr: this.URL_day[t],
              _index: 6
            }
          }
        }, l.getNowDayChallenge = function() {
          var e = this,
            t = p.getLastFiveDays(),
            n = [];
          return t.forEach((function(i, o) {
            var a = e.URL_day.find((function(e) {
              return i == e.day
            }));
            a ? n.push(a) : 0 == o && (a.day = i, n.push(t[t.length - 1]))
          })), n
        }, l.getLvData = function() {
          for (var e = 0; e < this.level.length; e++)
            if (this.level[e].id == f.getInstance().gameLv) return this.level[e];
          return null
        }, l.getNowLv = function() {
          for (var e = f.getInstance().levelUnlockLv.sort(), t = f.getInstance().levelPassLv, n = 0; n < e.length; n++)
            if (t.indexOf(e[n]) < 0) return e[n];
          return null
        }, l.isWuxianTili = function() {
          return !!(f.getInstance().wxTiliTime && f.getInstance().wxTiliTime - Date.now() > 0)
        }, l.dayTzRedPoint = function() {}, l.getPauseNum = function() {
          return 1
        }, l.getTestRes = function() {
          return 1
        }, l.getTiliMax = function() {
          var e;
          return null != (e = this.gameconfig[0]) && e.powermax ? this.gameconfig[0].powermax : 3
        }, l.getTiliTime = function() {
          return this.gameconfig[0].powertime
        }, l.getAddCoinNum = function() {
          return this.gameconfig[0].powertime
        }, l.checkIsShowWin = function() {
          this.getImgById(a.getInstance().gamelv), this.getImgById(a.getInstance().gamelv + 1)
        }, l.getAllOpNode = function() {
          return this.allOpNode.length > 0 && this.allOpNode.forEach((function(e) {})), []
        }, l.changeDaoju = function(e, t) {
          f.getInstance().data.daojuNum[e] += t, f.getInstance().save()
        }, l.getDaojuNum = function(e) {
          return f.getInstance().data.daojuNum[e] || (f.getInstance().data.daojuNum[e] = 0, f.getInstance().save()), f.getInstance().data.daojuNum[e]
        }, l.getSureXy = function(e) {
          for (var t = 0; t < this.tureArr.length; t++)
            for (var n = 0; n < this.tureArr[t].length; n++)
              if (this.tureArr[t][n] == e) return {
                x: t,
                y: n
              }
        }, l.getNowXy = function(e) {
          for (var t = 0; t < this.nowArr.length; t++)
            for (var n = 0; n < this.nowArr[t].length; n++)
              if (this.nowArr[t][n] == e) return {
                x: t,
                y: n
              }
        }, l.huodeXiaBiao8 = function(e, t) {
          var n, i, o, a, s, r, c, u, l = new Array(8).fill(0),
            d = -1,
            h = -1;
          e: for (var g = 0; g < e.length; g++)
            if (Array.isArray(e[g]))
              for (var f = 0; f < e[g].length; f++)
                if (e[g][f] === t) {
                  d = g, h = f;
                  break e
                }
          return -1 === d || -1 === h || (d - 1 >= 0 && (l[y.Up] = null != (n = e[d - 1][h]) ? n : 0), d + 1 < e.length && (l[y.Down] = null != (i = e[d + 1][h]) ? i : 0), h - 1 >= 0 && (l[y.Left] = null != (o = e[d][h - 1]) ? o : 0), h + 1 < e[d].length && (l[y.Right] = null != (a = e[d][h + 1]) ? a : 0), d - 1 >= 0 && h - 1 >= 0 && (l[y.LeftUp] = null != (s = e[d - 1][h - 1]) ? s : 0), d - 1 >= 0 && h + 1 < e[d - 1].length && (l[y.RightUp] = null != (r = e[d - 1][h + 1]) ? r : 0), d + 1 < e.length && h - 1 >= 0 && (l[y.LeftDown] = null != (c = e[d + 1][h - 1]) ? c : 0), d + 1 < e.length && h + 1 < e[d + 1].length && (l[y.RightDown] = null != (u = e[d + 1][h + 1]) ? u : 0)), l
        }, l.getMaxRectCenter = function(e) {
          if (!Array.isArray(e) || 0 === e.length) throw new Error("坐标数组不能为空，请传入有效的Vec2数组");
          if (!e.every((function(e) {
              return e instanceof u
            }))) throw new Error("坐标数组必须全部为Cocos Vec2类型");
          for (var t, i = e[0].x, o = e[0].x, a = e[0].y, s = e[0].y, r = n(e); !(t = r()).done;) {
            var c = t.value;
            i = Math.min(i, c.x), o = Math.max(o, c.x), a = Math.min(a, c.y), s = Math.max(s, c.y)
          }
          return new u((i + o) / 2, (a + s) / 2, 0)
        }, l.getNowData8 = function(e) {
          for (var t = new Array(8).fill(0), n = this.huodeXiaBiao8(this.nowArr, e), i = this.huodeXiaBiao8(this.tureArr, e), o = 0; o < t.length; o++) n[o] && n[o] === i[o] && (t[o] = 1);
          return t
        }, l.huodeXiaBiao = function(e, t) {
          return this.huodeXiaBiao8(e, t).slice(0, 4)
        }, l.getNowData = function(e) {
          return this.getNowData8(e).slice(0, 4)
        }, l.huodeXiaBiao1 = function(e, t) {
          var n = [0, 0, 0, 0],
            i = -1,
            o = -1;
          e: for (var a = 0; a < e.length; a++)
            for (var s = 0; s < e[a].length; s++)
              if (e[a][s] === t) {
                i = a, o = s;
                break e
              }
          return -1 === i || -1 === o || (i - 1 >= 0 && (n[0] = e[i - 1][o]), i + 1 < e.length && (n[1] = e[i + 1][o]), o - 1 >= 0 && (n[2] = e[i][o - 1]), o + 1 < e[i].length && (n[3] = e[i][o + 1])), n
        }, l.huoquLianjie1 = function(e) {
          var t = [],
            n = this.huodeXiaBiao1(this.nowArr, e),
            i = this.huodeXiaBiao1(this.tureArr, e);
          return 0 !== n[0] && n[0] === i[0] && t.push(n[0]), 0 !== n[2] && n[2] === i[2] && t.push(n[2]), 0 !== n[3] && n[3] === i[3] && t.push(n[3]), 0 !== n[1] && n[1] === i[1] && t.push(n[1]), t
        }, l.huoquSuoyouLianjieDian = function(e, t) {
          if (void 0 === t && (t = []), t.includes(e)) return [];
          t.push(e);
          for (var i, o = this.huoquLianjie1(e), a = [e], s = n(o); !(i = s()).done;) {
            var r = i.value,
              c = this.huoquSuoyouLianjieDian(r, t);
            a.push.apply(a, c)
          }
          for (var u = [], l = 0, d = a; l < d.length; l++) {
            var h = d[l];
            u.includes(h) || u.push(h)
          }
          return u
        }, l.getTopNConnectedPointsByDistance1 = function(e, t, i, o, a, s) {
          var r, c, u = this.getEightDirectionConnectedPoints1(e, t, i, o);
          if (0 === u.length || !a || 0 === a.length) return void 0 !== s && s > 0 ? u.slice(0, s) : u;
          var l = null == (r = a[i]) ? void 0 : r[o];
          if (void 0 === l) return void 0 !== s && s > 0 ? u.slice(0, s) : u;
          var d = e.length,
            h = (null == (c = e[0]) ? void 0 : c.length) || 0,
            g = new Set,
            f = [],
            p = [],
            m = [
              [-1, -1],
              [-1, 0],
              [-1, 1],
              [0, -1],
              [0, 1],
              [1, -1],
              [1, 0],
              [1, 1]
            ],
            v = i + "," + o;
          for (g.add(v), f.push({
              x: i,
              y: o,
              step: 0
            }); f.length > 0;) {
            var y = f.shift();
            p.push(y);
            for (var w, b = function() {
                var n, i = w.value,
                  o = i[0],
                  s = i[1],
                  r = y.x + o,
                  c = y.y + s,
                  p = r + "," + c;
                r >= 0 && r < d && c >= 0 && c < h && !g.has(p) && e[r][c] === t && (null == (n = a[r]) ? void 0 : n[c]) === l && u.some((function(e) {
                  return e.x === r && e.y === c
                })) && (g.add(p), f.push({
                  x: r,
                  y: c,
                  step: u.find((function(e) {
                    return e.x === r && e.y === c
                  })).step
                }))
              }, C = n(m); !(w = C()).done;) b()
          }
          var I = u.filter((function(e) {
              return !g.has(e.x + "," + e.y)
            })),
            N = [].concat(p, I),
            _ = N;
          return void 0 !== s && s > 0 && (_ = N.slice(0, s)), _
        }, l.getEightDirectionConnectedPoints1 = function(e, t, i, o) {
          var a, s = e.length,
            r = (null == (a = e[0]) ? void 0 : a.length) || 0,
            c = new Set,
            u = [],
            l = [];
          if (i < 0 || i >= s || o < 0 || o >= r || e[i][o] !== t) return l;
          var d = [
            [-1, -1],
            [-1, 0],
            [-1, 1],
            [0, -1],
            [0, 1],
            [1, -1],
            [1, 0],
            [1, 1]
          ];
          for (c.add(i + "," + o), u.push({
              x: i,
              y: o,
              step: 0
            }); u.length > 0;) {
            var h = u.shift();
            l.push(h);
            for (var g, f = n(d); !(g = f()).done;) {
              var p = g.value,
                m = p[0],
                v = p[1],
                y = h.x + m,
                w = h.y + v,
                b = y + "," + w;
              y >= 0 && y < s && w >= 0 && w < r && !c.has(b) && e[y][w] === t && (c.add(b), u.push({
                x: y,
                y: w,
                step: h.step + 1
              }))
            }
          }
          return l
        }, l.removeCommonElements = function(e, t) {
          for (var i, o = [], a = n(e); !(i = a()).done;) {
            var s = i.value;
            t.includes(s) && !o.includes(s) && o.push(s)
          }
          return [e.filter((function(e) {
            return !o.includes(e)
          })), t.filter((function(e) {
            return !o.includes(e)
          }))]
        }, l.getEightDirectionConnectedPoints = function(e, t, i, o) {
          if (!e || 0 === e.length || !e[0]) return console.log("二维数组不能为空"), [];
          var a = e.length,
            s = e[0].length;
          if (i < 0 || i >= a || o < 0 || o >= s) return console.log("坐标(" + i + ", " + o + ")超出数组边界"), [];
          if (e[i][o] !== t) return console.log("坐标(" + i + ", " + o + ")的值(" + e[i][o] + ")与目标值(" + t + ")不匹配"), [];
          var r = [{
              dx: -1,
              dy: 0
            }, {
              dx: 1,
              dy: 0
            }, {
              dx: 0,
              dy: -1
            }, {
              dx: 0,
              dy: 1
            }, {
              dx: -1,
              dy: -1
            }, {
              dx: -1,
              dy: 1
            }, {
              dx: 1,
              dy: -1
            }, {
              dx: 1,
              dy: 1
            }],
            c = new Set,
            u = [],
            l = [{
              x: i,
              y: o,
              step: 0
            }];
          for (c.add(i + "," + o); l.length > 0;) {
            var d = l.shift();
            u.push(d);
            for (var h, g = n(r); !(h = g()).done;) {
              var f = h.value,
                p = d.x + f.dx,
                m = d.y + f.dy,
                v = p + "," + m;
              !c.has(v) && p >= 0 && p < a && m >= 0 && m < s && e[p][m] === t && (c.add(v), l.push({
                x: p,
                y: m,
                step: d.step + 1
              }))
            }
          }
          return u
        }, l.getEightNeighbors = function(e, t, n) {
          var i = [],
            o = e.length;
          if (0 === o) return i;
          for (var a = e[0].length, s = 0, r = [{
              name: "left",
              offset: [0, -1]
            }, {
              name: "right",
              offset: [0, 1]
            }, {
              name: "up",
              offset: [-1, 0]
            }, {
              name: "down",
              offset: [1, 0]
            }, {
              name: "left-up",
              offset: [-1, -1]
            }, {
              name: "right-up",
              offset: [-1, 1]
            }, {
              name: "left-down",
              offset: [1, -1]
            }, {
              name: "right-down",
              offset: [1, 1]
            }]; s < r.length; s++) {
            var c = r[s],
              u = c.offset,
              l = t + u[0],
              d = n + u[1];
            l >= 0 && l < o && d >= 0 && d < a && i.push({
              direction: c.name,
              x: l,
              y: d,
              value: e[l][d]
            })
          }
          return i
        }, l.getTopNConnectedPointsByDistance = function(e, t, n, i, o) {
          var a = this.getEightDirectionConnectedPoints(e, t, n, i),
            s = a;
          return void 0 !== o && o > 0 && (s = a.slice(0, o)), s
        }, l.getTopNConnectedPointsByDoubleMatrix = function(e, t, o, a, s, r, c, u) {
          if (void 0 === u && (u = "manhattan"), !e.length || !o.length || e.length !== o.length) throw new Error("两个二维数组的行列数必须一致");
          var l = e.length,
            d = e[0].length;
          if (d !== o[0].length) throw new Error("两个二维数组的行列数必须一致");
          if (s < 0 || s >= l || r < 0 || r >= d || e[s][r] !== t || o[s][r] !== a) return [];
          var h = [
              [-1, -1],
              [-1, 0],
              [-1, 1],
              [0, -1],
              [0, 1],
              [1, -1],
              [1, 0],
              [1, 1]
            ],
            g = new Set,
            f = [
              [s, r]
            ];
          g.add(s + "," + r);
          for (var p = [{
              x: s,
              y: r
            }]; f.length;)
            for (var m, v = f.shift(), y = v[0], w = v[1], b = n(h); !(m = b()).done;) {
              var C = m.value,
                I = y + C[0],
                N = w + C[1],
                _ = I + "," + N;
              I >= 0 && I < l && N >= 0 && N < d && !g.has(_) && e[I][N] === t && o[I][N] === a && (g.add(_), f.push([I, N]), p.push({
                x: I,
                y: N
              }))
            }
          var S = p.map((function(e) {
            var t;
            return t = "manhattan" === u ? Math.abs(e.x - s) + Math.abs(e.y - r) : Math.sqrt(Math.pow(e.x - s, 2) + Math.pow(e.y - r, 2)), i({}, e, {
              distance: t
            })
          }));
          return S.sort((function(e, t) {
            return e.distance !== t.distance ? e.distance - t.distance : e.x !== t.x ? e.x - t.x : e.y - t.y
          })), c ? S.slice(0, c) : S
        }, l.exportEmptyBoundaryPoints = function(e) {
          if (!e.length || !e[0].length) return [];
          for (var t = [
              [-1, 0],
              [1, 0],
              [0, -1],
              [0, 1]
            ], i = [
              [-1, 0],
              [1, 0],
              [0, -1],
              [0, 1],
              [-1, -1],
              [-1, 1],
              [1, -1],
              [1, 1]
            ], o = e.length, a = e[0].length, s = [], r = 0; r < o; r++)
            for (var c = 0; c < a; c++)
              if (e[r][c] > 0) {
                for (var u, l = !1, d = n(t); !(u = d()).done;) {
                  var h = u.value,
                    g = r + h[0],
                    f = c + h[1];
                  if (g < 0 || g >= o || f < 0 || f >= a || 0 === e[g][f]) {
                    l = !0;
                    break
                  }
                }
                if (l) {
                  for (var p, m = [r, c, e[r][c]], v = n(i); !(p = v()).done;) {
                    var y = p.value,
                      w = r + y[0],
                      b = c + y[1],
                      C = w >= 0 && w < o && b >= 0 && b < a && e[w][b] > 0;
                    m.push(C)
                  }
                  s.push(m)
                }
              } return s
        }, l.findMinusOneCoordinates = function() {
          var e = this.imgColorArr,
            t = [];
          return e.forEach((function(e, n) {
            e.forEach((function(e, i) {
              -1 === e && t.push({
                x: n,
                y: i
              })
            }))
          })), t
        }, l.isAllZeroOrMinusTwo = function(e) {
          for (var t, i = n(e); !(t = i()).done;) {
            var o = t.value;
            if (!o) return !1;
            for (var a, s = n(o); !(a = s()).done;) {
              var r = a.value;
              if (0 !== r && -2 !== r) return !1
            }
          }
          return !0
        }, l.addBorderToLevelData = function(e) {
          var t = e.map((function(e) {
            return e.split(",").map((function(e) {
              return parseInt(e, 10)
            }))
          }));
          if (0 === t.length || 0 === t[0].length) return [];
          for (var n = t.length, i = t[0].length, o = Array.from({
              length: n + 2
            }, (function() {
              return Array(i + 2).fill(0)
            })), a = 0; a < n; a++)
            for (var s = 0; s < i; s++) o[a + 1][s + 1] = t[a][s];
          return o.map((function(e) {
            return e.join(",")
          }))
        }, l.getLastMonthDays = function(e) {
          void 0 === e && (e = new Date);
          var t = new Date(e);
          return t.setMonth(t.getMonth() - 1), t.setDate(0), t.getDate()
        }, l.sortByFrequency = function(e) {
          for (var t, i = new Map, o = n(e); !(t = o()).done;) {
            var a = t.value;
            i.set(a, (i.get(a) || 0) + 1)
          }
          return [].concat(e).sort((function(e, t) {
            var n = i.get(e),
              o = i.get(t);
            return n !== o ? o - n : 0
          }))
        }, o(a, [{
          key: "gamelv",
          get: function() {
            return 1 == g.gameType ? a.getInstance().gameNowLv : 2 == g.gameType ? this.daylvid : 6 == g.gameType ? a.getInstance().nowgameLv : void 0
          }
        }, {
          key: "SceneName",
          get: function() {
            var e = "主玩法";
            switch (g.gameType) {
              case 1:
                e = "主玩法";
                break;
              case 2:
                e = "每日挑战";
                break;
              case 3:
                e = "拼豆玩法";
                break;
              case 6:
                e = "主题包"
            }
            return e
          }
        }]), a
      }(h)) || v), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/gameScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./NodePoolComponent.ts", "./diScript.ts", "./imgScript.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./bottomScript.ts", "./bottomdiScript.ts", "./UserData.ts", "./Tools.ts", "./Utils.ts", "./ViewManager.ts", "./TipWarningComponent.ts", "./AdManager.ts", "./guideScript.ts", "./sdk-manager.ts", "./Random.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k, D, P, A, T, z, M, R, F, G, U, E, V, O, j, H, W;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.createClass
    }, function(e) {
      s = e.cclegacy, r = e.Node, c = e.Label, u = e._decorator, l = e.Sprite, d = e.sp, h = e.v3, g = e.assetManager, f = e.tween, p = e.UITransform, m = e.color, v = e.UIOpacity, y = e.Layout, w = e.Vec3, b = e.v2, C = e.Animation, I = e.warn, N = e.Tween, _ = e.Component, S = e.instantiate
    }, function(e) {
      x = e.default
    }, function(e) {
      B = e.default
    }, function(e) {
      L = e.diScript
    }, function(e) {
      k = e.imgScript
    }, function(e) {
      D = e.GameConstant, P = e.GameAudioDef, A = e.GameEvent, T = e.GameViewDef
    }, function(e) {
      z = e.default
    }, function(e) {
      M = e.bottomScript
    }, function(e) {
      R = e.bottomdiScript
    }, function(e) {
      F = e.default
    }, function(e) {
      G = e.default
    }, function(e) {
      U = e.default
    }, function(e) {
      E = e.default
    }, function(e) {
      V = e.default
    }, function(e) {
      O = e.default
    }, function(e) {
      j = e.guideScript
    }, function(e) {
      H = e.SdkManager
    }, function(e) {
      W = e.default
    }],
    execute: function() {
      var K, Y, q, X, Z, J, Q, $, ee, te, ne, ie, oe, ae, se, re, ce, ue, le, de, he, ge, fe, pe, me, ve, ye, we, be, Ce, Ie, Ne, _e, Se, xe, Be, Le, ke, De, Pe, Ae, Te, ze, Me, Re, Fe, Ge, Ue, Ee, Ve, Oe;
      s._RF.push({}, "99042NXt4dJupvcza//G3OK", "gameScript", void 0);
      var je = u,
        He = je.ccclass,
        We = je.property;
      e("gameScript", (K = He("gameScript"), Y = We({
        type: r,
        tooltip: "gameNode"
      }), q = We({
        type: r,
        tooltip: "mainNode"
      }), X = We({
        type: r,
        tooltip: "diNode"
      }), Z = We({
        type: r,
        tooltip: "di1Node"
      }), J = We({
        type: r,
        tooltip: "diNode"
      }), Q = We({
        type: r,
        tooltip: "imgNode"
      }), $ = We({
        type: r,
        tooltip: "bottomNode"
      }), ee = We({
        type: r,
        tooltip: "kuang"
      }), te = We({
        type: r,
        tooltip: "daojuKuang"
      }), ne = We({
        type: r,
        tooltip: "tishikuang"
      }), ie = We({
        type: c,
        tooltip: "lvLb"
      }), oe = We({
        type: c,
        tooltip: "djs"
      }), ae = We({
        type: r,
        tooltip: "shanNode"
      }), se = We({
        type: r,
        tooltip: "shan1Node"
      }), re = We({
        type: r,
        tooltip: "lightNode"
      }), ce = We({
        type: r,
        tooltip: "di"
      }), ue = We({
        type: r,
        tooltip: "img"
      }), le = We({
        type: r,
        tooltip: "shan"
      }), de = We({
        type: r,
        tooltip: "guideNode"
      }), he = We({
        type: r,
        tooltip: "FX_CiTie"
      }), ge = We({
        type: r,
        tooltip: "FX_QingChu"
      }), fe = We({
        type: r,
        tooltip: "offTouch"
      }), pe = We({
        type: r,
        tooltip: "yundou"
      }), me = We({
        type: r,
        tooltip: "showNode"
      }), K((we = t((ye = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "gameNode", we, o(t)), i(t, "mainNode", be, o(t)), i(t, "diNode", Ce, o(t)), i(t, "di1Node", Ie, o(t)), i(t, "kuangNode", Ne, o(t)), i(t, "imgNode", _e, o(t)), i(t, "bottomNode", Se, o(t)), i(t, "kuang", xe, o(t)), i(t, "daojuKuang", Be, o(t)), i(t, "tishikuang", Le, o(t)), i(t, "lvLb", ke, o(t)), i(t, "djs", De, o(t)), i(t, "shanNode", Pe, o(t)), i(t, "shan1Node", Ae, o(t)), i(t, "lightNode", Te, o(t)), i(t, "di", ze, o(t)), i(t, "img", Me, o(t)), i(t, "shan", Re, o(t)), i(t, "guideNode", Fe, o(t)), i(t, "FX_CiTie", Ge, o(t)), i(t, "FX_QingChu", Ue, o(t)), i(t, "offTouch", Ee, o(t)), i(t, "yundou", Ve, o(t)), i(t, "showNode", Oe, o(t)), t.nodepool = null, t._data = null, t.RectWidth = 120, t.imgWidth = 110, t.timeNum = null, t.minScale = 0, t.startTime = !1, t.HeightNum = 40, t.levelData1 = [], t.levelData = [], t.canTouchPd = !0, t.canTouch = !0, t.imageAsset = null, t.mainNodeY = 100, t.maxWidth = 0, t.isup = !1, t.nowContent = [], t.nowIndex = null, t.nowX = null, t.nowY = null, t.touchNum = 0, t.startPos1 = null, t.startPos2 = null, t.pointsDis = 0, t.noMove = !1, t.isTime = !1, t.fuhuoNum = 1, t.stopJs = !1, t.stopTime = 0, t.js = 0, t.zdjs = 0, t.isZidonIng = !1, t
        }
        n(t, e);
        var s = t.prototype;
        return s.onLoad = function() {
          var e = this;
          x.getInstance().gameTime = 0, D.gameStop = !1, P.bgm1.play(), this.nodepool = this.node.getComponent(B), z.getInstance().on(A.openWin, (function() {
            e.mainNode.active = !1
          }), this), z.getInstance().on(A.touchDou, this.touchDou, this), z.getInstance().on(A.touchBottom, this.gotoBottom, this), z.getInstance().on(A.showSG, this.showlight, this), z.getInstance().on(A.useMobang, this.useMfb, this), z.getInstance().on(A.useSaoba, this.xiaochuCw, this), z.getInstance().on(A.useXts, this.ciTie, this), z.getInstance().on(A.colorShowlight, this.showColorLight, this), z.getInstance().on(A.gameFuhuo, this.fuHuo, this), this.mainNode.on(r.EventType.TOUCH_START, this.touchStart, this), this.mainNode.on(r.EventType.TOUCH_MOVE, this.touchMove, this), this.mainNode.on(r.EventType.TOUCH_CANCEL, this.touchEnd, this), this.mainNode.on(r.EventType.TOUCH_END, this.touchEnd, this), this.daojuKuang.on(r.EventType.TOUCH_MOVE, this.daojuMove, this), this.daojuKuang.on(r.EventType.TOUCH_CANCEL, this.daojuEnd, this), this.daojuKuang.on(r.EventType.TOUCH_END, this.daojuEnd, this), this.node.on(r.EventType.MOUSE_WHEEL, this.mouse, this), 2 == F.getInstance().nowSkin ? (x.getInstance().imgName = x.getInstance().imgName2, this.di.getChildByName("img").getComponent(l).spriteAtlas = x.getInstance().skinAsset, this.img.getChildByName("img").getComponent(l).spriteAtlas = x.getInstance().skinAsset, this.node.getChildByName("kuang").children.forEach((function(e) {
            e.getComponent(l).spriteAtlas = x.getInstance().skinAsset
          })), this.node.getChildByName("FX_SaoGuang").getComponent(d.Skeleton).setSkin("02"), this.node.getChildByName("FX_ShanGuang").getComponent(d.Skeleton).setSkin("02")) : 1 == F.getInstance().nowSkin ? (x.getInstance().imgName = x.getInstance().imgName1, this.node.getChildByName("FX_SaoGuang").getComponent(d.Skeleton).setSkin("01"), this.node.getChildByName("FX_ShanGuang").getComponent(d.Skeleton).setSkin("01")) : 3 == F.getInstance().nowSkin && (x.getInstance().imgName = x.getInstance().imgName3, this.di.getChildByName("img").getComponent(l).spriteAtlas = x.getInstance().skinAsset, this.img.getChildByName("img").getComponent(l).spriteAtlas = x.getInstance().skinAsset, this.node.getChildByName("FX_ShanGuang").getComponent(d.Skeleton).setSkin("03"))
        }, s.mouse = function(e) {
          var t = e.getScrollY();
          if (t > 0) {
            if (this.mainNode.scale.x >= 1) return void this.mainNode.setScale(1, 1, 1);
            this.mainNode.setScale(this.mainNode.scale.x + .05, this.mainNode.scale.y + .05, 1)
          } else if (t < 0) {
            if (this.mainNode.scale.x <= this.minScale) return void this.mainNode.setScale(this.minScale, this.minScale, 1);
            this.mainNode.setScale(this.mainNode.scale.x - .05, this.mainNode.scale.y - .05, 1)
          }
          F.getInstance().isSzFirst = !1, this.guideNode.active = !1;
          var n = h(0, this.mainNodeY, 0).subtract(this.mainNode.getPosition()),
            i = n.x / (this.mainNode.scale.x / this.minScale),
            o = n.y / (this.mainNode.scale.y / this.minScale);
          this.mainNode.x += i, this.mainNode.y += o, this.mainNode.scale.x <= this.minScale ? this.mainNode.scale = h(this.minScale, this.minScale, 1) : this.mainNode.scale.x >= 1 ? this.mainNode.scale = h(1, 1, 1) : this.restrictPic()
        }, s.start = function() {
          var e = this;
          D.gameEnd = !1;
          var t = "";
          1 == D.gameType ? (this._data = x.getInstance().getImgById(F.getInstance().gameLv), this.lvLb.string = F.getInstance().gameLv + "", t = D.imgUrl + x.getInstance().fileName + "/" + this._data.id) : (this._data = x.getInstance().getDayChallenge(), t = "https://cs.umgame.cn/PerlerBeads/level_day/" + x.getInstance().type2Arr.day["level" + (x.getInstance().type2Arr._index + 1)], this.lvLb.string = x.getInstance().dayGameLv + ""), g.loadRemote(t + ".png?t=" + Date.now(), (function(t, n) {
            t || e.node && e.node.isValid && (e.imageAsset = n)
          })), this.levelData1 = x.getInstance().addBorderToLevelData(this._data.levelData1), this.levelData = x.getInstance().addBorderToLevelData(this._data.levelData);
          for (var n = this.levelData.length, i = 0, o = this.levelData1, a = 0; a < o.length; a++) o[a].split(",").length > i && (i = o[a].split(",").length);
          var s = 120 * n,
            r = 700 / (120 * i),
            c = (this.djs.node.getWorldPosition().y - this.bottomNode.getWorldPosition().y - 100) / s,
            u = Math.min(c, r);
          u > .6 && 1 == F.getInstance().gameLv && (u = .6), this.minScale = Number(u.toFixed(2)), F.getInstance().isFirst ? this.mainNode.setScale(this.minScale, this.minScale, 1) : (this.mainNode.setScale(1.8 * this.minScale, 1.8 * this.minScale, 1), f(this.mainNode).delay(.3).to(.3, {
            scale: h(this.minScale, this.minScale, 1)
          }).start()), this.timeNum = this._data.time, this.showGroup(), this.showDjs(), H.instance.reportCustomEvent("enter_level", {
            version_id: D.version,
            level_id: F.getInstance().gameLv,
            game_mode: x.getInstance().SceneName,
            level_version: D.versionName
          })
        }, s.showDjs = function() {
          null != this.djs ? this.djs.string = U.formatSeconds(this.timeNum) : this.djs.node.parent.active = !1
        }, s.showGroup = function() {
          var e = this;
          x.getInstance().diColorArr = [], x.getInstance().diNodeArr = [], x.getInstance().imgColorArr = [], x.getInstance().gameColorArr = [], x.getInstance().gameColorNodeArr = [], x.getInstance().gameJinDu = 0, x.getInstance().gameAllNum = 0, this.diNode.getComponent(p).width = 120 * this.levelData[0].split(",").length, this.di1Node.getComponent(p).width = 120 * this.levelData[0].split(",").length, this.imgNode.getComponent(p).width = 120 * this.levelData[0].split(",").length;
          for (var t = 0; t < this.levelData.length; t++) {
            var n = this.levelData[t].split(","),
              i = this.levelData1[t].split(",");
            x.getInstance().diColorArr[t] || (x.getInstance().diColorArr[t] = [], x.getInstance().diNodeArr[t] = []);
            for (var o = 0; o < n.length; o++) {
              var a = this.nodepool.get("di");
              a.active = !0, a.parent = this.diNode;
              var s = this.nodepool.get("di1");
              s.active = !0, s.parent = this.di1Node, Number(n[o]) ? 2 != F.getInstance().nowSkin && (s.getComponent(l).color = m().fromHEX(x.getInstance().colorArr[Number(n[o])])) : s.getComponent(v).opacity = 0, a.getComponent(L).init(Number(n[o]), t, o), "" == n[o] && (n[o] = "0"), "0" != n[o] && i[o] == n[o] && a && a.getComponent(L).setIsok(), n.length > this.maxWidth && (this.maxWidth = n.length), Number(n[o]) && (x.getInstance().gameColorArr[Number(n[o])] ? (x.getInstance().gameColorArr[Number(n[o])] += 1, x.getInstance().gameColorNodeArr[Number(n[o])].push(a)) : (x.getInstance().gameColorArr[Number(n[o])] = 1, x.getInstance().gameColorNodeArr[Number(n[o])] = [a])), a.name = t + "_" + o, x.getInstance().diColorArr[t].push(Number(n[o])), Number(n[o]) && x.getInstance().diNodeArr[t].push(a)
            }
          }
          var r = x.getInstance().exportEmptyBoundaryPoints(x.getInstance().diColorArr);
          this.scheduleOnce((function() {
            e.showBj(r)
          }));
          for (var c = 0; c < this.levelData1.length; c++) {
            x.getInstance().imgColorArr[c] || (x.getInstance().imgColorArr[c] = []);
            for (var u = this.levelData1[c].split(","), d = this.levelData[c].split(","), h = 0; h < u.length; h++) {
              var g = this.nodepool.get("img");
              g.active = !0, g.parent = this.imgNode, "" == u[h] && (u[h] = "0"), "0" != u[h] && d[h] == u[h] ? (g.getComponent(k).init(Number(u[h]), c, h, !0), x.getInstance().imgColorArr[c].push(-2), x.getInstance().gameJinDu += 1) : (g.getComponent(k).init(Number(u[h]), c, h), x.getInstance().imgColorArr[c].push(Number(u[h]))), Number(u[h]) && (x.getInstance().gameAllNum += 1), g.name = c + "_" + h
            }
          }
          this.scheduleOnce((function() {
            e.imgNode.getComponent(y).enabled = !1, e.diNode.getComponent(y).enabled = !1, e.di1Node.getComponent(y).enabled = !1, e.showNode.getComponent(y).enabled = !1, e.showNode.children.forEach((function(e) {
              e.active = !1
            })), e.mainNode.getComponent(p).width = 2 * e.imgNode.getComponent(p).width, e.mainNode.getComponent(p).height = 2 * e.imgNode.getComponent(p).height, F.getInstance().isFirst && (e.guideNode.active = !0, 0 == e.guideNode.getComponent(j).getStep() && (e.guideNode.getComponent(j).setStep(1), e.guideNode.getComponent(j).showStep(e.diNode.getChildByName("1_2").getWorldPosition(), 120 * e.mainNode.scale.x, 3))), F.getInstance().isSzFirst && F.getInstance().gameLv > 1 && e.maxWidth >= 20 && (e.guideNode.active = !0, e.guideNode.getComponent(j).showSzStep()), D.isFeedJoin && (D.isFeedJoin = !1, F.getInstance().isFirst || E.getInstance().show(T.xsflPop))
          }))
        }, s.showBj = function(e) {
          for (var t = this, n = function() {
              var n = e[i],
                o = t.diNode.getChildByName(n[0] + "_" + n[1]),
                a = [];
              n[5] || (n[7] && a.push("5"), n[9] && a.push("8")), n[6] || (n[8] && a.push("6"), n[10] && a.push("7")), n[3] || n[6] || n[8] || a.push("2"), n[3] || n[5] || n[7] || a.push("1"), n[4] || n[5] || n[9] || a.push("3"), n[4] || n[6] || n[10] || a.push("4"), n[5] || (a.indexOf("1") < 0 && !n[7] && a.push("11"), a.indexOf("3") < 0 && !n[9] && a.push("12")), n[6] || (a.indexOf("2") < 0 && !n[8] && a.push("15"), a.indexOf("4") < 0 && !n[10] && a.push("16")), n[3] || (a.indexOf("1") < 0 && !n[7] && a.push("10"), a.indexOf("2") < 0 && !n[8] && a.push("9")), n[4] || (a.indexOf("3") < 0 && !n[9] && a.push("14"), a.indexOf("4") < 0 && !n[10] && a.push("13")), a.forEach((function(e) {
                var n = S(t.kuang.getChildByName(e));
                n.x = o.x + t.kuang.getChildByName(e).x, n.y = o.y + t.kuang.getChildByName(e).y, n.parent = t.kuangNode, n.active = !0
              }))
            }, i = 0; i < e.length; i++) n()
        }, s.touchDou = function(e) {
          var t = this;
          if (this.canTouchPd) {
            console.log("touchDou1111"), this.canTouchPd = !1;
            var n = x.getInstance().getEightNeighbors(x.getInstance().imgColorArr, e._x, e._y);
            if (console.log("_neighborsImg", n), this.isUp)
              if (this.nowIndex && -1 == e._index && e._x > -1 && this.nowIndex == x.getInstance().diColorArr[e._x][e._y]);
              else {
                var i = n.find((function(e) {
                  return -1 == e.value && t.nowIndex && t.nowIndex == x.getInstance().diColorArr[e.x][e.y]
                }));
                if (i) e._index = i.value, e._x = i.x, e._y = i.y;
                else if (-2 == e._index || 0 == e._index) {
                  var o = n.find((function(e) {
                    return -1 == e.value || e.value > 0
                  }));
                  o && (e._index = o.value, e._x = o.x, e._y = o.y)
                }
              }
            else if (e._index <= 0) {
              var a = n.find((function(e) {
                return e.value > 0
              }));
              a && (e._index = a.value, e._x = a.x, e._y = a.y)
            }
            if (-2 == e._index) return void(this.canTouchPd = !0);
            if (this.startTime || (this.startTime = !0), this.isUp) {
              if (this.nowIndex && e._x > -1 && this.nowIndex == x.getInstance().diColorArr[e._x][e._y] && -1 == e._index) {
                var s = x.getInstance().getTopNConnectedPointsByDoubleMatrix(x.getInstance().imgColorArr, x.getInstance().imgColorArr[e._x][e._y], x.getInstance().diColorArr, this.nowIndex, e._x, e._y);
                if (-1 == this.nowX) {
                  var r = this.nowContent.slice(),
                    c = r.slice(0, s.length);
                  if (P.home1.play(), c.length > 0)
                    for (var u = function(e) {
                        var n = t.diNode.getChildByName(s[e].x + "_" + s[e].y),
                          i = c[e];
                        t.nowContent.shift();
                        var o = i.parent.getComponent(p).convertToNodeSpaceAR(n.getWorldPosition()),
                          a = 1 / .3 * t.mainNode.scale.x,
                          u = h(a, a, a);
                        t.scheduleOnce((function() {
                          e < c.length - 1 && P.home2.play()
                        }), .06 * e), x.getInstance().imgColorArr[s[e].x][s[e].y] = -2, i.getComponent(k).hideIsUp(), i.getComponent(k).setPos(s[e].x, s[e].y), r.length <= s.length && (t.nowIndex = null, t.nowContent = [], t.nowX = null, t.nowY = null, t.isUp = !1);
                        var l = o,
                          d = o;
                        l.y += 60, i.getComponent(k).setIsokFirst();
                        var g = function() {
                          i.getComponent(k).setIsok(!0), n.getComponent(L).setIsok(), i.scale = h(1, 1, 1), i.parent = t.imgNode, i.getComponent(p).width = t.RectWidth, i.getComponent(p).height = t.RectWidth, i.getChildByName("img").getComponent(p).width = t.imgWidth, i.getChildByName("img").getComponent(p).height = t.imgWidth, i.getChildByName("din").getComponent(p).width = t.imgWidth, i.getChildByName("din").getComponent(p).height = t.imgWidth, i.setPosition(i.parent.getComponent(p).convertToNodeSpaceAR(n.getWorldPosition())), O.instance.vibrate(), i.getComponent(k).showlight(), e == c.length - 1 && (r.length <= s.length && t.sortBottem(), t.canTouchPd = !0, t.checkIsWin())
                        };
                        3 == F.getInstance().nowSkin ? f(i).delay(.06 * e).to(.1, {
                          position: l,
                          scale: u
                        }, {
                          easing: "circOut"
                        }).to(.05, {
                          position: d
                        }, {
                          easing: "circIn"
                        }).call((function() {
                          g()
                        })).start() : f(i).delay(.06 * e).to(.08, {
                          position: d,
                          scale: u
                        }).call((function() {
                          g()
                        })).start()
                      }, l = 0; l < c.length; l++) u(l);
                  else this.canTouchPd = !0;
                  return void(F.getInstance().isFirst && 6 == this.guideNode.getComponent(j).getStep() && (this.guideNode.active = !1, F.getInstance().isFirst = !1))
                }
                var d = this.nowContent.slice(),
                  g = d.slice(0, s.length);
                if (console.log(s, g.length, s.length, "要去的位置111111"), P.home1.play(), g.length > 0)
                  for (var m = function(e) {
                      var n = t.diNode.getChildByName(s[e].x + "_" + s[e].y),
                        i = t.imgNode.getChildByName(g[e].x + "_" + g[e].y);
                      t.nowContent.shift(), t.scheduleOnce((function() {
                        e < g.length - 1 && P.home2.play()
                      }), .06 * e), x.getInstance().imgColorArr[g[e].x][g[e].y] = -1, i.getComponent(k).hideIsUp(!0), x.getInstance().imgColorArr[s[e].x][s[e].y] = -2, i.getComponent(k).setPos(s[e].x, s[e].y), d.length <= s.length && (t.nowIndex = null, t.nowContent = [], t.nowX = null, t.nowY = null, t.isUp = !1);
                      var o = n.getPosition(),
                        a = n.getPosition();
                      o.y += 60, i.getComponent(k).setIsokFirst();
                      var r = function() {
                          O.instance.vibrate(), i.getComponent(k).hideCopyNode(), i.getComponent(k).setIsok(!0), n.getComponent(L).setIsok(), e == g.length - 1 && (F.getInstance().isFirst && 4 == t.guideNode.getComponent(j).getStep() && (t.guideNode.getComponent(j).setStep(5), t.guideNode.getComponent(j).showStep(t.bottomNode.getChildByName("mainNode").children[0].getWorldPosition(), 50, 1)), t.checkIsWin())
                        },
                        c = i.getComponent(k)._copyNode;
                      c && (3 == F.getInstance().nowSkin ? f(c).delay(.06 * e).to(.1, {
                        position: o
                      }, {
                        easing: "circOut"
                      }).to(.05, {
                        position: a
                      }, {
                        easing: "circIn"
                      }).call((function() {})).start() : f(c).delay(.06 * e).to(.08, {
                        position: o
                      }).call((function() {})).start()), 3 == F.getInstance().nowSkin ? f(i).delay(.06 * e).to(.1, {
                        position: o
                      }, {
                        easing: "circOut"
                      }).to(.05, {
                        position: a
                      }, {
                        easing: "circIn"
                      }).call((function() {
                        r()
                      })).start() : f(i).delay(.06 * e).to(.08, {
                        position: a
                      }).call((function() {
                        r()
                      })).start(), console.log("结束放下操作"), e == g.length - 1 && (t.canTouchPd = !0)
                    }, v = 0; v < g.length; v++) m(v);
                else this.canTouchPd = !0;
                return
              }
              var y = !1;
              if (this.nowIndex = null, -1 == this.nowX) {
                O.instance.vibrate();
                for (var w = 0; w < this.nowContent.length; w++) {
                  var b = this.nowContent[w];
                  b && (b.y -= this.HeightNum, b.getComponent(k).hideIsUp(), b.getComponent(k).hideShowAni())
                }
                this.sortBottem()
              } else {
                P.select.play();
                var C = this.imgNode.getChildByName(e._x + "_" + e._y);
                C && C.getComponent(k).isUp && (y = !0), O.instance.vibrate();
                for (var I = 0; I < this.nowContent.length; I++) {
                  var N = this.nowContent[I],
                    _ = this.imgNode.getChildByName(N.x + "_" + N.y);
                  _ && (_.y -= this.HeightNum, _.getComponent(k).hideIsUp(), _.getComponent(k).hideShowAni())
                }
              }
              if (this.canTouchPd = !0, this.nowX == e._x && this.nowY == e._y) return this.nowContent = [], this.nowX = null, this.nowY = null, void(this.isUp = !1);
              if (this.nowContent = [], this.nowX = null, this.nowY = null, this.isUp = !1, y) return
            }
            if (e._index > 0) {
              var S = null;
              if (P.select.play(), -1 == e._x) {
                var B = this.bottomNode.getComponent(M).getNodeByColor(e._index);
                this.nowIndex = e._index, this.nowX = e._x, this.nowY = e._y, this.nowContent = B, O.instance.vibrate();
                for (var D = 0; D < B.length; D++) {
                  var A = B[D];
                  if (A) {
                    A.y += this.HeightNum, A.getComponent(k).showIsUp();
                    var T = this.nodepool.get("FX_ShanGuang");
                    T.active = !0, T.parent = this.shan1Node, T.name = A.name, T.setWorldPosition(A.getWorldPosition()), T.scale = h(.3, .3, .3), G.playSpine(T, "FX_XuanZhong1", !0)
                  }
                }
                if (F.getInstance().isFirst && 5 == this.guideNode.getComponent(j).getStep()) {
                  this.guideNode.getComponent(j).setStep(6);
                  var z = this.diNode.getChildByName("3_2").getWorldPosition();
                  z.y -= 120 * this.mainNode.scale.x / 2, this.guideNode.getComponent(j).showStep(z, 120 * this.mainNode.scale.x, 2)
                }
                this.isUp = !0
              } else {
                S = x.getInstance().getTopNConnectedPointsByDistance(x.getInstance().imgColorArr, x.getInstance().imgColorArr[e._x][e._y], e._x, e._y, 300), this.nowIndex = e._index, this.nowX = e._x, this.nowY = e._y, this.nowContent = S, O.instance.vibrate(), console.log(S.length, "22222222");
                for (var R = 0; R < S.length; R++) {
                  var U = S[R],
                    E = this.imgNode.getChildByName(U.x + "_" + U.y);
                  if (E) {
                    var V = null;
                    (V = this.nodepool.get("img")).parent = this.showNode, V ? (E.getComponent(k).showIsUp(V), E.y += this.HeightNum, V.y += this.HeightNum) : (E.getComponent(k).showIsUp(), E.y += this.HeightNum);
                    var H = this.nodepool.get("FX_ShanGuang");
                    H.active = !0, H.parent = this.shanNode, H.name = E.name, H.setWorldPosition(E.getWorldPosition()), H.scale = h(1.1, 1.1, 1), G.playSpine(H, "FX_XuanZhong1", !0)
                  }
                }
                this.isUp = !0, F.getInstance().isFirst && 1 == this.guideNode.getComponent(j).getStep() && (this.guideNode.active = !0, this.guideNode.getComponent(j).setStep(2), this.guideNode.getComponent(j).showStep(this.bottomNode.getChildByName("mainNode").children[0].getWorldPosition(), 50, 1)), F.getInstance().isFirst && 3 == this.guideNode.getComponent(j).getStep() && (this.guideNode.getComponent(j).setStep(4), this.guideNode.getComponent(j).showStep(this.diNode.getChildByName("1_2").getWorldPosition(), 120 * this.mainNode.scale.x, 3))
              }
            }
            this.canTouchPd = !0
          }
        }, s.showYundou = function() {
          var e = this,
            t = x.getInstance().diColorArr,
            n = 0;
          this.yundou.active = !0;
          for (var i = function(i) {
              Math.floor(i / 3) > n && (n = Math.floor(i / 3)), Math.floor(i / 3) <= n && (n % 2 == 1 ? e.scheduleOnce((function() {
                for (var n = -1, o = function(o) {
                    n += 1;
                    var a = e.diNode.getChildByName(i + "_" + o);
                    e.scheduleOnce((function() {
                      e.yundou.angle = 180, e.yundou.setWorldPosition(a.getWorldPosition()), a.getComponent(L).showYundou(), i == t.length - 1 && 0 == o && (e.yundou.active = !1, e.scheduleOnce((function() {
                        P.win.play(), T.winPop.data = {
                          data: e.imageAsset
                        }, E.getInstance().show(T.winPop)
                      }), .5))
                    }), .02 * n)
                  }, a = t[i].length - 1; a >= 0; a--) o(a)
              }), n * t[i].length * .02) : e.scheduleOnce((function() {
                for (var n = function(n) {
                    var o = e.diNode.getChildByName(i + "_" + n);
                    e.scheduleOnce((function() {
                      e.yundou.angle = 0, e.yundou.setWorldPosition(o.getWorldPosition()), o.getComponent(L).showYundou(), i == t.length - 1 && n == t[i].length - 1 && (e.yundou.active = !1, e.scheduleOnce((function() {
                        P.win.play(), T.winPop.data = {
                          data: e.imageAsset
                        }, E.getInstance().show(T.winPop)
                      }), .5))
                    }), .02 * n)
                  }, o = 0; o < t[i].length; o++) n(o)
              }), n * t[i].length * .02))
            }, o = 0; o < t.length; o++) i(o)
        }, s.gotoBottom = function() {
          var e = this;
          if (this.canTouchPd)
            if (this.canTouchPd = !1, this.isUp) {
              if (F.getInstance().isFirst && 2 == this.guideNode.getComponent(j).getStep()) {
                this.guideNode.getComponent(j).setStep(3);
                var t = this.diNode.getChildByName("3_2").getWorldPosition();
                t.y -= 120 * this.mainNode.scale.x / 2, this.guideNode.getComponent(j).showStep(t, 120 * this.mainNode.scale.x, 2)
              }
              if (-1 != this.nowX) {
                var n = this.bottomNode.getComponent(M).getAllKongNum(),
                  i = this.nowContent.slice(0, n),
                  o = [];
                if (i.forEach((function(t) {
                    var n = e.imgNode.getChildByName(t.x + "_" + t.y);
                    o.push(n)
                  })), P.slot1.play(), i.length > 0) {
                  for (var a = this.bottomNode.getComponent(M).showNodeTween(o), s = function() {
                      var t = a.diNode[a.nowNode[r]],
                        n = a.gotoNode[a.nowNode[r]],
                        i = t.getWorldPosition(),
                        o = n.getWorldPosition();
                      if (i.x == o.x && i.y == o.y) return n.getComponent(k).setBottom(t), t.getComponent(R).hideHave(), 1;
                      var s = n.getWorldPosition();
                      n.parent = t.parent.parent.getChildByName("imgNode"), n.setPosition(n.parent.getComponent(p).convertToNodeSpaceAR(s));
                      var c = e.mainNode.scale.x;
                      n.scale = h(1 / .3 * c, 1 / .3 * c, 1 / .3 * c), n.getComponent(k).hideIsUp(), n.getComponent(k).setBottom(t), t.getComponent(R).hideHave(), t.getComponent(R).setIndex(n.getComponent(k)._index), f(n).to(.05, {
                        position: t.getPosition(),
                        scale: h(1, 1, 1)
                      }).call((function() {
                        n.getComponent(k).hideShowAni()
                      })).start()
                    }, r = 0; r < a.nowNode.length; r++) s();
                  for (var c, u = function(t) {
                      e.nowContent.shift();
                      var n = i[t],
                        o = a.gotoNode.indexOf(e.imgNode.getChildByName(n.x + "_" + n.y)),
                        s = a.diNode[o],
                        r = a.gotoNode[o],
                        c = r.getWorldPosition();
                      r.parent = s.parent.parent.getChildByName("imgNode"), r.getComponent(p).width = .3 * e.RectWidth, r.getComponent(p).height = .3 * e.RectWidth, r.getChildByName("img").getComponent(p).width = .3 * e.imgWidth, r.getChildByName("img").getComponent(p).height = .3 * e.imgWidth, r.getChildByName("din").y = 2, r.getChildByName("din").getComponent(p).width = .3 * e.imgWidth, r.getChildByName("din").getComponent(p).height = .3 * e.imgWidth, r.setPosition(r.parent.getComponent(p).convertToNodeSpaceAR(c));
                      var u = e.mainNode.scale.x;
                      if (r.scale = h(1 / .3 * u, 1 / .3 * u, 1 / .3 * u), -1 != r.getComponent(k)._x && (x.getInstance().imgColorArr[r.getComponent(k)._x][r.getComponent(k)._y] = -1, r.getComponent(k).hideIsUp()), e.scheduleOnce((function() {
                          i.length > 1 && t < i.length - 1 && P.slot2.play()
                        }), .06 * t), s.getComponent(R).hideHave(), r.getComponent(k).setBottom(s), s.getComponent(R).setIndex(r.getComponent(k)._index), f(r).delay(.06 * t).to(.1, {
                          position: s.getPosition(),
                          scale: h(1, 1, 1)
                        }, {
                          easing: "circOut"
                        }).call((function() {
                          r.getComponent(k).hideShowAni(), O.instance.vibrate(), t == i.length - 1 && (e.canTouchPd = !0)
                        })).start(), e.nowContent.length <= 0) return e.nowContent = [], e.nowX = null, e.nowY = null, e.isUp = !1, {
                        v: void 0
                      }
                    }, l = 0; l < i.length; l++)
                    if (c = u(l)) return c.v
                } else this.canTouchPd = !0
              } else {
                this.nowIndex = null;
                for (var d = 0; d < this.nowContent.length; d++) {
                  var g = this.nowContent[d];
                  g && (g.y -= this.HeightNum, g.getComponent(k).hideIsUp(), g.getComponent(k).hideShowAni())
                }
                this.nowContent = [], this.nowX = null, this.nowY = null, this.isUp = !1, this.canTouchPd = !0, this.sortBottem()
              }
            } else this.canTouchPd = !0
        }, s.sortBottem = function() {
          for (var e = this, t = this.bottomNode.getComponent(M).showNodeTween([]), n = t.gotoNode, i = t.diNode, o = function() {
              var t = i[a],
                o = n[a],
                s = t.getWorldPosition(),
                r = o.getWorldPosition();
              if (s.x == r.x && s.y == r.y) return o.getComponent(k).setBottom(t), t.getComponent(R).hideHave(), 1;
              var c = o.getWorldPosition();
              o.parent = t.parent.parent.getChildByName("imgNode"), o.setPosition(o.parent.getComponent(p).convertToNodeSpaceAR(c));
              var u = e.mainNode.scale.x;
              o.scale = h(1 / .3 * u, 1 / .3 * u, 1 / .3 * u), o.getComponent(k).hideIsUp(), o.getComponent(k).setBottom(t), t.getComponent(R).hideHave(), t.getComponent(R).setIndex(o.getComponent(k)._index), f(o).to(.05, {
                position: t.getPosition(),
                scale: h(1, 1, 1)
              }).call((function() {
                o.getComponent(k).hideShowAni()
              })).start()
            }, a = 0; a < n.length; a++) o()
        }, s.touchStart = function(e) {
          if (!this.noMove) {
            var t = e.getTouches();
            if (this.touchNum += t.length, this.touchNum = Math.min(2, this.touchNum), 1 == this.touchNum);
            else if (this.touchNum >= 2 && t.length >= 2) {
              var n = h(t[0].getLocation().x, t[0].getLocation().y, 0),
                i = h(t[1].getLocation().x, t[1].getLocation().y, 0);
              this.startPos1 = this.mainNode.getComponent(p).convertToNodeSpaceAR(n), this.startPos2 = this.mainNode.getComponent(p).convertToNodeSpaceAR(i), this.pointsDis = this.startPos1.subtract(this.startPos2).length()
            }
          }
        }, s.touchMove = function(e) {
          if (!this.noMove) {
            var t = e.getTouches();
            if (1 == this.touchNum) {
              var n = new w(e.getDelta().x, e.getDelta().y, 0);
              this.mainNode.setPosition(this.mainNode.position.add(n)), console.log("滑动"), this.restrictPic()
            } else if (this.touchNum >= 2 && t.length >= 2) {
              F.getInstance().isSzFirst = !1, this.guideNode.active = !1;
              var i, o = t[0].getDelta(),
                a = t[1].getDelta(),
                s = o.subtract(b(a.x, a.y)),
                r = h(t[0].getLocation().x, t[0].getLocation().y, 0),
                c = h(t[1].getLocation().x, t[1].getLocation().y, 0),
                u = this.mainNode.getComponent(p).convertToNodeSpaceAR(r),
                l = this.mainNode.getComponent(p).convertToNodeSpaceAR(c),
                d = u.subtract(l);
              i = Math.abs(d.x) > Math.abs(d.y) ? (d.x + s.x) / d.x * this.mainNode.scale.x : (d.y + s.y) / d.y * this.mainNode.scale.y;
              var g = l.add(h(d.x / 2, d.y / 2, 0));
              this.smoothOperate(this.mainNode, g, i)
            }
          }
        }, s.touchEnd = function(e) {
          if (!this.noMove) {
            var t = e.getTouches();
            this.touchNum -= t.length, this.touchNum = Math.max(0, this.touchNum), 1 == t.length && (this.touchNum = 0)
          }
        }, s.daojuMove = function(e) {
          var t = new w(e.getUIDelta().x / this.mainNode.scale.x, e.getUIDelta().y / this.mainNode.scale.x, 0);
          this.daojuKuang.setPosition(this.daojuKuang.position.add(t))
        }, s.daojuEnd = function(e) {
          var t = this;
          this.noMove = !1;
          var n = new w(e.getUIDelta().x / this.mainNode.scale.x, e.getUIDelta().y / this.mainNode.scale.x, 0);
          this.daojuKuang.setPosition(this.daojuKuang.position.add(n)), this.daojuKuang.getChildByName("mofabang").getComponent(C).play("mfb"), this.scheduleOnce((function() {
            t.checkisRect()
          }), 1)
        }, s.useMfb = function() {
          this.daojuKuang.active = !0, this.tishikuang.active = !0, this.daojuKuang.setPosition(0, 0), this.daojuKuang.getChildByName("mofabang").getComponent(C).stop(), this.daojuKuang.getChildByName("mofabang").setPosition(-249.21, 183.048), this.noMove = !0
        }, s.checkisRect = function() {
          for (var e = this, t = 0; t < this.nowContent.length; t++) {
            var n = this.nowContent[t],
              i = this.imgNode.getChildByName(n.x + "_" + n.y);
            if (i && i.isValid) {
              i.y -= this.HeightNum;
              var o = i.getComponent(k);
              o && o.hideIsUp()
            }
          }
          this.nowContent = [], this.nowX = null, this.nowY = null, this.isUp = !1, P.wand.play();
          var a = [],
            s = [],
            r = [],
            c = [],
            u = [],
            l = [];
          this.imgNode.children.forEach((function(t) {
            if (t.getComponent(k)._index > 0) {
              if (e.daojuKuang.children[0].getComponent(p).getBoundingBoxToWorld().intersects(t.getComponent(p).getBoundingBoxToWorld())) {
                a.push(t);
                var n = t.getComponent(k);
                r.push(e.diNode.getChildByName(n._x + "_" + n._y).getComponent(L)._index), s.push(e.diNode.getChildByName(n._x + "_" + n._y).getPosition()), c.push(e.diNode.getChildByName(n._x + "_" + n._y).getComponent(L))
              }
              u.push(t);
              var i = t.getComponent(k);
              l.push(i._index)
            }
          }));
          var d = [],
            g = [],
            m = [];
          r.forEach((function(e) {
            var t = l.indexOf(e);
            if (t >= 0) {
              d.push(u[t]);
              var n = a.indexOf(u[t]);
              n >= 0 ? a.splice(n, 1) : (g.push({
                x: u[t].getPosition().x,
                y: u[t].getPosition().y
              }), m.push({
                _x: u[t].getComponent(k)._x,
                _y: u[t].getComponent(k)._y
              })), u.splice(t, 1), l.splice(t, 1)
            }
          })), r.length == d.length && (this.daojuKuang.active = !1, this.tishikuang.active = !1, d.forEach((function(t, n) {
            f(t).to(.3, {
              position: s[n]
            }).call((function() {
              t.getComponent(k).hideIsUp(), t.getComponent(k).hideShowAni(), x.getInstance().imgColorArr[c[n]._x][c[n]._y] = -2, t.getComponent(k).setPos(c[n]._x, c[n]._y), t.getComponent(k).setIsok(), e.diNode.getChildByName(c[n]._x + "_" + c[n]._y).getComponent(L).setIsok()
            })).start()
          })), a.forEach((function(t, n) {
            if (d.indexOf(t) >= 0) console.log("33333");
            else {
              console.log("222222");
              var i = m[n],
                o = e.diNode.getChildByName(i._x + "_" + i._y).getComponent(L)._index;
              t.getComponent(k)._index == o ? (x.getInstance().imgColorArr[i._x][i._y] = -2, t.getComponent(k).hideIsUp(), t.getComponent(k).setPos(i._x, i._y), t.getComponent(k).setIsok(), e.diNode.getChildByName(i._x + "_" + i._y).getComponent(L).setIsok()) : (x.getInstance().imgColorArr[i._x][i._y] = t.getComponent(k)._index, t.getComponent(k).hideIsUp(), t.getComponent(k).setPos(i._x, i._y)), f(t).to(.3, {
                position: h(g[n].x, g[n].y, 0)
              }).call((function() {
                t.getComponent(k).hideShowAni()
              })).start()
            }
          })), this.checkIsWin())
        }, s.xiaochuCw = function() {
          var e = this;
          P.broom.play(), this.offTouch.active = !0;
          var t = this.bottomNode.getChildByName("mainNode").children[0].getWorldPosition();
          this.FX_QingChu.setWorldPosition(t), this.FX_QingChu.x = -300, this.FX_QingChu.active = !0, f(this.FX_QingChu).to(1, {
            x: 300
          }).call((function() {
            e.FX_QingChu.active = !1, e.offTouch.active = !1;
            var t = e.bottomNode.getComponent(M).getAllNode();
            if (t.length <= 0) V.instance.showTip("槽位已空");
            else {
              for (var n = 0; n < e.nowContent.length; n++) {
                var i = e.nowContent[n],
                  o = e.imgNode.getChildByName(i.x + "_" + i.y);
                o && (o.y -= e.HeightNum, o.getComponent(k).hideIsUp(), o.getComponent(k).hideShowAni())
              }
              e.nowContent = [], e.nowX = null, e.nowY = null, e.isUp = !1;
              var a = [];
              t.forEach((function(e) {
                a.push(e.getComponent(k)._index)
              }));
              var s = x.getInstance().findMinusOneCoordinates(),
                r = [].concat(s.map((function(e) {
                  return x.getInstance().diColorArr[e.x][e.y]
                }))),
                c = [].concat(s),
                u = [],
                l = [],
                d = [];
              e.imgNode.children.forEach((function(t) {
                if (t.getComponent(k)._index > 0) {
                  var n = t.getComponent(k),
                    i = e.diNode.getChildByName(n._x + "_" + n._y).getComponent(L);
                  a.indexOf(i._index) >= 0 && (u.push(t.getComponent(k)), d.push(i), l.push(i._index))
                }
              }));
              var g = {};
              u.forEach((function(e) {
                var t = e._index;
                g[t] = (g[t] || 0) + 1
              }));
              var m = -1,
                v = 0;
              Object.entries(g).forEach((function(e) {
                var t = e[0],
                  n = e[1],
                  i = parseInt(t);
                n > v && (v = n, m = i)
              }));
              var y = [],
                w = [],
                b = [],
                C = [];
              u.forEach((function(e, t) {
                var n = {
                  node: e,
                  diData: d[t],
                  index: l[t]
                };
                e._index === m ? b.push(n) : C.push(n)
              }));
              var I = [].concat(b, C),
                N = I.map((function(e) {
                  return e.node
                })),
                _ = I.map((function(e) {
                  return e.diData
                })),
                S = I.map((function(e) {
                  return e.index
                }));
              t.forEach((function(e, t) {
                var n = e.getComponent(k)._index,
                  i = r.indexOf(n),
                  o = S.indexOf(n);
                i >= 0 ? (y.push(s[i]), r.splice(i, 1), s.splice(i, 1)) : o >= 0 ? (y.push({
                  x: _[o]._x,
                  y: _[o]._y
                }), w.push({
                  x: _[o]._x,
                  y: _[o]._y,
                  _node: N[o]
                }), S.splice(o, 1), _.splice(o, 1), N.splice(o, 1)) : y.push(c[t] || s[0] || {
                  x: 0,
                  y: 0
                })
              })), y.length == t.length && (t.forEach((function(t, n) {
                var i = y[n],
                  o = e.diNode.getChildByName(i.x + "_" + i.y);
                if (o) {
                  var a = t.getWorldPosition(),
                    s = o.getWorldPosition();
                  t.parent = e.imgNode, t.getComponent(p).width = e.RectWidth, t.getComponent(p).height = e.RectWidth, t.getChildByName("img").getComponent(p).width = e.imgWidth, t.getChildByName("img").getComponent(p).height = e.imgWidth, t.getChildByName("din").getComponent(p).width = e.imgWidth, t.getChildByName("din").getComponent(p).height = e.imgWidth;
                  var r = t.parent.getComponent(p).convertToNodeSpaceAR(s);
                  t.setWorldPosition(a), f(t).to(.3, {
                    position: r
                  }).call((function() {
                    o.getComponent(L).setIsok()
                  })).start(), x.getInstance().imgColorArr[i.x][i.y] = -2, t.getComponent(k).hideIsUp(), t.getComponent(k).hideShowAni(), t.getComponent(k).setPos(i.x, i.y), t.getComponent(k).setIsok()
                }
              })), w.forEach((function(t, n) {
                var i = t._node,
                  o = s[n] || c[n] || {
                    x: 0,
                    y: 0
                  },
                  a = e.diNode.getChildByName(o.x + "_" + o.y);
                a && (a.getComponent(L)._index == i._index ? (x.getInstance().imgColorArr[o.x][o.y] = -2, i.setIsok(), a.getComponent(L).setIsok()) : x.getInstance().imgColorArr[o.x][o.y] = i._index, i.setPos(o.x, o.y), f(i.node).to(.3, {
                  position: h(a.x, a.y, 0)
                }).call((function() {})).start())
              })), e.scheduleOnce((function() {
                e.checkIsWin()
              }), .4))
            }
          })).start(), G.playSpine(this.FX_QingChu, "FX_QingChu", !0)
        }, s.ciTie = function() {
          var e = this,
            t = new Map,
            n = new Map;
          if (this.canTouch) {
            this.canTouch = !1;
            for (var i = 0; i < this.nowContent.length; i++) {
              var o = this.nowContent[i],
                a = this.imgNode.getChildByName(o.x + "_" + o.y);
              if (a) {
                var s, r = null != (s = t.get(a)) ? s : a.getComponent(k);
                t.set(a, r), a.y -= this.HeightNum, r.hideIsUp(), r.hideShowAni()
              }
            }
            this.nowContent = [], this.nowX = null, this.nowY = null, this.isUp = !1, P.magnet.play(), this.FX_CiTie.active = !0, G.playSpine(this.FX_CiTie, "FX_CiTie", !1), G.spineCallback(this.FX_CiTie, (function() {
              e.FX_CiTie.active = !1
            }));
            var c = [],
              u = [],
              l = this.bottomNode.getComponent(M).getAllNode();
            (l = l.concat(this.imgNode.children)).forEach((function(e) {
              var n, i = null != (n = t.get(e)) ? n : e.getComponent(k);
              t.set(e, i);
              var o = i._index;
              o > 0 && (c[o] ? c[o].push(e) : c[o] = [e])
            })), this.diNode.children.forEach((function(e) {
              var t, i = null != (t = n.get(e)) ? t : e.getComponent(L);
              n.set(e, i);
              var o = i._index;
              o > 0 && !i.isOk() && (u[o] ? u[o].push(e) : u[o] = [e])
            })), c.sort((function(e, t) {
              return t.length - e.length
            }));
            for (var d = [], h = [], g = [], m = 0; m < c.length; m++) {
              if (0 == m)
                for (var v = Math.min(c[m].length, 100), y = 0; y < v; y++) {
                  var w;
                  d.push(c[m][y]);
                  var b = null != (w = t.get(c[m][y])) ? w : c[m][y].getComponent(k);
                  h.push(b._index), g.push({
                    x: c[m][y].getPosition().x,
                    y: c[m][y].getPosition().y
                  })
                }
              break
            }
            var C = [],
              I = [],
              N = [];
            h.forEach((function(t, i) {
              if (u[t] && u[t].length > 0) {
                var o;
                C.push(u[t][0]);
                var a = null != (o = n.get(u[t][0])) ? o : u[t][0].getComponent(L),
                  s = e.imgNode.getChildByName(a._x + "_" + a._y);
                s && (I.push(s), N.push({
                  _x: a._x,
                  _y: a._y
                })), u[t].splice(0, 1)
              }
            }));
            var _ = [],
              S = [],
              B = x.getInstance().findMinusOneCoordinates(),
              D = [],
              A = [];
            d.forEach((function(e, i) {
              var o, a, s = null != (o = t.get(e)) ? o : e.getComponent(k); - 1 != s._x && (x.getInstance().imgColorArr[s._x][s._y] = -1), A.push({
                _x: s._x,
                _y: s._y
              });
              var r = C[i];
              if (r) {
                var c = null != (a = n.get(r)) ? a : r.getComponent(L);
                D.push({
                  _x: c._x,
                  _y: c._y
                })
              }
            })), d.forEach((function(i, o) {
              var a, s, r = null != (a = t.get(i)) ? a : i.getComponent(k);
              if (d.indexOf(I[o]) < 0 && I[o]) {
                var c, u, l = null != (c = t.get(I[o])) ? c : I[o].getComponent(k),
                  h = l._index,
                  g = e.diNode.getChildByName(l._x + "_" + l._y);
                if (h === (g ? (null != (u = n.get(g)) ? u : g.getComponent(L))._index : -1)) _.push(I[o]);
                else {
                  var m = I.find((function(i) {
                    var o, a, s = null != (o = t.get(i)) ? o : i.getComponent(k),
                      r = e.diNode.getChildByName(s._x + "_" + s._y),
                      c = r ? (null != (a = n.get(r)) ? a : r.getComponent(L))._index : -1;
                    return s._index === c && !_.includes(i)
                  }));
                  m ? _.push(m) : _.push(I[o])
                }
              }
              if (-1 != r._x) I.indexOf(i) < 0 && e.diNode.getChildByName(r._x + "_" + r._y) && S.push({
                _x: r._x,
                _y: r._y
              });
              else {
                var v = B.shift();
                v && (D.find((function(e) {
                  return e._x == v.x && e._y == v.y
                })) || S.push({
                  _x: v.x,
                  _y: v.y
                }))
              }
              var y = C[o];
              if (y) {
                var w = null != (s = n.get(y)) ? s : y.getComponent(L),
                  b = null;
                if (-1 == r._x) {
                  var N = y.getWorldPosition();
                  i.parent = e.imgNode, i.getComponent(p).width = e.RectWidth, i.getComponent(p).height = e.RectWidth, i.getChildByName("img").getComponent(p).width = e.imgWidth, i.getChildByName("img").getComponent(p).height = e.imgWidth, i.getChildByName("din").getComponent(p).width = e.imgWidth, i.getChildByName("din").getComponent(p).height = e.imgWidth, b = i.parent.getComponent(p).convertToNodeSpaceAR(N)
                } else b = y.getPosition();
                f(i).to(.3, {
                  position: b
                }).call((function() {
                  r.hideShowAni()
                })).start(), x.getInstance().imgColorArr[w._x][w._y] = -2, r.hideIsUp(), r.setPos(w._x, w._y), r.setIsok(), w.setIsok()
              }
            })), _.forEach((function(i, o) {
              var a, s, r = S[o];
              if (r) {
                var c = e.diNode.getChildByName(r._x + "_" + r._y);
                if (c) {
                  var u = null != (a = n.get(c)) ? a : c.getComponent(L),
                    l = null != (s = t.get(i)) ? s : i.getComponent(k);
                  f(i).to(.3, {
                    position: c.getPosition()
                  }).call((function() {
                    l._index == u._index ? (x.getInstance().imgColorArr[r._x][r._y] = -2, l.hideIsUp(), l.setPos(r._x, r._y), l.setIsok(), u.setIsok()) : (x.getInstance().imgColorArr[r._x][r._y] = l._index, l.hideIsUp(), l.setPos(r._x, r._y)), l.hideShowAni()
                  })).start()
                }
              }
            })), console.log(d.length, _.length), this.scheduleOnce((function() {
              e.canTouch = !0, e.checkIsWin()
            }), .6)
          }
        }, s.smoothOperate = function(e, t, n) {
          if (n <= this.minScale) this.mainNode.scale = h(this.minScale, this.minScale, 1);
          else if (n >= 1) this.mainNode.scale = h(1, 1, 1);
          else {
            e.scale.x;
            var i = h(0, this.mainNodeY, 0).subtract(this.mainNode.getPosition()),
              o = i.x / (this.mainNode.scale.x / this.minScale),
              a = i.y / (this.mainNode.scale.y / this.minScale);
            this.mainNode.x += o, this.mainNode.y += a, e.scale = h(n, n, 1), this.restrictPic()
          }
        }, s.restrictPic = function() {
          var e = this.imgNode.getComponent(p),
            t = this.node.getComponent(p);
          if (e && t) {
            var n = this.mainNodeY,
              i = Math.abs(this.mainNode.scale.x),
              o = Math.abs(this.mainNode.scale.y),
              a = e.width * i,
              s = e.height * o,
              r = this.mainNode.getComponent(p).anchorX,
              c = this.mainNode.getComponent(p).anchorY,
              u = 0 - a * (1 - r),
              l = 0 - -a * r,
              d = n - -s * c,
              h = n - s * (1 - c);
            this.mainNode.x = Math.max(u, Math.min(this.mainNode.x, l)), this.mainNode.y = Math.max(h, Math.min(this.mainNode.y, d))
          } else I("UITransform组件获取失败，限制移动逻辑跳过")
        }, s.showlight = function(e) {
          var t = "FX_SaoGuang";
          3 == F.getInstance().nowSkin && (t = "FX_SaoGuang_luosi");
          var n = null;
          this.lightNode.getChildByName(e.name) ? (n = this.lightNode.getChildByName(e.name)).getComponent(v).opacity = 255 : n = this.nodepool.get(t, this.lightNode), n.active = !0, n.name = e.name, n.setPosition(e.getPosition()), G.playSpine(n, "FX_WanCheng", !1), G.spineCallback(n, (function() {
            n.getComponent(v).opacity = 0
          }))
        }, s.showColorLight = function(e) {
          var t = this;
          this.isTime || (P.fish.play(), this.isTime = !0, this.scheduleOnce((function() {
            t.isTime = !1
          }), 1)), O.instance.vibrate(), this.scheduleOnce((function() {
            x.getInstance().gameColorNodeArr[e].forEach((function(e, n) {
              e && t.scheduleOnce((function() {
                var n = "FX_SaoGuang";
                3 == F.getInstance().nowSkin && (n = "FX_SaoGuang_luosi");
                var i = null;
                t.lightNode.getChildByName(e.name) ? (i = t.lightNode.getChildByName(e.name)).getComponent(v).opacity = 255 : i = t.nodepool.get(n, t.lightNode), i.active = !0, i.name = e.name, i.setPosition(e.getPosition()), 3 == F.getInstance().nowSkin ? G.playSpine(i, "FX_YiSeWanCheng", !1) : G.playSpine(i, "FX_WanCheng", !1), G.spineCallback(i, (function() {
                  i.getComponent(v).opacity = 0
                }))
              }), .01 * n)
            }))
          }), .5)
        }, s.checkIsWin = function() {
          var e = this;
          x.getInstance().isAllZeroOrMinusTwo(x.getInstance().imgColorArr) && !D.gameEnd && (D.gameEnd = !0, this.offTouch.active = !0, f(this.mainNode).to(.6, {
            scale: h(this.minScale, this.minScale, 1),
            x: 0,
            y: this.mainNodeY
          }).call((function() {
            2 == F.getInstance().nowSkin ? e.showYundou() : 1 != F.getInstance().nowSkin && 3 != F.getInstance().nowSkin || e.showAllLight()
          })).start())
        }, s.showAllLight = function() {
          var e = this;
          P.fish.play(), O.instance.vibrate();
          for (var t = x.getInstance().diColorArr, n = t.length, i = t[0].length, o = n + i - 2, a = function(t) {
              for (var a = [], s = 0; s <= t; s++) {
                var r = t - s;
                s >= 0 && s < n && r >= 0 && r < i && e.diNode.getChildByName(s + "_" + r) && 255 == e.diNode.getChildByName(s + "_" + r).getComponent(v).opacity && a.push(e.diNode.getChildByName(s + "_" + r))
              }
              e.scheduleOnce((function() {
                a.forEach((function(t, n) {
                  var i = "FX_SaoGuang";
                  3 == F.getInstance().nowSkin && (i = "FX_SaoGuang_luosi");
                  var o = null;
                  e.lightNode.getChildByName(t.name) ? (o = e.lightNode.getChildByName(t.name)).getComponent(v).opacity = 255 : o = e.nodepool.get(i, e.lightNode), o.active = !0, o.name = t.name, o.setPosition(t.getPosition()), 3 == F.getInstance().nowSkin ? G.playSpine(o, "FX_YiSeWanCheng", !1) : G.playSpine(o, "FX_WanCheng", !1), G.spineCallback(o, (function() {
                    o.getComponent(v).opacity = 0
                  }))
                })), t == o && e.scheduleOnce((function() {
                  P.win.play(), T.winPop.data = {
                    data: e.imageAsset
                  }, E.getInstance().show(T.winPop)
                }), .8)
              }), .02 * t)
            }, s = 0; s <= o; s++) a(s)
        }, s.settingHomePop = function() {
          P.btn.play(), E.getInstance().show(T.settingPop)
        }, s.fuHuo = function() {
          this.timeNum = x.getInstance().gameconfig[0].adtime, D.gameEnd = !1, z.getInstance().emit(A.openZidon)
        }, s.update = function(e) {
          x.getInstance().gameTime += e, D.gameStop || D.gameEnd || x.getInstance().wuxianTime || !this.startTime || (this.js += e, this.js >= 1 && (null != this.timeNum && (this.stopJs || (this.timeNum -= 1, 30 == this.timeNum ? f(this.gameNode.getChildByName("timeNode")).to(.3, {
            scale: h(1.2, 1.2, 1)
          }).to(.3, {
            scale: h(1, 1, 1)
          }).union().repeatForever().start() : this.timeNum > 30 && (N.stopAllByTarget(this.gameNode.getChildByName("timeNode")), this.gameNode.getChildByName("timeNode").scale = h(1, 1, 1)), this.timeNum <= 0 && (N.stopAllByTarget(this.gameNode.getChildByName("timeNode")), this.gameNode.getChildByName("timeNode").scale = h(1, 1, 1), this.timeNum = 0, D.gameEnd = !0, P.revive.play(), E.getInstance().show(T.fuhuoPop)), this.showDjs())), this.js = 0)), x.getInstance().isZidon && (this.zdjs += e, this.zdjs >= 1 && (this.isZidonIng || (this.zidonPlay(), this.zdjs = 0)))
        }, s.zidonPlay = function() {
          var e = this;
          if (!D.gameStop && !D.gameEnd && x.getInstance().isZidon) {
            this.isZidonIng = !0;
            var t = [],
              n = this.bottomNode.getComponent(M).getAllKongNum(),
              i = this.bottomNode.getComponent(M).getAllNode(),
              o = [];
            this.imgNode.children.forEach((function(e) {
              e.getComponent(k)._index > 0 && (t.push(e), o[e.getComponent(k)._index] ? o[e.getComponent(k)._index].push(e) : o[e.getComponent(k)._index] = [e])
            })), i.forEach((function(e) {
              e.getComponent(k)._index > 0 && (t.push(e), o[e.getComponent(k)._index] ? o[e.getComponent(k)._index].push(e) : o[e.getComponent(k)._index] = [e])
            }));
            var a = null,
              s = null,
              r = x.getInstance().findMinusOneCoordinates(),
              c = [].concat(r.map((function(e) {
                return x.getInstance().diColorArr[e.x][e.y]
              }))),
              u = W.range(0, t.length - 1);
            (a = t[u]) && (s = a.getComponent(k), n > 0 && c.indexOf(s._index) < 0 ? (this.touchDou({
              _index: s._index,
              _x: s._x,
              _y: s._y
            }), this.scheduleOnce((function() {
              var t = e.bottomNode.getComponent(M).getNodeByNum(1);
              z.getInstance().emit(A.touchBottom, {
                _index: t[0].getComponent(R)._index
              })
            }), W.floatRange(0.1, 0.3)), //W.floatRange(1, 2)); ① 放置到底部槽位的延迟（1~2秒）
            this.scheduleOnce((function() {
              e.zdjs = 0, e.isZidonIng = !1
            }), W.floatRange(0.5, 1))) : function t(n) { //W.floatRange(2.5, 4))) ② 一轮操作后的冷却时间（2.5~4秒）
              var i = x.getInstance().findMinusOneCoordinates(),
                a = [].concat(i.map((function(e) {
                  return x.getInstance().diColorArr[e.x][e.y]
                }))),
                s = [].concat(i),
                r = x.getInstance().sortByFrequency(a)[0];
              n && (r = n, console.log("有", r));
              for (var c = [], u = 0; u < a.length; u++) a[u] == r && c.push(u);
              var l = o[r][W.range(0, o[r].length - 1)].getComponent(k),
                d = s[c[W.range(0, c.length - 1)]],
                h = e.diNode.getChildByName(d.x + "_" + d.y).getComponent(L),
                g = l._index;
              n || e.touchDou({
                _index: l._index,
                _x: l._x,
                _y: l._y
              });
              var f = W.floatRange(0.1, 0.3);//W.floatRange(1, 2) ③ 搜索下一个可放置豆子的延迟
              e.scheduleOnce((function() {
                z.getInstance().emit(A.touchDou, {
                  _index: x.getInstance().imgColorArr[h._x][h._y],
                  _x: h._x,
                  _y: h._y
                }, e)
              }), f);
              var p = x.getInstance().getTopNConnectedPointsByDoubleMatrix(x.getInstance().imgColorArr, x.getInstance().imgColorArr[h._x][h._y], x.getInstance().diColorArr, e.nowIndex, h._x, h._y);
              e.nowContent.length > p.length && c.length > p.length ? (console.log("再次放置", g), g > 0 ? e.scheduleOnce((function() {
                t(g)
              }), f + W.floatRange(.2, 1)) : e.scheduleOnce((function() {
                console.log("重新开始"), e.zdjs = 0, e.isZidonIng = !1
              }), f + W.floatRange(.2, 1))) : e.scheduleOnce((function() {
                console.log("重新开始111"), e.zdjs = 0, e.isZidonIng = !1
              }), f + W.floatRange(.2, 1))
            }())
          }
        }, s.touchGm = function() {
          x.getInstance().checkIsOpenUser() && (x.getInstance().isZidon = !x.getInstance().isZidon)
          V.instance.showTip(x.getInstance().isZidon ? "自动游玩已开启" : "自动游玩已关闭");
        }, s.onDestroy = function() {
          this.imageAsset && g.releaseAsset(this.imageAsset)
        }, a(t, [{
          key: "isUp",
          get: function() {
            return this.isup
          },
          set: function(e) {
            this.isup = e, e || (this.shanNode.children.forEach((function(e) {
              e.active = !1
            })), this.shan1Node.children.forEach((function(e) {
              e.active = !1
            })))
          }
        }]), t
      }(_)).prototype, "gameNode", [Y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), be = t(ye.prototype, "mainNode", [q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ce = t(ye.prototype, "diNode", [X], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ie = t(ye.prototype, "di1Node", [Z], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ne = t(ye.prototype, "kuangNode", [J], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _e = t(ye.prototype, "imgNode", [Q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Se = t(ye.prototype, "bottomNode", [$], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), xe = t(ye.prototype, "kuang", [ee], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Be = t(ye.prototype, "daojuKuang", [te], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Le = t(ye.prototype, "tishikuang", [ne], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ke = t(ye.prototype, "lvLb", [ie], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), De = t(ye.prototype, "djs", [oe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Pe = t(ye.prototype, "shanNode", [ae], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ae = t(ye.prototype, "shan1Node", [se], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Te = t(ye.prototype, "lightNode", [re], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ze = t(ye.prototype, "di", [ce], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Me = t(ye.prototype, "img", [ue], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Re = t(ye.prototype, "shan", [le], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Fe = t(ye.prototype, "guideNode", [de], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ge = t(ye.prototype, "FX_CiTie", [he], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ue = t(ye.prototype, "FX_QingChu", [ge], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ee = t(ye.prototype, "offTouch", [fe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ve = t(ye.prototype, "yundou", [pe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Oe = t(ye.prototype, "showNode", [me], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ve = ye)) || ve)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/getPlugin.js", ["./cjs-loader.mjs"], (function(e, t) {
  var n;
  return {
    setters: [function(e) {
      n = e.default
    }],
    execute: function() {
      e("default", void 0);
      var i = e("__cjsMetaURL", t.meta.url);
      n.define(i, (function(t, n, i, o, a) {
        e("default", i.exports)
      }), {})
    }
  }
})), System.register("chunks:///_virtual/getPlugin.mjs_cjs=&original=.js", ["./getPlugin.js", "./cjs-loader.mjs"], (function(e, t) {
  var n, i;
  return {
    setters: [function(t) {
      n = t.__cjsMetaURL;
      var i = {};
      i.__cjsMetaURL = t.__cjsMetaURL, i.default = t.default, e(i)
    }, function(e) {
      i = e.default
    }],
    execute: function() {
      n || i.throwInvalidWrapper("./getPlugin.js", t.meta.url), i.require(n)
    }
  }
})), System.register("chunks:///_virtual/GlobalConfig.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "c50ad96ojhONJcsEwpTc/dO", "GlobalConfig", void 0), e("SubBundle", {}), e("DefaultScene", {}), e("GlobalEvent", function(e) {
        return e.startPreloaded = "startPreloaded", e.BundlePreloaded = "BundlePreloaded", e.ConfigPreloaded = "ConfigPreloaded", e.LobbyScenePreloadProgress = "LobbyScenePreloadProgress", e.LobbyScenePreloaded = "LobbyScenePreloaded", e.DirectionTouchEvent = "DirectionTouchEvent", e.FloatingTipEvent = "FloatingTipEvent", e
      }({})), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GlobalEventManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Singleton.ts"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy
    }, function(e) {
      i = e.default
    }],
    execute: function() {
      n._RF.push({}, "c91d2qhBfhCwZItIIuCUSrz", "GlobalEventManager", void 0), e("default", function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._events = {}, t
        }
        t(n, e);
        var i = n.prototype;
        return i.on = function(e, t, n) {
          null == this._events[e] && (this._events[e] = []), this._events[e].push({
            callback: t,
            target: n
          })
        }, i.off = function(e, t, n) {
          for (var i = this._events[e], o = i.length - 1; o >= 0; o--) {
            var a = i[o];
            if (n == a.target && t.toString() == a.callback.toString()) {
              i.splice(o, 1);
              break
            }
          }
          0 == i.length && delete this._events[e]
        }, i.emit = function(e) {
          var t = this._events[e];
          if (null != t && null != t) {
            for (var n = t.length - 1; n >= 0; n--) {
              var i = t[n];
              i.target.isValid || t.splice(n, 1)
            }
            for (var o = arguments.length, a = new Array(o > 1 ? o - 1 : 0), s = 1; s < o; s++) a[s - 1] = arguments[s];
            for (n = 0; n < t.length; n++) {
              var r, c = t[n];
              (r = c.callback).call.apply(r, [c.target].concat(a))
            }
          }
        }, i.clear = function(e) {
          for (var t in this._events) {
            var n = this._events[t];
            if (n) {
              for (var i = 0; i < n.length;) n[i].target == e && (n[i] = null, n.splice(i, 1), i--), i++;
              0 == n.length && delete this._events[t]
            }
          }
        }, n
      }(i)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GlobalFunc.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Audio.ts", "./AdManager.ts", "./GameConstant.ts", "./UserData.ts", "./gameModel.ts", "./Tools.ts"], (function(e) {
  var t, n, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.asyncToGenerator
    }, function(e) {
      n = e.cclegacy
    }, function(e) {
      o = e.default
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.GameConstant, r = e.GameSceneName
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }],
    execute: function() {
      n._RF.push({}, "99f761Sxj1CfL3bOes13svr", "GlobalFunc", void 0), e("GlobalFunc", function() {
        function e() {}
        return e.mainFuncRegiest = function() {
          var e = this;
          globalThis.playAd = t(i().mark((function t(n) {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  console.log("拉起视频"), a.instance.showRewardVideo((function(e) {
                    n(e)
                  }), e, "", s.isNoVideo, u.getInstance().SceneName);
                case 1:
                case "end":
                  return t.stop()
              }
            }), t)
          }))), globalThis.returnHome = function() {
            console.log("返回首页"), l.startGame(r.Lobby)
          }, globalThis.saveData = function(e, t) {
            console.log(e, t, localStorage.getItem(e))
          }, globalThis.getSetting = function() {
            return {
              music: o.getInstance().data.musicMute,
              sound: o.getInstance().data.effectMute,
              shake: c.getInstance().data.zhengdon
            }
          }, globalThis.setSetting = function(e) {
            o.getInstance().data.musicMute = e.music, o.getInstance().data.effectMute = e.sound, c.getInstance().data.zhengdon = e.shake, o.getInstance().save(), c.getInstance().save()
          }, globalThis.getOpenUser = function() {
            return u.getInstance().checkIsOpenUser()
          }
        }, e
      }()), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/gmIcon.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.UIOpacity, a = e.Label, s = e.Component
    }, function(e) {
      r = e.GameConstant, c = e.gameType
    }, function(e) {
      u = e.default
    }],
    execute: function() {
      var l;
      n._RF.push({}, "243cbVOePFOLaocZFOLmWKy", "gmIcon", void 0);
      var d = i.ccclass;
      i.property, e("default", d(l = function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {
          this.node.getComponent(o) || (this.node.addComponent(o), this.node.getComponent(o).opacity = 0), u.getInstance().on("isShowZb", this.show, this)
        }, i.start = function() {
          this.show()
        }, i.show = function() {
          if (r.isShowZb) {
            var e = "";
            r.gameType == c.game ? e = "首页-开始游戏" : r.gameType == c.gamedayChallenge ? e = "首页-每日挑战" : r.gameType == c.gamePlay1 ? e = "更多玩法-异形拼图" : r.gameType == c.gamePlay2 ? e = "更多玩法-拼桥外卖" : r.gameType == c.gamePlay3 && (e = "更多玩法-滑轨拼图"), this.node.getChildByName("Label").getComponent(a).string = e, this.node.getComponent(o).opacity = 255
          } else this.node.getComponent(o).opacity = 0
        }, n
      }(s)) || l), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/gmPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts", "./UserData.ts", "./Tools.ts", "./TipWarningComponent.ts", "./GlobalEventManager.ts", "./gameModel.ts", "./ConfigManager.ts", "./CryptoExt.ts", "./UmSdk.ts", "./ResManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.EditBox, c = e.sys, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GameConstant, h = e.GameViewDef, g = e.GameSceneName, f = e.GameEvent
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.CryptoExt
    }, function(e) {
      I = e.UmSdk
    }, function(e) {
      N = e.default
    }],
    execute: function() {
      var _, S, x, B, L, k;
      a._RF.push({}, "ba096PnHn5FparVTlHd+GGL", "gmPop", void 0);
      var D = s.ccclass,
        P = s.property;
      e("default", (_ = P({
        type: r,
        tooltip: "输入框"
      }), S = P({
        type: r,
        tooltip: "输入框1"
      }), D((L = t((B = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "EditBox", L, o(t)), i(t, "EditBox1", k, o(t)), t.touchNum2 = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.tiaoguan = function() {
          d.gameEnd = !0, l.getInstance().show(h.winPop), l.getInstance().isShow(h.settingHomePop) && l.getInstance().close(h.settingHomePop), l.getInstance().isShow(h.settingPop) && l.getInstance().close(h.settingPop)
        }, a.lobbyFy = function() {
          p.getInstance().mainNum = 25, w.getInstance().isShowFp = !0, m.startGame(g.Lobby)
        }, a.xuanguan = function() {
          var cmd = this.EditBox.string.trim();
          if (this.EditBox.string.indexOf("_") >= 0) {
                var e = w.getInstance().getDayDataByName(this.EditBox.string);
              if (console.log(e), d.gameType = 2, w.getInstance().type2Arr.day = e.dateStr, w.getInstance().type2Arr._index = e._index, w.getInstance().dayGameLv = e._index + 1, 1 == p.getInstance().nowSkin || w.getInstance().skinAsset) m.startGame(g.gameScene);
              else {
                var t = "img1";
                3 == p.getInstance().nowSkin && (t = "img2"), N.getInstance().loadRes("texture/" + t, "", (function(e, t) {
                  e || (w.getInstance().skinAsset = t, y.getInstance().emit(f.showGc), m.startGame(g.gameScene))
                }), this)
              }            
          } 
            // ========== 自定义作弊命令（切换模式）==========
          else if (cmd === "zb1") {
                // 无限体力
                var ud = p.getInstance();
                if (p.getInstance().wxTiliTime > Date.now()) {
                  p.getInstance().wxTiliTime = Date.now(); // 关闭
                    v.instance.showTip("【作弊】无限体力已关闭");
                } else {
                    p.getInstance().wxTiliTime = Date.now() + 864e5 
                    v.instance.showTip("【作弊】无限体力已激活");
                }
                return;
            } else if (cmd === "zb2") {
                // 无限游戏时间
                w.getInstance().wuxianTime = !w.getInstance().wuxianTime;
                var e = w.getInstance().wuxianTime ? "开启游戏无限时间" : "关闭游戏无限时间";
                v.instance.showTip(e)
                return;
            } else if (cmd === "zb3") {
                // 显示副玩法路径
                d.isShowZb = !d.isShowZb, d.isShowZb ? v.instance.showTip("已开启副玩法路径显示中") : v.instance.showTip("已关闭"), y.getInstance().emit("isShowZb")
                return;
            }
          else p.getInstance().gameLv = Number(this.EditBox.string), d.gameType = 1, w.getInstance().gameNowLv = p.getInstance().gameLv, console.log("选关"), m.startGame(g.gameScene)
        }, a.clearData = function() {
          this.clearUserData()
        }, a.clearUserData = function() {
          v.instance.showTip("清空数据成功,请刷新重新进入游戏"), p.getInstance().timer = 0, c.localStorage.clear(), this.qdxs()
        }, a.qdxs = function() {
          C.aesEncrypt(""), I.instance.clearUserDataOnline()
        }, a.kuatian = function() {
          p.getInstance().data.loadtime += 864e5, p.getInstance().save()
        }, a.openMianguang = function() {
          d.isNoVideo = !d.isNoVideo
        }, a.openWuxian = function() {
          p.getInstance().wxTiliTime = Date.now() + 864e5
        }, a.openNodjs = function() {
          w.getInstance().wuxianTime = !w.getInstance().wuxianTime;
          var e = w.getInstance().wuxianTime ? "开启游戏无限时间" : "关闭游戏无限时间";
          v.instance.showTip(e)
        }, a.openGmIndex = function() {
          w.getInstance().isShowGmNum = !w.getInstance().isShowGmNum;
          var e = w.getInstance().isShowGmNum ? "开启显示图片下标" : "关闭显示图片下标";
          v.instance.showTip(e)
        }, a.showzb = function() {
          d.isShowZb = !d.isShowZb, d.isShowZb ? v.instance.showTip("已开启副玩法路径显示中") : v.instance.showTip("已关闭"), y.getInstance().emit("isShowZb")
        }, a.touchGUANBI = function() {
          this.node.active = !0
        }, a.gotoLose = function() {
          d.gameEnd = !0, y.getInstance().emit(f.gameLose), l.getInstance().show(h.losePop)
        }, a.sureBanben = function() {
          for (var e = this.EditBox1.string, t = b.getInstance().data.configfm, n = 0; n < t.length; n++)
            if (t[n].versionName == e) return p.getInstance().versionData = t[n], void v.instance.showTip("更换版本成功" + e)
        }, t
      }(u)).prototype, "EditBox", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), k = t(B.prototype, "EditBox1", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = B)) || x)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/gravity-engine-sdk.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gravityengine.mg.cocoscreator.min.mjs_cjs=&original=.js", "./Random.ts", "./AdManager.ts", "./UserData.ts", "./UmSdk.ts", "./gravityengine.mg.cocoscreator.min.js"], (function(e) {
  var t, n, o, a, s, r, c;
  return {
    setters: [function(e) {
      t = e.asyncToGenerator
    }, function(e) {
      n = e.cclegacy
    }, null, function(e) {
      o = e.default
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.UmSdk
    }, function(e) {
      c = e.default
    }],
    execute: function() {
      n._RF.push({}, "8b126qXYr5CEI5A8xziG63t", "gravity-engine-sdk", void 0), e("GravityEngineSdk", function() {
        function e(e) {
          this.ge = void 0, this._config = void 0, this._openId = void 0, this._initialized = !1, this._config = e, this.ge = new c(e), console.log("gravity-engine-sdk version", e.version)
        }
        var n = e.prototype;
        return n.getOpenId = function() {
          var e = t(i().mark((function e(t, n) {
            var o;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (o = null, "wechat" !== t) {
                    e.next = 7;
                    break
                  }
                  return e.next = 4, this.ge.getWechatOpenId(n);
                case 4:
                  o = e.sent, e.next = 12;
                  break;
                case 7:
                  if (e.t0 = "douyin" === t, !e.t0) {
                    e.next = 12;
                    break
                  }
                  return e.next = 11, this.ge.getDouyinOpenId(n);
                case 11:
                  o = e.sent;
                case 12:
                  return console.log("openIdResult", o), e.abrupt("return", o);
                case 14:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t, n) {
            return e.apply(this, arguments)
          }
        }(), n.setupAndStart = function() {
          this.ge.setupAndStart({
            clientId: this._openId
          })
        }, n.init = function() {
          var e = t(i().mark((function e() {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return console.log("gravity-engine-sdk init"), this._openId = r.instance.getOpenId(), console.log(this._openId, "1111111"), s.getInstance().openId = this._openId, this.setupAndStart(), e.next = 7, this.ge.initialize({
                    name: this._openId,
                    version: this._config.version,
                    openid: this._openId,
                    enable_sync_attribution: !1
                  });
                case 7:
                  this._initialized = !0;
                case 8:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(), n.registerEvent = function(e) {
          this._initialized ? this.ge.registerEvent() : this.ge.registerEvent
          //console.error("GravityEngineSdk is not initialized")
        }, n.reportAdEvent = function(e, t) {
          if (this._initialized) {
            var n = "";
            "reward" == e ? n = a.instance.adConfig.RewardVideo[o.range(0, a.instance.adConfig.RewardVideo.length - 1)] : "banner" == e || "native" == e ? n = a.instance.adConfig.Banner[0].id : "interstitial" == e && (n = a.instance.adConfig.Interstitial[0]), this.ge.adShowEvent(e, n, t)
          } 
          // else console.error("GravityEngineSdk is not initialized"
          // )
        }, n.reportAdEvent1 = function(e, t, n) {
          t > -1 ? (console.log("有参"), this.ge.adShowEvent("reward", e, {
            ad_ecpm_level: t,
            n_time: n
          })) : (console.log("无参222222222"), this.ge.adShowEvent("reward", e, {})), console.log("reportAdEvent---reward")
        }, n.reportVideoEvent = function(e, t) {
          this._initialized ? this.reportAdEvent("reward", Object.assign({
            ad_name: e
          }, t)) : this.reportAdEvent("reward", Object.assign({
            ad_name: e
          }, t))
          // console.error("GravityEngineSdk is not initialized")
        }, n.reportCustomEvent = function(e, t) {
          this._initialized ? this.ge.track(e, t) :
          this.ge.track(e, t)
          // console.error("GravityEngineSdk is not initialized")
        }, n.setCommonEventData = function(e) {
          this.ge.setSuperProperties(e)
        }, n.userSet = function(e) {
          this.ge.userSet(e)
        }, e
      }()), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GroupDB.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.createClass
    }, function(e) {
      n = e.cclegacy
    }],
    execute: function() {
      n._RF.push({}, "ad867WpIblLqp0GG7/peDbZ", "GroupDB", void 0), e("default", function() {
        function e(e) {
          this.env = window.tt, this.login = void 0, this.login = e
        }
        return e.prototype.joinGroup = function(e, t) {
          var n = this;
          if (this.env.joinGroup) {
            var i = function() {
              n.env.joinGroup({
                groupid: e,
                success: function() {
                  t && t(!0)
                },
                fail: function(e) {
                  console.log("加入群聊失败", e.errMsg), t && t(!1)
                }
              })
            };
            this.login.isLogin() ? i() : this.login.login(i)
          }
        }, t(e, [{
          key: "isSupport",
          get: function() {
            if (!this.env.joinGroup) return !1;
            var e = this.env.getSystemInfoSync(!0);
            return console.log("appName ", e.appName), "Douyin" == e.appName || "douyin_lite" == e.appName
          }
        }]), e
      }()), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/GroupWX.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.createClass
    }, function(e) {
      n = e.cclegacy
    }],
    execute: function() {
      n._RF.push({}, "472fcBXhLJJ27O6/65KuWf9", "GroupWX", void 0), e("default", function() {
        function e(e) {
          this.env = window.wx, this.login = void 0, this.login = e
        }
        return e.prototype.joinGroup = function(e, t) {
          var n = this;
          if (this.env.joinGroup) {
            var i = function() {
              n.env.joinGroup({
                groupid: e,
                success: function() {
                  t && t(!0)
                },
                fail: function(e) {
                  console.log("加入群聊失败", e.errMsg), t && t(!1)
                }
              })
            };
            this.login.isLogin() ? i() : this.login.login(i)
          }
        }, t(e, [{
          key: "isSupport",
          get: function() {
            if (!this.env.joinGroup) return !1;
            var e = this.env.getSystemInfoSync(!0);
            return console.log("appName ", e.appName), "Douyin" == e.appName || "douyin_lite" == e.appName
          }
        }]), e
      }()), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/guideScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserData.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.UITransform, u = e.Component
    }, function(e) {
      l = e.default
    }],
    execute: function() {
      var d, h, g, f, p;
      a._RF.push({}, "66643Z5HdBGBaIRMyh2cRyd", "guideScript", void 0);
      var m = r,
        v = m.ccclass,
        y = m.property;
      e("guideScript", (d = v("guideScript"), h = y({
        type: s,
        tooltip: "手指"
      }), d((p = t((f = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "shouzhi", p, o(t)), t.stepIndex = 0, t.nowNode = null, t.nowStep = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.setStep = function(e) {
          this.nowStep = e, this.nextStep()
        }, a.getStep = function() {
          return this.nowStep
        }, a.showStep = function(e, t, n) {
          var i = this.node.children[this.stepIndex];
          if (i) {
            this.nowNode = i, this.nowNode.active = !0;
            var o = i.getChildByName("mask");
            o.setWorldPosition(e), o.x = 0, o.getComponent(c).height = t * n, this.shouzhi.active = !0, this.shouzhi.setPosition(o.getPosition())
          } else this.node.active = !1, l.getInstance().isFirst = !1
        }, a.showSzStep = function() {
          var e = this.node.children[6];
          e && (e.active = !0)
        }, a.nextStep = function() {
          this.nowNode && (this.nowNode.active = !1, this.stepIndex += 1)
        }, t
      }(u)).prototype, "shouzhi", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), g = f)) || g)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/HttpGetRank.ts", ["cc", "./GameConstant.ts", "./UserData.ts"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }, function(e) {
      n = e.GameConstant
    }, function(e) {
      i = e.default
    }],
    execute: function() {
      t._RF.push({}, "808bbFT1HlA4r/IJSq4755H", "HttpGetRank", void 0), e("rankNameMode", function(e) {
        return e.zhibo = "qsymlzhibohash", e.zhibored = "qsymlzhiboredhash", e
      }({})), e("rankType", function(e) {
        return e.time = "time", e.fen = "fen", e
      }({}));
      var o = e("default", function() {
        function e() {}
        return e.getDay = function() {
          var e = new Date;
          return e.getFullYear() + "" + (e.getMonth() + 1) + e.getDate()
        }, e.setRankToAny = function(e, t, o, a) {
          var s = e;
          t && (s += this.getDay());
          var r = i.getInstance().UserID,
            c = "noImg";
          n.ttUserData && (c = n.ttUserData.avatarUrl);
          var u = i.getInstance().userName + "!fenge!" + c;
          this.GET(this.URLPath + "setRankToHash", {
            rankName: s,
            userId: r,
            score: o,
            gameName: n.GAMENAME + "userdata",
            userData: u
          }, a)
        }, e.getRankToAny = function(e, t, i, o, a) {
          void 0 === o && (o = 0), void 0 === a && (a = 0);
          var s = e;
          t && (s += this.getDay()), this.GET(this.URLPath + "getRankToHash", {
            rankName: s,
            gameName: n.GAMENAME + "userdata",
            min: o,
            max: a
          }, i)
        }, e.getRankMe = function(e, t, n) {
          var o = e;
          t && (o += this.getDay());
          var a = i.getInstance().UserID;
          this.GET(this.URLPath + "getMeRakn", {
            rankName: o,
            userId: a
          }, n)
        }, e.UpdateCity = function(e, t, n) {
          this.GET(this.URLPath + "setCityRank", {
            gameName: "qsymlCityRank_" + this.getDay(),
            userid: e,
            cityName: t
          }, n)
        }, e.getCityRank = function(e) {
          this.GET(this.URLPath + "getCityRank", {
            gameName: "qsymlCityRank_" + this.getDay()
          }, e)
        }, e.postSetSave = function(e) {
          if ("" != i.getInstance().openId) {
            var t = this.URLPath + "postSetSave",
              n = {
                gameName: "qsymlTT",
                userid: i.getInstance().openId,
                userdata: JSON.stringify(i.getInstance().data)
              };
            this.POST(t, n, (function(t, n) {
              e(!!t)
            }))
          }
        }, e.postGetSave = function(e) {
          if ("" != i.getInstance().openId) {
            var t = this.URLPath + "postGetSave",
              n = {
                gameName: "qsymlTT",
                userid: i.getInstance().openId
              };
            this.POST(t, n, (function(t, n) {
              if (t)
                if (n) {
                  var i = JSON.parse(n);
                  e(!0, i), console.log("====>", i)
                } else e(!1, "notsave");
              else e(!1, "httpLost")
            }))
          }
        }, e.getOpenId = function(e, t) {
          var n = this.URLPath + "postGetTTUserOpenId",
            i = {
              gamename: "qsyml",
              code: e
            };
          this.POST(n, i, (function(e, n) {
            if (e && "" != n) {
              console.log(e, n);
              var i = JSON.parse(n);
              t(!0, i)
            } else t(!1, "httpLost")
          }))
        }, e.POST = function(e, t, n) {
          void 0 === t && (t = {});
          var i = cc.loader.getXMLHttpRequest(),
            o = JSON.stringify(t);
          i.open("POST", e, !0), i.setRequestHeader("Content-Type", "application/json"), i.onreadystatechange = function() {
            if (4 === i.readyState) {
              var e = i.responseText;
              i.status >= 200 && i.status < 300 ? (i.statusText, n(!0, e)) : n(!1, e)
            }
          }, i.send(o)
        }, e.GET = function(e, t, n) {
          void 0 === t && (t = {});
          var i = "";
          Object.keys(t).forEach((function(e) {
            i += e + "=" + encodeURIComponent(t[e]) + "&"
          })), "" !== i && (e = e + "?" + (i = i.substring(0, i.lastIndexOf("&"))));
          var o = new XMLHttpRequest;
          o.open("GET", e, !0), o.setRequestHeader("Content-Type", "text/plain;charset=UTF-8"), o.onreadystatechange = function() {
            if (4 === o.readyState) {
              var e = o.responseText;
              o.status >= 200 && o.status < 300 ? n(!0, e) : n(!1, e)
            }
          }, o.timeout = this.TimeOut, o.send()
        }, e
      }());
      o.URLPath = "https://api.lekonghd.cn/", o.TimeOut = 200, t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/imgScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./GlobalEventManager.ts", "./GameConstant.ts", "./bottomdiScript.ts", "./UserData.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.Sprite, u = e.UIOpacity, l = e.tween, d = e.Component
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameEvent
    }, function(e) {
      p = e.bottomdiScript
    }, function(e) {
      m = e.default
    }],
    execute: function() {
      var v, y, w, b, C, I, N, _, S;
      a._RF.push({}, "91d2dnJS0xF+LFcz6LYTgev", "imgScript", void 0);
      var x = r,
        B = x.ccclass,
        L = x.property;
      e("imgScript", (v = B("imgScript"), y = L({
        type: s,
        tooltip: "shanNode"
      }), w = L({
        type: s,
        tooltip: "shan1Node"
      }), b = L({
        type: s,
        tooltip: "showNode"
      }), v((N = t((I = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "shanNode", N, o(t)), i(t, "shan1Node", _, o(t)), i(t, "showNode", S, o(t)), t._index = null, t._x = null, t._y = null, t.img = null, t.shan = null, t.light = null, t.isUp = !1, t.lastIndex = null, t.bottomNode = null, t._copyNode = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          this.img = this.node.getChildByName("img")
        }, a.start = function() {}, a.init = function(e, t, n, i) {
          if (this._x = t, this._y = n, i) return this.node.getChildByName("img").active = !1, 3 == m.getInstance().nowSkin && (this.node.getChildByName("din").active = !0, this.node.getChildByName("din").y = 0, this.node.getChildByName("din").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[e] + "2_1")), this._index = -2, void this.node.on(s.EventType.TOUCH_END, this.touchEnd, this);
          this.node.getChildByName("din").active = !1, this._index = e, this.lastIndex = e, e ? 3 == m.getInstance().nowSkin ? (this.node.getChildByName("din").active = !0, this.node.getChildByName("din").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "1_1"), this.node.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "1")) : this.node.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "2") : (this.node.getComponent(u).opacity = 0, this.node.getChildByName("img").active = !1), this.node.on(s.EventType.TOUCH_END, this.touchEnd, this)
        }, a.showInit = function(e) {
          this.node.getChildByName("din").active = !1, this._index = e, this.lastIndex = e, e ? 3 == m.getInstance().nowSkin ? (this.node.getChildByName("din").active = !0, this.node.getChildByName("din").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "1_1"), this.node.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "1")) : this.node.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "2") : (this.node.getComponent(u).opacity = 0, this.node.getChildByName("img").active = !1)
        }, a.setPos = function(e, t) {
          this._x = e, this._y = t, this.node.name = this._x + "_" + this._y
        }, a.setIsok = function(e) {
          var t = this;
          void 0 === e && (e = !1), h.getInstance().gameJinDu += 1, 3 == m.getInstance().nowSkin ? (this.node.getChildByName("din").y = 0, this.node.getChildByName("din").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this.lastIndex] + "2_1"), this.node.getChildByName("din").active && (this.node.getChildByName("din").angle = 135, l(this.node.getChildByName("din")).to(.3, {
            angle: 0
          }, {
            easing: "backOut"
          }).call((function() {
            t.node.getChildByName("img").active = !1, e && t.showlight()
          })).start())) : (this.node.getChildByName("din").active = !1, this.node.getChildByName("img").active = !1, this.showlight()), h.getInstance().gameColorArr[this.lastIndex] -= 1, 0 == h.getInstance().gameColorArr[this.lastIndex] && h.getInstance().gameJinDu != h.getInstance().gameAllNum && g.getInstance().emit(f.colorShowlight, this.lastIndex), this._index = -2, this.bottomNode && this.bottomNode.getComponent(p).showHave()
        }, a.setIsokFirst = function() {
          this._index = -2, this.bottomNode && this.bottomNode.getComponent(p).showHave()
        }, a.setBottom = function(e) {
          this._x = -1, this._y = -1, this.bottomNode = e
        }, a.showlight = function() {
          g.getInstance().emit(f.showSG, this.node)
        }, a.showShan = function() {}, a.hideShan = function(e) {
          this.shanNode.getChildByName(e) && (this.shanNode.getChildByName(e).active = !1, this.shanNode.getChildByName(e).removeFromParent()), this.shan1Node.getChildByName(e) && (this.shan1Node.getChildByName(e).active = !1, this.shan1Node.getChildByName(e).removeFromParent())
        }, a.touchEnd = function() {
          console.log("touching豆"), g.getInstance().emit(f.touchDou, {
            _index: this._index,
            _x: this._x,
            _y: this._y
          }, this)
        }, a.showIsUp = function(e) {
          var t = this;
          e && (this._copyNode && (this._copyNode.active = !1, this._copyNode = null), this._copyNode = e), this.node.getChildByName("din").active ? (this.node.getChildByName("din").angle = 0, this._copyNode ? (e.active = !0, e.getChildByName("din").angle = 0, e.setPosition(this.node.getPosition()), e.getChildByName("din").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "1_1"), e.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "1"), e.getChildByName("din").active = !0, l(e.getChildByName("din")).delay(.05).to(.2, {
            angle: 135
          }).call((function() {
            t._copyNode && (t.node.getChildByName("din").angle = 135)
          })).start()) : l(this.node.getChildByName("din")).delay(.05).to(.2, {
            angle: 135
          }).call((function() {
            t.node.getChildByName("din").angle = 135
          })).start()) : e && (e.active = !0, e.getChildByName("img").active = !0, 2 == m.getInstance().nowSkin ? e.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "2") : e.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(h.getInstance().imgName[this._index] + "1"), e.setPosition(this.node.getPosition())), this.isUp = !0, this.showShan()
        }, a.hideIsUp = function(e) {
          void 0 === e && (e = !1), this.isUp = !1, this.hideShan(this.node.name), this._copyNode && !e && (this._copyNode.active = !1, this._copyNode = null)
        }, a.hideCopyNode = function() {
          this._copyNode && (this._copyNode.active = !1, this._copyNode = null)
        }, a.hideShowAni = function() {
          this.node.getChildByName("din").active && (this.node.getChildByName("din").angle = 135, l(this.node.getChildByName("din")).to(.3, {
            angle: 0
          }, {
            easing: "backOut"
          }).call((function() {})).start())
        }, t
      }(d)).prototype, "shanNode", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _ = t(I.prototype, "shan1Node", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), S = t(I.prototype, "showNode", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), C = I)) || C)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/InterfaceBD.ts", ["cc"], (function() {
  var e;
  return {
    setters: [function(t) {
      e = t.cclegacy
    }],
    execute: function() {
      e._RF.push({}, "a234ayDe91DbYph6rB75c0Y", "InterfaceBD", void 0), e._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/InterfaceWX.ts", ["cc"], (function() {
  var e;
  return {
    setters: [function(t) {
      e = t.cclegacy
    }],
    execute: function() {
      e._RF.push({}, "73bf3j1ewJGSLmGoRgmdXyt", "InterfaceWX", void 0), e._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/levelPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./ViewManager.ts", "./GlobalEventManager.ts", "./UserData.ts", "./AdManager.ts", "./gameModel.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.assetManager, l = e.Component
    }, function(e) {
      d = e.GameViewDef, h = e.GameAudioDef, g = e.GameEvent, f = e.GameConstant
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }],
    execute: function() {
      var b, C, I, N, _, S, x;
      a._RF.push({}, "88ad2lK6GBMf6os1VTtZO9y", "levelPop", void 0);
      var B = s.ccclass,
        L = s.property;
      e("levelPop", (b = B("levelPop"), C = L({
        type: r,
        tooltip: "img"
      }), I = L({
        type: r,
        tooltip: "img"
      }), b((S = t((_ = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "img", S, o(t)), i(t, "videoLockAll", x, o(t)), t.nowData = null, t.SpriteFrame = null, t.imageAsset = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          d.levelPop.data.nowData && (this.nowData = d.levelPop.data.nowData)
        }, a.start = function() {}, a.videoUnlock = function() {}, a.videoUnlockAll = function() {
          var e = this;
          h.btn.play(), y.instance.showRewardVideo((function(t) {
            t && (v.getInstance().unlockNum += 1, v.getInstance().save(), e.videoLockAll.getChildByName("Label1").getComponent(c).string = v.getInstance().unlockNum + "/3", v.getInstance().unlockNum >= 3 && (p.getInstance().enableView(e.node, !1), m.getInstance().emit(g.unlockLevel, -1)))
          }), this, "解锁所有", f.isNoVideo, w.getInstance().SceneName)
        }, a.onDestroy = function() {
          var e;
          this.imageAsset && u.releaseAsset(this.imageAsset), this.SpriteFrame && (null == (e = this.SpriteFrame.texture) || e.destroy(), this.SpriteFrame.destroy(), this.SpriteFrame = null)
        }, a.onBtnClose = function() {
          h.btn.play(), p.getInstance().enableView(this.node, !1)
        }, t
      }(l)).prototype, "img", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = t(_.prototype, "videoLockAll", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), N = _)) || N)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/liansheng.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameViewDef, f = e.GameConstant
    }],
    execute: function() {
      var p, m, v, y, w, b;
      a._RF.push({}, "91cad56q/9Pi4hDb/uKYf+F", "liansheng", void 0);
      var C = s.ccclass,
        I = s.property;
      e("default", (p = I({
        type: r,
        tooltip: ""
      }), m = I({
        type: c,
        tooltip: "剩余连胜次数"
      }), C((w = t((y = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "mainNode", w, o(t)), i(t, "lsNumLb", b, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          d.getInstance().getLvData()
        }, a.videoGet = function() {
          var e = this;
          h.instance.showRewardVideo((function(t) {
            t && (l.getInstance().show(g.losePop), e.closeView())
          }), this, "保持连胜", f.isNoVideo, d.getInstance().SceneName)
        }, a.loseLs = function() {
          l.getInstance().show(g.losePop), this.closeView()
        }, a.closeView = function() {
          l.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "mainNode", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), b = t(y.prototype, "lsNumLb", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), v = y)) || v)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/loading.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserStorage.ts", "./GlobalConfig.ts", "./GlobalEventManager.ts", "./SceneManager.ts", "./MaskProgress.ts", "./GameConstant.ts", "./Tools.ts", "./gravity-engine-sdk.ts", "./sdk-manager.ts", "./gameModel.ts", "./UserData.ts", "./CryptoExt.ts", "./GlobalFunc.ts", "./Random.ts", "./UmSdk.ts", "./SpriteFrame.ts", "./ResManager.ts"], (function(e) {
  var t, n, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k, D, P, A, T, z;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, o = e.initializerDefineProperty, a = e.assertThisInitialized, s = e.asyncToGenerator
    }, function(e) {
      r = e.cclegacy, c = e.CCInteger, u = e._decorator, l = e.Label, d = e.tween, h = e.Component, g = e.sys
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.GlobalEvent
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.GameConstant, b = e.headImg, C = e.GameSceneName, I = e.GameEvent
    }, function(e) {
      N = e.default
    }, function(e) {
      _ = e.GravityEngineSdk
    }, function(e) {
      S = e.SdkManager
    }, function(e) {
      x = e.default
    }, function(e) {
      B = e.default
    }, function(e) {
      L = e.CryptoExt
    }, function(e) {
      k = e.GlobalFunc
    }, function(e) {
      D = e.default
    }, function(e) {
      P = e.UmSdk, A = e.PlatformKey
    }, function(e) {
      T = e.default
    }, function(e) {
      z = e.default
    }],
    execute: function() {
      var M, R, F, G;
      r._RF.push({}, "45b7etuXeJO/Y0B27SKHcAo", "loading", void 0);
      var U = u,
        E = U.ccclass,
        V = U.property;
      e("default", (M = V({
        type: c
      }), E((G = t((F = function(e) {
        function t() {
          for (var t, n = arguments.length, i = new Array(n), s = 0; s < n; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, o(t, "progressSpeed", G, a(t)), t.progressBar = void 0, t.loadStep = 0, t.targetProgress = [0, .3, .5, .8, 1], t.onceEnterScene = !1, t.progressTween = void 0, t.loadStart = 0, t.banbenLb = null, t.douziNode = null, t.niezi = null, t.nowIndex = 0, t.ising = !1, t
        }
        n(t, e);
        var r = t.prototype;
        return r.onLoad = function() {
          if (this.banbenLb = this.node.getChildByName("banbenLb").getComponent(l), this.douziNode = this.node.getChildByName("Content").getChildByName("Node"), this.niezi = this.node.getChildByName("Content").getChildByName("niezi"), this.progressBar = this.node.getComponentInChildren(y), m.getInstance().on(p.startPreloaded, this.showtween, this), m.getInstance().on(p.BundlePreloaded, this.preloadedListener, this), m.getInstance().on(p.ConfigPreloaded, this.preloadedListener, this), m.getInstance().on(p.LobbyScenePreloaded, this.preloadedListener, this), v.getInstance().remoteUrl = w.resUrl, window.wx) {
            var e = window.wx.getEnterOptionsSync();
            e && e && e.scene && (w.inSceneId = e.scene)
          }
          k.mainFuncRegiest()
        }, r.onDestroy = function() {
          m.getInstance().clear(this)
        }, r.start = function() {
          this.banbenLb.string = "version:" + w.version, this.loadStart = Date.now(), this.updateProgress(), f.getInstance().init(), b.registerHeadImgLoader(), this.initSdk(), window.wx.onShareAppMessage()
        }, r.initSdk = function() {
          var e = s(i().mark((function e() {
            var t;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (g.isBrowser) {
                    e.next = 8;
                    break
                  }
                  return console.log("initSdk 开始"), t = B.getInstance().isNewUser, e.next = 5, P.instance.initSdk(A.WX, 11685);
                case 5:
                  S.instance.init(new _(x.getInstance().sdkConfig)).then((function() {
                    S.instance.setCommonEventData({
                      version: w.version
                    }), S.instance.reportCustomEvent("enter_loading", {
                      version_id: w.version,
                      level_id: B.getInstance().gameLv,
                      game_mode: "加载页",
                      launch_scene: w.inSceneId
                    }), S.instance.userSet({
                      version_user: w.version
                    }), S.instance.userSet({
                      from_scene: w.inSceneId
                    })
                  })), x.getInstance().initSdkSuccess = !0, x.getInstance().copyisNewUser = t;
                case 8:
                case "end":
                  return e.stop()
              }
            }), e)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(), r.checkIsHaveData = function() {
          x.getInstance().initSdkSuccess && (x.getInstance().copyisNewUser && 1 == B.getInstance().gameLv && (console.log("判断是否有存档"), x.getInstance().copyisNewUser = !1, P.instance.getUserDataOnline().then((function(e) {
            if (console.log(e, "{}" == e, "存档"), e && "{}" != e) {
              console.log("有存档，新用户，被清档了 恢复存档");
              var t = L.aesDecrypt(e);
              console.log(t, "解密后");
              var n = JSON.parse(t);
              B.getInstance().resData(n)
            }
          }))), x.getInstance().isHttpSdkInit = !0)
        }, r.update = function() {
          var e = s(i().mark((function e(t) {
            var n, o;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  this.onceEnterScene || 1 != this.progressBar.progress || (this.onceEnterScene = !0, x.getInstance().init(), x.getInstance().checkNowSkin(), x.getInstance().checkIsOpenUser() && (w.isNoVideo = !0), "" == B.getInstance().UserID && (B.getInstance().UserID = N.getUserId(12)), 0 == B.getInstance().userType && (n = D.range(1, 100), console.log(n, x.getInstance().getTestRes()[0]), n <= x.getInstance().getTestRes()[0] ? B.getInstance().userType = 1 : B.getInstance().userType = 2), S.instance.reportCustomEvent("loading_completed", {
                    version_id: w.version,
                    level_id: B.getInstance().gameLv,
                    game_mode: "加载页",
                    level_version: w.versionName
                  }), S.instance.userSet({
                    ab_test: B.getInstance().userType
                  }), x.getInstance().checkLevel(), B.getInstance().isNewUser && 1 == B.getInstance().gameLv ? (w.gameType = 1, S.instance.reportCustomEvent("loading_finish_new", {
                    level_version: w.versionName
                  }), 1 == B.getInstance().nowSkin || x.getInstance().skinAsset ? N.startGame(C.gameScene) : (o = "img1", 3 == B.getInstance().nowSkin && (o = "img2"), z.getInstance().loadRes("texture/" + o, "", (function(e, t) {
                    e || (x.getInstance().skinAsset = t, N.startGame(C.gameScene))
                  }), this)), console.log("新用户")) : N.startGame(C.Lobby, "", (function() {
                    m.getInstance().emit(I.startLuo)
                  })));
                case 1:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }(), r.openGame = function() {
          w.gameType = 1, N.startGame(C.gameScene)
        }, r.showtween = function() {
          this.loadStep++, this.loadStep >= this.targetProgress.length && (this.loadStep = this.targetProgress.length - 1), this.updateProgress()
        }, r.preloadedListener = function() {
          this.loadStep++, this.loadStep >= this.targetProgress.length && (this.loadStep = this.targetProgress.length - 1), this.updateProgress()
        }, r.updateProgress = function() {
          this.progressTween && this.progressTween.stop(), this.progressTween = d(this.progressBar).to(this.progressSpeed, {
            progress: this.targetProgress[this.loadStep]
          }).start()
        }, r.showDouzi = function() {
          var e = this;
          this.ising = !0;
          var t = this.douziNode.children[this.nowIndex];
          t.active = !0, this.niezi.active = !0, this.niezi.setWorldPosition(t.getWorldPosition()), this.scheduleOnce((function() {
            t.getComponent(T).setFrameByIndex(0), e.nowIndex += 1, console.log(e.nowIndex, e.targetProgress[e.loadStep]), e.nowIndex <= e.targetProgress[e.loadStep] ? e.showDouzi() : e.ising = !1
          }), .1)
        }, t
      }(h)).prototype, "progressSpeed", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), R = F)) || R)), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/loadSpine.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./Tools.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./SceneManager.ts", "./MaskProgress.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.tween, u = e.Component, l = e.instantiate
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameEvent, f = e.GameConstant, p = e.GameSceneName
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }],
    execute: function() {
      var b, C, I, N, _, S, x, B, L, k, D, P, A, T;
      a._RF.push({}, "915d5RqO3NLq50zEP9WFRON", "loadSpine", void 0);
      var z = s.ccclass,
        M = s.property;
      e("default", (b = M(r), C = M(r), I = M(y), N = M({
        type: r,
        tooltip: "mask"
      }), _ = M({
        type: r,
        tooltip: ""
      }), S = M({
        type: r,
        tooltip: ""
      }), z((L = t((B = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "bg", L, o(t)), i(t, "spine", k, o(t)), i(t, "loadingProBar", D, o(t)), i(t, "mask", P, o(t)), i(t, "tili", A, o(t)), i(t, "coin", T, o(t)), t.isShow = !1, t.isHide = !1, t.isPlayEnd = !1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          m.getInstance().on(g.showGc, this.showGc, this), m.getInstance().on(g.hideGc, this.hideGc, this), m.getInstance().on(g.changeItem, this.showUI, this)
        }, a.start = function() {}, a.showUI = function(e) {
          var t = this,
            n = null;
          e.index >= 0 && (n = {
            _index: e.index
          });
          var i = null;
          if (this.mask.active = !0, 1 == e.type)(i = this.tili).active = !0, i.worldPosition = e.nodePos, c(i).to(.6, {
            worldPosition: e.gotoPos
          }).call((function() {
            i.active = !1, t.mask.active = !1, m.getInstance().emit(g.shwoItemEnd, n)
          })).start();
          else
            for (var o = function(i) {
                var o = l(t.coin);
                o.active = !0, o.parent = t.node, o.worldPosition = e.nodePos, c(o).delay(.05 * i).to(.6, {
                  worldPosition: e.gotoPos
                }).call((function() {
                  o.active = !1, t.mask.active = !1, 9 == i && m.getInstance().emit(g.shwoItemEnd, n)
                })).start()
              }, a = 0; a < 10; a++) o(a)
        }, a.showGc = function(e) {
          var t = this;
          this.isShow = !1, this.isHide = !1, this.bg.active = !0;
          var n = function() {
            if (e && e.sceneName) {
              if (!v.getInstance().includes(e.sceneName)) return void v.getInstance().preloadScene(e.sceneName, "", (function(t) {
                t ? w.instance.showTip("场景加载失败") : (console.log(e.sceneName, "加载场景"), v.getInstance().loadScene(e.sceneName, e.callback))
              }));
              v.getInstance().loadScene(e.sceneName, e.callback)
            }
          };
          h.playSpine(this.spine, "AM_JiaZzai1", !1), h.spineCallback(this.spine, (function() {
            h.playSpine(t.spine, "AM_JiaZzai2", !0), t.isShow = !0, 1 == f.gameType && e.sceneName == p.gameScene ? h.loadConfig(n) : n(), t.isHide && (console.log("showGc"), t.hideGc())
          }))
        }, a.hideGc = function() {
          this.isHide = !0, console.log("hideGc"), this.isShow && (this.isHide = !1, this.bg.active = !1, m.getInstance().emit(g.startLuo))
        }, a.closeView = function() {
          d.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "bg", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), k = t(B.prototype, "spine", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), D = t(B.prototype, "loadingProBar", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), P = t(B.prototype, "mask", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), A = t(B.prototype, "tili", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), T = t(B.prototype, "coin", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = B)) || x)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Lobby.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./ViewManager.ts", "./GameConstant.ts", "./UserData.ts", "./Tools.ts", "./NodePoolComponent.ts", "./gameModel.ts", "./sdk-manager.ts", "./SpriteFrame.ts", "./TipWarningComponent.ts", "./UmSdk.ts", "./ResManager.ts", "./Random.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k, D, P, A, T, z, M, R;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.SpriteFrame, l = e.sys, d = e.view, h = e.UITransform, g = e.tween, f = e.sp, p = e.v3, m = e.Tween, v = e.UIOpacity, y = e.assetManager, w = e.Component
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.GameEvent, N = e.GameSceneName, _ = e.GameViewDef, S = e.GameConstant, x = e.GameAudioDef
    }, function(e) {
      B = e.default
    }, function(e) {
      L = e.default
    }, function(e) {
      k = e.default
    }, function(e) {
      D = e.default
    }, function(e) {
      P = e.SdkManager
    }, function(e) {
      A = e.default
    }, function(e) {
      T = e.default
    }, function(e) {
      z = e.UmSdk
    }, function(e) {
      M = e.default
    }, function(e) {
      R = e.default
    }],
    execute: function() {
      var F, G, U, E, V, O, j, H, W, K, Y, q, X, Z, J, Q, $, ee, te, ne, ie, oe, ae, se, re, ce, ue, le, de, he, ge, fe, pe, me, ve, ye, we, be, Ce, Ie, Ne, _e, Se, xe, Be, Le;
      a._RF.push({}, "68b41vpEUNGkLnqN/U1G7+L", "Lobby", void 0);
      var ke = s.ccclass,
        De = s.property;
      e("default", (F = De({
        type: r,
        tooltip: "侧边栏按钮"
      }), G = De({
        type: r,
        tooltip: "openBtn"
      }), U = De({
        type: r,
        tooltip: "添加桌面按钮"
      }), E = De({
        type: r,
        tooltip: "shareBtn"
      }), V = De({
        type: r,
        tooltip: "订阅"
      }), O = De({
        type: r,
        tooltip: "签到"
      }), j = De({
        type: r,
        tooltip: "mainNode"
      }), H = De({
        type: c,
        tooltip: "lvLb"
      }), W = De({
        type: r,
        tooltip: "gotoGameBtn"
      }), K = De({
        type: r,
        tooltip: "每日挑战"
      }), Y = De({
        type: r,
        tooltip: "收藏按钮"
      }), q = De({
        type: u,
        tooltip: "SpriteFrame"
      }), X = De({
        type: r,
        tooltip: "禁止点击"
      }), Z = De({
        type: r,
        tooltip: "按钮node"
      }), J = De({
        type: r,
        tooltip: "收集"
      }), Q = De({
        type: r,
        tooltip: "dayChallenge"
      }), $ = De({
        type: r,
        tooltip: "主页"
      }), ee = De({
        type: r,
        tooltip: "rankBtn"
      }), te = De({
        type: r,
        tooltip: "dzNode"
      }), ne = De({
        type: r,
        tooltip: "spine"
      }), ie = De({
        type: r,
        tooltip: "taizi"
      }), oe = De({
        type: r,
        tooltip: "topContent"
      }), ke((re = t((se = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "sceneRewBtn", re, o(t)), i(t, "openBtn", ce, o(t)), i(t, "addDesk", ue, o(t)), i(t, "shareBtn", le, o(t)), i(t, "dingyue", de, o(t)), i(t, "signBtn", he, o(t)), i(t, "mainNode", ge, o(t)), i(t, "lvLb", fe, o(t)), i(t, "gotoGameBtn", pe, o(t)), i(t, "everyDay", me, o(t)), i(t, "shoucangBtn", ve, o(t)), i(t, "SpriteFrameMr", ye, o(t)), i(t, "offTouch", we, o(t)), i(t, "btn", be, o(t)), i(t, "collect", Ce, o(t)), i(t, "dayChallenge", Ie, o(t)), i(t, "Lobby", Ne, o(t)), i(t, "rankBtn", _e, o(t)), i(t, "dzNode", Se, o(t)), i(t, "spine", xe, o(t)), i(t, "taizi", Be, o(t)), i(t, "Content", Le, o(t)), t.nodePool = null, t.SpriteFrame = null, t.imageAsset = null, t.mainNodeScale = .9, t.nowShowIndex = 2, t.tweenTime = .2, t.canTouch = !0, t.colorStr = ["feng", "lan", "lv"], t.pos = [-172, 0, 172], t.pos1 = [-95, 95], t.allPos = [-172, 0, 172, -95, 95], t.colorArr = [], t.colorArrCopy = [], t.moveDuration = .6, t.finalMoveDuration = .3, t.num = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          var e = this;
          this.nodePool = this.getComponent(k), this.sceneRewBtn.active = B.getInstance().isGetSceneRew, this.addDesk.active = !B.getInstance().dayDeskReward, "Android" != l.os && (this.addDesk.active = !1), d.getVisibleSize().height, b.getInstance().on(I.colseRank, (function() {
            e.showSpine()
          }), this), b.getInstance().on(I.shwoItemEnd, (function() {
            if (2 == e.nowShowIndex)
              if (1 == B.getInstance().nowSkin || D.getInstance().skinAsset) L.startGame(N.gameScene);
              else {
                var t = "img1";
                3 == B.getInstance().nowSkin && (t = "img2"), M.getInstance().loadRes("texture/" + t, "", (function(e, t) {
                  e || (D.getInstance().skinAsset = t, L.startGame(N.gameScene))
                }), e)
              }
          }), this), b.getInstance().on(I.resetGame, (function() {}), this), b.getInstance().on(I.dingyuegetReward, (function() {}), this), b.getInstance().on(I.onshow, this.onshowyunyin, this), b.getInstance().on(I.openView, (function() {}), this), b.getInstance().on(I.tiaozhuan, (function(t) {
            2 == t ? e.scheduleOnce((function() {
              e.openDayChallenge()
            }), .3) : 3 == t && C.getInstance().show(_.pindouPop)
          }), this), b.getInstance().on(I.hideView, (function() {}), this), b.getInstance().on(I.changeRedPoint, this.redPoint, this), this.shareBtn.active = !B.getInstance().isGetshare, this.sceneRewBtn.active = B.getInstance().isGetSceneRew, b.getInstance().on(I.showMain, (function() {
            e.mainNode.active = !0
          }), this), b.getInstance().on(I.shareGetReward, (function() {
            e.shareBtn.active = !B.getInstance().isGetshare
          }), this), b.getInstance().on(I.getRew, (function() {
            e.sceneRewBtn.active = B.getInstance().isGetSceneRew, e.addDesk.active = !B.getInstance().dayDeskReward
          }), this), window.wx && (console.log("inSceneId", S.inSceneId), window.wx.onShow((function(t) {
            e.showWX()
          }))), z.instance.bindAuthMethod(this.rankBtn, (function() {
            e.stopSpine(), C.getInstance().show(_.rankPop)
          })), P.instance.reportCustomEvent("enter_home", {
            version_id: S.version,
            level_id: B.getInstance().gameLv,
            game_mode: "首页",
            level_version: S.versionName
          });
          var t = "img1";
          3 == B.getInstance().nowSkin && (t = "img2"), 1 != B.getInstance().nowSkin && M.getInstance().loadRes("texture/" + t, "", (function(e, t) {
            e || (D.getInstance().skinAsset = t)
          }), this)
        }, a.showWX = function() {
          var e = window.wx.getEnterOptionsSync();
          e && (console.log("进入场景", e.scene, "1111"), S.inSceneId = e.scene), S.isShoweDsk || B.getInstance().dayDeskReward || "1023" != S.inSceneId || (console.log("桌面图标进入"), S.isShoweDsk = !0, _.addDeskPop.data = {
            type: 2
          }, C.getInstance().show(_.addDeskPop)), console.log("判断是否展示侧边栏", S.inSceneId), this.sceneRewBtn && this.sceneRewBtn.active && "1104" == S.inSceneId && B.getInstance().isGetSceneRew && C.getInstance().show(_.sceneRewPop)
        }, a.showUI = function() {
          var e = this;
          this.btn.children.forEach((function(e) {
            e.getChildByName("choice").active = !1, e.getChildByName("img").active = !0, e.getComponent(h).width = 224.5
          })), this.redPoint();
          var t = this.btn.children[this.nowShowIndex - 1];
          t.getChildByName("choice").active = !0, t.getComponent(h).width = 301, 2 == this.nowShowIndex ? z.instance.bindAuthMethod(this.rankBtn, (function() {
            e.stopSpine(), C.getInstance().show(_.rankPop)
          })) : z.instance.unbindAuthMethod()
        }, a.onDisable = function() {
          z.instance.unbindAuthMethod()
        }, a.onshowyunyin = function() {
          console.log(S.inSceneId, "判断是否展示侧边栏"), this.redPoint()
        }, a.redPoint = function() {}, a.openSkin = function() {
          x.btn.play(), C.getInstance().show(_.skinPop)
        }, a.cblRedPoint = function() {
          return "1104" == S.inSceneId && B.getInstance().isGetSceneRew
        }, a.sharePoint = function() {
          return !B.getInstance().shareRedPoint
        }, a.checkDayChallenge = function() {}, a.getTTUserData = function() {}, a.start = function() {
          var e = this;
          D.getInstance().isShowLobbyS() ? (this.dzNode.active = !0, this.spine.active = !0, this.taizi.active = !0, this.taizi.children.forEach((function(t, n) {
            e.tweenNode(t, n)
          })), this.Lobby.getChildByName("TV").active = !1) : (x.bgm.play(), this.dzNode.active = !1, this.spine.active = !1, this.taizi.active = !1, this.Lobby.getChildByName("TV").active = !0), this.redPoint(), this.lvLb.string = "" + String(B.getInstance().gameLv), B.getInstance().isfirstSign && "021001" != S.inSceneId && "021036" != S.inSceneId && B.getInstance().isGetSceneRew && (B.getInstance().isfirstSign = !1, C.getInstance().show(_.sceneRewPop)), this.showSpine(), this.showUI()
        }, a.tweenNode = function(e, t) {
          var n = this,
            i = 0 == t ? [-820, 820] : [820, -820],
            o = R.range(1500, 2e3) / 200,
            a = R.range(1200, 1600) / 200,
            s = 0 == t ? a : o;
          g(e).call((function() {
            e.getComponent(f.Skeleton).setSkin(n.colorStr[R.range(0, n.colorStr.length - 1)]), e.x >= i[0] ? e.scale = p(-.8, .8, 1) : e.scale = p(.8, .8, 1)
          })).to(s, {
            x: i[0]
          }).call((function() {
            e.x >= i[1] ? e.scale = p(-.8, .8, 1) : e.scale = p(.8, .8, 1), e.getComponent(f.Skeleton).setSkin(n.colorStr[R.range(0, n.colorStr.length - 1)])
          })).to(s, {
            x: i[1]
          }).call((function() {
            n.tweenNode(e, t)
          })).start()
        }, a.showLobby = function() {
          var e = this;
          x.btn.play(), this.canTouch && (this.canTouch = !1, 1 == this.nowShowIndex ? (this.Lobby.x = 0, this.Lobby.active = !0, m.stopAllByTarget(this.collect), m.stopAllByTarget(this.Lobby), this.collect.x = 0, g(this.collect).to(this.tweenTime, {
            x: -750
          }).call((function() {
            e.collect.active = !1, e.canTouch = !0
          })).start()) : 3 == this.nowShowIndex ? (this.Lobby.x = 0, this.Lobby.active = !0, m.stopAllByTarget(this.dayChallenge), m.stopAllByTarget(this.Lobby), this.dayChallenge.x = 0, g(this.dayChallenge).to(this.tweenTime, {
            x: 750
          }).call((function() {
            e.dayChallenge.getComponent(v).opacity = 0, e.canTouch = !0
          })).start()) : (this.canTouch = !0, this.collect.active = !1, this.dayChallenge.getComponent(v).opacity = 0, this.Lobby.x = 0, this.Lobby.active = !0), this.showSpine(), this.nowShowIndex = 2, this.showUI())
        }, a.openShoucang = function() {
          var e = this;
          x.btn.play(), this.canTouch && (this.stopSpine(), this.canTouch = !1, this.collect.active = !0, m.stopAllByTarget(this.collect), 1 != this.nowShowIndex ? (this.collect.x = -750, g(this.collect).to(this.tweenTime, {
            x: 0
          }).call((function() {
            e.canTouch = !0, e.Lobby.active = !1
          })).start()) : this.canTouch = !0, 3 == this.nowShowIndex ? (m.stopAllByTarget(this.dayChallenge), this.dayChallenge.x = 0, g(this.dayChallenge).to(this.tweenTime, {
            x: 750
          }).call((function() {
            e.dayChallenge.getComponent(v).opacity = 0
          })).start()) : 2 == this.nowShowIndex ? (m.stopAllByTarget(this.Lobby), this.Lobby.x = 0) : (this.Lobby.x = 0, this.Lobby.active = !1), this.nowShowIndex = 1, this.showUI())
        }, a.openDayChallenge = function() {
          var e = this;
          x.btn.play(), B.getInstance().gameLv <= 7 ? T.instance.showTip("通关第七关解锁") : this.canTouch && (this.stopSpine(), this.canTouch = !1, this.dayChallenge.getComponent(v).opacity = 255, m.stopAllByTarget(this.dayChallenge), 3 != this.nowShowIndex || (this.canTouch = !0), 2 == this.nowShowIndex ? (this.dayChallenge.x = 750, g(this.dayChallenge).to(this.tweenTime, {
            x: 0
          }).call((function() {
            e.canTouch = !0, e.Lobby.active = !1
          })).start(), m.stopAllByTarget(this.Lobby), this.Lobby.x = 0) : 1 == this.nowShowIndex ? (this.dayChallenge.x = 750, g(this.dayChallenge).to(this.tweenTime, {
            x: 0
          }).call((function() {
            e.canTouch = !0
          })).start(), m.stopAllByTarget(this.collect), this.collect.x = 0, g(this.collect).to(this.tweenTime, {
            x: -750
          }).call((function() {
            e.collect.active = !1
          })).start()) : (this.Lobby.x = 0, this.Lobby.active = !1), this.nowShowIndex = 3, this.showUI())
        }, a.onDestroy = function() {
          y.releaseAsset(this.imageAsset)
        }, a.touchEnd = function() {
          if (x.btn.play(), S.gameType = 1, B.getInstance().getGszVit().vit > 0) {
            this.stopSpine(), B.getInstance().setGszVit(-1);
            var e = {
              type: 1,
              nodePos: this.Content.getChildByName("bg").getWorldPosition(),
              gotoPos: this.gotoGameBtn.getWorldPosition()
            };
            b.getInstance().emit(I.changeItem, e)
          } else C.getInstance().show(_.addTiliPop)
        }, a.gotoPindou = function() {
          x.btn.play(), C.getInstance().show(_.pindouPop)
        }, a.touchdingyue = function() {
          x.btn.play(), P.instance.reportCustomEvent("buttonevent", {
            version: S.version,
            LVid: D.getInstance().gamelv,
            gamemode: D.getInstance().SceneName,
            button: "订阅",
            ab_test: B.getInstance().userType
          }), C.getInstance().show(_.dingyuePop)
        }, a.openCbl = function() {
          x.btn.play(), P.instance.reportCustomEvent("buttonevent", {
            version: S.version,
            LVid: D.getInstance().gamelv,
            gamemode: D.getInstance().SceneName,
            button: "侧边栏",
            ab_test: B.getInstance().userType
          }), C.getInstance().show(_.sceneRewPop)
        }, a.openShare = function() {
          x.btn.play(), P.instance.reportCustomEvent("buttonevent", {
            version: S.version,
            LVid: D.getInstance().gamelv,
            gamemode: D.getInstance().SceneName,
            button: "分享",
            ab_test: B.getInstance().userType
          }), C.getInstance().show(_.sharePop)
        }, a.adddesk = function() {
          x.btn.play(), P.instance.reportCustomEvent("buttonevent", {
            version: S.version,
            LVid: D.getInstance().gamelv,
            gamemode: D.getInstance().SceneName,
            button: "加桌",
            ab_test: B.getInstance().userType
          }), _.addDeskPop.data = {
            type: 1
          }, C.getInstance().show(_.addDeskPop)
        }, a.openSetting = function() {
          x.btn.play(), C.getInstance().show(_.settingHomePop)
        }, a.openSign = function() {
          x.btn.play(), C.getInstance().show(_.signPop)
        }, a.stopSpine = function() {
          D.getInstance().isShowLobbyS() && (x.bgm.play(), this.unscheduleAllCallbacks(), x.qyz_bgm && x.qyz_bgm.stop(), x.djs && x.djs.stop(), x.over && x.over.stop(), this.spine.children.forEach((function(e) {
            m.stopAllByTarget(e)
          })))
        }, a.generateRandomArray = function() {
          for (var e = {
              0: 2,
              1: 2,
              2: 2
            }, t = []; t.length < 5;) {
            var n = Math.floor(3 * Math.random());
            e[n] > 0 && (t.push(n), e[n]--)
          }
          return t
        }, a.showSpine = function(e) {
          var t = this;
          if (void 0 === e && (e = !1), D.getInstance().isShowLobbyS()) {
            x.qyz_bgm && x.qyz_bgm.stop(), x.bgm && x.bgm.stop(), this.colorArr = [], this.colorArrCopy = [];
            var n = this.generateRandomArray();
            this.dzNode.children.forEach((function(i, o) {
              var a = n[o];
              e ? t.scheduleOnce((function() {
                i.getComponent(A).setFrameByIndex(a)
              }), 3.2) : i.getComponent(A).setFrameByIndex(a), t.colorArr.push(a), t.colorArrCopy.push(a)
            })), this.num = 0, L.shuffle(this.colorArrCopy), this.spine.children.forEach((function(n, i) {
              n.x = t.allPos[i], n.active = !0, e ? t.scheduleOnce((function() {
                n.getComponent(f.Skeleton).setSkin(t.colorStr[t.colorArrCopy[i]]), n.name = t.colorStr[t.colorArrCopy[i]]
              }), 3.2) : (n.getComponent(f.Skeleton).setSkin(t.colorStr[t.colorArrCopy[i]]), n.name = t.colorStr[t.colorArrCopy[i]]), t.scheduleOnce((function() {
                L.playSpine(n, "daiji")
              }), R.floatRange(.2, 1))
            })), x.djs.play(!1, !1), this.scheduleOnce((function() {
              x.qyz_bgm.play(), t.runSpine()
            }), 3)
          }
        }, a.runSpine = function(e) {
          var t = R.range(10, 20),
            n = [this.spine.children[0], this.spine.children[1], this.spine.children[2]],
            i = [172, 1 == R.range(0, 1) ? -172 : 172, -172];
          this.startMoveFlow(n, i, this.pos, t);
          var o = [this.spine.children[3], this.spine.children[4]];
          this.startMoveFlow(o, [95, -95], this.pos1, t)
        }, a.startMoveFlow = function(e, t, n, i) {
          var o = this,
            a = [1.3, 1.8, 2.4, 2.7, 3];
          L.shuffle(a);
          for (var s = function(n) {
              var i = a[n],
                o = t[n];
              L.playSpine(e[n], "pao"), e[n].x >= o ? e[n].scale = p(-1, 1, 1) : e[n].scale = p(1, 1, 1), g(e[n]).call((function() {
                e[n].x >= o ? e[n].scale = p(-1, 1, 1) : e[n].scale = p(1, 1, 1)
              })).to(i, {
                x: o
              }).call((function() {
                e[n].x >= -o ? e[n].scale = p(-1, 1, 1) : e[n].scale = p(1, 1, 1)
              })).to(i, {
                x: -o
              }).union().repeat(99).call((function() {})).start()
            }, r = 0; r < e.length; r++) s(r);
          this.scheduleOnce((function() {
            x.qyz_bgm && x.qyz_bgm.stop(), x.over.play(!1, !1), o.showGoto(e, n)
          }), i)
        }, a.showGoto = function(e, t) {
          for (var n = this, i = L.shuffle(t), o = 0, a = 0; a < e.length; a++) {
            var s = Math.abs(e[a].x - i[a]) / 400;
            s >= o && (o = s)
          }
          for (var r = function(t) {
              m.stopAllByTarget(e[t]), e[t].x >= i[t] ? e[t].scale = p(-1, 1, 1) : e[t].scale = p(1, 1, 1);
              var a = Math.abs(e[t].x - i[t]) / 400;
              console.log(), g(e[t]).to(a, {
                x: i[t]
              }).call((function() {
                e[t].x = i[t], L.playSpine(e[t], "tiao", !1)
              })).start(), n.scheduleOnce((function() {
                var o = n.allPos.indexOf(i[t]);
                console.log(o, "11111111"), n.colorStr[n.colorArr[o]] == e[t].name ? L.playSpine(e[t], "dengzi_xiao") : L.playSpine(e[t], "dengzi_ku"), n.scheduleOnce((function() {
                  e[t].getComponent(f.Skeleton).setAnimation(0, "tiao", !1), e[t].getComponent(f.Skeleton).timeScale = -1;
                  var i = e[t].getComponent(f.Skeleton).getState().tracks[0];
                  i && (i.trackTime = i.animationEnd), n.scheduleOnce((function() {
                    n.num += 1, e[t].getComponent(f.Skeleton).timeScale = 1;
                    var i = e[t].getComponent(f.Skeleton).getState().tracks[0];
                    i && (i.trackTime = i.animationStart), L.playSpine(e[t], "daiji"), 5 == n.num && n.scheduleOnce((function() {
                      n.showSpine(!0)
                    }), R.range(1, 2))
                  }), .6)
                }), 1)
              }), o + 1)
            }, c = 0; c < e.length; c++) r(c)
        }, t
      }(w)).prototype, "sceneRewBtn", [F], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ce = t(se.prototype, "openBtn", [G], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ue = t(se.prototype, "addDesk", [U], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), le = t(se.prototype, "shareBtn", [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), de = t(se.prototype, "dingyue", [V], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), he = t(se.prototype, "signBtn", [O], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ge = t(se.prototype, "mainNode", [j], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), fe = t(se.prototype, "lvLb", [H], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), pe = t(se.prototype, "gotoGameBtn", [W], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), me = t(se.prototype, "everyDay", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ve = t(se.prototype, "shoucangBtn", [Y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ye = t(se.prototype, "SpriteFrameMr", [q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), we = t(se.prototype, "offTouch", [X], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), be = t(se.prototype, "btn", [Z], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ce = t(se.prototype, "collect", [J], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ie = t(se.prototype, "dayChallenge", [Q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ne = t(se.prototype, "Lobby", [$], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _e = t(se.prototype, "rankBtn", [ee], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Se = t(se.prototype, "dzNode", [te], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), xe = t(se.prototype, "spine", [ne], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Be = t(se.prototype, "taizi", [ie], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Le = t(se.prototype, "Content", [oe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ae = se)) || ae)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/LoginDB.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "57373W84nFJXLCLlBiTHlgj", "LoginDB", void 0), e("default", function() {
        function e() {
          this.env = window.tt, this._isLogin = !1
        }
        var t = e.prototype;
        return t.isLogin = function() {
          return this._isLogin
        }, t.login = function(e) {
          var t, n = this;
          null == (t = this.env) || t.login({
            force: !0,
            success: function(t) {
              n.env.getUserInfo({
                withCredentials: !1,
                success: function(t) {
                  var i = Object.assign({}, t.userInfo);
                  i.id = Date.now(), n._isLogin = !0, e && e(i)
                },
                fail: function(t) {
                  console.error("login error ", t), e && e(null)
                }
              })
            },
            fail: function(t) {
              console.error("login error ", t), e && e(null)
            }
          })
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/LoginWX.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "a31f1OGQcZKtJkt/lHOgwjJ", "LoginWX", void 0), e("default", function() {
        function e() {
          this.env = window.wx, this._isLogin = !1
        }
        var t = e.prototype;
        return t.isLogin = function() {
          return this._isLogin
        }, t.login = function(e) {
          var t, n = this;
          null == (t = this.env) || t.login({
            force: !0,
            success: function(t) {
              n.env.getUserInfo({
                withCredentials: !1,
                success: function(t) {
                  var i = Object.assign({}, t.userInfo);
                  i.id = Date.now(), n._isLogin = !0, e && e(i)
                },
                fail: function(t) {
                  console.error("login error ", t), e && e(null)
                }
              })
            },
            fail: function(t) {
              console.error("login error ", t), e && e(null)
            }
          })
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/losePop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./GameConstant.ts", "./Tools.ts", "./sdk-manager.ts", "./UserData.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Label, c = e.Component
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GameAudioDef, h = e.GameConstant, g = e.GameSceneName, f = e.GameViewDef
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.SdkManager
    }, function(e) {
      v = e.default
    }],
    execute: function() {
      var y, w, b, C;
      a._RF.push({}, "02099uvWOVP5b57IQJGJ/qA", "losePop", void 0);
      var I = s.ccclass,
        N = s.property;
      e("default", (y = N({
        type: r,
        tooltip: "coin"
      }), I((C = t((b = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "Label", C, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          l.getInstance().getLvData(), d.bgm1.pause(), m.instance.reportCustomEvent("levellose", {
            version: h.version,
            LVid: l.getInstance().gamelv,
            gamemode: l.getInstance().SceneName,
            duration: Math.floor(l.getInstance().gameTime),
            ab_test: v.getInstance().userType
          })
        }, a.closeView = function() {
          d.btn.play(), u.getInstance().enableView(this.node, !1)
        }, a.resStart = function() {
          d.btn.play(), m.instance.reportCustomEvent("levelrestr", {
            version: h.version,
            LVid: l.getInstance().gamelv,
            gamemode: l.getInstance().SceneName,
            duration: Math.floor(l.getInstance().gameTime),
            ab_test: v.getInstance().userType
          }), v.getInstance().getGszVit().vit > 0 ? (v.getInstance().setGszVit(-1), p.startGame(g.gameScene)) : u.getInstance().show(f.addTiliPop)
        }, a.settingBtn = function() {
          d.btn.play(), f.settingPop.data = {
            type: 2
          }, u.getInstance().show(f.settingPop)
        }, a.gotoLobby = function() {
          d.btn.play(), p.startGame(g.Lobby)
        }, t
      }(c)).prototype, "Label", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), w = b)) || w)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/lsReward.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts", "./Tools.ts"], (function(e) {
  var t, n, i, o, a, s, r;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Component
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.GameSceneName
    }, function(e) {
      r = e.default
    }],
    execute: function() {
      var c;
      n._RF.push({}, "43946myTOtPa58skljCyE3N", "lsReward", void 0);
      var u = i.ccclass;
      i.property, e("default", u(c = function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {}, i.start = function() {}, i.nextGame = function() {
          r.startGame(s.gameScene)
        }, i.closeView = function() {
          a.getInstance().enableView(this.node, !1)
        }, n
      }(o)) || c), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/main", ["./GlobalConfig.ts", "./Start.ts", "./AudioConfig.ts", "./AudioManager.ts", "./AudioComponent.ts", "./NodePoolComponent.ts", "./FMConfig.ts", "./UserDataComponent.ts", "./UserStorage.ts", "./UserVariable.ts", "./Audio.ts", "./ConfigManager.ts", "./GlobalEventManager.ts", "./ResManager.ts", "./SceneManager.ts", "./Singleton.ts", "./StorageManager.ts", "./ViewManager.ts", "./ViewConstant.ts", "./MaskProgress.ts", "./SpriteFrame.ts", "./ViewCacheComponent.ts", "./ViewCloseComponent.ts", "./ViewExclusiveComponent.ts", "./ViewPopPosComponent.ts", "./ViewPopUpComponent.ts", "./Encrypter.ts", "./Random.ts", "./Utils.ts", "./AdConstant.ts", "./AdEventComponent.ts", "./AdInterface.ts", "./AdManager.ts", "./ApiBD.ts", "./InterfaceBD.ts", "./RewardVideoBD.ts", "./FollowDB.ts", "./GroupDB.ts", "./LoginDB.ts", "./OpenBD.ts", "./RankDB.ts", "./ShareBD.ts", "./UpdateBD.ts", "./AdUtils.ts", "./FloatingTipComponent.ts", "./TipWarningComponent.ts", "./ApiWX.ts", "./InterfaceWX.ts", "./RewardVideoWX.ts", "./FollowWX.ts", "./GroupWX.ts", "./LoginWX.ts", "./OpenWX.ts", "./RankWX.ts", "./ShareWX.ts", "./UpdateWX.ts", "./getPlugin.mjs_cjs=&original=.js", "./wxsdk.mjs_cjs=&original=.js", "./AStar.ts", "./CryptoExt.ts", "./GlobalFunc.ts", "./Lobby.ts", "./PlatformManager.ts", "./UmSdk.ts", "./addDeskPop.ts", "./DataDef.ts", "./GameConstant.ts", "./UserData.ts", "./dinyuePop.ts", "./gameModel.ts", "./bottomItemScript.ts", "./bottomScript.ts", "./bottomdiScript.ts", "./btnScript.ts", "./diScript.ts", "./gameScript.ts", "./guideScript.ts", "./imgScript.ts", "./loading.ts", "./nieziScript.ts", "./pdItemScript.ts", "./pdbottomScript.ts", "./pddiScript.ts", "./pdimgScript.ts", "./pindouSceneScript.ts", "./RewardItem.ts", "./RewardPop.ts", "./addCoinPop.ts", "./addTiliPop.ts", "./collectBigPop.ts", "./collectInfoPop.ts", "./collectItem.ts", "./collectItem1.ts", "./collectPop.ts", "./dayNewChallenge.ts", "./dayNewChallengeItem.ts", "./daychallenge.ts", "./daylvitem.ts", "./fuhuoPop.ts", "./gmIcon.ts", "./gmPop.ts", "./levelPop.ts", "./liansheng.ts", "./loadSpine.ts", "./losePop.ts", "./lsReward.ts", "./moreGamePop.ts", "./pindouItem.ts", "./pindouPop.ts", "./rankPop.ts", "./reduceHpPop.ts", "./reduceTiliPop.ts", "./rewardSc.ts", "./settingHomePop.ts", "./settingPop.ts", "./shoucangPop.ts", "./signPop.ts", "./skinItem.ts", "./skinPop.ts", "./sureReStart.ts", "./tipPop.ts", "./unlockPop.ts", "./winPop.ts", "./xsflPop.ts", "./sceneRewScript.ts", "./configs.ts", "./slot-content-item.ts", "./slot-group.ts", "./slot.ts", "./sharePop.ts", "./showNode.ts", "./tili.ts", "./HttpGetRank.ts", "./Sound.ts", "./TT_Feed.ts", "./Tools.ts", "./gravity-engine-sdk.ts", "./sdk-classes.ts", "./sdk-manager.ts"], (function() {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function() {}
  }
})), System.register("chunks:///_virtual/MaskProgress.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Tools.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized, a = e.createClass
    }, function(e) {
      s = e.cclegacy, r = e.Node, c = e.Label, u = e.Enum, l = e._decorator, d = e.UITransform, h = e.Component
    }, function(e) {
      g = e.default
    }],
    execute: function() {
      var f, p, m, v, y, w, b, C, I;
      s._RF.push({}, "1707dvmxqFK/7HL7cNbOTJ9", "MaskProgress", void 0);
      var N = l,
        _ = N.ccclass,
        S = N.property,
        x = N.menu,
        B = e("Direction", function(e) {
          return e[e.HORIZONTAL = 0] = "HORIZONTAL", e[e.VERTICAL = 1] = "VERTICAL", e
        }({}));
      e("default", (f = x("UI/MaskProgress"), p = S(r), m = S(c), v = S({
        type: u(B)
      }), _(y = f((b = t((w = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "iconFolowed", b, o(t)), i(t, "labelProgress", C, o(t)), i(t, "direction", I, o(t)), t._progress = 0, t._maskNode = void 0, t.flag = !1, t
        }
        return n(t, e), a(t, [{
          key: "maskNode",
          get: function() {
            return this._maskNode || (this._maskNode = this.node.children[0]), this._maskNode
          }
        }, {
          key: "progress",
          get: function() {
            return this._progress
          },
          set: function(e) {
            this.flag ? e < 1 && (this.flag = !1) : (e > 1 && (e = 1, this.flag = !0), this._progress = e, this.direction == B.VERTICAL ? (this.maskNode.getComponent(d).height = Math.floor(e * this.node.getComponent(d).height), this.iconFolowed && g.setPos(this.iconFolowed, {
              y: this.maskNode.getPosition().y + this.maskNode.getComponent(d).height
            })) : (this.maskNode.getComponent(d).width = Math.floor(e * this.node.getComponent(d).width), this.iconFolowed && g.setPos(this.iconFolowed, {
              x: this.maskNode.getPosition().x + this.maskNode.getComponent(d).width
            })), this.labelProgress && (this.labelProgress.string = Math.floor(100 * e) + "%"))
          }
        }]), t
      }(h)).prototype, "iconFolowed", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), C = t(w.prototype, "labelProgress", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), I = t(w.prototype, "direction", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return B.HORIZONTAL
        }
      }), y = w)) || y) || y)), s._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/moreGamePop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./Tools.ts", "./UserData.ts", "./sdk-manager.ts", "./SpriteFrame.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.instantiate, u = e.Label, l = e.Component
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameConstant, p = e.gameType, m = e.GameAudioDef
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.SdkManager
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }],
    execute: function() {
      var I, N, _, S, x, B;
      a._RF.push({}, "4679eyzf1BFdajK5cRS39mF", "moreGamePop", void 0);
      var L = s.ccclass,
        k = s.property;
      e("default", (I = k({
        type: r,
        tooltip: ""
      }), N = k({
        type: r,
        tooltip: ""
      }), L((x = t((S = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "content", x, o(t)), i(t, "item", B, o(t)), t._str = ["", "异形拼图", "拼桥外卖", "滑轨拼图"], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.showUI()
        }, a.showUI = function() {
          this.content.removeAllChildren();
          for (var e = h.getInstance().playConfig.slice().sort(), t = 0; t < e.length; t++)
            if (0 != e[t].unlock) {
              var n = c(this.item);
              n.parent = this.content, n.active = !0;
              var i = n.getChildByName("btn"),
                o = e[t];
              n.getChildByName("image").getComponent(b).setFrameByIndex(o.id), n.getChildByName("Label").getComponent(u).string = this._str[o.id], i.getChildByName("Label").active = !1, i.getChildByName("shipin").active = !1, n.name = o.id + "", y.getInstance().secondaryArr.indexOf(o.id) >= 0 ? (i.getChildByName("Label").active = !0, i.getChildByName("Label").x = 0, i.getChildByName("Label").getComponent(u).string = "游玩") : (y.getInstance().secondaryVideo[o.id] || (y.getInstance().secondaryVideo[o.id] = 0), i.getChildByName("shipin").active = !0, i.getChildByName("Label").active = !0, i.getChildByName("Label").x = 26, i.getChildByName("Label").getComponent(u).string = y.getInstance().secondaryVideo[o.id] + "/3"), i.on(r.EventType.TOUCH_END, this.touchItem, this)
            }
        }, a.notouch = function() {
          C.instance.showTip("敬请期待")
        }, a.showNowItem = function(e, t) {
          e.name = t.id + "";
          var n = e.getChildByName("btn");
          n.getChildByName("Label").active = !1, n.getChildByName("shipin").active = !1, y.getInstance().secondaryArr.indexOf(t.id) >= 0 ? (n.getChildByName("img").getComponent(b).setFrameByIndex(0), n.getChildByName("Label").active = !0, n.getChildByName("Label").x = 0, n.getChildByName("Label").getComponent(u).string = "游玩") : (n.getChildByName("img").getComponent(b).setFrameByIndex(0), y.getInstance().secondaryVideo[t.id] || (y.getInstance().secondaryVideo[t.id] = 0), n.getChildByName("Label").active = !0, n.getChildByName("shipin").active = !0, n.getChildByName("Label").x = 26, n.getChildByName("Label").getComponent(u).string = y.getInstance().secondaryVideo[t.id] + "/3")
        }, a.touchItem = function(e) {
          var t = this,
            n = e.target.parent,
            i = Number(n.name),
            o = n.getChildByName("btn");
          if (n.getChildByName("btn").getChildByName("shipin").active) g.instance.showRewardVideo((function(e) {
            e && (w.instance.reportCustomEvent("unluck_minigame_video", {
              minigame: t._str[i],
              ab_test: y.getInstance().userType
            }), y.getInstance().secondaryVideo[i] ? (y.getInstance().secondaryVideo[i] += 1, y.getInstance().secondaryVideo[i] >= 3 && y.getInstance().secondaryArr.push(i)) : y.getInstance().secondaryVideo[i] = 1, o.getChildByName("Label").getComponent(u).string = y.getInstance().secondaryVideo[i] + "/3", y.getInstance().save(), t.showNowItem(n, h.getInstance().playConfig[i - 1]))
          }), this, "解锁玩法", f.isNoVideo, "游戏");
          else switch (w.instance.reportCustomEvent("unluck_minigame_click", {
              minigame: this._str[i],
              ab_test: y.getInstance().userType
            }), i) {
            case 1:
              f.gameType = p.gamePlay1, v.startGame("main_bundle_puzzle_special", "bundle_puzzle_special");
              break;
            case 2:
              f.gameType = p.gamePlay2, v.startGame("main_songwaimai", "songwaimai");
              break;
            case 3:
              f.gameType = p.gamePlay3, v.startGame("main", "bundle_puzzle_slide")
          }
        }, a.closeView = function() {
          m.btn.play(), d.getInstance().enableView(this.node, !1)
        }, t
      }(l)).prototype, "content", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), B = t(S.prototype, "item", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), _ = S)) || _)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/nieziScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./GameConstant.ts"], (function(e) {
  var t, n, i, o, a, s, r, c;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.Node, o = e.Vec3, a = e._decorator, s = e.Component
    }, function(e) {
      r = e.default
    }, function(e) {
      c = e.GameEvent
    }],
    execute: function() {
      var u;
      n._RF.push({}, "5fa03tmR1hOiK/VzjIj9i57", "nieziScript", void 0);
      var l = a,
        d = l.ccclass;
      l.property, e("nieziScript", d("nieziScript")(u = function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        t(n, e);
        var a = n.prototype;
        return a.onLoad = function() {
          this.node.on(i.EventType.TOUCH_START, this.touchStart, this), this.node.on(i.EventType.TOUCH_MOVE, this.touchMove, this), this.node.on(i.EventType.TOUCH_CANCEL, this.touchEnd, this), this.node.on(i.EventType.TOUCH_END, this.touchEnd, this)
        }, a.start = function() {}, a.touchStart = function(e) {}, a.touchMove = function(e) {
          var t = new o(e.getUIDelta().x, e.getUIDelta().y, 0);
          this.node.setPosition(this.node.position.add(t)), r.getInstance().emit(c.checkDouzi)
        }, a.touchEnd = function(e) {}, n
      }(s)) || u), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/NodePoolComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ResManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.createClass, i = e.inheritsLoose, o = e.initializerDefineProperty, a = e.assertThisInitialized, s = e.createForOfIteratorHelperLoose
    }, function(e) {
      r = e.cclegacy, c = e._decorator, u = e.CCInteger, l = e.Node, d = e.Prefab, h = e.instantiate, g = e.director, f = e.TweenSystem, p = e.Tween, m = e.Component
    }, function(e) {
      v = e.default
    }],
    execute: function() {
      var y, w, b, C, I, N, _, S, x, B, L, k, D, P;
      r._RF.push({}, "e21781uzmxJZrqV+TcFp04l", "NodePoolComponent", void 0);
      var A = c.ccclass,
        T = c.property,
        z = c.menu,
        M = (c.requireComponent, y = A("NodePoolData"), w = T(u), b = T(l), C = T(d), y((_ = t((N = function() {
          function e() {
            o(this, "poolSize", _, this), o(this, "node", S, this), o(this, "prefab", x, this), this.allNodes = []
          }
          return n(e, [{
            key: "model",
            get: function() {
              return this.node ? this.node : this.prefab
            }
          }]), e
        }()).prototype, "poolSize", [w], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function() {
            return 0
          }
        }), S = t(N.prototype, "node", [b], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function() {
            return null
          }
        }), x = t(N.prototype, "prefab", [C], {
          configurable: !0,
          enumerable: !0,
          writable: !0,
          initializer: function() {
            return null
          }
        }), I = N)) || I);
      e("default", (B = z("Other/NodePoolComponent"), L = T([M]), A(k = B((P = t((D = function(e) {
        function t() {
          for (var t, n = arguments.length, i = new Array(n), s = 0; s < n; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, o(t, "prefabs", P, a(t)), t.pool = {}, t
        }
        i(t, e);
        var n = t.prototype;
        return n.onLoad = function() {
          this.prefabs.forEach((function(e) {
            e.node && (e.node.active = !1)
          }))
        }, n.initWithPrefab = function(e) {
          var t = new M;
          t.prefab = e, this.prefabs.push(t)
        }, n.initWithPrefabByUrl = function(e, t, n) {
          var i = this;
          v.getInstance().loadRes(e, n, (function(e, n) {
            e || (n.shift ? n.forEach((function(e) {
              return i.initWithPrefab(e)
            })) : i.initWithPrefab(n), t && t())
          }), this, d)
        }, n.equal = function(e, t) {
          return e == t || 0 == e.indexOf(t)
        }, n.instantiate = function(e, t) {
          var n = h(e);
          return n.active = !1, n.parent = t, n
        }, n.get = function(e, t) {
          var n = this.getPrefabData(e);
          if (n) {
            this.pool[e] || (this.pool[e] = []), this.clearInvalidNode();
            var i = this.pool[e].find((function(e) {
              return 0 == e.active
            }));
            t = (t = t || n.model.parent) || g.getScene(), i || (n.poolSize > 0 && n.allNodes.length >= n.poolSize ? ((i = n.allNodes[0]).parent = t, f.instance.ActionManager.removeAllActionsFromTarget(i), p.stopAllByTarget(i)) : (i = this.instantiate(n.model, t), this.pool[e].push(i), n.poolSize > 0 && n.allNodes.push(i)));
            var o = n.allNodes.indexOf(i);
            return o >= 0 && o != n.allNodes.length - 1 && (n.allNodes.splice(o, 1), n.allNodes.push(i)), n.allNodes.length != n.poolSize && this.clearPool(e), i
          }
        }, n.getFirst = function(e) {
          var t;
          if (0 != this.prefabs.length) {
            var n = (null == (t = this.prefabs[0].node) ? void 0 : t.name) || this.prefabs[0].prefab.name;
            return this.get(n, e)
          }
        }, n.back = function(e) {
          this.pool[e.name] && (f.instance.ActionManager.removeAllActionsFromTarget(e), e.active = !1)
        }, n.recycle = function(e) {
          e && e.isValid && this.pool[e.name] && (this.pool[e.name].splice(this.pool[e.name].indexOf(e), 1), e.destroy())
        }, n.clear = function(e) {
          e && e.isValid && this.pool[e.name] && (this.pool[e.name].forEach((function(e) {
            e.destroy()
          })), delete this.pool[e.name])
        }, n.clearAll = function() {
          for (var e in this.pool) {
            for (var t, n = s(this.pool[e]); !(t = n()).done;) {
              var i = t.value;
              i.isValid && i.destroy()
            }
            delete this.pool[e]
          }
        }, n.clearPool = function(e) {
          if (this.pool[e])
            for (var t = this.getPrefabData(e), n = this.pool[e].length - 1; n >= 0; n--) {
              var i = this.pool[e][n];
              if (!i.active) {
                var o = t.allNodes.indexOf(i);
                o >= 0 && t.allNodes.splice(o, 1), i.removeFromParent(), i.destroy(), this.pool[e].splice(n, 1)
              }
            }
        }, n.getPrefabData = function(e) {
          return this.prefabs.find((function(t) {
            return t.model.name == e
          }))
        }, n.getAllActivedNode = function(e) {
          return this.pool[e] ? this.pool[e].filter((function(e) {
            return e.active
          })) : []
        }, n.clearInvalidNode = function() {
          for (var e in this.pool)
            for (var t = this.pool[e].length - 1; t >= 0; t--) this.pool[e][t].isValid || this.pool[e].splice(t, 1)
        }, t
      }(m)).prototype, "prefabs", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), k = D)) || k) || k)), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/OpenBD.ts", ["cc"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.cclegacy, n = e.sys
    }],
    execute: function() {
      t._RF.push({}, "3eda6DSGP5OvYFWcjUHfaVc", "OpenBD", void 0);
      var i = function() {
          this.title = void 0, this.content = void 0, this.confirmText = void 0, this.showCancel = void 0, this.cancelText = void 0, this.success = void 0, this.fail = void 0, this.complete = void 0
        },
        o = e("default", function() {
          function e(t) {
            e.gameName = t
          }
          var t = e.prototype;
          return t.report = function(t, n) {
            e.env.reportAnalytics(t, n)
          }, t.checkShortcut = function(t, i) {
            n.os != n.OS.IOS ? e.env.checkShortcut({
              success: function(e) {
                var n;
                e && null != (n = e.status) && n.exist && (t ? t() : i && i())
              },
              fail: function() {
                i && i()
              }
            }) : i && i()
          }, t.addShortcut = function(t, n) {
            e.env.addShortcut({
              success: t,
              fail: n
            })
          }, t.alert = function(t, n) {
            e.showTipAlert(t, n)
          }, t.vibrateLong = function() {
            e.env.vibrateLong()
          }, t.vibrateShort = function() {
            e.env.vibrateShort()
          }, e.showTipAlert = function(t, n) {
            var o = new i;
            o.title = t, o.content = n, o.showCancel = !1, e.env.showModal(o)
          }, e
        }());
      o.gameName = void 0, o.env = window.tt, t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/OpenWX.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "105f8s7IldAlp6yN67XZZN0", "OpenWX", void 0);
      var n = function() {
          this.title = void 0, this.content = void 0, this.confirmText = void 0, this.showCancel = void 0, this.cancelText = void 0, this.success = void 0, this.fail = void 0, this.complete = void 0
        },
        i = e("default", function() {
          function e(t) {
            e.gameName = t
          }
          var t = e.prototype;
          return t.report = function(t, n) {
            e.env.reportAnalytics(t, n)
          }, t.checkShortcut = function(t, n) {
            cc.sys.os != cc.sys.OS_IOS ? e.env.checkShortcut({
              success: function(e) {
                var i;
                e && null != (i = e.status) && i.exist && (t ? t() : n && n())
              },
              fail: function() {
                n && n()
              }
            }) : n && n()
          }, t.addShortcut = function(t, n) {
            e.env.addShortcut({
              success: t,
              fail: n
            })
          }, t.alert = function(t, n) {
            e.showTipAlert(t, n)
          }, t.vibrateLong = function() {
            e.env.vibrateLong()
          }, t.vibrateShort = function() {
            e.env.vibrateShort()
          }, e.showTipAlert = function(t, i) {
            var o = new n;
            o.title = t, o.content = i, o.showCancel = !1, e.env.showModal(o)
          }, e
        }());
      i.gameName = void 0, i.env = window.wx, t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/pdbottomScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./pdItemScript.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.instantiate, u = e.Sprite, l = e.Component
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.pdItemScript
    }],
    execute: function() {
      var g, f, p, m, v, y, w;
      a._RF.push({}, "2cafbma93FPpLGc0L1hxKPv", "pdbottomScript", void 0);
      var b = r,
        C = b.ccclass,
        I = b.property;
      e("pdbottomScript", (g = C("pdbottomScript"), f = I({
        type: s,
        tooltip: "bottomContent"
      }), p = I({
        type: s,
        tooltip: "bottomItem"
      }), g((y = t((v = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "bottomContent", y, o(t)), i(t, "bottomItem", w, o(t)), t.haveColorArr = [], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.init = function(e) {
          this.haveColorArr = e;
          for (var t = 0; t < this.haveColorArr.length; t++) {
            var n = c(this.bottomItem);
            n.parent = this.bottomContent, n.active = !0, n.name = this.haveColorArr[t] + "", n.getComponent(h).init(this.haveColorArr[t]), n.getChildByName("img").getComponent(u).spriteFrame = n.getChildByName("img").getComponent(u).spriteAtlas.getSpriteFrame(d.getInstance().imgName[this.haveColorArr[t]] + "2")
          }
        }, a.setNodeByIndexok = function(e) {
          this.bottomContent.getChildByName(e + "").getChildByName("gou").active = !0
        }, a.getNodeByIndex = function(e) {
          return this.bottomContent.getChildByName(e + "")
        }, t
      }(l)).prototype, "bottomContent", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), w = t(v.prototype, "bottomItem", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), m = v)) || m)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/pddiScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts"], (function(e) {
  var t, n, i, o, a, s, r, c;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.Sprite, o = e.UIOpacity, a = e.color, s = e._decorator, r = e.Component
    }, function(e) {
      c = e.default
    }],
    execute: function() {
      var u;
      n._RF.push({}, "cb9778ngdpBiYVnuUX0UKFj", "pddiScript", void 0);
      var l = s,
        d = l.ccclass;
      l.property, e("pddiScript", d("pddiScript")(u = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._index = null, t._x = null, t._y = null, t.isKong = !0, t.isWc = !1, t
        }
        t(n, e);
        var s = n.prototype;
        return s.onLoad = function() {}, s.start = function() {}, s.init = function(e, t, n) {
          this._index = e, this._x = t, this._y = n, this._index ? this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame("柱子") : (this.node.getComponent(o).opacity = 0, this.node.getChildByName("img").active = !1)
        }, s.setIsok = function() {
          this.isWc = !0, this.isKong = !1
        }, s.showTip = function() {
          this.node.getChildByName("img").getComponent(i).color = a().fromHEX(c.getInstance().colorArr[this._index])
        }, s.hideTip = function() {
          this.node.getChildByName("img").getComponent(i).color = a().fromHEX("#ffffff")
        }, s.showYundou = function() {
          this.node.getChildByName("img").getComponent(i).spriteFrame = this.node.getChildByName("img").getComponent(i).spriteAtlas.getSpriteFrame(c.getInstance().imgName[this._index] + "4")
        }, s.isOk = function() {
          return this.isWc
        }, n
      }(r)) || u), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/pdimgScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./GlobalEventManager.ts", "./GameConstant.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e._decorator, c = e.Sprite, u = e.UIOpacity, l = e.Component
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameEvent
    }],
    execute: function() {
      var f, p, m, v, y, w, b, C, I;
      a._RF.push({}, "c6429q1xUVJ0Lt6AtM0qxO4", "pdimgScript", void 0);
      var N = r,
        _ = N.ccclass,
        S = N.property;
      e("pdimgScript", (f = _("pdimgScript"), p = S({
        type: s,
        tooltip: "shanNode"
      }), m = S({
        type: s,
        tooltip: "shan1Node"
      }), v = S({
        type: s,
        tooltip: "lightNode"
      }), f((b = t((w = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "shanNode", b, o(t)), i(t, "shan1Node", C, o(t)), i(t, "lightNode", I, o(t)), t._index = null, t._x = null, t._y = null, t.img = null, t.shan = null, t.light = null, t.isUp = !1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          this.img = this.node.getChildByName("img")
        }, a.start = function() {}, a.init = function(e, t, n, i) {
          if (this._x = t, this._y = n, i) return this.node.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(d.getInstance().imgName[e] + "1"), void(this._index = -2);
          e ? (this.node.getComponent(u).opacity = 0, this.node.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(d.getInstance().imgName[this._index] + "2")) : (this.node.getComponent(u).opacity = 0, this.node.getChildByName("img").active = !1)
        }, a.setPos = function(e, t) {
          this._x = e, this._y = t, this.node.name = this._x + "_" + this._y
        }, a.setIsok = function() {
          this.node.getComponent(u).opacity = 255;
          var e = d.getInstance().diColorArr[this._x][this._y];
          this.node.getChildByName("img").getComponent(c).spriteFrame = this.node.getChildByName("img").getComponent(c).spriteAtlas.getSpriteFrame(d.getInstance().imgName[e] + "1"), d.getInstance().gameColorArr[e] -= 1, 0 == d.getInstance().gameColorArr[e] && d.getInstance().gameJinDu != d.getInstance().gameAllNum && h.getInstance().emit(g.colorShowlight, e), this._index = -2
        }, a.showlight = function() {
          h.getInstance().emit(g.showSG, this.node)
        }, a.showShan = function() {}, a.hideShan = function(e) {
          this.shanNode.getChildByName(e) && (this.shanNode.getChildByName(e).active = !1, this.shanNode.getChildByName(e).removeFromParent()), this.shan1Node.getChildByName(e) && (this.shan1Node.getChildByName(e).active = !1, this.shan1Node.getChildByName(e).removeFromParent())
        }, a.touchEnd = function() {
          console.log("touching豆"), h.getInstance().emit(g.touchDou, {
            _index: this._index,
            _x: this._x,
            _y: this._y
          }, this)
        }, a.showIsUp = function() {
          this.isUp = !0, this.showShan()
        }, a.hideIsUp = function() {
          this.isUp = !1, this.hideShan(this.node.name)
        }, t
      }(l)).prototype, "shanNode", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), C = t(w.prototype, "shan1Node", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), I = t(w.prototype, "lightNode", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), y = w)) || y)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/pdItemScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./GameConstant.ts"], (function(e) {
  var t, n, i, o, a, s, r, c;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.Node, o = e._decorator, a = e.Component
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.GameAudioDef, c = e.GameEvent
    }],
    execute: function() {
      var u;
      n._RF.push({}, "3a53eASAiFE+5zfiduifdYR", "pdItemScript", void 0);
      var l = o,
        d = l.ccclass;
      l.property, e("pdItemScript", d("pdItemScript")(u = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._index = 0, t
        }
        t(n, e);
        var o = n.prototype;
        return o.onLoad = function() {
          this.node.on(i.EventType.TOUCH_END, this.touchEnd, this)
        }, o.start = function() {}, o.init = function(e) {
          this._index = e
        }, o.touchEnd = function() {
          r.btn.play(), s.getInstance().emit(c.touchBottomDou, this._index)
        }, n
      }(a)) || u), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/pindouItem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./UserData.ts", "./TipWarningComponent.ts", "./Tools.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Sprite, a = e.Label, s = e.Component
    }, function(e) {
      r = e.GameConstant, c = e.GameSceneName
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }],
    execute: function() {
      var h;
      n._RF.push({}, "52af1t490BA3KRLkQxm1dyC", "pindouItem", void 0);
      var g = i.ccclass;
      i.property, e("default", g(h = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._data = null, t
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {}, i.start = function() {}, i.init = function(e) {
          this._data = e, 0 == this._data.gold && u.getInstance().pdlevelPassLv.indexOf(this._data.id) <= -1 && (u.getInstance().data.pdlevelPassLv.push(this._data.id), u.getInstance().save()), u.getInstance().pdlevelPassLv.indexOf(this._data.id) > -1 ? (this.node.getChildByName("btn").active = !0, this.node.getChildByName("img").getComponent(o).grayscale = !1) : (this.node.getChildByName("img").getComponent(o).grayscale = !0, this.node.getChildByName("coinBtn").active = !0, this.node.getChildByName("coinBtn").getChildByName("Label").getComponent(a).string = this._data.gold + "")
        }, i.gotoGame = function() {
          r.gameType = 3, u.getInstance().pindouLv = this._data.id, d.startGame(c.pindouScene)
        }, i.buyCoinUnlock = function() {
          u.getInstance().coin >= this._data.gold ? (u.getInstance().coin -= this._data.gold, u.getInstance().data.pdlevelPassLv.push(this._data.id), u.getInstance().save(), this.node.getChildByName("btn").active = !0, this.node.getChildByName("coinBtn").active = !1, this.node.getChildByName("img").getComponent(o).grayscale = !1) : l.instance.showTip("金币不足!")
        }, n
      }(s)) || h), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/pindouPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./GameConstant.ts", "./SpriteFrame.ts", "./pindouItem.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.UITransform, u = e.UIOpacity, l = e.assetManager, d = e.Component, h = e.instantiate, g = e.Sprite, f = e.SpriteFrame, p = e.Texture2D, m = e.ScrollView
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.GameAudioDef, b = e.GameConstant
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.default
    }],
    execute: function() {
      var N, _, S, x, B, L, k, D;
      a._RF.push({}, "e6c07o9l9dF2o7PH/YCyiPE", "pindouPop", void 0);
      var P = s.ccclass,
        A = s.property;
      e("default", (N = A({
        type: r,
        tooltip: "topNode"
      }), _ = A({
        type: r,
        tooltip: "item"
      }), S = A({
        type: r,
        tooltip: "content"
      }), P((L = t((B = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "topNode", L, o(t)), i(t, "item", k, o(t)), i(t, "content", D, o(t)), t.nowIndex = 0, t.imageAsset = [], t.SpriteFrame = [], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.showTop()
        }, a.showTop = function() {
          for (var e = 0; e < 6; e++) {
            var t = this.topNode.children[e];
            this.nowIndex == e ? (t.getChildByName("img").getComponent(C).setFrameByIndex(e), t.getComponent(C).setFrameByIndex(1), t.getChildByName("img").y = 12) : (t.getChildByName("img").getComponent(C).setFrameByIndex(6 + e), t.getComponent(C).setFrameByIndex(0), t.getChildByName("img").y = 8), t.on(r.EventType.TOUCH_END, this.touchEnd, this)
          }
          this.showUI()
        }, a.touchEnd = function(e) {
          var t = e.target,
            n = t.parent.children.indexOf(t);
          if (this.nowIndex != n) {
            var i = this.topNode.children[this.nowIndex];
            i.getComponent(C).setFrameByIndex(0), i.getChildByName("img").getComponent(C).setFrameByIndex(6 + this.nowIndex), i.getChildByName("img").y = 8, this.nowIndex = n;
            var o = this.topNode.children[this.nowIndex];
            o.getComponent(C).setFrameByIndex(1), o.getChildByName("img").getComponent(C).setFrameByIndex(this.nowIndex), o.getChildByName("img").y = 12, this.showUI()
          }
        }, a.showUI = function() {
          var e = this,
            t = y.getInstance().URL_p,
            n = t;
          0 != this.nowIndex && (n = t.filter((function(t) {
            return t.type == e.nowIndex
          }))), this.content.removeAllChildren();
          for (var i = function(t) {
              var i = h(e.item);
              i.active = !0, i.parent = e.content, i.getComponent(u).opacity = 255, i.getComponent(I).init(n[t]);
              var o = i.getChildByName("img").getComponent(g),
                a = e.imageAsset.find((function(e) {
                  return e.id == n[t].id
                }));
              if (a) {
                if (i && i.isValid) {
                  var s = new f,
                    r = new p;
                  r.image = a.imageAsset, s.texture = r, o.spriteFrame = s, t == n.length - 1 && (e.content.parent.parent.getComponent(m).scrollToTop(), e.onShowImg())
                }
              } else l.loadRemote(b.imgUrl + y.getInstance().fileName + "/p_" + n[t].id + ".png?t=" + Date.now(), (function(a, s) {
                if (!a && i && i.isValid) {
                  var r = new f,
                    c = new p;
                  c.image = s, e.imageAsset && e.imageAsset.push({
                    id: n[t].id,
                    imageAsset: s
                  }), r.texture = c, e.SpriteFrame.push(r), o.spriteFrame = r, t == n.length - 1 && (e.content.parent.parent.getComponent(m).scrollToTop(), e.onShowImg())
                }
              }))
            }, o = 0; o < n.length; o++) i(o)
        }, a.onShowImg = function() {
          this.content.children.forEach((function(e) {
            var t = e.parent.parent.getComponent(c).convertToNodeSpaceAR(e.getWorldPosition());
            t.y < -820 || t.y > 820 ? e.getComponent(u).opacity = 0 : e.getComponent(u).opacity = 255
          }))
        }, a.closeView = function() {
          w.btn.play(), v.getInstance().enableView(this.node, !1)
        }, a.onDestroy = function() {
          this.imageAsset.forEach((function(e) {
            e && e.imageAsset && l.releaseAsset(e.imageAsset)
          }))
        }, t
      }(d)).prototype, "topNode", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), k = t(B.prototype, "item", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), D = t(B.prototype, "content", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = B)) || x)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/pindouSceneScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./gameModel.ts", "./NodePoolComponent.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./Tools.ts", "./Utils.ts", "./ViewManager.ts", "./AdManager.ts", "./sdk-manager.ts", "./guideScript.ts", "./pdimgScript.ts", "./pddiScript.ts", "./pdbottomScript.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k, D, P, A, T, z, M, R, F, G;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Node, r = e.Label, c = e._decorator, u = e.v3, l = e.assetManager, d = e.UITransform, h = e.Layout, g = e.Vec3, f = e.v2, p = e.warn, m = e.Sprite, v = e.tween, y = e.sp, w = e.Tween, b = e.Component, C = e.UIOpacity
    }, function(e) {
      I = e.default
    }, function(e) {
      N = e.default
    }, function(e) {
      _ = e.GameAudioDef, S = e.GameEvent, x = e.GameConstant, B = e.GameViewDef
    }, function(e) {
      L = e.default
    }, function(e) {
      k = e.default
    }, function(e) {
      D = e.default
    }, function(e) {
      P = e.default
    }, function(e) {
      A = e.default
    }, function(e) {
      T = e.default
    }, function(e) {
      z = e.SdkManager
    }, function(e) {
      M = e.guideScript
    }, function(e) {
      R = e.pdimgScript
    }, function(e) {
      F = e.pddiScript
    }, function(e) {
      G = e.pdbottomScript
    }],
    execute: function() {
      var U, E, V, O, j, H, W, K, Y, q, X, Z, J, Q, $, ee, te, ne, ie, oe, ae, se, re, ce, ue, le, de, he, ge, fe, pe, me, ve, ye, we, be, Ce, Ie, Ne, _e, Se;
      a._RF.push({}, "1a66dZPxmtEPKclWi2Buth0", "pindouSceneScript", void 0);
      var xe = c,
        Be = xe.ccclass,
        Le = xe.property;
      e("pindouSceneScript", (U = Be("pindouSceneScript"), E = Le({
        type: s,
        tooltip: "gameNode"
      }), V = Le({
        type: s,
        tooltip: "mainNode"
      }), O = Le({
        type: s,
        tooltip: "diNode"
      }), j = Le({
        type: s,
        tooltip: "di1Node"
      }), H = Le({
        type: s,
        tooltip: "diNode"
      }), W = Le({
        type: s,
        tooltip: "imgNode"
      }), K = Le({
        type: s,
        tooltip: "bottomNode"
      }), Y = Le({
        type: s,
        tooltip: "kuang"
      }), q = Le({
        type: r,
        tooltip: "lvLb"
      }), X = Le({
        type: r,
        tooltip: "djs"
      }), Z = Le({
        type: s,
        tooltip: "shanNode"
      }), J = Le({
        type: s,
        tooltip: "shan1Node"
      }), Q = Le({
        type: s,
        tooltip: "lightNode"
      }), $ = Le({
        type: s,
        tooltip: "di"
      }), ee = Le({
        type: s,
        tooltip: "img"
      }), te = Le({
        type: s,
        tooltip: "guideNode"
      }), ne = Le({
        type: s,
        tooltip: "offTouch"
      }), ie = Le({
        type: s,
        tooltip: "niezi"
      }), oe = Le({
        type: s,
        tooltip: "yundou"
      }), U((re = t((se = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "gameNode", re, o(t)), i(t, "mainNode", ce, o(t)), i(t, "diNode", ue, o(t)), i(t, "di1Node", le, o(t)), i(t, "kuangNode", de, o(t)), i(t, "imgNode", he, o(t)), i(t, "bottomNode", ge, o(t)), i(t, "kuang", fe, o(t)), i(t, "lvLb", pe, o(t)), i(t, "djs", me, o(t)), i(t, "shanNode", ve, o(t)), i(t, "shan1Node", ye, o(t)), i(t, "lightNode", we, o(t)), i(t, "di", be, o(t)), i(t, "img", Ce, o(t)), i(t, "guideNode", Ie, o(t)), i(t, "offTouch", Ne, o(t)), i(t, "niezi", _e, o(t)), i(t, "yundou", Se, o(t)), t.nodepool = null, t._data = null, t.RectWidth = 120, t.imgWidth = 110, t.timeNum = null, t.minScale = 0, t.startTime = !1, t.HeightNum = 40, t.levelData = [], t.canTouchPd = !0, t.canTouch = !0, t.haveColorArr = [], t.imageAsset = null, t.maxWidth = 0, t.nowIndex = null, t.touchNum = 0, t.startPos1 = null, t.startPos2 = null, t.pointsDis = 0, t.noMove = !1, t.fuhuoNum = 1, t.stopJs = !1, t.stopTime = 0, t.js = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          I.getInstance().gameTime = 0, _.bgm1.play(), this.nodepool = this.node.getComponent(N), L.getInstance().on(S.showSG, this.showlight, this), L.getInstance().on(S.colorShowlight, this.showColorLight, this), L.getInstance().on(S.gameFuhuo, this.fuHuo, this), L.getInstance().on(S.touchBottomDou, this.showDouzi, this), L.getInstance().on(S.checkDouzi, this.checkDouzi, this), this.mainNode.on(s.EventType.TOUCH_START, this.touchStart, this), this.mainNode.on(s.EventType.TOUCH_MOVE, this.touchMove, this), this.mainNode.on(s.EventType.TOUCH_CANCEL, this.touchEnd, this), this.mainNode.on(s.EventType.TOUCH_END, this.touchEnd, this), this.node.on(s.EventType.MOUSE_WHEEL, this.mouse, this), I.getInstance().imgName = I.getInstance().imgName2
        }, a.mouse = function(e) {
          var t = e.getScrollY();
          if (t > 0) {
            if (this.mainNode.scale.x >= 1) return void this.mainNode.setScale(1, 1, 1);
            this.mainNode.setScale(this.mainNode.scale.x + .05, this.mainNode.scale.y + .05, 1)
          } else if (t < 0) {
            if (this.mainNode.scale.x <= this.minScale) return void this.mainNode.setScale(this.minScale, this.minScale, 1);
            this.mainNode.setScale(this.mainNode.scale.x - .05, this.mainNode.scale.y - .05, 1)
          }
          k.getInstance().isSzFirst = !1, this.guideNode.active = !1;
          var n = u(0, 56, 0).subtract(this.mainNode.getPosition()),
            i = n.x / (this.mainNode.scale.x / this.minScale),
            o = n.y / (this.mainNode.scale.y / this.minScale);
          this.mainNode.x += i, this.mainNode.y += o, this.mainNode.scale.x <= this.minScale ? this.mainNode.scale = u(this.minScale, this.minScale, 1) : this.mainNode.scale.x >= 1 ? this.mainNode.scale = u(1, 1, 1) : (this.niezi.scale = u(4 * this.mainNode.scale.x, 4 * this.mainNode.scale.x, 1), this.restrictPic())
        }, a.start = function() {
          var e = this;
          x.gameEnd = !1, this._data = I.getInstance().getPinDouById(k.getInstance().pindouLv), l.loadRemote(x.imgUrl + I.getInstance().fileName + "/p_" + this._data.id + ".png?t=" + Date.now(), (function(t, n) {
            t || e.node && e.node.isValid && (e.imageAsset = n)
          })), this.levelData = this._data.levelData, console.log(this._data, "222222222"), this.levelData.length;
          for (var t = 0, n = this.levelData, i = 0; i < n.length; i++) n[i].split(",").length > t && (t = n[i].split(",").length);
          var o = 650 / (120 * t);
          o > .6 && (o = .6), this.minScale = Number(o.toFixed(2)), this.mainNode.setScale(this.minScale, this.minScale, 1), this.timeNum = this._data.time, this.lvLb.string = k.getInstance().pindouLv + "", this.showGroup(), this.showDjs(), z.instance.reportCustomEvent("enter_level", {
            version_id: x.version,
            level_id: k.getInstance().gameLv,
            game_mode: I.getInstance().SceneName,
            level_version: x.versionName
          })
        }, a.showDjs = function() {
          null != this.djs ? this.djs.string = P.formatSeconds(this.timeNum) : this.djs.node.parent.active = !1
        }, a.showGroup = function() {
          var e = this;
          I.getInstance().diColorArr = [], I.getInstance().diNodeArr = [], I.getInstance().imgColorArr = [], I.getInstance().gameColorArr = [], I.getInstance().gameColorNodeArr = [], I.getInstance().gameJinDu = 0, I.getInstance().gameAllNum = 0, this.diNode.getComponent(d).width = 120 * this.levelData[0].split(",").length, this.di1Node.getComponent(d).width = 120 * this.levelData[0].split(",").length, this.imgNode.getComponent(d).width = 120 * this.levelData[0].split(",").length;
          for (var t = 0; t < this.levelData.length; t++) {
            var n = this.levelData[t].split(",");
            I.getInstance().diColorArr[t] || (I.getInstance().diColorArr[t] = [], I.getInstance().diNodeArr[t] = []);
            for (var i = 0; i < n.length; i++) {
              var o = this.nodepool.get("di");
              o.active = !0, o.parent = this.diNode, o.getComponent(F).init(Number(n[i]), t, i), "" == n[i] && (n[i] = "0"), n.length > this.maxWidth && (this.maxWidth = n.length), Number(n[i]) && (I.getInstance().gameColorArr[Number(n[i])] ? (I.getInstance().gameColorArr[Number(n[i])] += 1, I.getInstance().gameColorNodeArr[Number(n[i])].push(o)) : (I.getInstance().gameColorArr[Number(n[i])] = 1, I.getInstance().gameColorNodeArr[Number(n[i])] = [o]), this.haveColorArr.indexOf(Number(n[i])) < 0 && this.haveColorArr.push(Number(n[i]))), o.name = t + "_" + i, I.getInstance().diColorArr[t].push(Number(n[i])), Number(n[i]) && I.getInstance().diNodeArr[t].push(o)
            }
          }
          I.getInstance().exportEmptyBoundaryPoints(I.getInstance().diColorArr);
          for (var a = 0; a < this.levelData.length; a++) {
            I.getInstance().imgColorArr[a] || (I.getInstance().imgColorArr[a] = []);
            for (var s = this.levelData[a].split(","), r = 0; r < s.length; r++) {
              var c = this.nodepool.get("img");
              c.active = !0, c.parent = this.imgNode, "" == s[r] && (s[r] = "0"), c.getComponent(R).init(Number(s[r]), a, r), I.getInstance().imgColorArr[a].push(Number(s[r])), Number(s[r]) && (I.getInstance().gameAllNum += 1), c.name = a + "_" + r
            }
          }
          this.haveColorArr.sort((function(e, t) {
            return t - e
          })), this.scheduleOnce((function() {
            e.bottomNode.getComponent(G).init(e.haveColorArr), e.showDouzi(e.haveColorArr[0]), e.imgNode.getComponent(h).enabled = !1, e.diNode.getComponent(h).enabled = !1, e.di1Node.getComponent(h).enabled = !1, e.mainNode.getComponent(d).width = 2 * e.diNode.getComponent(d).width, e.mainNode.getComponent(d).height = 2 * e.diNode.getComponent(d).height, e.mainNode.getChildByName("fandouqy").getComponent(d).width = e.diNode.getComponent(d).width, e.mainNode.getChildByName("fandouqy").getComponent(d).height = e.diNode.getComponent(d).height, k.getInstance().isFirst && (e.guideNode.active = !0, 0 == e.guideNode.getComponent(M).getStep() && (e.guideNode.getComponent(M).setStep(1), e.guideNode.getComponent(M).showStep(e.diNode.getChildByName("1_2").getWorldPosition(), 120 * e.mainNode.scale.x, 3))), k.getInstance().isSzFirst && k.getInstance().gameLv > 1 && e.maxWidth >= 20 && (e.guideNode.active = !0, e.guideNode.getComponent(M).showSzStep())
          }))
        }, a.showNowDi = function() {
          var e = this;
          this.diNode.children.forEach((function(t) {
            t.getComponent(F)._index && t.getComponent(F).isKong && (t.getComponent(F)._index == e.nowIndex ? t.getComponent(F).showTip() : t.getComponent(F).hideTip())
          }))
        }, a.touchStart = function(e) {
          if (!this.noMove) {
            var t = e.getTouches();
            if (this.touchNum += t.length, this.touchNum = Math.min(2, this.touchNum), 1 == this.touchNum);
            else if (this.touchNum >= 2 && t.length >= 2) {
              var n = u(t[0].getLocation().x, t[0].getLocation().y, 0),
                i = u(t[1].getLocation().x, t[1].getLocation().y, 0);
              this.startPos1 = this.mainNode.getComponent(d).convertToNodeSpaceAR(n), this.startPos2 = this.mainNode.getComponent(d).convertToNodeSpaceAR(i), this.pointsDis = this.startPos1.subtract(this.startPos2).length()
            }
          }
        }, a.touchMove = function(e) {
          if (!this.noMove) {
            var t = e.getTouches();
            if (1 == this.touchNum) {
              var n = new g(e.getDelta().x, e.getDelta().y, 0);
              this.mainNode.setPosition(this.mainNode.position.add(n)), console.log("滑动"), this.restrictPic()
            } else if (this.touchNum >= 2 && t.length >= 2) {
              k.getInstance().isSzFirst = !1, this.guideNode.active = !1;
              var i, o = t[0].getDelta(),
                a = t[1].getDelta(),
                s = o.subtract(f(a.x, a.y)),
                r = u(t[0].getLocation().x, t[0].getLocation().y, 0),
                c = u(t[1].getLocation().x, t[1].getLocation().y, 0),
                l = this.mainNode.getComponent(d).convertToNodeSpaceAR(r),
                h = this.mainNode.getComponent(d).convertToNodeSpaceAR(c),
                p = l.subtract(h);
              i = Math.abs(p.x) > Math.abs(p.y) ? (p.x + s.x) / p.x * this.mainNode.scale.x : (p.y + s.y) / p.y * this.mainNode.scale.y;
              var m = h.add(u(p.x / 2, p.y / 2, 0));
              this.smoothOperate(this.mainNode, m, i)
            }
          }
        }, a.touchEnd = function(e) {
          if (!this.noMove) {
            var t = e.getTouches();
            this.touchNum -= t.length, this.touchNum = Math.max(0, this.touchNum), console.log(t.length, "校验"), 1 == t.length && (this.touchNum = 0)
          }
        }, a.smoothOperate = function(e, t, n) {
          if (n <= this.minScale) this.mainNode.scale = u(this.minScale, this.minScale, 1);
          else if (n >= 1) this.mainNode.scale = u(1, 1, 1);
          else {
            e.scale.x;
            var i = u(0, 56, 0).subtract(this.mainNode.getPosition()),
              o = i.x / (this.mainNode.scale.x / this.minScale),
              a = i.y / (this.mainNode.scale.y / this.minScale);
            this.mainNode.x += o, this.mainNode.y += a, e.scale = u(n, n, 1), this.niezi.scale = u(4 * n, 4 * n, 1), this.restrictPic()
          }
        }, a.restrictPic = function() {
          var e = this.diNode.getComponent(d),
            t = this.node.getComponent(d);
          if (e && t) {
            var n = Math.abs(this.mainNode.scale.x),
              i = Math.abs(this.mainNode.scale.y),
              o = e.width * n,
              a = e.height * i,
              s = this.mainNode.getComponent(d).anchorX,
              r = this.mainNode.getComponent(d).anchorY,
              c = 0 - o * (1 - s),
              u = 0 - -o * s,
              l = 56 - -a * r,
              h = 56 - a * (1 - r);
            this.mainNode.x = Math.max(c, Math.min(this.mainNode.x, u)), this.mainNode.y = Math.max(h, Math.min(this.mainNode.y, l))
          } else p("UITransform组件获取失败，限制移动逻辑跳过")
        }, a.showDouzi = function(e) {
          this.nowIndex && (this.bottomNode.getComponent(G).getNodeByIndex(this.nowIndex).scale = new g(1, 1, 1)), this.nowIndex = e, this.bottomNode.getComponent(G).getNodeByIndex(this.nowIndex).scale = new g(1.1, 1.1, 1), this.niezi.getChildByName("img").getComponent(m).spriteFrame = this.niezi.getChildByName("img").getComponent(m).spriteAtlas.getSpriteFrame(I.getInstance().imgName[e] + "2"), this.showNowDi()
        }, a.checkDouzi = function() {
          for (var e = this.niezi.getChildByName("img"), t = f(e.getWorldPosition().x, e.getWorldPosition().y), n = 0; n < this.diNode.children.length; n++) {
            var i = this.diNode.children[n];
            if (i.getComponent(F).isKong && i.getComponent(F)._index == this.nowIndex) {
              var o = i.getComponent(F);
              if (i.getComponent(d).getBoundingBoxToWorld().contains(t)) return _.home2.play(), I.getInstance().imgColorArr[o._x][o._y] = -2, this.imgNode.getChildByName(o._x + "_" + o._y).getComponent(R).setIsok(), i.getComponent(F).setIsok(), I.getInstance().gameJinDu += 1, this.checkIsWin(), void(this.startTime || (this.startTime = !0))
            }
          }
        }, a.checkIsWin = function() {
          var e = this;
          I.getInstance().gameJinDu == I.getInstance().gameAllNum && !x.gameEnd && (console.log("完成了"), x.gameEnd = !0, this.offTouch.active = !0, v(this.mainNode).to(.6, {
            scale: u(this.minScale, this.minScale, 1),
            x: 0,
            y: 56
          }).call((function() {
            e.showYundou()
          })).start())
        }, a.showlight = function(e) {
          var t = this.nodepool.get("FX_SaoGuang", this.lightNode);
          t.getComponent(y.Skeleton).setSkin("02"), t.active = !0, t.setPosition(e.getPosition()), D.playSpine(t, "FX_WanCheng", !1), D.spineCallback(t, (function() {
            t.removeFromParent()
          }))
        }, a.showColorLight = function(e) {
          var t = this;
          _.fish.play(), T.instance.vibrate(), this.findNextIndex(), this.scheduleOnce((function() {
            t.bottomNode.getComponent(G).setNodeByIndexok(e), I.getInstance().gameColorNodeArr[e].forEach((function(e, n) {
              e && t.scheduleOnce((function() {
                var n = t.nodepool.get("FX_SaoGuang", t.lightNode);
                n.getComponent(y.Skeleton).setSkin("02"), n.active = !0, n.setPosition(e.getPosition()), D.playSpine(n, "FX_WanCheng", !1), D.spineCallback(n, (function() {
                  n.removeFromParent()
                }))
              }), .01 * n)
            }))
          }), .5)
        }, a.findNextIndex = function() {
          var e = I.getInstance().gameColorArr.findIndex((function(e, t) {
            return e > 0
          }));
          e >= 0 && (console.log(e), this.showDouzi(e))
        }, a.showYundou = function() {
          var e = this,
            t = I.getInstance().diColorArr,
            n = 0;
          this.yundou.active = !0;
          for (var i = function(i) {
              Math.floor(i / 3) > n && (n = Math.floor(i / 3)), Math.floor(i / 3) <= n && (n % 2 == 1 ? e.scheduleOnce((function() {
                for (var n = -1, o = function(o) {
                    n += 1;
                    var a = e.diNode.getChildByName(i + "_" + o);
                    e.scheduleOnce((function() {
                      e.yundou.angle = 180, e.yundou.setWorldPosition(a.getWorldPosition()), a.getComponent(F).showYundou(), i == t.length - 1 && 0 == o && (e.yundou.active = !1, e.scheduleOnce((function() {
                        _.win.play(), B.winPop.data = {
                          data: e.imageAsset
                        }, A.getInstance().show(B.winPop)
                      }), .5))
                    }), .02 * n)
                  }, a = t[i].length - 1; a >= 0; a--) o(a)
              }), n * t[i].length * .02) : e.scheduleOnce((function() {
                for (var n = function(n) {
                    var o = e.diNode.getChildByName(i + "_" + n);
                    e.scheduleOnce((function() {
                      e.yundou.angle = 0, e.yundou.setWorldPosition(o.getWorldPosition()), o.getComponent(F).showYundou(), i == t.length - 1 && n == t[i].length - 1 && (e.yundou.active = !1, e.scheduleOnce((function() {
                        _.win.play(), B.winPop.data = {
                          data: e.imageAsset
                        }, A.getInstance().show(B.winPop)
                      }), .5))
                    }), .02 * n)
                  }, o = 0; o < t[i].length; o++) n(o)
              }), n * t[i].length * .02))
            }, o = 0; o < t.length; o++) i(o)
        }, a.showAllLight = function() {
          var e = this;
          _.fish.play(), T.instance.vibrate();
          for (var t = I.getInstance().diColorArr, n = t.length, i = t[0].length, o = n + i - 2, a = function(t) {
              for (var a = [], s = 0; s <= t; s++) {
                var r = t - s;
                s >= 0 && s < n && r >= 0 && r < i && e.diNode.getChildByName(s + "_" + r) && 255 == e.diNode.getChildByName(s + "_" + r).getComponent(C).opacity && a.push(e.diNode.getChildByName(s + "_" + r))
              }
              e.scheduleOnce((function() {
                a.forEach((function(t, n) {
                  var i = e.nodepool.get("FX_SaoGuang", e.lightNode);
                  i.getComponent(y.Skeleton).setSkin("02"), i.active = !0, i.setPosition(t.getPosition()), D.playSpine(i, "FX_WanCheng", !1), D.spineCallback(i, (function() {
                    i.removeFromParent()
                  }))
                })), t == o && e.scheduleOnce((function() {
                  _.win.play(), B.winPop.data = {
                    data: e.imageAsset
                  }, A.getInstance().show(B.winPop)
                }), .8)
              }), .02 * t)
            }, s = 0; s <= o; s++) a(s)
        }, a.settingHomePop = function() {
          _.btn.play(), A.getInstance().show(B.settingPop)
        }, a.fuHuo = function() {
          this.timeNum = I.getInstance().gameconfig[0].adtime, x.gameEnd = !1
        }, a.update = function(e) {
          I.getInstance().gameTime += e, x.gameStop || x.gameEnd || I.getInstance().wuxianTime || !this.startTime || (this.js += e, this.js >= 1 && (null != this.timeNum && (this.stopJs || (this.timeNum -= 1, 30 == this.timeNum ? v(this.gameNode.getChildByName("timeNode")).to(.3, {
            scale: u(1.2, 1.2, 1)
          }).to(.3, {
            scale: u(1, 1, 1)
          }).union().repeatForever().start() : this.timeNum > 30 && (w.stopAllByTarget(this.gameNode.getChildByName("timeNode")), this.gameNode.getChildByName("timeNode").scale = u(1, 1, 1)), this.timeNum <= 0 && (w.stopAllByTarget(this.gameNode.getChildByName("timeNode")), this.gameNode.getChildByName("timeNode").scale = u(1, 1, 1), this.timeNum = 0, x.gameEnd = !0, _.revive.play(), A.getInstance().show(B.fuhuoPop)), this.showDjs())), this.js = 0))
        }, a.onDestroy = function() {
          this.imageAsset && l.releaseAsset(this.imageAsset)
        }, t
      }(b)).prototype, "gameNode", [E], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ce = t(se.prototype, "mainNode", [V], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ue = t(se.prototype, "diNode", [O], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), le = t(se.prototype, "di1Node", [j], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), de = t(se.prototype, "kuangNode", [H], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), he = t(se.prototype, "imgNode", [W], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ge = t(se.prototype, "bottomNode", [K], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), fe = t(se.prototype, "kuang", [Y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), pe = t(se.prototype, "lvLb", [q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), me = t(se.prototype, "djs", [X], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ve = t(se.prototype, "shanNode", [Z], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ye = t(se.prototype, "shan1Node", [J], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), we = t(se.prototype, "lightNode", [Q], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), be = t(se.prototype, "di", [$], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ce = t(se.prototype, "img", [ee], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ie = t(se.prototype, "guideNode", [te], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ne = t(se.prototype, "offTouch", [ne], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _e = t(se.prototype, "niezi", [ie], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Se = t(se.prototype, "yundou", [oe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ae = se)) || ae)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/PlatformManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, o;
  return {
    setters: [function(e) {
      t = e.createClass, n = e.asyncToGenerator
    }, function(e) {
      o = e.cclegacy
    }],
    execute: function() {
      o._RF.push({}, "7dce3jCUUdInqwcO1Xc7LF4", "PlatformManager", void 0), e("default", function() {
        function e() {
          this._ge = null, this.isAD = !0, this._shareYesCall = null, this._shareNoCall = null, this._isShare = !1, this._shareTime = -1
        }
        var o = e.prototype;
        return o.InitGE = function() {
          var e = n(i().mark((function e(t, n, o) {
            var a, s, r;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  a = {
                    accessToken: n,
                    clientId: this.openId,
                    name: "ge",
                    debugMode: "none"
                  }, s = 1, "string" == typeof o && (s = Number(o.replace(/[^0-9]/gi, ""))), console.warn("geVersion: " + s), (r = new GravityAnalyticsAPI(a)).setupAndStart(), r.initialize({
                    name: t,
                    version: s,
                    openid: this.openId,
                    enable_sync_attribution: !1
                  }).then((function(e) {
                    console.log("initialize success ", e)
                  })).catch((function(e) {
                    console.log("initialize failed, error is ", e)
                  })), this._ge = r;
                case 4:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t, n, i) {
            return e.apply(this, arguments)
          }
        }(), o.setSuperProperties = function(e) {
          this._ge && this._ge.setSuperProperties(e)
        }, o.event = function(e, t) {
          void 0 === t && (t = {}), console.warn("event ", e, t), this._ge && this._ge.track(e, t)
        }, o.userSet = function(e) {
          console.warn("userSet ", e), this._ge && this._ge.userSet(e)
        }, o.InitSdk = function() {
          var e = n(i().mark((function e(t, n) {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (e.t0 = this._sdk.InitSdk, !e.t0) {
                    e.next = 4;
                    break
                  }
                  return e.next = 4, this._sdk.InitSdk(t, n);
                case 4:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t, n) {
            return e.apply(this, arguments)
          }
        }(), o.GetConfigById = function(e) {
          return this._sdk.GetConfigById ? this._sdk.GetConfigById(e) : ""
        }, o.GetAdById = function() {
          var e = n(i().mark((function e(t) {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (!this._sdk.GetAdById) {
                    e.next = 6;
                    break
                  }
                  return e.next = 3, this._sdk.GetAdById(t);
                case 3:
                  e.t0 = e.sent, e.next = 7;
                  break;
                case 6:
                  e.t0 = "";
                case 7:
                  return e.abrupt("return", e.t0);
                case 8:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }(), o.GetGameArchive = function() {
          var e = n(i().mark((function e() {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return e.next = 2, this._sdk.QueryGameArchive();
                case 2:
                  return e.abrupt("return", e.sent);
                case 3:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(), o.SetGameArchive = function() {
          var e = n(i().mark((function e(t) {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return e.next = 2, this._sdk.UpdateGameArchive(t);
                case 2:
                  return e.abrupt("return", e.sent);
                case 3:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }(), o.GetStorage = function() {
          var e = n(i().mark((function e(t) {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (e.t0 = this._sdk.GetStorage, !e.t0) {
                    e.next = 4;
                    break
                  }
                  return e.next = 4, this._sdk.GetStorage(t);
                case 4:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }(), o.SetStorage = function() {
          var e = n(i().mark((function e(t, n) {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  this._sdk.SetStorage && this._sdk.SetStorage(t, n);
                case 1:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t, n) {
            return e.apply(this, arguments)
          }
        }(), o.SetWorldRank = function(e, t, n) {
          if (this._sdk.SetRank) try {
            this._sdk.SetRank(e, t, n)
          } catch (e) {
            console.log(e)
          }
        }, o.GetWorldRankList = function() {
          var e = n(i().mark((function e(t, n, o, a, s, r, c, u) {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (!this._sdk.GetWorldRankListNew) {
                    e.next = 10;
                    break
                  }
                  return e.prev = 1, e.next = 4, this._sdk.GetWorldRankListNew(t, n, o, a, s, r, c, u);
                case 4:
                  return e.abrupt("return", e.sent);
                case 7:
                  return e.prev = 7, e.t0 = e.catch(1), e.abrupt("return", (console.log(e.t0), []));
                case 10:
                  return e.abrupt("return", []);
                case 11:
                case "end":
                  return e.stop()
              }
            }), e, this, [
              [1, 7]
            ])
          })));
          return function(t, n, i, o, a, s, r, c) {
            return e.apply(this, arguments)
          }
        }(), t(e, [{
          key: "_sdk",
          get: function() {
            return window.wxsdk ? wxsdk : window.ttsdk ? ttsdk : {}
          }
        }, {
          key: "sdk",
          get: function() {
            return this._sdk
          }
        }, {
          key: "openId",
          get: function() {
            return this.GetConfigById("OpenID")
          }
        }], [{
          key: "Instance",
          get: function() {
            return null == this._instance && (this._instance = new e), this._instance
          }
        }]), e
      }())._instance = void 0, o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Random.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.createClass
    }, function(e) {
      n = e.cclegacy, i = e.v2
    }],
    execute: function() {
      n._RF.push({}, "a9aaaeLHfpN1bYgAi6t6e/Y", "Random", void 0), e("default", function() {
        function e(e) {
          this.seed = void 0, this.seed = e || Date.now()
        }
        e.range = function(t, n) {
          return e.defaultRandom.range(t, n)
        }, e.floatRange = function(t, n) {
          return e.defaultRandom.floatRange(t, n)
        };
        var n = e.prototype;
        return n.floatRange = function(e, t) {
          return t = t || 0, e = e || 0, t = Math.max(t, e), e = Math.min(t, e), this.seed = (9301 * this.seed + 49297) % 233280, e + this.seed / 233280 * (t - e)
        }, n.range = function(e, t) {
          return Math.round(this.floatRange(e, t))
        }, t(e, [{
          key: "insideUnitCircle",
          get: function() {
            var e = this.floatRange(0, 360),
              t = this.floatRange(0, 1);
            return i(t * Math.sin(e * Math.PI / 180), t * Math.cos(e * Math.PI / 180))
          }
        }, {
          key: "onUnitCircle",
          get: function() {
            var e = this.floatRange(0, 360);
            return i(Math.sin(e * Math.PI / 180), Math.cos(e * Math.PI / 180))
          }
        }, {
          key: "value",
          get: function() {
            return this.floatRange(0, 1)
          }
        }], [{
          key: "defaultRandom",
          get: function() {
            return e._defaultRandom || (e._defaultRandom = new e), e._defaultRandom
          }
        }, {
          key: "insideUnitCircle",
          get: function() {
            return e.defaultRandom.insideUnitCircle
          }
        }, {
          key: "onUnitCircle",
          get: function() {
            return e.defaultRandom.onUnitCircle
          }
        }, {
          key: "value",
          get: function() {
            return e.defaultRandom.value
          }
        }]), e
      }())._defaultRandom = void 0, n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RankDB.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "a2a1dmCgGhI+a348Ak7JllG", "RankDB", void 0), e("default", function() {
        function e() {
          this.env = window.tt, this._isLogin = !1
        }
        var t = e.prototype;
        return t.init = function() {
          var e = this;
          this._isLogin || this.env.login({
            force: !0,
            success: function(t) {
              e.env.getUserInfo({
                withCredentials: !1,
                success: function(t) {
                  var n = Object.assign({}, t.userInfo);
                  e.env.getOpenDataContext().postMessage({
                    event: "login",
                    params: n
                  }), e._isLogin = !0
                },
                fail: function(e) {
                  console.error("login error ", e)
                }
              })
            },
            fail: function(e) {
              console.error(e)
            }
          })
        }, t.commit = function(e, t, n, i) {
          void 0 === n && (n = {}), void 0 === i && (i = "userGroup"), this._isLogin && (this.env.setUserGroup({
            groupId: i
          }), this.env.getOpenDataContext().postMessage({
            score: t,
            id: e,
            event: "commit",
            params: n
          }))
        }, t.emit = function(e, t) {
          this.env.getOpenDataContext().postMessage({
            event: e,
            params: t
          })
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/rankPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./Tools.ts", "./UserData.ts", "./gameModel.ts", "./SpriteFrame.ts", "./UmSdk.ts"], (function(e) {
  var t, n, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, o = e.initializerDefineProperty, a = e.assertThisInitialized, s = e.asyncToGenerator
    }, function(e) {
      r = e.cclegacy, c = e._decorator, u = e.Node, l = e.Label, d = e.instantiate, h = e.color, g = e.Component
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.GameEvent, m = e.GameAudioDef
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.UmSdk, N = e.TimeCycle
    }],
    execute: function() {
      var _, S, x, B, L, k, D, P, A, T, z, M, R, F;
      r._RF.push({}, "8a3dfjlcn5GKK9EfQkcS9dy", "rankPop", void 0);
      var G = c.ccclass,
        U = c.property;
      e("default", (_ = U({
        type: u,
        tooltip: ""
      }), S = U({
        type: u,
        tooltip: ""
      }), x = U({
        type: u,
        tooltip: ""
      }), B = U({
        type: u,
        tooltip: ""
      }), L = U({
        type: u,
        tooltip: ""
      }), k = U({
        type: u,
        tooltip: ""
      }), G((A = t((P = function(e) {
        function t() {
          for (var t, n = arguments.length, i = new Array(n), s = 0; s < n; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, o(t, "content", A, a(t)), o(t, "item", T, a(t)), o(t, "rankNode", z, a(t)), o(t, "allRankBtn", M, a(t)), o(t, "dayRankBtn", R, a(t)), o(t, "myitem", F, a(t)), t.myData = null, t.myRank = null, t.colorArr = ["#ab714f", "#68929f", "#a87056"], t
        }
        n(t, e);
        var r = t.prototype;
        return r.onLoad = function() {
          v.getInstance().on(p.tzRank, this.showItem, this), b.getInstance().checkIsOpenUser() || (I.instance.setRank(3, w.getInstance().rankLv), I.instance.setRank(4, w.getInstance().dayRankLv))
        }, r.start = function() {
          this.showAll()
        }, r.showAll = function() {
          var e = s(i().mark((function e() {
            var t;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return m.btn.play(), this.allRankBtn.getChildByName("xuan_no").active = !1, this.allRankBtn.getChildByName("img").y = 5, this.dayRankBtn.getChildByName("xuan_no").active = !0, this.dayRankBtn.getChildByName("img").y = 12, e.next = 3, I.instance.getRank(3, 50, w.getInstance().rankLv, N.ALL);
                case 3:
                  t = e.sent, console.log("总----\x3e", t), this.showItem(t);
                case 5:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(), r.showDay = function() {
          var e = s(i().mark((function e() {
            var t;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return m.btn.play(), this.allRankBtn.getChildByName("xuan_no").active = !0, this.allRankBtn.getChildByName("img").y = 12, this.dayRankBtn.getChildByName("xuan_no").active = !1, this.dayRankBtn.getChildByName("img").y = 5, e.next = 3, I.instance.getRank(4, 50, w.getInstance().dayRankLv, N.DAY);
                case 3:
                  t = e.sent, console.log("日----\x3e", t), this.showItem(t);
                case 5:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(), r.showItem = function(e) {
          if (e) {
            this.content.removeAllChildren();
            for (var t = 0; t < 3; t++) {
              var n = this.rankNode.children[t];
              n.getChildByName("Label").getComponent(l).string = "", n.getChildByName("yuan").getChildByName("img").active = !1
            }
            for (var i = e.list, o = 0; o < i.length; o++) {
              var a = i[o];
              if (o + 1 <= 3) {
                var s = this.rankNode.children[o];
                s.getChildByName("Label").getComponent(l).string = a.name, s.getChildByName("yuan").getChildByName("img").active = !0, y.createImage(s.getChildByName("yuan").getChildByName("img"), a.profile)
              }
              var r = d(this.item);
              r.active = !0, r.parent = this.content, o + 1 <= 3 ? (r.getChildByName("img").getComponent(C).setFrameByIndex(o), r.getChildByName("ranklb").active = !1, r.getChildByName("scoreLb").getComponent(l).outlineColor = h().fromHEX(this.colorArr[o]), r.getChildByName("nameLb").getComponent(l).color = h().fromHEX(this.colorArr[o])) : r.getChildByName("ranklb").active = !0, r.getChildByName("ranklb").getComponent(l).string = o + 1 + "", y.createImage(r.getChildByName("mask").getChildByName("headimg"), a.profile), r.getChildByName("nameLb").getComponent(l).string = a.name, r.getChildByName("scoreLb").getComponent(l).string = a.score + "关", i[o].uid == w.getInstance().openId && (this.myData = a, this.myRank = o + 1)
            }
            var c = this.myitem;
            if (c.active = !0, this.myData = e.mine, this.myData) {
              var u = this.myData; - 1 == this.myData.rank ? (c.getChildByName("ranklb").getComponent(l).string = "", c.getChildByName("noRank").active = !0) : (c.getChildByName("noRank").active = !1, c.getChildByName("ranklb").getComponent(l).string = this.myData.rank + ""), y.createImage(c.getChildByName("mask").getChildByName("headimg"), u.profile), c.getChildByName("nameLb").getComponent(l).string = u.name, c.getChildByName("scoreLb").getComponent(l).string = this.myData.score + "关"
            } else c.getChildByName("ranklb").active = !1, c.getChildByName("noRank").active = !0
          }
        }, r.closeView = function() {
          m.btn.play(), v.getInstance().emit(p.colseRank), f.getInstance().enableView(this.node, !1)
        }, t
      }(g)).prototype, "content", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), T = t(P.prototype, "item", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), z = t(P.prototype, "rankNode", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), M = t(P.prototype, "allRankBtn", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), R = t(P.prototype, "dayRankBtn", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), F = t(P.prototype, "myitem", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), D = P)) || D)), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RankWX.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "d7dfdMqkOZGUoFLqS+jsz/S", "RankWX", void 0), e("default", function() {
        function e() {
          this.env = window.wx, this._isLogin = !1
        }
        var t = e.prototype;
        return t.init = function() {
          var e = this;
          this._isLogin || this.env.login({
            force: !0,
            success: function(t) {
              e.env.getUserInfo({
                withCredentials: !1,
                success: function(t) {
                  var n = Object.assign({}, t.userInfo);
                  e.env.getOpenDataContext().postMessage({
                    event: "login",
                    params: n
                  }), e._isLogin = !0
                },
                fail: function(e) {
                  console.error("login error ", e)
                }
              })
            },
            fail: function(e) {
              console.error(e)
            }
          })
        }, t.commit = function(e, t, n, i) {
          void 0 === n && (n = {}), void 0 === i && (i = "userGroup"), this._isLogin && (this.env.setUserGroup({
            groupId: i
          }), this.env.getOpenDataContext().postMessage({
            score: t,
            id: e,
            event: "commit",
            params: n
          }))
        }, t.emit = function(e, t) {
          this.env.getOpenDataContext().postMessage({
            event: e,
            params: t
          })
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/reduceHpPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Label, c = e.Component
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default, d = e.itemtype
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameAudioDef, f = e.GameEvent, p = e.GameViewDef
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }],
    execute: function() {
      var w, b, C, I;
      a._RF.push({}, "a4dc5MUhCRNtbehUommG16H", "reduceHpPop", void 0);
      var N = s.ccclass,
        _ = s.property;
      e("default", (w = _({
        type: r,
        tooltip: "coinLabel"
      }), N((I = t((C = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "coinLabel", I, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          this.coinLabel.string = l.getInstance().getItem(d.fuhuoTili).exchange[1] + ""
        }, a.start = function() {
          h.instance.vibrate()
        }, a.noTili = function() {
          g.btn.play();
          var e = l.getInstance().getItem(d.fuhuoTili).exchange[1];
          v.getInstance().coin > e ? (v.getInstance().coin -= e, u.getInstance().enableView(this.node, !1), m.getInstance().emit(f.gameLose), u.getInstance().show(p.losePop)) : y.instance.showTip("金币不足")
        }, a.colsePop = function() {
          g.btn.play(), l.getInstance().isWuxianTili() || 1 == v.getInstance().gameLv || v.getInstance().setGszVit(-1), u.getInstance().enableView(this.node, !1), m.getInstance().emit(f.gameLose), u.getInstance().show(p.losePop)
        }, a.closeView = function() {
          g.btn.play(), u.getInstance().enableView(this.node, !1)
        }, t
      }(c)).prototype, "coinLabel", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), b = C)) || b)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/reduceTiliPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./Tools.ts", "./GameConstant.ts", "./UserData.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Component
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.GameViewDef, c = e.GameAudioDef, u = e.GameSceneName
    }, function(e) {
      l = e.default
    }],
    execute: function() {
      var d;
      n._RF.push({}, "c727dQ3GGhD6JRGlbYaySao", "reduceTiliPop", void 0);
      var h = i.ccclass;
      i.property, e("default", h(d = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).type = null, t
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {
          r.reduceTiliPop.data.type && (this.type = r.reduceTiliPop.data.type)
        }, i.start = function() {
          this.type
        }, i.sureLose = function() {
          c.btn.play(), l.getInstance().getGszVit().vit > 0 && l.getInstance().setGszVit(-1), 1 == this.type ? s.startGame(u.Lobby) : s.startGame(u.gameScene)
        }, i.closeView = function() {
          c.btn.play(), a.getInstance().enableView(this.node, !1)
        }, n
      }(o)) || d), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ResManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Tools.ts", "./SceneManager.ts", "./Singleton.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.SpriteFrame, o = e.log, a = e.v3, s = e.sys, r = e.assetManager, c = e.Prefab, u = e.resources, l = e.instantiate
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.default
    }],
    execute: function() {
      n._RF.push({}, "6bc17BBu8VI75k4KwU+ltCq", "ResManager", void 0), e("default", function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).frames = {}, t
        }
        t(n, e);
        var g = n.prototype;
        return g.setSpriteFrame = function(e, t, n) {
          this.frames[t] ? e.spriteFrame = this.frames[t] : this.loadRes(t, n, (function(t, n) {
            e.spriteFrame = n
          }), this, i)
        }, g.loadRes = function(e, t, n, i, o) {
          var a = this,
            s = function(t, s) {
              t || "cc.SpriteFrame" == (null == o ? void 0 : o.name) && (s.shift ? s.forEach((function(t) {
                a.frames[e + t.name] = t
              })) : a.frames[e] = s), null == n || n.call(i, t, s)
            };
          t ? this.loadResFromBundle(e, t, s, o) : this.loadResFromResources(e, s, o)
        }, g.loadResFormArray = function(e, t, n, i) {
          var a = this;
          if (0 != e.length) {
            var s = 0,
              r = [];
            e.forEach((function(c) {
              a.loadRes(c, null, (function(i, a) {
                s++, r.push(a), i && o("loadResFormArray err", i), s == e.length && (null == t || t.call(n, r))
              }), a, i)
            }))
          } else null == t || t.call(n)
        }, g.loadPrefabByBundles = function(e, t, n, i, u) {
          var d = this;
          void 0 === n && (n = function(e) {}), void 0 === i && (i = a(0, 0, 0));
          var g = h.getInstance().remoteUrl + "prefabs",
            f = "prefabs";
          u && (g = h.getInstance().remoteUrl + u, f = u);
          var p = s.isBrowser || s.isNative ? f : g,
            m = r.getBundle(p),
            v = e,
            y = function(e, a) {
              e && o("loadBundleprefab err", e);
              var s = l(a);
              s.parent = t, s.setPosition(i), s.active = !0, n(s)
            };
          m ? this.isDir(e) ? m.loadDir(e, c, y) : m.load(e, c, y) : r.loadBundle(p, (function(e, t) {
            e && o("loadBundle err", e), d.isDir(v) ? m.loadDir(v, c, y) : t.load(v, c, y)
          }))
        }, g.preloadBundlesPrefab = function(e, t, n, i) {
          var a = this,
            u = h.getInstance().remoteUrl + "prefabs",
            l = "prefabs";
          t && (u = h.getInstance().remoteUrl + t, l = t);
          var d = s.isBrowser || s.isNative ? l : u,
            g = r.getBundle(d),
            f = e,
            p = function(e, t) {
              e && o("loadBundleprefab err", e), null == n || n.call(i)
            };
          g ? this.isDir(e) ? g.preloadDir(e, c, p) : g.preload(e, c, p) : r.loadBundle(d, (function(e, t) {
            e && o("loadBundle err", e), a.isDir(f) ? g.preloadDir(f, c, p) : t.preload(f, c, p)
          }))
        }, g.preloadBundles = function(e, t, n) {
          if (0 != e.length) {
            var i = 0;
            e.forEach((function(a) {
              r.loadBundle(a, (function(s, r) {
                i++, console.log("loadBundle加载完成", a, i), s && (o("loadBundle err", s), "resources" == a && d.feedBack()), i == e.length && (null == t || t.call(n))
              }))
            }))
          } else null == t || t.call(n)
        }, g.loadResFromResources = function(e, t, n) {
          this.isDir(e) ? u.loadDir(e, n, t) : u.load(e, n, t)
        }, g.loadPerFromResources = function(e, t) {
          this.isDir(e) ? u.preloadDir(e, t) : u.preload(e, t, (function() {
            console.log("加载完成")
          }))
        }, g.loadResFromBundle = function(e, t, n, i) {
          var a = this,
            s = r.getBundle(t);
          s ? this.isDir(e) ? s.loadDir(e, i, n) : s.load(e, i, n) : r.loadBundle(t, (function(t, r) {
            t ? o("loadBundle err", t) : a.isDir(e) ? s.loadDir(e, i, n) : r.load(e, i, n)
          }))
        }, g.isDir = function(e) {
          return "/" == e[e.length - 1]
        }, n
      }(g)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RewardItem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./SpriteFrame.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Sprite, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }],
    execute: function() {
      var d, h, g, f, p, m, v;
      a._RF.push({}, "9e3bdc4R0xA87mjIa1uyJT9", "RewardItem", void 0);
      var y = s.ccclass,
        w = s.property;
      e("RewardItem", (d = y("RewardItem"), h = w(r), g = w(c), d((m = t((p = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "img", m, o(t)), i(t, "label", v, o(t)), t
        }
        return n(t, e), t.prototype.init = function(e) {
          this.img.getComponent(l).setFrameByIndex(e.type - 1), this.label.string = "x" + Number(e.num)
        }, t
      }(u)).prototype, "img", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), v = t(p.prototype, "label", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), f = p)) || f)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RewardPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./ViewManager.ts", "./RewardItem.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.instantiate, u = e.Component, l = e.tween, d = e.v3
    }, function(e) {
      h = e.GameViewDef, g = e.GameAudioDef
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.RewardItem
    }],
    execute: function() {
      var m, v, y, w, b, C, I, N, _;
      a._RF.push({}, "6e115pCGtRJKJrlTKNnjvN4", "RewardPop", void 0);
      var S = s.ccclass,
        x = s.property;
      e("RewardPop", (m = S("RewardPop"), v = x({
        type: r,
        tooltip: ""
      }), y = x({
        type: r,
        tooltip: ""
      }), w = x({
        type: r,
        tooltip: "奖励飞到的位置"
      }), m((I = t((C = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", I, o(t)), i(t, "mainNode", N, o(t)), i(t, "gotoNode", _, o(t)), t.openeScale = !0, t._data = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.start = function() {
          var e = this,
            t = null;
          h.RewardPop.data && (t = h.RewardPop.data.rewardData), this._data = t, g.getReward.play(), this.node.getChildByName("notouch").active = !0, this.scheduleOnce((function() {
            e.mainNode.active = !0, e.mainNode.removeAllChildren();
            for (var n = 0; n < t.length; n++) {
              var i = c(e.item);
              i.active = !0, i.parent = e.mainNode, i.getComponent(p).init(t[n])
            }
            e.node.getChildByName("notouch").active = !1
          }), .3)
        }, a.showRewardGoto = function() {
          for (var e = this, t = function(t) {
              var n = e.mainNode.children[t];
              l(n).delay(.1 * t).to(.5, {
                worldPosition: e.gotoNode.getWorldPosition(),
                scale: d(0, 0, 0)
              }).call((function() {
                t == e._data.length - 1 && f.getInstance().enableView(e.node, !1)
              })).start()
            }, n = 0; n < this._data.length; n++) t(n)
        }, a.onBtnClose = function() {
          g.btn.play(), this.node.getChildByName("Bg").active = !1, this.node.getChildByName("Panel").active = !1, this.node.getChildByName("notouch").active = !0, this.showRewardGoto()
        }, t
      }(u)).prototype, "item", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), N = t(C.prototype, "mainNode", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _ = t(C.prototype, "gotoNode", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), b = C)) || b)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/rewardSc.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Component
    }],
    execute: function() {
      var a;
      n._RF.push({}, "b8864RrMh9JcbWDadJRlwrq", "rewardSc", void 0);
      var s = i.ccclass;
      i.property, e("rewardSc", s("rewardSc")(a = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._index = null, t.reward = null, t
        }
        return t(n, e), n.prototype.init = function(e, t) {
          this._index = e, this.reward = t
        }, n
      }(o)) || a), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RewardVideoBD.ts", ["cc", "./AdConstant.ts"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }, function(e) {
      n = e.RewardVideoEvent
    }],
    execute: function() {
      t._RF.push({}, "93228e3A1hEMJhoYKCrpJCN", "RewardVideoBD", void 0);
      var i = function() {
        this.adUnitId = void 0, this.multiton = void 0, this.multitonRewardMsg = void 0, this.multitonRewardTimes = void 0, this.progressTip = void 0
      };
      e("default", function() {
        function e() {
          this.ad = void 0, this.env = window.tt, this.errTryTime = 0, this.isInPlay = !1
        }
        return e.prototype.play = function(e, t, o) {
          var a = this;
          if (!this.isInPlay && e && "" != e.trim()) {
            var s = null;
            if (o && (s = o), this.ad && this.ad.destroy) this.ad.destroy().then((function() {
              a.ad = null, a.play(e, t, s)
            })).catch((function(i) {
              console.log("video destroy err:", i), a.errTryTime++, a.errTryTime < 5 ? a.play(e, t, s) : t(n.PlayErr, "错误")
            }));
            else {
              var r = new i;
              if (r.adUnitId = e, s && (r.multiton = s.multiton, r.multitonRewardMsg = s.multitonRewardMsg, r.multitonRewardTimes = s.multitonRewardTimes, r.progressTip = s.progressTip), this.ad = this.env.createRewardedVideoAd(r), !this.ad) return void t(n.PlayErr);
              var c = function e(i) {
                  a.isInPlay = !1, i ? (i.isEnded ? t(n.CloseReward, i.count) : t(n.Close), a.ad.offClose(e), a.ad.offError(u)) : t(n.Close)
                },
                u = function i(o) {
                  a.isInPlay = !1, o && (a.errTryTime++, a.errTryTime < 5 ? a.play(e, t) : t(n.PlayErr, o.errMsg, o.errCode), a.ad.offError(i), a.ad.offClose(c))
                };
              this.ad.onClose(c), this.ad.onError(u), this.ad.show().then((function() {
                console.log("播放成功"), a.errTryTime = 0, a.isInPlay = !0, t(n.PlaySuccess)
              }))
            }
          }
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/RewardVideoWX.ts", ["cc", "./AdConstant.ts"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }, function(e) {
      n = e.RewardVideoEvent
    }],
    execute: function() {
      t._RF.push({}, "1d292Rg7WNPToTZ3uD4e+j3", "RewardVideoWX", void 0);
      var i = function() {
        this.adUnitId = void 0
      };
      e("default", function() {
        function e() {
          this.ad = void 0, this.env = window.wx, this.errTryTime = 0, this.isInPlay = !1
        }
        return e.prototype.play = function(e, t, o) {
          var a = this;
          if (!this.isInPlay && e && "" != e.trim()) {
            var s = new i;
            s.adUnitId = e, this.ad = this.env.createRewardedVideoAd(s);
            var r = function e(i) {
                var o, s;
                a.isInPlay = !1, i ? (i.isEnded ? t(n.CloseReward) : t(n.Close), console.log("视频关闭:", i.isEnded), null == (o = a.ad) || o.offClose(e), null == (s = a.ad) || s.offError(c)) : t(n.Close)
              },
              c = function e(i) {
                var o, s;
                i && (a.isInPlay = !1, console.log("视频播放失败:", i.errCode, i.errMsg), t(n.PlayErr, i.errMsg, i.errCode), null == (o = a.ad) || o.offClose(r), null == (s = a.ad) || s.offError(e))
              };
            this.ad.onClose(r), this.ad.onError(c), console.log("bbbbbbbbbbbbbbbbb=== ", s), this.ad.show().then((function() {
              console.log("视频播放成功"), a.isInPlay = !0, t(n.PlaySuccess)
            })).catch((function() {
              a.ad.load().then((function() {
                a.ad.show().then((function() {
                  console.log("视频播放成功"), a.isInPlay = !0, t(n.PlaySuccess)
                }))
              })).catch((function(e) {
                console.log("视频播放失败:")
              }))
            }))
          }
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/SceneManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./GlobalEventManager.ts", "./Singleton.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, n = e.createClass
    }, function(e) {
      i = e.cclegacy, o = e.assetManager, a = e.director, s = e.sys
    }, function(e) {
      r = e.GameConstant, c = e.GameEvent
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }],
    execute: function() {
      i._RF.push({}, "16bfdu1y2RBvI1mZhaIf/yx", "SceneManager", void 0), e("default", function(e) {
        function i() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this)._sceneName = void 0, t._remoteUrl = "", t._changeHandle = null, t
        }
        t(i, e);
        var l = i.prototype;
        return l.includes = function(e) {
          return null != o.bundles.find((function(t) {
            return null != t.getSceneInfo(e)
          }))
        }, l.preloadScene = function(e, t, n) {
          if (this.includes(e)) a.preloadScene(e, null, (function(e) {
            n && n(e || null)
          }));
          else {
            var i = s.isBrowser || s.isNative ? "" : this._remoteUrl;
            "" != t ? o.loadBundle(i + t, {
              bundleVersion: r.version
            }, (function(e) {
              n && n(e || null)
            })) : o.loadBundle(i + e, (function(e) {
              n && n(e || null)
            }))
          }
        }, l.loadScene = function(e, t) {
          var n, i, o = this,
            s = null != (n = null == (i = this._changeHandle) ? void 0 : i.beforeChange(e)) ? n : 0;
          setTimeout((function() {
            a.loadScene(e, (function() {
              var n;
              o._sceneName = e, t && t(), o._changeHandle && o._changeHandle.node.setSiblingIndex(o._changeHandle.node.parent.children.length - 1), null == (n = o._changeHandle) || n.afterChange(e), console.log("进入后"), r.loadSceneName ? (u.getInstance().emit(c.hideGc), console.log("进入后111111")) : "gameScene" == e && (u.getInstance().emit(c.startLuo), console.log("进入后222222")), r.loadSceneName = e
            }))
          }), 1e3 * s)
        }, n(i, [{
          key: "sceneName",
          get: function() {
            return this._sceneName
          }
        }, {
          key: "remoteUrl",
          get: function() {
            return this._remoteUrl
          },
          set: function(e) {
            this._remoteUrl = e
          }
        }, {
          key: "changeHandle",
          set: function(e) {
            this._changeHandle = e
          }
        }]), i
      }(l)), i._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/sceneRewScript.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts", "./GameConstant.ts", "./UserData.ts", "./sdk-manager.ts", "./gameModel.ts", "./SpriteFrame.ts", "./ViewManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GameEvent, h = e.GameConstant, g = e.GameAudioDef
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.SdkManager
    }, function(e) {
      m = e.default, v = e.daojuTypeName, y = e.daojufrom
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }],
    execute: function() {
      var C, I, N, _, S, x;
      a._RF.push({}, "10776MbettNvLogsJi2njua", "sceneRewScript", void 0);
      var B = s.ccclass,
        L = s.property;
      e("default", (C = L({
        type: r,
        tooltip: "奖励"
      }), I = L({
        type: r,
        tooltip: "按钮"
      }), B((S = t((_ = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", S, o(t)), i(t, "Btn", x, o(t)), t.type = 1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          this.onShowUI(), l.getInstance().on(d.onshow, this.onShowUI, this)
        }, a.onShowUI = function() {
          "1104" == h.inSceneId ? (this.type = 2, this.Btn.getChildByName("wenzi").getComponent(w).setFrameByIndex(1)) : (this.type = 1, this.Btn.getChildByName("wenzi").getComponent(w).setFrameByIndex(0))
        }, a.start = function() {
          f.getInstance().cblRedPoint = !0, this.showReward()
        }, a.showReward = function() {
          var e = m.getInstance().gameconfig[0].cebianlan.split(",");
          this.item.getChildByName("img").getComponent(w).setFrameByIndex(Number(e[0]) - 1), console.log(e[1], "11"), this.item.getChildByName("Label").getComponent(c).string = "+" + e[1]
        }, a.gotoCeBlan = function() {
          if (g.btn.play(), 1 == this.type) p.instance.reportCustomEvent("opEvent", {
            version: h.version,
            LVid: m.getInstance().gamelv,
            gamemode: m.getInstance().SceneName,
            success: "侧边栏",
            ab_test: f.getInstance().userType
          }), this.closeView();
          else {
            if (f.getInstance().isGetSceneRew) {
              f.getInstance().isGetSceneRew = !1, f.getInstance().save();
              var e = m.getInstance().gameconfig[0].cebianlan.split(",");
              1 == Number(e[0]) ? p.instance.reportCustomEvent("Itemget", {
                version: h.version,
                LVid: m.getInstance().gamelv,
                gamemode: m.getInstance().SceneName,
                itemtype: v.timeStop,
                from: y.cbl,
                ab_test: f.getInstance().userType
              }) : p.instance.reportCustomEvent("Itemget", {
                version: h.version,
                LVid: m.getInstance().gamelv,
                gamemode: m.getInstance().SceneName,
                itemtype: v.Tip,
                from: y.cbl,
                ab_test: f.getInstance().userType
              }), m.getInstance().changeDaoju(Number(e[0]) - 1, Number(e[1])), l.getInstance().emit(d.getRew)
            }
            this.closeView()
          }
        }, a.closeView = function() {
          g.btn.play(), l.getInstance().emit(d.changeRedPoint), b.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "item", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), x = t(_.prototype, "Btn", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), N = _)) || N)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/sdk-classes.ts", ["cc"], (function() {
  var e;
  return {
    setters: [function(t) {
      e = t.cclegacy
    }],
    execute: function() {
      e._RF.push({}, "cb50cyrSxJPkIoS24tPubQS", "sdk-classes", void 0), e._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/sdk-manager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, o;
  return {
    setters: [function(e) {
      t = e.createClass, n = e.asyncToGenerator
    }, function(e) {
      o = e.cclegacy
    }],
    execute: function() {
      o._RF.push({}, "922a7DqIvlHoJBYiO5V3uhO", "sdk-manager", void 0), e("SdkManager", function() {
        function e() {
          this._sdk = void 0
        }
        var o = e.prototype;
        return o.init = function() {
          var e = n(i().mark((function e(t) {
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return this._sdk = t, e.next = 3, this._sdk.init();
                case 3:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }(), o.registerEvent = function(e) {
          var t;
          console.log("registerEvent", e), null == (t = this._sdk) || t.registerEvent(e)
        }, o.reportAdEvent = function(e, t) {
          var n;
          console.log("reportAdEvent", e, t), null == (n = this._sdk) || n.reportAdEvent(e, t)
        }, o.reportAdEvent1 = function(e, t, n) {
          var i;
          console.log("reportAd1Event", e), null == (i = this._sdk) || i.reportAdEvent1(e, t, n)
        }, o.reportVideoEvent = function(e, t) {
          var n;
          console.log("reportVideoEvent", e, t), null == (n = this._sdk) || n.reportVideoEvent(e, t)
        }, o.reportCustomEvent = function(e, t) {
          var n;
          console.log("reportCustomEvent", e, t), null == (n = this._sdk) || n.reportCustomEvent(e, t)
        }, o.setCommonEventData = function(e) {
          var t;
          console.log("setCommonEventData", e), null == (t = this._sdk) || t.setCommonEventData(e)
        }, o.userSet = function(e) {
          var t;
          console.log("userSetOnce", e), null == (t = this._sdk) || t.userSet(e)
        }, t(e, null, [{
          key: "instance",
          get: function() {
            return this._instance || (this._instance = new e), this._instance
          }
        }]), e
      }())._instance = void 0, o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/settingHomePop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Audio.ts", "./ViewManager.ts", "./GameConstant.ts", "./UserData.ts", "./Tools.ts", "./TipWarningComponent.ts", "./GlobalEventManager.ts", "./gameModel.ts", "./sdk-manager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.sys, u = e.EditBox, l = e.Label, d = e.Component
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameAudioDef, p = e.GameSceneName, m = e.GameConstant
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.SdkManager
    }],
    execute: function() {
      var N, _, S, x, B, L, k, D, P, A, T, z, M, R;
      a._RF.push({}, "286448vJ7BAor6WG6Vl/cQH", "settingHomePop", void 0);
      var F = s.ccclass,
        G = s.property;
      e("default", (N = G({
        type: r,
        tooltip: "游戏节点"
      }), _ = G({
        type: r,
        tooltip: "gm"
      }), S = G({
        type: r,
        tooltip: "music"
      }), x = G({
        type: r,
        tooltip: "sound"
      }), B = G({
        type: r,
        tooltip: "zd"
      }), L = G({
        type: r,
        tooltip: "edit"
      }), F((P = t((D = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "gameNode", P, o(t)), i(t, "gmNode", A, o(t)), i(t, "music", T, o(t)), i(t, "sound", z, o(t)), i(t, "zd", M, o(t)), i(t, "edit", R, o(t)), t.touchNum1 = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.showIcon(), C.getInstance().checkIsOpenUser()
        }, a.openGm = function() {
          C.getInstance().checkIsOpenUser() && (this.gmNode.active = !this.gmNode.active)
        }, a.getUserId = function() {
          console.log("111111"), c.isBrowser ? this.gmNode.active = !this.gmNode.active : (this.touchNum1 += 1, this.touchNum1 >= 5 && (this.touchNum1 = 0, window.tt ? window.tt && window.tt.setClipboardData({
            data: String(v.getInstance().openId),
            success: function(e) {
              w.instance.showTip("复制成功")
            },
            fail: function(e) {
              console.log("setClipboardData调用失败")
            }
          }) : window.wx && (this.edit.active = !0, this.edit.getComponent(u).string = v.getInstance().openId)))
        }, a.gotoLobby = function() {
          f.btn.play(), y.startGame(p.Lobby)
        }, a.resetGame = function() {
          f.btn.play(), I.instance.reportCustomEvent("levelrestr", {
            version: m.version,
            LVid: C.getInstance().gamelv,
            gamemode: C.getInstance().SceneName,
            duration: Math.floor(C.getInstance().gameTime),
            ab_test: v.getInstance().userType
          }), y.startGame(p.gameScene)
        }, a.closeView = function() {
          f.btn.play(), m.gameStop = !1, g.getInstance().enableView(this.node, !1)
        }, a.setMusic = function() {
          f.btn.play(), h.getInstance().data.musicMute = !h.getInstance().data.musicMute, h.getInstance().data.musicMute ? h.getInstance().longVolume = 1 : h.getInstance().longVolume = 0, h.getInstance().save(), this.showIcon()
        }, a.setEffect = function() {
          f.btn.play(), h.getInstance().data.effectMute = !h.getInstance().data.effectMute, h.getInstance().data.effectMute ? h.getInstance().shotVolume = 1 : h.getInstance().shotVolume = 0, h.getInstance().save(), this.showIcon()
        }, a.setZhengdon = function() {
          f.btn.play(), v.getInstance().data.zhengdon = !v.getInstance().data.zhengdon, h.getInstance().save(), this.showIcon()
        }, a.showIcon = function() {
          h.getInstance().data.musicMute ? (this.music.getChildByName("off").active = !1, this.music.getChildByName("on").active = !0) : (this.music.getChildByName("off").active = !0, this.music.getChildByName("on").active = !1), h.getInstance().data.effectMute ? (this.sound.getChildByName("off").active = !1, this.sound.getChildByName("on").active = !0) : (this.sound.getChildByName("off").active = !0, this.sound.getChildByName("on").active = !1), v.getInstance().data.zhengdon ? (this.zd.getChildByName("off").active = !1, this.zd.getChildByName("on").active = !0) : (this.zd.getChildByName("off").active = !0, this.zd.getChildByName("on").active = !1)
        }, a.openZidon = function() {
          C.getInstance().isZidonPlay = !C.getInstance().isZidonPlay, C.getInstance().isZidonPlay && b.getInstance().emit("openzidon"), this.gmNode.getChildByName("zidonBtn").getChildByName("Label").getComponent(l).string = C.getInstance().isZidonPlay ? "自动(开启中)" : "自动(关闭中)"
        }, a.closeGm = function() {
          this.gmNode.active = !1
        }, t
      }(d)).prototype, "gameNode", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), A = t(D.prototype, "gmNode", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), T = t(D.prototype, "music", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), z = t(D.prototype, "sound", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), M = t(D.prototype, "zd", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), R = t(D.prototype, "edit", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), k = D)) || k)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/settingPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Audio.ts", "./ViewManager.ts", "./GameConstant.ts", "./UserData.ts", "./Tools.ts", "./TipWarningComponent.ts", "./GlobalEventManager.ts", "./gameModel.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.sys, l = e.EditBox, d = e.Component
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameConstant, p = e.GameViewDef, m = e.GameAudioDef, v = e.GameSceneName, y = e.GameEvent
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.default
    }, function(e) {
      N = e.default
    }],
    execute: function() {
      var _, S, x, B, L, k, D, P, A, T, z, M, R, F, G, U, E, V, O, j;
      a._RF.push({}, "721baQ8YaVBkrWSGKlHRsFh", "settingPop", void 0);
      var H = s.ccclass,
        W = s.property;
      e("default", (_ = W(r), S = W({
        type: r
      }), x = W({
        type: r,
        tooltip: "游戏节点"
      }), B = W({
        type: r,
        tooltip: "gm"
      }), L = W({
        type: r,
        tooltip: "music"
      }), k = W({
        type: r,
        tooltip: "sound"
      }), D = W({
        type: r,
        tooltip: "zd"
      }), P = W({
        type: r,
        tooltip: "edit"
      }), A = W({
        type: r,
        tooltip: "resStart"
      }), H((M = t((z = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "gotoLobbyBtn", M, o(t)), i(t, "againBtn", R, o(t)), i(t, "gameNode", F, o(t)), i(t, "gmNode", G, o(t)), i(t, "music", U, o(t)), i(t, "sound", E, o(t)), i(t, "zd", V, o(t)), i(t, "edit", O, o(t)), i(t, "resStart", j, o(t)), t.touchNum1 = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          if (f.gameStop = !0, p.settingPop.data.type, this.showIcon(), N.getInstance().checkIsOpenUser(), 2 == f.gameType) {
            var e = N.getInstance().type2Arr.day["price" + (N.getInstance().type2Arr._index + 1)].split(",");
            "4" == e[0] ? (this.resStart.getChildByName("tili").active = !0, this.resStart.getChildByName("coin").active = !1) : (this.resStart.getChildByName("tili").active = !1, this.resStart.getChildByName("coin").active = !0), this.resStart.getChildByName("Label").getComponent(c).string = e[1]
          } else this.resStart.getChildByName("Label").getComponent(c).string = "1"
        }, a.openGm = function() {
          N.getInstance().checkIsOpenUser() && (this.gmNode.active = !this.gmNode.active)
        }, a.getUserId = function() {
          u.isBrowser ? this.gmNode.active = !this.gmNode.active : (this.touchNum1 += 1, this.touchNum1 >= 5 && (this.touchNum1 = 0, window.tt ? window.tt && window.tt.setClipboardData({
            data: String(w.getInstance().openId),
            success: function(e) {
              C.instance.showTip("复制成功")
            },
            fail: function(e) {
              console.log("setClipboardData调用失败")
            }
          }) : window.wx && (this.edit.active = !0, this.edit.getComponent(l).string = w.getInstance().openId)))
        }, a.gotoLobby = function() {
          m.btn.play(), b.startGame(v.Lobby)
        }, a.resetGame = function() {
          if (m.btn.play(), 1 == f.gameType) w.getInstance().getGszVit().vit > 0 ? (w.getInstance().setGszVit(-1), b.startGame(v.gameScene)) : g.getInstance().show(p.addTiliPop);
          else if (2 == f.gameType) {
            var e = N.getInstance().type2Arr.day["price" + (N.getInstance().type2Arr._index + 1)].split(","),
              t = Number(e[1]);
            "4" == e[0] ? w.getInstance().getGszVit().vit >= t ? (w.getInstance().setGszVit(-t), b.startGame(v.gameScene)) : g.getInstance().show(p.addTiliPop) : w.getInstance().coin >= t ? (w.getInstance().coin -= t, b.startGame(v.gameScene)) : g.getInstance().show(p.addCoinPop)
          } else b.startGame(v.pindouScene)
        }, a.closeView = function() {
          m.btn.play(), f.gameStop = !1, I.getInstance().emit(y.openZidon), g.getInstance().enableView(this.node, !1)
        }, a.setMusic = function() {
          m.btn.play(), h.getInstance().data.musicMute = !h.getInstance().data.musicMute, h.getInstance().data.musicMute ? h.getInstance().longVolume = 1 : h.getInstance().longVolume = 0, h.getInstance().save(), this.showIcon()
        }, a.setEffect = function() {
          m.btn.play(), h.getInstance().data.effectMute = !h.getInstance().data.effectMute, h.getInstance().data.effectMute ? h.getInstance().shotVolume = 1 : h.getInstance().shotVolume = 0, h.getInstance().save(), this.showIcon()
        }, a.setZhengdon = function() {
          m.btn.play(), w.getInstance().data.zhengdon = !w.getInstance().data.zhengdon, h.getInstance().save(), this.showIcon()
        }, a.showIcon = function() {
          h.getInstance().data.musicMute ? (this.music.getChildByName("off").active = !1, this.music.getChildByName("on").active = !0) : (this.music.getChildByName("off").active = !0, this.music.getChildByName("on").active = !1), h.getInstance().data.effectMute ? (this.sound.getChildByName("off").active = !1, this.sound.getChildByName("on").active = !0) : (this.sound.getChildByName("off").active = !0, this.sound.getChildByName("on").active = !1), w.getInstance().data.zhengdon ? (this.zd.getChildByName("off").active = !1, this.zd.getChildByName("on").active = !0) : (this.zd.getChildByName("off").active = !0, this.zd.getChildByName("on").active = !1)
        }, a.openZidon = function() {
          N.getInstance().isZidonPlay = !N.getInstance().isZidonPlay, N.getInstance().isZidonPlay && I.getInstance().emit("openzidon"), this.gmNode.getChildByName("zidonBtn").getChildByName("Label").getComponent(c).string = N.getInstance().isZidonPlay ? "自动(开启中)" : "自动(关闭中)"
        }, t
      }(d)).prototype, "gotoLobbyBtn", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), R = t(z.prototype, "againBtn", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), F = t(z.prototype, "gameNode", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), G = t(z.prototype, "gmNode", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), U = t(z.prototype, "music", [L], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), E = t(z.prototype, "sound", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), V = t(z.prototype, "zd", [D], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), O = t(z.prototype, "edit", [P], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), j = t(z.prototype, "resStart", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), T = z)) || T)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ShareBD.ts", ["cc", "./OpenBD.ts"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }, function(e) {
      n = e.default
    }],
    execute: function() {
      t._RF.push({}, "37d12kT/nVL9IwACo2u+xYb", "ShareBD", void 0);
      var i = function() {
          this.channel = void 0, this.templateId = void 0, this.desc = void 0, this.title = void 0, this.imageUrl = void 0, this.query = void 0, this.extra = void 0, this.success = void 0, this.fail = void 0, this.complete = void 0
        },
        o = function(e) {
          return e[e.Free = 0] = "Free", e[e.Recording = 1] = "Recording", e[e.Pause = 2] = "Pause", e
        }(o || {});
      e("default", function() {
        function e() {
          var e, t = this;
          this.videoPath = void 0, this.recorder = void 0, this.env = window.tt, this.state = o.Free, this.recordTime = 0, this.recorder = this.env.getGameRecorderManager(), null == (e = this.recorder) || e.onError((function(e) {
            t.onError(e)
          }))
        }
        var t = e.prototype;
        return t.startRecord = function(e) {
          var t, n, i, a = this;
          this.state == o.Free && (this.state = o.Recording, null == (t = this.recorder) || t.onStart((function() {
            console.log("..."), a.recordTime = (new Date).getTime()
          })), null == (n = this.recorder) || n.onStop((function(t) {
            t && (a.videoPath = t.videoPath), a.recordTime = (new Date).getTime() - a.recordTime, a.state = o.Free, console.log("", a.videoPath, a.recordTime), e && e()
          })), null == (i = this.recorder) || i.start({
            duration: 300
          }))
        }, t.stopRecord = function() {
          var e, t, n = this;
          this.state == o.Recording && (null == (e = this.recorder) || e.onStop((function(e) {
            e && (n.videoPath = e.videoPath), n.recordTime = (new Date).getTime() - n.recordTime, console.log("", n.videoPath, n.recordTime)
          })), this.state = o.Free, null == (t = this.recorder) || t.stop())
        }, t.pauseRecord = function() {
          var e;
          this.state == o.Recording && (this.state = o.Pause, null == (e = this.recorder) || e.pause())
        }, t.resumeRecord = function() {
          var e;
          this.state == o.Pause && (this.state = o.Recording, null == (e = this.recorder) || e.resume())
        }, t.shareRecordVideo = function(e, t) {
          this.recordTime < 15e3 ? n.showTipAlert("分享失败", "录屏失败：录屏时长低于 15 秒") : this.shareVideo(this.videoPath, e, t)
        }, t.shareVideo = function(e, t, o) {
          var a = new i;
          a.channel = "video", a.extra = {
            videoPath: e,
            withVideoId: !0,
            hashtag_list: [n.gameName]
          }, a.success = function() {
            n.showTipAlert("分享成功", "视频分享成功"), t && t()
          }, a.fail = function(e) {
            o && o()
          }, this.env.shareAppMessage(a)
        }, t.shareTemplate = function(e, t) {
          var n = new i;
          n.templateId = e, n.success = function() {
            t && t(!0)
          }, n.fail = function(e) {
            t && t(!1)
          }, this.env.shareAppMessage(n)
        }, t.canShare = function() {
          return null != this.videoPath && "" != this.videoPath
        }, t.getRecordState = function() {
          return this.state
        }, t.getRecordTime = function() {
          return this.state == o.Recording ? Date.now() - this.recordTime : -1
        }, t.onError = function(e) {
          console.log("录屏错误: ", null == e ? void 0 : e.errMsg)
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/sharePop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserData.ts", "./gameModel.ts", "./GlobalEventManager.ts", "./ViewManager.ts", "./SpriteFrame.ts", "./AdManager.ts", "./GameConstant.ts", "./sdk-manager.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default, h = e.daojuTypeName, g = e.daojufrom
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.GameAudioDef, w = e.GameConstant, b = e.GameEvent
    }, function(e) {
      C = e.SdkManager
    }, function(e) {
      I = e.default
    }],
    execute: function() {
      var N, _, S, x, B, L;
      a._RF.push({}, "49884KEyOZA/5tVIKY6ezM6", "sharePop", void 0);
      var k = s.ccclass,
        D = s.property;
      e("default", (N = D({
        type: r,
        tooltip: "奖励"
      }), _ = D({
        type: r,
        tooltip: "按钮"
      }), k((B = t((x = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", B, o(t)), i(t, "Btn", L, o(t)), t.type = 1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          l.getInstance().data.isGetshareReward ? (this.type = 2, this.Btn.getChildByName("wenzi").getComponent(m).setFrameByIndex(1)) : (this.type = 1, this.Btn.getChildByName("wenzi").getComponent(m).setFrameByIndex(0))
        }, a.start = function() {
          l.getInstance().shareRedPoint = !0, this.showReward()
        }, a.showReward = function() {
          var e = d.getInstance().gameconfig[0].share.split(",");
          this.item.getChildByName("img").getComponent(m).setFrameByIndex(Number(e[0]) - 1), this.item.getChildByName("Label").getComponent(c).string = "+" + e[1]
        }, a.addshare = function() {
          var e = this;
          if (1 == this.type) y.btn.play(), v.instance.shareTemplate((function(t) {
            1 == t ? (C.instance.reportCustomEvent("share_success", {
              version_id: w.version,
              level_id: l.getInstance().gameLv,
              game_mode: d.getInstance().SceneName,
              success: "分享",
              ab_test: l.getInstance().userType,
              level_version: w.versionName
            }), console.log("分享成功"), e.type = 2, e.Btn.getChildByName("wenzi").getComponent(m).setFrameByIndex(1), l.getInstance().data.isGetshareReward = !0, l.getInstance().save()) : console.log("分享失败")
          }));
          else {
            y.btn.play(), l.getInstance().data.isGetshareReward = !1;
            var t = d.getInstance().gameconfig[0].share.split(",");
            1 == Number(t[0]) ? C.instance.reportCustomEvent("Itemget", {
              version: w.version,
              LVid: d.getInstance().gamelv,
              gamemode: d.getInstance().SceneName,
              itemtype: h.timeStop,
              from: g.share,
              ab_test: l.getInstance().userType
            }) : C.instance.reportCustomEvent("Itemget", {
              version: w.version,
              LVid: d.getInstance().gamelv,
              gamemode: d.getInstance().SceneName,
              itemtype: h.Tip,
              from: g.share,
              ab_test: l.getInstance().userType
            });
            var n = [];
            d.getInstance().changeDaoju(Number(t[0]) - 1, Number(t[1])), l.getInstance().save(), l.getInstance().isGetshare = !0, f.getInstance().emit(b.shareGetReward), n.push({
              type: Number(t[0]),
              num: Number(t[1])
            });
            var i = "恭喜获得";
            n.forEach((function(e, t) {
              var o = d.getInstance().getDjNameByItem(e.type);
              t == n.length - 1 ? i += o + "x" + e.num : i += o + "x" + e.num + ","
            })), I.instance.showTip(i), this.closeView()
          }
        }, a.closeView = function() {
          y.btn.play(), f.getInstance().emit(b.changeRedPoint), p.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "item", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), L = t(x.prototype, "Btn", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), S = x)) || S)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ShareWX.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "a09eeU4Y/ZJ46E+NwHygFgq", "ShareWX", void 0);
      var n = function(e) {
        return e[e.Free = 0] = "Free", e[e.Recording = 1] = "Recording", e[e.Pause = 2] = "Pause", e
      }(n || {});
      e("default", function() {
        function e() {
          var e, t = this;
          this.videoPath = void 0, this.recorder = void 0, this.env = window.wx, this.state = n.Free, this.recordTime = 0, this.onShowCallBack = null, this.lastShareTime = 0, null == (e = this.recorder) || e.onError((function(e) {
            t.onError(e)
          }))
        }
        var t = e.prototype;
        return t.startRecord = function(e) {}, t.stopRecord = function() {}, t.pauseRecord = function() {}, t.resumeRecord = function() {}, t.shareRecordVideo = function(e, t) {}, t.shareVideo = function(e, t, n) {}, t.shareTemplate = function(e, t) {
          var n = this;
          console.log("分享中");
          var i = window.wx;
          i ? (this.onShowCallBack = function() {
            window.wx.offShow(n.onShowCallBack), n.onShowCallBack = null, Date.now(), n.lastShareTime, t && (Date.now() - n.lastShareTime > 2e3 ? t(!0) : t(!1))
          }, i.onShow(this.onShowCallBack), this.lastShareTime = Date.now(), i.shareAppMessage()) : t && t(!0)
        }, t.canShare = function() {
          return null != this.videoPath && "" != this.videoPath
        }, t.getRecordState = function() {
          return this.state
        }, t.getRecordTime = function() {
          return this.state == n.Recording ? Date.now() - this.recordTime : -1
        }, t.onError = function(e) {
          console.log("录屏错误: ", null == e ? void 0 : e.errMsg)
        }, e
      }()), t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/shoucangPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./RewardItem.ts", "./SpriteFrame.ts", "./rewardSc.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k, D, P;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Rect, u = e.SpriteFrame, l = e.v2, d = e.Size, h = e.UITransform, g = e.UIOpacity, f = e.assetManager, p = e.Component, m = e.instantiate, v = e.Label, y = e.Texture2D, w = e.Sprite
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.GameAudioDef, N = e.GameViewDef, _ = e.GameEvent, S = e.GameConstant
    }, function(e) {
      x = e.default
    }, function(e) {
      B = e.default
    }, function(e) {
      L = e.RewardItem
    }, function(e) {
      k = e.default
    }, function(e) {
      D = e.rewardSc
    }, function(e) {
      P = e.default
    }],
    execute: function() {
      var A, T, z, M, R, F;
      a._RF.push({}, "c7828/OeABOr4qeIAN79U0+", "shoucangPop", void 0);
      var G = s.ccclass,
        U = s.property;
      e("default", (A = U({
        type: r,
        tooltip: ""
      }), T = U({
        type: r,
        tooltip: ""
      }), G((R = t((M = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "item", R, o(t)), i(t, "content", F, o(t)), t.allimageAsset = [], t.textureArr = [], t.allIndex = [], t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.initCollect()
        }, a.initCollect = function() {
          for (var e = this, t = C.getInstance().getAllPage(), n = function(n) {
              e.scheduleOnce((function() {
                var i = C.getInstance().getPageByZj(t[n]),
                  o = m(e.item);
                o.active = !0, o.parent = e.content;
                var a = o.getChildByName("item").getChildByName("Node"),
                  s = o.getChildByName("item1"),
                  c = i[Math.floor(i.length / 2)].Lvid,
                  l = i[i.length - 1].Lvid;
                o.getChildByName("1").getChildByName("Label").getComponent(v).string = "" + c, o.getChildByName("2").getChildByName("Label").getComponent(v).string = "" + l, s.getChildByName("isget").active = B.getInstance().data.getRewardLv.indexOf(c) >= 0, a.getChildByName("isget").active = B.getInstance().data.getRewardLv.indexOf(l) >= 0, B.getInstance().gameLv <= c && (a.getChildByName("lock").active = !0), s.getComponent(k).setFrameByIndex(0), B.getInstance().gameLv > c ? B.getInstance().data.getRewardLv.indexOf(c) >= 0 ? o.getChildByName("1").getComponent(k).setFrameByIndex(0) : (s.getComponent(k).setFrameByIndex(1), o.getChildByName("1").getComponent(k).setFrameByIndex(2)) : o.getChildByName("1").getComponent(k).setFrameByIndex(1), a.getChildByName("di").getComponent(k).setFrameByIndex(0), B.getInstance().gameLv > l ? B.getInstance().data.getRewardLv.indexOf(l) >= 0 ? o.getChildByName("2").getComponent(k).setFrameByIndex(0) : (a.getChildByName("di").getComponent(k).setFrameByIndex(1), o.getChildByName("2").getComponent(k).setFrameByIndex(2)) : o.getChildByName("2").getComponent(k).setFrameByIndex(1), s.getChildByName("get").active = B.getInstance().gameLv > c && !s.getChildByName("isget").active, a.getChildByName("get").active = B.getInstance().gameLv > l && !a.getChildByName("isget").active, f.loadRemote(S.imgUrl + "level_main/" + i[0].foldername + "/" + i[0].resname + ".jpg?t=" + Date.now(), (function(t, n) {
                  if (!t && e.node && e.node.isValid) {
                    var i = new u,
                      o = new y;
                    o.image = n, e.textureArr.push(o), e.allimageAsset.push(n), i.texture = o, a.getChildByName("mask").getChildByName("img").getComponent(w).spriteFrame = i
                  }
                })), a.getChildByName("Label").getComponent(v).string = C.getInstance().getTabById(t[n]).name;
                var d = C.getInstance().Collect[0],
                  h = C.getInstance().Collect[1];
                o.getChildByName("item").getComponent(D).init(l, h.share), o.getChildByName("item").on(r.EventType.TOUCH_END, e.touchItem, e), o.getChildByName("item1").on(r.EventType.TOUCH_END, e.touchItem, e), o.getChildByName("item1").getComponent(D).init(c, d.share), a.getChildByName("reward").getComponent(L).init({
                  type: Number(h.share[0].split(";")[0]),
                  num: Number(h.share[0].split(";")[1])
                }), a.getChildByName("reward1").getComponent(L).init({
                  type: Number(h.share[1].split(";")[0]),
                  num: Number(h.share[1].split(";")[1])
                }), s.getChildByName("reward").getComponent(L).init({
                  type: Number(d.share[0].split(";")[0]),
                  num: Number(d.share[0].split(";")[1])
                }), s.getChildByName("reward1").getComponent(L).init({
                  type: Number(d.share[1].split(";")[0]),
                  num: Number(d.share[1].split(";")[1])
                }), n == t.length - 1 && e.scheduleOnce((function() {
                  e.onShowImg()
                }))
              }), .01 * n)
            }, i = 0; i < t.length; i++) n(i)
        }, a.caijian = function(e, t, n, i, o) {
          var a = new c(t, n, i, o),
            s = new u;
          return s.reset({
            texture: e.texture,
            rect: a,
            offset: l(0, 0),
            originalSize: new d(e.width, e.height),
            isRotate: !1
          }), s
        }, a.touchItem = function(e) {
          I.btn.play();
          var t = e.target;
          if (t.getComponent(D)._index < B.getInstance().gameLv && B.getInstance().data.getRewardLv.indexOf(t.getComponent(D)._index) < 0) {
            for (var n = [], i = t.getComponent(D).reward, o = 0; o < i.length; o++) {
              var a = i[o].split(";");
              switch (a[0]) {
                case "1":
                case "2":
                  C.getInstance().changeDaoju(Number(a[0]) - 1, 1 * Number(a[1])), n.push({
                    type: Number(a[0]),
                    num: 1 * Number(a[1])
                  });
                  break;
                case "3":
                  B.getInstance().wxTiliTime = Date.now() + 60 * Number(a[1]) * 1e3 * 1, n.push({
                    type: Number(a[0]),
                    num: 1 * Number(a[1])
                  });
                  break;
                case "4":
                  B.getInstance().coin += 1 * Number(a[1]), n.push({
                    type: Number(a[0]),
                    num: 1 * Number(a[1])
                  })
              }
            }
            B.getInstance().data.getRewardLv.push(t.getComponent(D)._index), B.getInstance().save(), "item" == t.name ? (t.getChildByName("Node").getChildByName("isget").active = !0, t.parent.getChildByName("2").getComponent(k).setFrameByIndex(0), t.getChildByName("Node").getChildByName("get").active = !1, t.getChildByName("Node").getChildByName("di").getComponent(k).setFrameByIndex(0)) : (t.getChildByName("isget").active = !0, t.getChildByName("get").active = !1, t.parent.getChildByName("1").getComponent(k).setFrameByIndex(0), t.getComponent(k).setFrameByIndex(0)), N.RewardPop.data = {
              rewardData: n
            }, b.getInstance().show(N.RewardPop)
          } else "item" == t.name && t.getChildByName("Node").getChildByName("isget").active || "item1" == t.name && t.getChildByName("isget").active ? P.instance.showTip("已领取") : P.instance.showTip("完成对应关卡后可领取奖励")
        }, a.onShowImg = function() {
          var e = this;
          this.content.children.forEach((function(t) {
            t.getWorldPosition().y < -530 || t.getWorldPosition().y > e.content.parent.getComponent(h).height / 2 + 830 ? t.getComponent(g).opacity = 0 : t.getComponent(g).opacity = 255
          }))
        }, a.closeView = function() {
          I.btn.play(), x.getInstance().emit(_.showMain), this.node.active = !1
        }, a.onDestroy = function() {
          this.allimageAsset.forEach((function(e) {
            f.releaseAsset(e)
          })), this.textureArr.forEach((function(e) {
            f.releaseAsset(e)
          }))
        }, t
      }(p)).prototype, "item", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), F = t(M.prototype, "content", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), z = M)) || z)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/showNode.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.tween, u = e.Component, l = e.instantiate
    }, function(e) {
      d = e.GameEvent
    }, function(e) {
      h = e.default
    }],
    execute: function() {
      var g, f, p, m, v, y;
      a._RF.push({}, "21a3efpav5LKoZdAo+hnxBU", "showNode", void 0);
      var w = s.ccclass,
        b = s.property;
      e("default", (g = b({
        type: r,
        tooltip: ""
      }), f = b({
        type: r,
        tooltip: ""
      }), w((v = t((m = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "tili", v, o(t)), i(t, "coin", y, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          h.getInstance().on(d.changeItem, this.showUI, this)
        }, a.start = function() {}, a.showUI = function(e) {
          var t = this,
            n = null;
          if (1 == e.type)(n = this.tili).active = !0, n.worldPosition = e.nodePos, c(n).to(.6, {
            worldPosition: e.gotoPos
          }).call((function() {
            n.active = !1
          })).start();
          else
            for (var i = function() {
                var n = l(t.coin);
                n.active = !0, n.parent = t.node, n.worldPosition = e.nodePos, c(n).delay(.05 * o).to(.6, {
                  worldPosition: e.gotoPos
                }).call((function() {
                  n.active = !1
                })).start()
              }, o = 0; o < 10; o++) i()
        }, t
      }(u)).prototype, "tili", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), y = t(m.prototype, "coin", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), p = m)) || p)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/signPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./GlobalEventManager.ts", "./gameModel.ts", "./SpriteFrame.ts", "./AdManager.ts", "./UserData.ts", "./ViewManager.ts", "./TipWarningComponent.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.GameAudioDef, d = e.GameConstant, h = e.GameEvent
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }],
    execute: function() {
      var b, C, I, N, _, S, x, B, L;
      a._RF.push({}, "00d40VwnPZLBbOVdKL2oG5l", "signPop", void 0);
      var k = s.ccclass,
        D = s.property;
      e("signPop", (b = k("signPop"), C = D(r), I = D(r), N = D(r), b((x = t((S = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "mainNode", x, o(t)), i(t, "btn", B, o(t)), i(t, "videoBtn", L, o(t)), t.type = 0, t.nowItem = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.showUI(), this.showBtn(), v.getInstance().signSuccess && !v.getInstance().isDayshow2sign && (v.getInstance().isDayshow2sign = !0)
        }, a.showUI = function() {
          for (var e = f.getInstance().sign, t = 0; t < e.length; t++) {
            var n = this.mainNode.children[t],
              i = t + 1,
              o = v.getInstance().signDay == t;
            v.getInstance().signSuccess && v.getInstance().signVideoSuccess && (o = v.getInstance().signDay == t + 1);
            var a = e[t].reward.split(",");
            if (o ? (n.getChildByName("bg").active = !1, n.getChildByName("seclect").active = !0) : (n.getChildByName("bg").active = !0, n.getChildByName("seclect").active = !1), v.getInstance().signSuccess && v.getInstance().signVideoSuccess, i < 7) {
              var s = a[0].split(";");
              n.getChildByName("isNowImg").active = !0, n.getChildByName("isNowImg").getComponent(p).setFrameByIndex(Number(s[0]) - 1), n.getChildByName("numLb").getComponent(c).string = "x" + Number(s[1]), n.getChildByName("dayLb").getComponent(c).string = "第" + i + "天"
            } else {
              for (var r = 0; r < a.length; r++) {
                var u = a[r].split(";"),
                  l = n.getChildByName("rewardNode").children[r];
                l.getChildByName("isNowImg").active = !0, l.getChildByName("isNowImg").getComponent(p).setFrameByIndex(Number(u[0]) - 1), l.getChildByName("numLb").getComponent(c).string = "x" + Number(u[1])
              }
              n.getChildByName("dayLb").getComponent(c).string = "第" + i + "天"
            }
            v.getInstance().signDay > t && (n.getChildByName("isget").active = !0)
          }
        }, a.showBtn = function() {
          v.getInstance().signSuccess ? v.getInstance().signVideoSuccess ? (this.btn.active = !1, this.videoBtn.active = !1) : (this.videoBtn.active = !0, this.btn.active = !1) : this.btn.active = !0
        }, a.touchBtn = function() {
          var e = this;
          l.btn.play(), v.getInstance().signSuccess || (this.getReward(1), v.getInstance().signSuccess = !0, v.getInstance().isDayshow2sign = !0, v.getInstance().save(), this.btn.active = !1, this.scheduleOnce((function() {
            e.showUI(), e.showBtn()
          }), .3))
        }, a.touchVideo = function() {
          var e = this;
          l.btn.play(), v.getInstance().signVideoSuccess || m.instance.showRewardVideo((function(t) {
            t && (e.getReward(2), v.getInstance().signVideoSuccess = !0, v.getInstance().signDay += 1, v.getInstance().save(), e.showUI(), e.showBtn())
          }), this, "签到视频补签", d.isNoVideo, f.getInstance().SceneName)
        }, a.getReward = function(e) {
          for (var t = f.getInstance().sign[v.getInstance().signDay].reward.split(","), n = [], i = 0; i < t.length; i++) {
            var o = t[i].split(";");
            switch (o[0]) {
              case "1":
              case "2":
              case "3":
                f.getInstance().changeDaoju(Number(o[0]) - 1, Number(o[1]) * e), n.push({
                  type: Number(o[0]),
                  num: Number(o[1]) * e
                });
                break;
              case "4":
                v.getInstance().setGszVit(Number(o[1]) * e), n.push({
                  type: Number(o[0]),
                  num: Number(o[1]) * e
                });
                break;
              case "5":
                v.getInstance().coin += Number(o[1]) * e, n.push({
                  type: Number(o[0]),
                  num: Number(o[1]) * e
                })
            }
          }
          var a = "恭喜获得";
          n.forEach((function(e, t) {
            var i = f.getInstance().getDjNameByItem(e.type);
            t == n.length - 1 ? a += i + "x" + e.num : a += i + "x" + e.num + ","
          })), w.instance.showTip(a)
        }, a.closeView = function() {
          g.getInstance().emit(h.changeRedPoint), l.btn.play(), y.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "mainNode", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), B = t(S.prototype, "btn", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), L = t(S.prototype, "videoBtn", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _ = S)) || _)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Singleton.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n;
  return {
    setters: [function(e) {
      t = e.construct
    }, function(e) {
      n = e.cclegacy
    }],
    execute: function() {
      e("singleton", (function(e) {
        var n = e,
          i = void 0,
          o = function() {
            for (var e = arguments.length, o = new Array(e), a = 0; a < e; a++) o[a] = arguments[a];
            return i = void 0 === i ? t(n, o) : i
          };
        return o.prototype = n.prototype, o
      })), n._RF.push({}, "908bfRZEe1LpaMyzMUS7Qdi", "Singleton", void 0), e("default", function() {
        function e() {}
        return e.getInstance = function() {
          return this.ins || (this.ins = new this), this.ins
        }, e
      }()), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/skinItem.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./SpriteFrame.ts", "./UserData.ts", "./TipWarningComponent.ts", "./GlobalEventManager.ts", "./GameConstant.ts", "./gameModel.ts", "./AdManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameAudioDef, p = e.GameEvent, m = e.GameConstant
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }],
    execute: function() {
      var w, b, C, I, N, _, S, x, B, L;
      a._RF.push({}, "1c9c6ct6HxHtKkOhMEKaZRE", "skinItem", void 0);
      var k = s.ccclass,
        D = s.property;
      e("default", (w = D({
        type: r,
        tooltip: "zhuti1"
      }), b = D({
        type: r,
        tooltip: "useing"
      }), C = D({
        type: r,
        tooltip: "canUse"
      }), I = D({
        type: r,
        tooltip: "buy"
      }), k((S = t((_ = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "zhuti1", S, o(t)), i(t, "useing", x, o(t)), i(t, "canUse", B, o(t)), i(t, "buy", L, o(t)), t.buyNum = null, t._index = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.init = function(e, t, n) {
          void 0 === n && (n = !1), this._index = e + 1, this.buy.active = !1, this.useing.active = !1, this.canUse.active = !1;
          var i = v.getInstance().skin[e];
          n ? this.zhuti1.getComponent(l).setFrameByIndex(0) : (this.zhuti1.getComponent(l).setFrame("" + i.id), t ? (this.buy.active = !0, 2 == i.type ? (this.buy.getChildByName("video").active = !0, d.getInstance().skinLockVideo[this._index - 1] || (d.getInstance().skinLockVideo[this._index - 1] = 0), this.buy.getChildByName("Label").getComponent(c).string = d.getInstance().skinLockVideo[this._index - 1] + "/" + i.number) : (this.buy.getChildByName("icon").active = !0, this.buy.getChildByName("Label").getComponent(c).string = i.number + "", this.buyNum = i.number)) : d.getInstance().nowSkin == this._index ? this.useing.active = !0 : this.canUse.active = !0)
        }, a.buySkin = function() {
          var e = this;
          f.btn.play();
          var t = v.getInstance().skin[this._index - 1];
          3 == t.type ? d.getInstance().coin >= this.buyNum ? (d.getInstance().coin -= this.buyNum, d.getInstance().skinUnlockArr.push(this._index), d.getInstance().nowSkin = this._index, d.getInstance().save(), g.getInstance().emit(p.showSkin)) : h.instance.showTip("金币不足!") : y.instance.showRewardVideo((function(n) {
            n && (d.getInstance().skinLockVideo[e._index - 1] += 1, e.buy.getChildByName("Label").getComponent(c).string = d.getInstance().skinLockVideo[e._index - 1] + "/" + t.number, d.getInstance().skinLockVideo[e._index - 1] >= t.number && (d.getInstance().skinUnlockArr.push(e._index), d.getInstance().nowSkin = e._index, d.getInstance().save(), g.getInstance().emit(p.showSkin)))
          }), this, "解锁皮肤", m.isNoVideo, v.getInstance().SceneName)
        }, a.touchUse = function() {
          f.btn.play(), d.getInstance().nowSkin = this._index, g.getInstance().emit(p.showSkin)
        }, t
      }(u)).prototype, "zhuti1", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), x = t(_.prototype, "useing", [b], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), B = t(_.prototype, "canUse", [C], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), L = t(_.prototype, "buy", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), N = _)) || N)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/skinPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./skinItem.ts", "./ResManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.instantiate, u = e.Vec2, l = e.UITransform, d = e.v3, h = e.Sprite, g = e.gfx, f = e.Vec3, p = e.Component
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.GameEvent, w = e.GameAudioDef
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.default
    }, function(e) {
      N = e.default
    }],
    execute: function() {
      var _, S, x, B, L, k, D, P, A, T;
      a._RF.push({}, "01b0bVRPSZN0LA+4/EYrNju", "skinPop", void 0);
      var z = s.ccclass,
        M = s.property;
      e("default", (_ = M({
        type: r,
        tooltip: "content"
      }), S = M({
        type: r,
        tooltip: "item"
      }), x = M(r), B = M({
        type: r,
        tooltip: "gang"
      }), z((D = t((k = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "content", D, o(t)), i(t, "item", P, o(t)), i(t, "targetSprite", A, o(t)), i(t, "gang", T, o(t)), t.lastPos = null, t._data = null, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          b.getInstance().on(y.showSkin, this.showUI, this), this.targetSprite.on(r.EventType.TOUCH_MOVE, this.touchMove, this), this.showUI()
        }, a.showUI = function() {
          this.content.removeAllChildren();
          for (var e = 0; e < v.getInstance().skin.length + 1; e++) {
            var t = c(this.item);
            t.active = !0, t.parent = this.content, e == v.getInstance().skin.length ? t.getComponent(I).init(e, !0, !0) : C.getInstance().skinUnlockArr.indexOf(e + 1) >= 0 ? t.getComponent(I).init(e, !1, !1) : t.getComponent(I).init(e, !0, !1)
          }
          if (1 == C.getInstance().nowSkin) v.getInstance().skinAsset && (v.getInstance().skinAsset = null);
          else {
            var n = "img1";
            3 == C.getInstance().nowSkin && (n = "img2"), N.getInstance().loadRes("texture/" + n, "", (function(e, t) {
              e || (v.getInstance().skinAsset = t)
            }), this)
          }
        }, a.touchMove = function(e) {
          var t = e.getUILocation(),
            n = this.testValidPixelWidth(t.x, t.y),
            i = new u(n.rowWidth.midX, n.targetY);
          this.gang.getComponent(l).width = n.rowWidth.width;
          var o = 0;
          this.lastPos && (o = this.calculateOffsetAngle(this.lastPos, i)), this.lastPos = i;
          var a = d(t.x, t.y, 0);
          this.gang.setWorldPosition(a), this.gang.x = this.targetSprite.x + n.rowWidth.midX - this.targetSprite.getComponent(l).width / 2, this.gang.angle = (o + 90) % 90 / 10
        }, a.readValidPixels = function(e, t) {
          var n;
          void 0 === t && (t = !1);
          var i = e.getComponent(h);
          if (!i || !i.spriteFrame) return console.error("Sprite 组件或 spriteFrame 为空"), {
            buffer: null,
            width: 0,
            height: 0
          };
          var o = i.spriteFrame,
            a = o.texture,
            s = null == (n = a._getGFXDevice) ? void 0 : n.call(a),
            r = a.getGFXTexture(),
            c = o.rect,
            u = Math.floor(c.width),
            l = Math.floor(c.height),
            d = Math.floor(c.x),
            f = Math.floor(c.y);
          if (0 === u || 0 === l || !s || !r) return console.error("有效区域为空或 GFX 设备获取失败"), {
            buffer: null,
            width: 0,
            height: 0
          };
          var p = new Uint8Array(u * l * 4),
            m = new g.BufferTextureCopy;
          m.texOffset.x = d, m.texOffset.y = f, m.texExtent.width = u, m.texExtent.height = l, m.texExtent.depth = 1;
          try {
            s.copyTextureToBuffers(r, [p], [m])
          } catch (e) {
            return console.error("读取有效像素失败：", e), {
              buffer: null,
              width: 0,
              height: 0
            }
          }
          if (t)
            for (var v = 4 * u, y = Math.floor(l / 2), w = 0; w < y; w++)
              for (var b = w * v, C = (l - 1 - w) * v, I = 0; I < v; I++) {
                var N = [p[C + I], p[b + I]];
                p[b + I] = N[0], p[C + I] = N[1]
              }
          return p.every((function(e) {
            return 0 === e
          })) && console.warn("有效区域像素数据全为 0"), {
            buffer: p,
            width: u,
            height: l
          }
        }, a.getValidRowPixelWidth = function(e, t, n, i, o) {
          if (void 0 === o && (o = 10), !e) return {
            width: 0,
            midX: 0
          };
          if (i < 0 || i >= n) return console.warn("Y坐标 " + i + " 超出有效范围（0~" + (n - 1) + "）"), {
            width: 0,
            midX: 0
          };
          for (var a = i * t * 4, s = -1, r = -1, c = a; c < a + 4 * t; c += 4) {
            var u = (c - a) / 4;
            e[c + 3] > o && (-1 === s && (s = u), r = u)
          }
          var l = 0,
            d = 0;
          return -1 !== s && (l = r - s + 1, d = (s + r) / 2), {
            width: l,
            midX: d
          }
        }, a.convertWorldToTextureCoord = function(e, t, n) {
          var i = e.getComponent(h);
          if (!i || !i.spriteFrame) return console.error("Sprite 组件或 spriteFrame 为空"), {
            x: 0,
            y: 0
          };
          var o = i.spriteFrame,
            a = (o.texture, o.rect),
            s = e.getComponent(l).contentSize,
            r = new f(t, n, 0),
            c = e.getComponent(l).convertToNodeSpaceAR(r),
            u = Math.floor((c.x + s.width / 2) / s.width * a.width),
            d = Math.floor((-c.y + s.height / 2) / s.height * a.height);
          return {
            x: Math.max(0, Math.min(u, a.width - 1)),
            y: Math.max(0, Math.min(d, a.height - 1))
          }
        }, a.testValidPixelWidth = function(e, t) {
          var n = this.targetSprite;
          this._data || (this._data = this.readValidPixels(n));
          var i = this.convertWorldToTextureCoord(n, e, t).y,
            o = Math.max(0, Math.min(i, this._data.height - 1));
          return {
            rowWidth: this.getValidRowPixelWidth(this._data.buffer, this._data.width, this._data.height, o),
            targetY: o
          }
        }, a.calculateOffsetAngle = function(e, t) {
          var n = t.x - e.x,
            i = t.y - e.y;
          if (0 === n && 0 === i) return 0;
          var o = Math.atan2(i, n) * (180 / Math.PI);
          return o < 0 && (o += 360), Math.round(100 * o) / 100
        }, a.closeView = function() {
          w.btn.play(), m.getInstance().enableView(this.node, !1)
        }, t
      }(p)).prototype, "content", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), P = t(k.prototype, "item", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), A = t(k.prototype, "targetSprite", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), T = t(k.prototype, "gang", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), L = k)) || L)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/slot-content-item.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o, a, s, r, c, u;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }],
    execute: function() {
      var l, d, h, g, f, p, m, v, y;
      a._RF.push({}, "6544cCfBOJBD5N96dnYlLpd", "slot-content-item", void 0);
      var w = s.ccclass,
        b = s.property;
      e("SlotContentItem", (l = w("SlotContentItem"), d = b(r), h = b(c), g = b(r), l((m = t((p = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "activeNode", m, o(t)), i(t, "label", v, o(t)), i(t, "decoration", y, o(t)), t.data = void 0, t.groupName = void 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.setData = function(e, t) {
          this.data = e, this.groupName = t, this.label.string = e, this.setActive(!1)
        }, a.setActive = function(e) {
          this.activeNode.children[0].active = !e, this.activeNode.children[1].active = e
        }, t
      }(u)).prototype, "activeNode", [d], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), v = t(p.prototype, "label", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), y = t(p.prototype, "decoration", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), f = p)) || f)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/slot-group.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./slot-content-item.ts", "./slot.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.instantiate, u = e.Layout, l = e.Label, d = e.Component
    }, function(e) {
      h = e.SlotContentItem
    }, function(e) {
      g = e.Slot
    }],
    execute: function() {
      var f, p, m, v, y, w, b, C, I;
      a._RF.push({}, "95340rQTBdMlaNXkQDX8flb", "slot-group", void 0);
      var N = s.ccclass,
        _ = s.property;
      e("SlotGroup", (f = N("SlotGroup"), p = _(r), m = _(r), v = _(r), f((b = t((w = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "activeNode", b, o(t)), i(t, "contentNode", C, o(t)), i(t, "slotContentPrefab", I, o(t)), t.slots = void 0, t.groupName = "", t.isComplete = !1, t
        }
        n(t, e);
        var a = t.prototype;
        return a.setSlotCount = function(e) {
          this.slots = [], this.contentNode.children[0].active = !1;
          for (var t = 0; t < e; t++) {
            var n = c(this.contentNode.children[0]);
            n.setParent(this.contentNode), n.setPosition(0, 0, 0), n.active = !0;
            var i = n.getComponent(g),
              o = c(this.slotContentPrefab);
            o.setParent(i.content), o.active = !0, o.setPosition(0, 0, 0), i.group = this, i.contentItem = o.getComponent(h), this.slots.push(i)
          }
          this.contentNode.getComponent(u).updateLayout(!0)
        }, a.setAmswerGroup = function(e) {
          this.groupName = e;
          var t = this.activeNode.getComponentInChildren(l);
          t.string = e, t.node.active = !0;
          for (var n = 0; n < this.slots.length; n++) this.slots[n].contentItem.groupName == this.groupName && this.slots[n].contentItem.setActive(!0)
        }, a.complete = function(e) {
          this.activeNode.children[0].active = !1, this.activeNode.children[1].active = !0, this.isComplete = !0, this.setAmswerGroup(e)
        }, t
      }(d)).prototype, "activeNode", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), C = t(w.prototype, "contentNode", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), I = t(w.prototype, "slotContentPrefab", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), y = w)) || y)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/slot.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Vec3, u = e.tween, l = e.Component
    }],
    execute: function() {
      var d, h, g, f, p;
      a._RF.push({}, "11ad1W/U/BFrYlxLoGlWsug", "slot", void 0);
      var m = s.ccclass,
        v = s.property;
      e("Slot", (d = m("Slot"), h = v(r), d((p = t((f = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "content", p, o(t)), t.group = null, t.contentItem = null, t
        }
        return n(t, e), t.prototype.returnItem = function(e) {
          var t = this;
          this.contentItem = e;
          var n = c.distance(e.node.worldPosition, this.content.worldPosition) / 1e3;
          u(e.node).to(n, {
            worldPosition: this.content.worldPosition
          }, {
            easing: "expoOut"
          }).call((function() {
            e.node.setParent(t.content), e.node.setPosition(0, 0, 0), e.groupName == t.group.groupName && e.setActive(!0)
          })).start()
        }, t
      }(l)).prototype, "content", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), g = f)) || g)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Sound.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts"], (function(e) {
  var t, n, i, o, a;
  return {
    setters: [function(e) {
      t = e.createClass
    }, function(e) {
      n = e.cclegacy, i = e.loader, o = e.audioEngine
    }, function(e) {
      a = e.GameConstant
    }],
    execute: function() {
      n._RF.push({}, "ef1f3oRxghAZLjN5jZzRtjU", "Sound", void 0);
      var s = e("audioType", function(e) {
        return e.Effect = "Effect", e.Music = "Music", e
      }({}));
      e("Sound", function() {
        function e() {
          this.audioMap = void 0, this.curPlay = void 0, this.am = {}, this.audioMap = new Map, this.curPlay = new Map
        }
        var n = e.prototype;
        return n.getAudio = function(e) {
          if (this.audioMap.has(e)) return this.audioMap.get(e);
          this.loadAudio(e)
        }, n.loadAudio = function(e, t) {
          var n = this;
          void 0 === t && (t = function() {}), this.audioMap.has(e) || i.load({
            url: a.soundUrl + e + ".mp3",
            type: "mp3"
          }, (function(i, o) {
            o && (n.audioMap.set(e, o), t())
          }))
        }, n.play = function(e, t, n) {
          var i = this;
          void 0 === t && (t = !1), void 0 === n && (n = s.Effect);
          var a = this.getAudio(e);
          a ? n == s.Effect ? this.curPlay.set(e, o.playEffect(a, t)) : n == s.Music && this.curPlay.set(e, o.playMusic(a, t)) : this.loadAudio(e, (function() {
            n == s.Effect ? i.curPlay.set(e, o.playEffect(i.getAudio(e), t)) : n == s.Music && i.curPlay.set(e, o.playMusic(i.getAudio(e), t))
          }))
        }, n.getTime = function(e) {
          var t = 0;
          return this.curPlay.has(e) && (t = o.getDuration(this.curPlay.get(e))), t
        }, n.pauseEffect = function(e) {
          this.curPlay.has(e) && o.pauseEffect(this.curPlay.get(e))
        }, n.resumeEffect = function(e) {
          this.curPlay.has(e) && o.resumeEffect(this.curPlay.get(e))
        }, n.start = function() {}, t(e, null, [{
          key: "Instance",
          get: function() {
            return this.instance || (this.instance = new e), this.instance
          }
        }]), e
      }()).instance = void 0, n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/SpriteFrame.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o, a, s, r, c, u;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Sprite, c = e.SpriteFrame, u = e.Component
    }],
    execute: function() {
      var l, d, h, g, f, p;
      a._RF.push({}, "550d3xDQ8lOPq/sU3+XEySf", "SpriteFrame", void 0);
      var m = s.ccclass,
        v = s.property,
        y = s.menu,
        w = s.requireComponent;
      e("default", (l = w(r), d = y("UI/SpriteFrame"), h = v([c]), m(g = l(g = d((p = t((f = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "frames", p, o(t)), t._index = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.setFrame = function(e) {
          var t = this.frames.find((function(t) {
            return t.name == e
          }));
          t && (this.node.getComponent(r).spriteFrame = t)
        }, a.haveFrame = function(e) {
          return !!this.frames.find((function(t) {
            return t.name == e
          }))
        }, a.setFrameByIndex = function(e) {
          e >= this.frames.length && (e = this.frames.length - 1), e < 0 || (this._index = e, this.node.getComponent(r).spriteFrame = this.frames[e])
        }, t
      }(u)).prototype, "frames", [h], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return []
        }
      }), g = f)) || g) || g) || g)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Start.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./AdManager.ts", "./FMConfig.ts", "./GlobalConfig.ts", "./ConfigManager.ts", "./GlobalEventManager.ts", "./ResManager.ts", "./ViewManager.ts", "./gameModel.ts", "./GameConstant.ts", "./UserData.ts", "./env", "./Tools.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.director, a = e.view, s = e.ResolutionPolicy, r = e.sys, c = e.Component
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.GlobalEvent
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.GameConstant
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.PREVIEW
    }, function(e) {
      b = e.default
    }],
    execute: function() {
      var C;
      n._RF.push({}, "cdf45D9Or5MCrElHHUUpjhK", "Start", void 0);
      var I = i.ccclass;
      i.property, e("default", I(C = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).js = 0, t.js1 = 0, t
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {
          o.addPersistRootNode(this.node), this.isIPad() ? (console.log("ipad"), a.setDesignResolutionSize(750, 1334, s.FIXED_HEIGHT)) : (!r.isBrowser || w || r.isMobile || a.setDesignResolutionSize(750, 1334, s.SHOW_ALL), console.log("不是ipad"))
        }, i.isIPad = function() {
          return Math.max(screen.width, screen.height) / Math.min(screen.width, screen.height) < 1.6
        }, i.start = function() {
          g.getInstance().emit(d.startPreloaded), f.getInstance().preloadBundles(["prefabs_pop"], this.bundlePreloaded, this), u.instance.checkForUpdate(), g.getInstance().on("closeview", (function() {
            p.getInstance().clearAllView(), p.getInstance().uiParent = null
          }), this)
        }, i.loadConfig = function() {
          var e = this,
            t = l.getInstance().data.configsNeedPreload,
            n = t.findIndex((function(e) {
              return "configfm" === e.name
            }));
          if (n < 0) h.getInstance().loadSpecConfigs(t, this.configPreloaded, this);
          else {
            var i = l.getInstance().data.configsNeedPreload.splice(n, 1);
            h.getInstance().loadSpecConfigs(i, (function() {
              var n = h.getInstance().data.configfm,
                i = [];
              null == n || n.forEach((function(e) {
                i.push(e.priority)
              }));
              var o = b.randomByWeight(i),
                a = null;
              if (y.getInstance().versionData && (a = n.find((function(e) {
                  return e.versionName == y.getInstance().versionData.versionName
                }))), a || i.length > 0 && (a = n[o], y.getInstance().versionData = a), a) {
                m.getInstance().fileName = a.pngName, v.versionName = a.versionName;
                var s = ["URL", "check", "skin", "power", "URL_day", "dayPuzzleGift", "URL_p", "URL_sub"];
                ["level", "check", "skin", "power", "URL_day", "dayPuzzleGift", "URL_p", "URL_sub"].forEach((function(e, n) {
                  var i = t.find((function(t) {
                    return t.name == e
                  }));
                  i && (i.url = a[s[n]])
                }))
              }
              h.getInstance().loadSpecConfigs(t, e.configPreloaded, e)
            }), this)
          }
        }, i.bundlePreloaded = function() {
          var e = this;
          g.getInstance().emit(d.BundlePreloaded), h.getInstance().loadConfigs((function() {
            e.loadConfig()
          }), this), this.scenePreloaded()
        }, i.configPreloaded = function() {
          g.getInstance().emit(d.ConfigPreloaded)
        }, i.scenePreloaded = function() {
          g.getInstance().emit(d.LobbyScenePreloaded)
        }, i.update = function(e) {
          if (m.getInstance().initSuccess && m.getInstance().configFm && m.getInstance().configFm[0] && -1 != m.getInstance().configFm[0].ttAdTime) {
            var t = m.getInstance().configFm[0].ttAdTime;
            t > 0 && (this.js += e, this.js >= t && (console.log("开始调用1111", Date.now()), this.js = 0))
          }
        }, n
      }(c)) || C), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/StorageManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Singleton.ts", "./Encrypter.ts"], (function(e) {
  var t, n, i, o, a;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.sys
    }, function(e) {
      o = e.default
    }, function(e) {
      a = e.default
    }],
    execute: function() {
      n._RF.push({}, "4d1764MwIZPfafHyy/jZhO8", "StorageManager", void 0), e("default", function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        t(n, e);
        var o = n.prototype;
        return o.set = function(e, t, n) {
          void 0 === n && (n = !0);
          //修改为（加入 key 为空保护）
          if (!e || typeof e !== "string" || e.length === 0) {
            console.error("[Storage] 存储键名无效，丢弃本次存储:", e);
            return;
          }
        //
          var o;
          o = n ? JSON.stringify(t) : t, i.localStorage.setItem(a.aesEncode(e), a.aesEncode(o))
        }, o.get = function(e, t) {
          void 0 === t && (t = !0);
          var n = i.localStorage.getItem(a.aesEncode(e));
          if (n) {
            if (t) try {
              return JSON.parse(a.aesDecode(n))
            } catch (e) {
              return a.aesDecode(n)
            }
            return a.aesDecode(n)
          }
          return null
        }, o.remove = function(e) {
          i.localStorage.removeItem(a.aesEncode(e))
        }, o.clear = function() {
          i.localStorage.clear()
        }, n
      }(o)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/sureReStart.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./UserData.ts", "./Tools.ts", "./sdk-manager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.GameConstant, f = e.GameAudioDef, p = e.GameEvent, m = e.GameSceneName, v = e.GameViewDef
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.SdkManager
    }],
    execute: function() {
      var I, N, _, S, x, B, L, k, D, P, A, T, z, M;
      a._RF.push({}, "f0aecAl0VVGz48ASI0Bn2bd", "sureReStart", void 0);
      var R = s.ccclass,
        F = s.property;
      e("default", (I = F({
        type: r,
        tooltip: "tili"
      }), N = F({
        type: r,
        tooltip: "coin"
      }), _ = F({
        type: c,
        tooltip: "Label"
      }), S = F({
        type: r,
        tooltip: "resStart"
      }), x = F({
        type: r,
        tooltip: "tiliWz"
      }), B = F({
        type: r,
        tooltip: "coinWz"
      }), R((D = t((k = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "tili", D, o(t)), i(t, "coin", P, o(t)), i(t, "Label", A, o(t)), i(t, "resStart", T, o(t)), i(t, "tiliWz", z, o(t)), i(t, "coinWz", M, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          if (C.instance.reportCustomEvent("enter_lose", {
              version_id: g.version,
              level_id: w.getInstance().gameLv,
              game_mode: d.getInstance().SceneName,
              level_time: Math.floor(d.getInstance().gameTime),
              lose_type: "计时结束",
              level_version: g.versionName
            }), 2 == g.gameType) {
            var e = d.getInstance().type2Arr.day["price" + (d.getInstance().type2Arr._index + 1)].split(",");
            "4" == e[0] ? (this.tili.active = !0, this.coin.active = !1, this.resStart.getChildByName("tili").active = !0, this.resStart.getChildByName("coin").active = !1, this.tiliWz.active = !0, this.coinWz.active = !1) : (this.tili.active = !1, this.coin.active = !0, this.resStart.getChildByName("tili").active = !1, this.resStart.getChildByName("coin").active = !0, this.tiliWz.active = !1, this.coinWz.active = !0), this.Label.string = "-" + e[1]
          }
        }, a.touchFuhuo = function() {
          var e = this;
          f.btn.play(), h.instance.showRewardVideo((function(t) {
            t && (y.getInstance().emit(p.gameFuhuo), e.closeView())
          }), this, "复活", g.isNoVideo, d.getInstance().SceneName)
        }, a.restartGame = function() {
          if (f.btn.play(), 1 == g.gameType) w.getInstance().getGszVit().vit > 0 ? (w.getInstance().setGszVit(-1), b.startGame(m.gameScene)) : l.getInstance().show(v.addTiliPop);
          else if (2 == g.gameType) {
            var e = d.getInstance().type2Arr.day["price" + (d.getInstance().type2Arr._index + 1)].split(","),
              t = Number(e[1]);
            "4" == e[0] ? w.getInstance().getGszVit().vit >= t ? (w.getInstance().setGszVit(-t), b.startGame(m.gameScene)) : l.getInstance().show(v.addTiliPop) : (console.log(w.getInstance().coin, t, "11111111"), w.getInstance().coin >= t ? (w.getInstance().coin -= t, b.startGame(m.gameScene)) : l.getInstance().show(v.addCoinPop))
          } else 3 == g.gameType && b.startGame(m.pindouScene)
        }, a.gotoFuhuo = function() {
          f.btn.play(), l.getInstance().show(v.fuhuoPop), l.getInstance().enableView(this.node, !1)
        }, a.gotoLobby = function() {
          f.btn.play(), b.startGame(m.Lobby)
        }, a.closeView = function() {
          f.btn.play(), l.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "tili", [I], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), P = t(k.prototype, "coin", [N], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), A = t(k.prototype, "Label", [_], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), T = t(k.prototype, "resStart", [S], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), z = t(k.prototype, "tiliWz", [x], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), M = t(k.prototype, "coinWz", [B], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), L = k)) || L)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/tili.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Utils.ts", "./UserData.ts", "./gameModel.ts", "./ViewManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Sprite, a = e.Node, s = e.Label, r = e.Component
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.GameEvent, g = e.GameViewDef
    }, function(e) {
      f = e.default
    }],
    execute: function() {
      var p;
      n._RF.push({}, "e98d6q5kRhIFp9f7nQftfVK", "tili", void 0);
      var m = i.ccclass;
      i.property, e("default", m(p = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).Label = null, t.Label1 = null, t.add = null, t.coinLb = null, t.addCoin = null, t.js = 0, t
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {
          var e = this;
          this.Label = this.node.getChildByName("bg").getChildByName("Label"), this.Label1 = this.node.getChildByName("bg").getChildByName("Label1"), this.add = this.node.getChildByName("bg").getChildByName("add"), this.coinLb = this.node.getChildByName("coin").getChildByName("bg").getChildByName("Label"), this.addCoin = this.node.getChildByName("coin").getChildByName("add"), this.add.getComponent(o).enabled && this.add.on(a.EventType.TOUCH_END, this.touchend, this), this.addCoin.getComponent(o).enabled && this.addCoin.on(a.EventType.TOUCH_END, this.touchend1, this), f.getInstance().on(h.exchangeCoin, (function() {
            e.coinLb.getComponent(s).string = u.getInstance().coin + ""
          }), this), f.getInstance().on(h.subAct, (function() {
            e.showTili()
          }), this)
        }, i.start = function() {
          this.showTili(), this.coinLb.getComponent(s).string = u.getInstance().coin + ""
        }, i.update = function(e) {
          this.js += e, this.js >= 1 && (this.js = 0, this.showTili())
        }, i.touchend = function() {
          g.addTiliPop.data = {
            type: 1
          }, d.getInstance().show(g.addTiliPop)
        }, i.touchend1 = function() {
          g.addCoinPop.data = {
            type: 1
          }, d.getInstance().show(g.addCoinPop)
        }, i.showTili = function() {
          var e = u.getInstance().getGszVit(),
            t = l.getInstance().getTiliTime();
          if (this.Label.getComponent(s).string = e.vit + "", console.log(), e.addTime >= 0 && e.vit < e.max) {
            this.add.active = !0, this.add.getComponent(o).enabled && (this.Label1.active = !0);
            var n = c.formatSeconds(t - e.addTime).replace("_", ":");
            this.Label1.getComponent(s).string = n
          } else this.add.active = !1, this.Label1.active = !1, this.Label1.getComponent(s).string = "体力已满";
          u.getInstance().wxTiliTime && u.getInstance().wxTiliTime - Date.now() > 0 && (this.Label.getComponent(s).string = "无限", this.Label1.active = !0, this.Label1.getComponent(s).string = c.formatSeconds(Math.floor((u.getInstance().wxTiliTime - Date.now()) / 1e3)))
        }, n
      }(r)) || p), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/tipPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.instantiate, u = e.Label, l = e.tween, d = e.Vec3, h = e.Component
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameEvent, p = e.GameViewDef
    }, function(e) {
      m = e.default
    }],
    execute: function() {
      var v, y, w, b;
      a._RF.push({}, "845b5Y8h0BJZ743HvO0mSqJ", "tipPop", void 0);
      var C = s.ccclass,
        I = s.property;
      e("default", (v = I(r), C((b = t((w = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "gameNode", b, o(t)), t._index = 0, t._string = ["", ".", "..", "..."], t.num = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          m.getInstance().on(f.tipStr, this.showTip, this)
        }, a.start = function() {
          var e = this,
            t = c(this.gameNode);
          this.num += 1, t.active = !0, t.parent = this.node, t.getChildByName("Label").getComponent(u).string = p.tipPop.data._str, t.y = 0, l(t).show().to(1, {}).to(.6, {
            position: new d(this.gameNode.position.x, 180, 0)
          }).hide().call((function() {
            e.num -= 1, e.num <= 0 && e.closeView()
          })).start()
        }, a.showTip = function(e) {
          var t = this,
            n = c(this.gameNode);
          this.num += 1, n.active = !0, n.parent = this.node, n.getChildByName("Label").getComponent(u).string = e, n.y = 0, l(n).show().to(1, {}).to(.6, {
            position: new d(this.gameNode.position.x, 180, 0)
          }).hide().call((function() {
            t.num -= 1, t.num <= 0 && t.closeView()
          })).start()
        }, a.closeView = function() {
          g.getInstance().enableView(this.node, !1)
        }, t
      }(h)).prototype, "gameNode", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), y = w)) || y)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/TipWarningComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./AdManager.ts", "./ViewManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p, m;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Prefab, r = e._decorator, c = e.instantiate, u = e.director, l = e.Component
    }, function(e) {
      d = e.default, h = e.PlatformEvent
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.GameViewDef, p = e.GameEvent
    }, function(e) {
      m = e.default
    }],
    execute: function() {
      var v, y, w, b, C, I, N, _, S, x;
      a._RF.push({}, "66421aPZLNJ5abcUhXqGi6L", "TipWarningComponent", void 0);
      var B = r,
        L = B.ccclass,
        k = B.property,
        D = B.menu;
      e("default", (v = D("UI/TipWarningComponent"), y = k(s), w = k(s), L(b = v(((x = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "preFloatingTip", I, o(t)), i(t, "preLoading", N, o(t)), i(t, "viewGroup", _, o(t)), i(t, "viewZindex", S, o(t)), t.floatingTip = void 0, t.loadingView = void 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {
          t.instance = this, d.instance.on(h.VideoErr, this.onFloatingTip, this), d.instance.on(h.VideoShowOver, this.onVideoOver, this), d.instance.on(h.VideoShowing, this.onVideoShowing, this)
        }, a.start = function() {}, a.onFloatingTip = function(e) {
          this.showTip(e)
        }, a.onVideoShowing = function() {
          this.showLoading(!0)
        }, a.onVideoOver = function() {
          this.showLoading(!1)
        }, a.showTip = function(e) {
          g.getInstance().isShow(f.tipPop) ? m.getInstance().emit(p.tipStr, e) : (f.tipPop.data = {
            _str: e
          }, g.getInstance().show(f.tipPop))
        }, a.showLoading = function(e) {
          this.loadingView && this.loadingView.isValid ? this.loadingView.parent && (this.loadingView.active = e, this.loadingView.setSiblingIndex(this.loadingView.parent.children.length)) : (this.loadingView = c(this.preLoading), this.loadingView.setSiblingIndex(9999), this.loadingView.parent = u.getScene().getChildByName("Canvas"))
        }, t
      }(l)).instance = void 0, I = t((C = x).prototype, "preFloatingTip", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), N = t(C.prototype, "preLoading", [w], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), _ = t(C.prototype, "viewGroup", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), S = t(C.prototype, "viewZindex", [k], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 2
        }
      }), b = C)) || b) || b)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Tools.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./SceneManager.ts", "./Random.ts", "./AdManager.ts", "./TipWarningComponent.ts", "./GameConstant.ts", "./gameModel.ts", "./UserData.ts", "./GlobalEventManager.ts", "./UmSdk.ts", "./ConfigManager.ts"], (function(e) {
  var t, n, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B;
  return {
    setters: [function(e) {
      t = e.asyncToGenerator
    }, function(e) {
      n = e.cclegacy, o = e.Sprite, a = e.gfx, s = e.UITransform, r = e.Vec3, c = e.assetManager, u = e.SpriteFrame, l = e.Texture2D, d = e.Node, h = e.sp, g = e.log, f = e.director
    }, function(e) {
      p = e.default
    }, function(e) {
      m = e.default
    }, function(e) {
      v = e.default
    }, function(e) {
      y = e.default
    }, function(e) {
      w = e.GameConstant, b = e.GameSceneName, C = e.GameEvent
    }, function(e) {
      I = e.default
    }, function(e) {
      N = e.default
    }, function(e) {
      _ = e.default
    }, function(e) {
      S = e.UmSdk, x = e.TimeCycle
    }, function(e) {
      B = e.default
    }],
    execute: function() {
      n._RF.push({}, "7282atThNlGnrvBr4PQn7En", "Tools", void 0);
      var L = e("default", function() {
        function e() {}
        e.numToString = function(e) {
          for (var t = e, n = 0; t >= 1e4 && n < this.unitList.length;) t /= 1e4, n++;
          var i = t.toFixed(4),
            o = i.split(".");
          return 0 == n ? o[0] + "元" : "0000" == o[1] ? o[0] + this.unitList[n] + "元" : o[0] + this.unitList[n] + o[1] + this.unitList[n - 1] + "元"
        }, e.getClickLvUpMoney = function(e) {
          return (9 + (9 + 15 * (e + 1 - 1)) / 10) * (e >= 80 ? e / 30 * (10 * Math.pow(e / 80, e / 75)) : 1)
        }, e.getJingyingLvUpMoney = function(e, t) {
          return e[0] + e[1] * Math.pow(t * (t + 1) / 2, e[2])
        }, e.getJingyingLvUpAddMoney = function(e, t) {
          return e * (t + 1)
        }, e.getJingyingAllMoney = function(e, t) {
          return t * (t + 1) * e
        }, e.shuffle = function(e) {
          for (var t = e.length; t;) {
            var n = Math.floor(Math.random() * t--),
              i = [e[t], e[n]];
            e[n] = i[0], e[t] = i[1]
          }
          return e
        }, e.getUrlSprite = function(e, t) {
          c.loadRemote(w.imgUrl + t + ".jpg", (function(t, n) {
            var i = new u,
              o = new l;
            o.image = n, i.texture = o, e.spriteFrame = i
          }))
        }, e.startGame = function(e, t, n) {
          void 0 === t && (t = ""), void 0 === n && (n = null);
          var i = function() {
            console.log(f.getScene().name, "11111");
            var i = !1;
            if ("loading" != f.getScene().name && (_.getInstance().emit(C.showGc, {
                sceneName: e,
                callback: n
              }), i = !0), y.instance.onVideoShowing(), !i) {
              if (!p.getInstance().includes(e)) return void p.getInstance().preloadScene(e, t, (function(t) {
                t ? y.instance.showTip("场景加载失败") : (console.log(e, "加载场景"), p.getInstance().loadScene(e, n))
              }));
              p.getInstance().loadScene(e, n)
            }
          };
          1 == w.gameType && e == b.gameScene ? (console.log("加载"), this.loadConfig(i)) : 2 == w.gameType && e == b.gameScene ? (console.log("加载1111"), this.loadConfig(i)) : i()
        }, e.startGameByCall = function(e, t) {
          y.instance.onVideoShowing(), p.getInstance().includes(e) ? p.getInstance().loadScene(e, t) : p.getInstance().preloadScene(e, "", (function(n) {
            n ? y.instance.showTip("场景加载失败") : (console.log(e, "加载场景"), p.getInstance().loadScene(e, t))
          }))
        }, e.loadConfig = function(e) {
          if (1 == w.gameType) {
            var t = Math.ceil(N.getInstance().gameLv / 10);
            console.log("当前关卡:", t, I.getInstance().nowGameConfigNum, "111111"), I.getInstance().nowGameConfigNum != t ? c.loadRemote("https://cs.umgame.cn/PerlerBeads/" + w.versionName + "/" + t + ".json?t=" + Date.now(), (function(n, i) {
              console.log("配置", i), i && i.json && (I.getInstance().nowGameConfigNum = t, B.getInstance().data.level = i.json, I.getInstance().level = B.getInstance().data.level, e && e())
            })) : e && e()
          } else if (2 == w.gameType) {
            console.log("_levelName1111111", I.getInstance().type2Arr.day, I.getInstance().type2Arr._index);
            var n = I.getInstance().type2Arr.day["level" + (I.getInstance().type2Arr._index + 1)];
            console.log("_levelName", n), c.loadRemote("https://cs.umgame.cn/PerlerBeads/level_day/" + n + ".json?t=" + Date.now(), (function(t, n) {
              console.log("配置每日挑战", n), n && n.json && (I.getInstance().levelDay = n.json, e && e())
            }))
          } else e && e()
        }, e.loadBundle = function(t, n) {
          c.loadBundle(t, (function(i, o) {
            i ? console.log(i, t) : (e._bundleImg = o, n && n())
          }))
        }, e.getImg = function(t, n, i) {
          var o = this;
          e._bundleImg ? e._bundleImg.load(t, u, (function(e, n) {
            e ? console.log(t, e) : i(n)
          })) : this.loadBundle(n, (function() {
            o.getImg(t, n, i)
          }))
        }, e.http_post = function(e, t, n) {
          return void 0 === n && (n = 1e4), new Promise((function(i, o) {
            var a = new XMLHttpRequest;
            a.timeout = n, a.ontimeout = function() {
              o(new Error("请求超时（" + n + "ms）: " + e)), a.abort()
            }, a.onreadystatechange = function() {
              if (4 === a.readyState)
                if (a.status >= 200 && a.status < 300) try {
                  var e = JSON.parse(a.responseText);
                  i(e)
                } catch (e) {
                  i(a.responseText)
                } else o(new Error("请求失败（" + a.status + "）: " + a.statusText))
            }, a.onerror = function() {
              o(new Error("网络错误: 无法连接到 " + e))
            }, a.open("POST", e, !0), a.setRequestHeader("Content-Type", "application/json"), a.send(JSON.stringify(t))
          }))
        }, e.showNodeChildren = function(e, t, n, i) {
          void 0 === n && (n = !1), void 0 === i && (i = !0), e.children.forEach((function(e) {
            n ? e.name == t && (e.active = i) : "img" != e.name.slice(0, 3) && (e.active = e.name == t)
          }))
        }, e.sortArr = function(e) {
          e.sort((function(e, t) {
            return m.floatRange(0, 1) > .5 ? 1 : -1
          }))
        }, e.getUserId = function(e) {
          for (var t = "1234567890abcdefghijklmnopqrstuvwsyzABCDEFGHIJKLMNOPQRSTUVWXYZ", n = Date.now() + "", i = [], o = 0; o < n.length; o++) i.push(n[o]);
          for (o = 0; o < e; o++) i.push(t[Math.floor(Math.random() * t.length)]);
          i.sort((function(e, t) {
            return Math.random() > .5 ? 1 : -1
          }));
          var a = "";
          return i.forEach((function(e) {
            return a += e
          })), a
        }, e.playSpine = function(e, t, n) {
          var i;
          void 0 === n && (n = !0), (i = e instanceof d ? e.getComponent(h.Skeleton) : e).premultipliedAlpha = !1, i.loop = n, i.animation = t
        }, e.spineCallback = function(e, t) {
          e.getComponent(h.Skeleton).setCompleteListener(null), e.getComponent(h.Skeleton).setCompleteListener((function() {
            e.getComponent(h.Skeleton).setCompleteListener(null), t()
          }))
        }, e.getUserInfo = function(e) {
          var t = e.split("!fenge!"),
            n = "" + this.makeUserName(),
            i = "";
          return 2 == t.length && (n = t[0], "noImg" != t[1] && (i = t[1])), {
            userName: n,
            handImg: i
          }
        }, e.makeUserName = function() {
          var e = Math.round(Date.now() / 1e3) + "";
          return e.slice(e.length - 6, e.length)
        }, e.playzd = function(e) {
          void 0 === e && (e = !1), N.getInstance().data.zhengdon && v.instance.vibrate(e)
        }, e.OpenScene = function(e, t) {
          void 0 === t && (t = function() {}), p.getInstance().includes(e) ? p.getInstance().loadScene(e) : p.getInstance().preloadScene(e, "", (function(n) {
            n ? (y.instance.showTip("关卡加载失败，请检查网络状态并重新尝试"), t && t()) : p.getInstance().loadScene(e)
          }))
        }, e.OpenSceneShowLoading = function(e, t) {
          void 0 === t && (t = function() {}), p.getInstance().includes(e) ? p.getInstance().loadScene(e) : p.getInstance().preloadScene(e, "", (function(n) {
            n ? (y.instance.showTip("关卡加载失败，请检查网络状态并重新尝试"), t && t()) : p.getInstance().loadScene(e)
          }))
        }, e.feedBack = function() {
          var e = window.tt.getLogManager();
          e.debug("debug 日志"), e.info("info 日志"), e.log("log 日志"), e.warn("warn 日志"), e.error("error 日志")
        }, e.upDataRank = function(e, t) {
          if (window.tt && window.tt.setImRankData) {
            var n = {
              dataType: 0,
              value: e,
              extra: "",
              success: function() {
                console.log("成功上传")
              },
              fail: function(e) {
                console.log("setImRankData fail res: " + e.errMsg), console.log("失败")
              }
            };
            window.tt.setImRankData(n)
          } else window.wx && window.wx.setUserCloudStorage && S.instance.setRank(t, parseInt(e))
        }, e.getSubRank = function(e, t, n) {
          void 0 === n && (n = "default"), console.log("获取排行榜getRank" + e), window.tt ? (console.log("主域发送消息给TT开放域  getRank==openId=====", N.getInstance().openId, "   window[ tt]==", window.tt, "   ranktype==", e), window.tt.getOpenDataContext().postMessage({
            event: "getRank",
            openid: N.getInstance().openId,
            ranktype: e,
            zoneId: n,
            x: t.x,
            y: t.y,
            width: t.width,
            height: t.height
          })) : window.wx && (console.log("主域发送消息给WX开放域  getRank==openId=====", N.getInstance().openId, "   ranktype==", e), window.wx.postMessage({
            event: "getRank",
            openid: N.getInstance().openId,
            ranktype: e
          }))
        }, e.setRank = function() {
          var e = t(i().mark((function e(t, n, o) {
            var a;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return void 0 === o && (o = x.ALL), (new Date).getFullYear(), (new Date).getMonth(), (new Date).getDate(), e.next = 4, S.instance.getRank(t, 40, n, o);
                case 4:
                  (a = e.sent) && _.getInstance().emit(C.tzRank, a);
                case 6:
                case "end":
                  return e.stop()
              }
            }), e)
          })));
          return function(t, n, i) {
            return e.apply(this, arguments)
          }
        }(), e.log = function() {
          var e;
          (e = console).log.apply(e, arguments)
        }, e.setPos = function(e, t) {
          var n = e.getPosition();
          t.x && (n.x = t.x), t.y && (n.y = t.y), t.z && (n.z = t.z), e.setPosition(n)
        }, e.createImage = function(e, t) {
          c.loadRemote(t, {
            ext: ".png"
          }, (function(t, n) {
            if (t) return g(t);
            e.getComponent(o) && (e.getComponent(o).spriteFrame = u.createWithImage(n))
          }))
        }, e.subscribe = function(e) {
          return void 0 === e && (e = !1), new Promise((function(t) {
            window.wx ? e ? window.wx.requestSubscribeSystemMessage({
              msgTypeList: ["SYS_MSG_TYPE_WHATS_NEW"],
              success: function(e) {
                console.log(e), t("accept" === e.SYS_MSG_TYPE_WHATS_NEW)
              },
              fail: function(e) {
                console.log(e), t(!1)
              }
            }) : window.wx.requestSubscribeMessage({
              tmplIds: ["C3mTCjjWt_06lqeuoInhPZO3dSQ1A8CiSpLN0aI9l74"],
              success: function(e) {
                console.log("订阅成功:", e), t("accept" === e.C3mTCjjWt_06lqeuoInhPZO3dSQ1A8CiSpLN0aI9l74)
              },
              false: function(e) {
                console.log("订阅失败:", e), y.instance.showTip("订阅失败"), t(!1)
              },
              complete: function(e) {}
            }) : t(!0)
          }))
        }, e.randomByWeight = function(e) {
          if (0 === e.length) throw new Error("权重数组不能为空");
          var t = e.reduce((function(e, t) {
            if (t < 0) throw new Error("权重值不能为负数");
            return e + t
          }), 0);
          if (0 === t) throw new Error("权重总和不能为0");
          for (var n = Math.random() * t, i = 0, o = 0; o < e.length; o++)
            if (n < (i += e[o])) return o;
          return e.length - 1
        };
        var n = e.prototype;
        return n.readValidPixels = function(e, t) {
          var n;
          void 0 === t && (t = !1);
          var i = e.getComponent(o);
          if (!i || !i.spriteFrame) return console.error("Sprite 组件或 spriteFrame 为空"), {
            buffer: null,
            width: 0,
            height: 0
          };
          var s = i.spriteFrame,
            r = s.texture,
            c = null == (n = r._getGFXDevice) ? void 0 : n.call(r),
            u = r.getGFXTexture(),
            l = s.rect,
            d = Math.floor(l.width),
            h = Math.floor(l.height),
            g = Math.floor(l.x),
            f = Math.floor(l.y);
          if (0 === d || 0 === h || !c || !u) return console.error("有效区域为空或 GFX 设备获取失败"), {
            buffer: null,
            width: 0,
            height: 0
          };
          var p = new Uint8Array(d * h * 4),
            m = new a.BufferTextureCopy;
          m.texOffset.x = g, m.texOffset.y = f, m.texExtent.width = d, m.texExtent.height = h, m.texExtent.depth = 1;
          try {
            c.copyTextureToBuffers(u, [p], [m])
          } catch (e) {
            return console.error("读取有效像素失败：", e), {
              buffer: null,
              width: 0,
              height: 0
            }
          }
          if (t)
            for (var v = 4 * d, y = Math.floor(h / 2), w = 0; w < y; w++)
              for (var b = w * v, C = (h - 1 - w) * v, I = 0; I < v; I++) {
                var N = [p[C + I], p[b + I]];
                p[b + I] = N[0], p[C + I] = N[1]
              }
          return p.every((function(e) {
            return 0 === e
          })) && console.warn("有效区域像素数据全为 0"), {
            buffer: p,
            width: d,
            height: h
          }
        }, n.getValidRowPixelWidth = function(e, t, n, i, o) {
          if (void 0 === o && (o = 10), !e) return {
            width: 0,
            midX: 0
          };
          if (i < 0 || i >= n) return console.warn("Y坐标 " + i + " 超出有效范围（0~" + (n - 1) + "）"), {
            width: 0,
            midX: 0
          };
          for (var a = i * t * 4, s = -1, r = -1, c = a; c < a + 4 * t; c += 4) {
            var u = (c - a) / 4;
            e[c + 3] > o && (-1 === s && (s = u), r = u)
          }
          var l = 0,
            d = 0;
          return -1 !== s && (l = r - s + 1, d = (s + r) / 2), {
            width: l,
            midX: d
          }
        }, n.convertWorldToTextureCoord = function(e, t, n) {
          var i = e.getComponent(o);
          if (!i || !i.spriteFrame) return console.error("Sprite 组件或 spriteFrame 为空"), {
            x: 0,
            y: 0
          };
          var a = i.spriteFrame,
            c = (a.texture, a.rect),
            u = e.getComponent(s).contentSize,
            l = new r(t, n, 0),
            d = e.getComponent(s).convertToNodeSpaceAR(l),
            h = Math.floor((d.x + u.width / 2) / u.width * c.width),
            g = Math.floor((-d.y + u.height / 2) / u.height * c.height);
          return {
            x: Math.max(0, Math.min(h, c.width - 1)),
            y: Math.max(0, Math.min(g, c.height - 1))
          }
        }, n.calculateOffsetAngle = function(e, t) {
          var n = t.x - e.x,
            i = t.y - e.y;
          if (0 === n && 0 === i) throw new Error("两个点坐标重合，无法计算偏移角度");
          var o = Math.atan2(i, n) * (180 / Math.PI);
          return o < 0 && (o += 360), Math.round(100 * o) / 100
        }, e.lookAt = function(e, t) {
          var n = e,
            i = t,
            o = new r;
          r.subtract(o, i, n);
          var a = new r;
          r.normalize(a, o);
          var s = 180 * Math.atan2(o.y, o.x) / Math.PI;
          return s < 0 ? s + 360 : s
        }, e.getLastFiveDays = function() {
          for (var e = [], t = new Date, n = 0; n < 5; n++) {
            var i = new Date(t);
            i.setDate(t.getDate() - n);
            var o = i.getFullYear(),
              a = (i.getMonth() + 1).toString().padStart(2, "0"),
              s = i.getDate().toString().padStart(2, "0");
            e.push(o + "." + a + "." + s)
          }
          return e
        }, e
      }());
      L.unitList = ["", "万", "亿", "兆", "京", "垓", "姊", "穰", "沟", "涧", "正", "载", "极", "恒河沙", "阿僧祇", "那由他", "不思议", "无量", "大数", "天数", "无极", "弹指", "无间", "须臾", "虚", "仄", "净", "瞬息", "漠", "坞", "灵", "玉", "晶", "砂", "髓", "魄", "子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "乾", "坤", "震", "坎", "离", "艮", "兑", "天魁", "天罡", "天机", "天闲", "天勇", "天雄", "天孤", "天伤", "天玄", "天健", "天暗", "天佑", "天空", "天速"], L._bundleImg = null, n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/TT_Feed.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "388fbb5mBFCi79s/waMYBgU", "TT_Feed", void 0), e("TT_Feed", function() {
        function e() {}
        return e.checkLogin = function(e) {
          n.checkSession({
            success: function() {
              console.log("checkSession 未过期"), e()
            },
            fail: function() {
              console.log("checkSession 已过期，需要重新登录"), n.login({
                success: function(t) {
                  console.log("login 登录成功", t), e()
                },
                fail: function(e) {
                  console.log("login 登录失败", e)
                }
              })
            }
          })
        }, e.requestFeedSubscribe = function() {
          n.requestFeedSubscribe({
            type: "play",
            allScene: !0,
            success: function(e) {
              console.log("requestFeedSubscribe  success", e)
            },
            fail: function(e) {
              console.log("requestFeedSubscribe  fail", e)
            }
          })
        }, e.checkFeedSubscribeStatus = function() {
          e.checkLogin((function() {
            n.checkFeedSubscribeStatus({
              type: "play",
              allScene: !0,
              success: function(t) {
                console.log("checkFeedSubscribeStatus success:", t), t.status || n.onTouchEnd((function() {
                  console.log("tt touch end"), e.requestFeedSubscribe()
                }))
              },
              fail: function(e) {
                console.log("checkFeedSubscribeStatus fail", e)
              }
            })
          }))
        }, e.getLaunchOptions = function() {
          console.log("launch options-----------");
          var e = n.getLaunchOptionsSync();
          console.log("getLaunchOptionsSync:", e)
        }, e.report = function() {
          n.reportScene({
            sceneId: 7001,
            costTime: 350,
            success: function(e) {
              console.log("reportScene success", e)
            },
            fail: function(e) {
              console.log("reportScene fail", e)
            }
          })
        }, e
      }());
      var n = window.tt;
      t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UmSdk.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./index.mjs_cjs=&original=.js", "./index.js"], (function(e) {
  var t, n, o, a, s, r, c;
  return {
    setters: [function(e) {
      t = e.asyncToGenerator, n = e.createClass
    }, function(e) {
      o = e.cclegacy, a = e.UITransform, s = e.Rect, r = e.Button
    }, null, function(e) {
      c = e.default
    }],
    execute: function() {
      e("canAddShortcut", _), o._RF.push({}, "58546TAunFF3YTICMw/50Gq", "UmSdk", void 0);
      var u = ["1001", "1036", "1042"],
        l = ["1020"],
        d = ["3041"],
        h = ["1103", "1104"],
        g = ["1023", "1223"],
        f = ["眼已瞎，速来救！", "消除不了？建议卸载。", "妈妈再也不用担心我眼花了。", "通关靠的不是眼力，是玄学。", "救命，我的手指不听使唤了！", "胜负欲被点燃，谁都别想睡。", "检验是不是手残的时刻到了。"],
        p = [],
        m = [],
        v = e("subscribeTmplateId_wx", []),
        y = (e("contentIDs_tt", []), e("PlatformKey", function(e) {
          return e.WX = "wx", e.TT = "tt", e
        }({}))),
        w = e("SubscribeScene_TT", function(e) {
          return e[e.ALL = 4] = "ALL", e[e.OFFLINE = 1] = "OFFLINE", e[e.ENERGY = 2] = "ENERGY", e[e.IMPORTANT = 3] = "IMPORTANT", e
        }({})),
        b = e("TimeCycle", function(e) {
          return e[e.DAY = 0] = "DAY", e[e.WEEK = 1] = "WEEK", e[e.MONTH = 2] = "MONTH", e[e.ALL = 3] = "ALL", e[e.OTHER = 4] = "OTHER", e
        }({}));

      function C(e, t) {
        void 0 === t && (t = "&");
        var n = [];
        for (var i in e) {
          var o = e[i];
          o && n.push(i + "=" + encodeURIComponent(String(o)))
        }
        return n.join(t || "&")
      }

      function I(e) {
        if (!window.wx) return null;
        var t = window.wx.getSystemInfoSync(),
          n = t.screenWidth,
          i = t.screenHeight,
          o = n / 750,
          r = e.getComponent(a).contentSize,
          c = e.worldPosition,
          u = r.width * o,
          l = r.height * o,
          d = c.x * o - u / 2,
          h = i - c.y * o - l / 2;
        return new s(d, h, u, l)
      }

      function N(e) {
        return 0 === e.length ? null : e[Math.floor(Math.random() * e.length)]
      }

      function _() {
        if (!window.tt) return !1;
        var e = window.tt.getSystemInfoSync().appName;
        return ["Douyin", "douyin_lite", "aweme_hotsoon"].includes(e)
      }
      e("UmSdk", function() {
        function e() {
          this._inited = !1, this._logined = !1, this._platformKey = null, this._platform = null, this._gameId = null, this._storageKey = "", this._openid = "", this._authBtn = null, this._clubBtn = null, this._feedbackBtn = null, this._authBtnCb = null, this._launchScene = "", this._enterScene = "", this._video_id = "", this._interstitial_id = "", this._videoAd = null, this._canSave = !1
        }
        var o = e.prototype;
        return o.initSdk = function(n, o, a) {
          var s = this;
          return e.instance.log("sdk初始化开始"), new Promise(t(i().mark((function t(r) {
            var c, u, l, d, h, g, f;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (e.instance._platformKey = n, e.instance._platform = window[n], !e.instance._inited && e.instance._platform) {
                    t.next = 2;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("sdk初始化重复或非tt/wx小游戏环境", "inited:", e.instance._inited, "platform:", e.instance._platform), void r()));
                case 2:
                  return e.instance._gameId = o, e.instance._storageKey = "umsdk:" + o, e.instance._video_id = null != (c = null == a ? void 0 : a.video_id) ? c : "", e.instance._interstitial_id = null != (u = null == a ? void 0 : a.interstitial_id) ? u : "", e.instance._platformKey == y.WX && e.instance._platform && e.instance._platform.showShareMenu({
                    menus: ["shareAppMessage", "shareTimeline"]
                  }), e.instance._platformKey == y.TT && e.instance._platform.showShareMenu(), e.instance._launchScene = e.instance._platform.getLaunchOptionsSync().scene, e.instance._platform.onShow((function(e) {
                    s._enterScene = e.scene
                  })), (l = e.instance.getLocalStorage(e.instance._storageKey)) && (e.instance._openid = JSON.parse(l).openid), t.next = 7, e.instance.platform_checkSession();
                case 7:
                  if ((d = t.sent) && e.instance._openid) {
                    t.next = 23;
                    break
                  }
                  return e.instance.log("用户登陆过期或openid为空", "loginState:", d, "openid:", e.instance._openid), t.next = 12, e.instance.platform_login();
                case 12:
                  if (h = t.sent) {
                    t.next = 15;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("获取code失败"), void r()));
                case 15:
                  return s._logined = !0, e.instance.log(e.instance._platform, "登陆成功,code:", h), t.next = 18, e.instance.um_auth(h);
                case 18:
                  if (0 == (g = t.sent).c) {
                    t.next = 21;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("um_auth失败", g.m), void r()));
                case 21:
                  f = g.d, e.instance.setLocalStorage(e.instance._storageKey, f), e.instance._openid = f.openid, e.instance.log("um_auth成功,openid:", e.instance._openid);
                case 23:
                  return t.next = 25, e.instance.um_init();
                case 25:
                  e.instance._inited = !0, e.instance._canSave = !0, e.instance.log("sdk初始化完成"), r();
                case 29:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.getOpenId = function() {
          return e.instance._inited ? e.instance._openid : (e.instance.log("getOpenId失败", "---请先初始化sdk"), null)
        }, o.setUserDataOnline = function(n, o) {
          return void 0 === o && (o = !1), new Promise(t(i().mark((function t(a) {
            var s, r, u, l, d;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (!(e.instance._inited && e.instance._canSave || o)) {
                    t.next = 8;
                    break
                  }
                  return e.instance._canSave = !1, setTimeout((function() {
                    e.instance._canSave = !0
                  }), 3e4), s = n, r = c.enc.Utf8.parse("cl1NOrtWJU0gmVrA"), u = c.enc.Utf8.parse("X1KiSYx17wufTOkZ"), l = c.AES.encrypt(s, r, {
                    iv: u,
                    mode: c.mode.CBC,
                    padding: c.pad.Pkcs7
                  }).toString(), d = {
                    gid: e.instance._gameId,
                    uid: e.instance._openid,
                    game_archive: l
                  }, t.next = 5, e.instance.httpPost("https://gw.api.umgame.cn/api/v1/update_game_archive", d);
                case 5:
                  a(), t.next = 9;
                  break;
                case 8:
                  a();
                case 9:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.getUserDataOnline = function() {
          return new Promise(t(i().mark((function t(n) {
            var o, a, s, r, u;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (e.instance._inited) {
                    t.next = 2;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("getUserDataOnline失败", "---请先初始化sdk"), void n(null)));
                case 2:
                  return r = {
                    gid: e.instance._gameId,
                    uid: e.instance._openid
                  }, t.next = 5, e.instance.httpPost("https://gw.api.umgame.cn/api/v1/query_game_archive", r);
                case 5:
                  0 == (u = t.sent).c && null != u.d.game_archive ? n((o = u.d.game_archive, a = c.enc.Utf8.parse("cl1NOrtWJU0gmVrA"), s = c.enc.Utf8.parse("X1KiSYx17wufTOkZ"), c.AES.decrypt(o, a, {
                    iv: s,
                    mode: c.mode.CBC,
                    padding: c.pad.Pkcs7
                  }).toString(c.enc.Utf8))) : n(null);
                case 7:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.clearUserDataOnline = function() {
          var n = t(i().mark((function t() {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return t.next = 2, e.instance.setUserDataOnline("", !0);
                case 2:
                case "end":
                  return t.stop()
              }
            }), t)
          })));
          return function() {
            return n.apply(this, arguments)
          }
        }(), o.setRank = function() {
          var n = t(i().mark((function t(n, o) {
            var a, s;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (!e.instance._inited) {
                    t.next = 8;
                    break
                  }
                  return t.next = 3, e.instance.getUserInfo();
                case 3:
                  a = t.sent, s = {
                    gid: e.instance._gameId,
                    type: n,
                    score: o,
                    uid: e.instance._openid,
                    extra_data: JSON.stringify(a)
                  }, e.instance.httpPost("https://gw.api.umgame.cn/api/v1/upsert_common_ranking", s), t.next = 9;
                  break;
                case 8:
                  e.instance.log("setWorldRank失败", "---请先初始化sdk");
                case 9:
                case "end":
                  return t.stop()
              }
            }), t)
          })));
          return function(e, t) {
            return n.apply(this, arguments)
          }
        }(), o.getRank = function(n, o, a, s, r) {
          return new Promise(t(i().mark((function t(c) {
            var u, l, d, h, g, f, p, m, v, y, w, I, N, _, S, x, B, L;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (e.instance._inited) {
                    t.next = 2;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("getWorldRank失败", "---请先初始化sdk"), void c(null)));
                case 2:
                  h = new Date, g = h.getMonth() + 1, f = h.getDate(), p = h.getFullYear() + "-" + (g < 10 ? "0" + g : g) + "-" + (f < 10 ? "0" + f : f), m = "", t.t0 = s, t.next = t.t0 === b.ALL ? 6 : t.t0 === b.DAY ? 8 : t.t0 === b.WEEK ? 10 : t.t0 === b.MONTH ? 13 : t.t0 === b.OTHER ? 18 : 19;
                  break;
                case 6:
                  return u = "2026-01-01", l = p, d = "2026-01-01", m = p, t.abrupt("break", 19);
                case 8:
                  return u = p, l = p, d = p, m = p, t.abrupt("break", 19);
                case 10:
                  return (v = new Date).setDate(v.getDate() - (v.getDay() || 7) + 1), u = "2026-01-01", l = p, d = v.getFullYear() + "-" + String(v.getMonth() + 1).padStart(2, "0") + "-" + String(v.getDate()).padStart(2, "0"), m = p, t.abrupt("break", 19);
                case 13:
                  return (y = new Date).setDate(1), w = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0"), u = w, l = p, d = w, m = p, t.abrupt("break", 19);
                case 18:
                  u = r ? r.start : "2026-01-01", l = r ? r.end : p, d = r ? r.start : "2026-01-01", m = r ? r.end : p;
                case 19:
                  return I = "https://gw.api.umgame.cn/api/v1/query_common_ranking_list?" + C({
                    gid: e.instance._gameId,
                    type: n,
                    top_n: o,
                    created_at_begin: u,
                    created_at_end: l,
                    updated_at_begin: d,
                    updated_at_end: m,
                    page: 1,
                    page_size: o
                  }), t.next = 22, e.instance.httpGet(I);
                case 22:
                  if (0 != (N = t.sent).c) {
                    t.next = 41;
                    break
                  }
                  if (N.d && 0 != N.d.length) {
                    t.next = 26;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("排行榜为空", N), void c(null)));
                case 26:
                  if (e.instance.log("获取排行榜成功:", N.d), _ = N.d.map((function(e, t) {
                      var n = JSON.parse(e.extra_data),
                        i = n.userName,
                        o = n.userIcon;
                      return {
                        rank: t + 1,
                        name: i,
                        score: e.score,
                        profile: o,
                        uid: e.uid
                      }
                    })), !(S = _.find((function(t) {
                      return t.uid == e.instance._openid
                    })))) {
                    t.next = 32;
                    break
                  }
                  S.score != a && (S.score = a), t.next = 38;
                  break;
                case 32:
                  return t.next = 34, e.instance.getUserInfo();
                case 34:
                  x = t.sent, B = x.userName, L = x.userIcon, S = {
                    rank: -1,
                    name: B,
                    score: a,
                    profile: L,
                    uid: e.instance._openid
                  }, _.push(S);
                case 38:
                  _ = _.filter((function(e) {
                    return e.score
                  })), console.log(_), _.sort((function(e, t) {
                    return t.score - e.score
                  })), _.forEach((function(e, t) {
                    e.rank = t + 1
                  })), _.length > o && _.splice(o, _.length - o), S.rank = S.rank > o ? -1 : S.rank, c({
                    list: _,
                    mine: S
                  }), t.next = 42;
                  break;
                case 41:
                  e.instance.log("获取排行榜失败:", N), c(null);
                case 42:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.decryptData = function(n, o) {
          return new Promise(t(i().mark((function t(a) {
            var s, r;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (e.instance._inited) {
                    t.next = 2;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("decryptData失败", "---请先初始化sdk"), void a(null)));
                case 2:
                  return s = {
                    gid: e.instance._gameId,
                    uid: e.instance._openid,
                    data_tp: 1,
                    encrypted_obj: {
                      signature: "",
                      encrypted_data: n,
                      iv: o
                    }
                  }, t.next = 5, e.instance.httpPost("https://gw.api.umgame.cn/api/v1/wechat_decrypt_data", s);
                case 5:
                  (r = t.sent).d && r.d.raw_data ? a(r.d.raw_data) : a(null);
                case 7:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.checkIsSq = function() {
          var n = t(i().mark((function t() {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (e.instance._platformKey != y.WX || !e.instance._platform) {
                    t.next = 7;
                    break
                  }
                  return t.next = 3, e.instance.checkSetting();
                case 3:
                  if (!t.sent) {
                    t.next = 5;
                    break
                  }
                  return t.abrupt("return", !0);
                case 5:
                  t.next = 14;
                  break;
                case 7:
                  return t.next = 9, e.instance.checkSetting();
                case 9:
                  if (t.t0 = t.sent, t.t0) {
                    t.next = 12;
                    break
                  }
                  t.t0 = !e.instance._platform;
                case 12:
                  if (!t.t0) {
                    t.next = 14;
                    break
                  }
                  return t.abrupt("return", !0);
                case 14:
                  return t.abrupt("return", !1);
                case 15:
                case "end":
                  return t.stop()
              }
            }), t)
          })));
          return function() {
            return n.apply(this, arguments)
          }
        }(), o.bindAuthMethod = function() {
          var n = t(i().mark((function n(o, a) {
            var s;
            return i().wrap((function(n) {
              for (;;) switch (n.prev = n.next) {
                case 0:
                  if (e.instance._authBtnCb = a, e.instance._platformKey != y.WX || !e.instance._platform) {
                    n.next = 10;
                    break
                  }
                  return n.next = 3, e.instance.checkSetting();
                case 3:
                  if (!n.sent) {
                    n.next = 7;
                    break
                  }
                  e.instance.unbindAuthMethod(), o.off(r.EventType.CLICK, e.instance._authBtnCb, e.instance), o.on(r.EventType.CLICK, e.instance._authBtnCb, e.instance), n.next = 8;
                  break;
                case 7:
                  e.instance._authBtn ? e.instance._authBtn.show() : (s = I(o), e.instance._authBtn = e.instance._platform.createUserInfoButton({
                    type: "text",
                    text: "",
                    style: {
                      left: s.x,
                      top: s.y,
                      width: s.width,
                      height: s.height,
                      backgroundColor: "transparent"
                    }
                  }), e.instance._authBtn.onTap(t(i().mark((function t(n) {
                    return i().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          n.userInfo && (e.instance.log("获取用户授权成功"), e.instance.unbindAuthMethod(), o.off(r.EventType.CLICK, e.instance._authBtnCb, e.instance), o.on(r.EventType.CLICK, e.instance._authBtnCb, e.instance), e.instance._authBtnCb());
                        case 1:
                        case "end":
                          return t.stop()
                      }
                    }), t)
                  })))));
                case 8:
                  n.next = 11;
                  break;
                case 10:
                  o.off(r.EventType.CLICK, e.instance.ttGetUserInfo, e.instance), o.on(r.EventType.CLICK, e.instance.ttGetUserInfo, e.instance);
                case 11:
                case "end":
                  return n.stop()
              }
            }), n)
          })));
          return function(e, t) {
            return n.apply(this, arguments)
          }
        }(), o.unbindAuthMethod = function() {
          e.instance._authBtn && e.instance._authBtn.hide()
        }, o.bindGameClubMethodWX = function(t) {
          if (e.instance._platformKey == y.WX && e.instance._platform)
            if (e.instance._clubBtn) e.instance._clubBtn.show();
            else {
              var n = I(t);
              e.instance._clubBtn = e.instance._platform.createGameClubButton({
                type: "text",
                text: "",
                style: {
                  left: n.x,
                  top: n.y,
                  width: n.width,
                  height: n.height,
                  backgroundColor: "transparent"
                }
              }), e.instance._clubBtn.onTap((function() {
                e.instance.log("点击游戏圈按钮")
              }))
            }
        }, o.unbindGameClubMethodWX = function() {
          e.instance._clubBtn && e.instance._clubBtn.hide()
        }, o.bindFeedbackMethodWX = function(t) {
          if (e.instance._platformKey == y.WX && e.instance._platform)
            if (e.instance._feedbackBtn) e.instance._feedbackBtn.show();
            else {
              var n = I(t);
              e.instance._feedbackBtn = e.instance._platform.createFeedbackButton({
                type: "text",
                text: "",
                style: {
                  left: n.x,
                  top: n.y,
                  width: n.width,
                  height: n.height,
                  backgroundColor: "transparent"
                }
              }), e.instance._feedbackBtn.onTap((function() {
                e.instance.log("点击游戏圈按钮")
              }))
            }
        }, o.unbindFeedbackMethodWX = function() {
          e.instance._feedbackBtn && e.instance._feedbackBtn.hide()
        }, o.checkSubscribedFeedTT = function(n) {
          return new Promise(t(i().mark((function t(o) {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  e.instance._platformKey == y.TT && e.instance._platform ? e.instance._platform.checkFeedSubscribeStatus({
                    type: "play",
                    scene: n,
                    allScene: n == w.ALL,
                    success: function(e) {
                      o(e.status)
                    },
                    fail: function(t) {
                      e.instance.log(t.errMsg), o(!1)
                    }
                  }) : o(!1);
                case 1:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.checkSubscribedWX = function(n) {
          return new Promise(t(i().mark((function t(o) {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  e.instance._platformKey == y.WX && e.instance._platform ? e.instance._platform.getSetting({
                    withSubscriptions: !0,
                    success: function(e) {
                      var t = e.subscriptionsSetting.itemSettings;
                      t && t[n] && "accept" == t[n] ? o(!0) : o(!1)
                    },
                    fail: function(t) {
                      e.instance.log(t.errMsg), o(!1)
                    }
                  }) : o(!1);
                case 1:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.checkHasShortcut = function() {
          return new Promise(t(i().mark((function t(n) {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  e.instance._platformKey == y.TT && e.instance._platform && window.wx && "android" == window.wx.getSystemInfoSync().platform ? e.instance._platform.checkShortcut({
                    success: function(e) {
                      n(e.status)
                    },
                    fail: function(t) {
                      e.instance.log(t.errMsg), n(!1)
                    }
                  }) : n(!1);
                case 1:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.goSide = function() {
          e.instance._platform ? e.instance._platformKey == y.TT && e.instance._platform.checkScene({
            scene: "sidebar",
            success: function(t) {
              t.isExist && e.instance._platform.navigateToScene({
                scene: "sidebar",
                success: function(t) {
                  e.instance.log("navigate to scene success")
                },
                fail: function(t) {
                  e.instance.log("navigate to scene fail: ", t)
                }
              })
            },
            fail: function(t) {
              e.instance.log("check scene fail:", t)
            }
          }) : e.instance._launchScene = u[0]
        }, o.goshare = function() {
          return new Promise(t(i().mark((function t(n) {
            var o, a, s, r, c, u;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  e.instance._platform ? (e.instance._platformKey == y.TT && (o = "", p.length > 0 && (o = N(p)), a = "眼已瞎，速来救！", f.length > 0 && (a = N(f)), e.instance._platform.shareAppMessage({
                    templateId: o,
                    desc: a,
                    success: function() {
                      e.instance.log("分享成功"), n(!0)
                    },
                    fail: function(t) {
                      e.instance.log("分享失败"), n(!1)
                    }
                  })), e.instance._platformKey == y.WX && (s = "", r = "", m.length > 0 ? (c = N(m), s = c.id, r = c.url) : r = window.Canvas ? window.Canvas.toTempFilePathSync({
                    destWidth: 500,
                    destHeight: 400
                  }) : "", u = "眼已瞎，速来救！", f.length > 0 && (u = N(f)), e.instance._platform.shareAppMessage({
                    title: u,
                    imageUrlId: s,
                    imageUrl: r,
                    success: function() {
                      setTimeout((function() {
                        e.instance.log("分享成功"), n(!0)
                      }), 2e3)
                    },
                    fail: function(t) {
                      e.instance.log("分享失败"), n(!1)
                    }
                  }))) : n(!0);
                case 1:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.goSubscribeTT = function(n) {
          return new Promise(t(i().mark((function t(o) {
            var a;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (!e.instance._platform || e.instance._platformKey != y.TT) {
                    t.next = 10;
                    break
                  }
                  if (e.instance._logined) {
                    t.next = 6;
                    break
                  }
                  return t.next = 4, e.instance.platform_login();
                case 4:
                  if (t.sent) {
                    t.next = 6;
                    break
                  }
                  return t.abrupt("return", void o(!1));
                case 6:
                  a = {
                    type: "play"
                  }, n.scene && n.scene != w.ALL && n.contentIDs.length > 0 ? (a.scene = n.scene, a.contentIDs = n.contentIDs) : a.allScene = !0, a.success = function(t) {
                    e.instance.log(t.success), o(t.success)
                  }, a.fail = function(t) {
                    e.instance.log(t.errMsg), o(!1)
                  }, e.instance._platform.requestFeedSubscribe(a), t.next = 11;
                  break;
                case 10:
                  o(!1);
                case 11:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.tapGoSubscribeWX = function(n) {
          return new Promise(t(i().mark((function t(o) {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  e.instance._platform && e.instance._platformKey == y.WX && 0 != v.length ? e.instance._platform.requestSubscribeMessage({
                    tmplIds: n,
                    success: function(t) {
                      e.instance.log("订阅成功:", t), o(!0)
                    },
                    false: function(t) {
                      e.instance.log("订阅失败:", t), o(!1)
                    }
                  }) : o(!1);
                case 1:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.tapGoAddShortcutTT = function() {
          return new Promise(t(i().mark((function t(n) {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  e.instance._platform && e.instance._platformKey == y.TT && _() ? e.instance._platform.addShortcut({
                    success: function() {
                      e.instance.log("添加桌面成功"), n(!0)
                    },
                    false: function(t) {
                      e.instance.log("添加桌面失败:", t), n(!1)
                    }
                  }) : n(!1);
                case 1:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.shake = function(t) {
          void 0 === t && (t = !1), e.instance._platform && (t ? e.instance._platform.vibrateLong({}) : (this._platformKey == y.TT && e.instance._platform.vibrateShort({}), this._platformKey == y.WX && e.instance._platform.vibrateShort({
            type: "medium"
          })))
        }, o.playVideoAd = function(n) {
          return new Promise(t(i().mark((function t(o) {
            var a, s;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (e.instance._platform && (null == n || !n.gm)) {
                    t.next = 4;
                    break
                  }
                  o(!0), t.next = 8;
                  break;
                case 4:
                  if (s = null != (a = null == n ? void 0 : n.video_id) ? a : e.instance._video_id) {
                    t.next = 7;
                    break
                  }
                  return t.abrupt("return", (e.instance.log("视频id为空"), void o(!1)));
                case 7:
                  e.instance._videoAd || (e.instance._videoAd = e.instance._platform.createRewardedVideoAd({
                    adUnitId: s
                  }), e.instance._videoAd.onError((function(t) {
                    e.instance.log("视频广告加载失败", t), o(!1)
                  })), e.instance._videoAd.onClose((function(e) {
                    o(e && e.isEnded)
                  }))), e.instance._platformKey == y.TT ? e.instance._videoAd.show().then((function() {
                    e.instance.log("广告显示成功")
                  })).catch((function(t) {
                    e.instance.log("广告组件出现问题", t), e.instance._videoAd.load().then((function() {
                      e.instance.log("手动加载成功"), e.instance._videoAd.show()
                    })).catch((function(t) {
                      e.instance.log("手动加载失败", t)
                    }))
                  })) : e.instance._videoAd.load().then((function() {
                    e.instance.log("广告加载成功"), e.instance._videoAd.show().catch((function(t) {
                      console.log("视频播放失败,继续load", t), e.instance._videoAd.load().then((function() {
                        return e.instance._videoAd.show()
                      }))
                    }))
                  })).catch((function(t) {
                    e.instance.log("广告加载失败", t)
                  }));
                case 8:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.playInterstitialAd = function(t) {
          var n;
          if (e.instance._platform && (null == t || !t.gm)) {
            var i = null != (n = null == t ? void 0 : t.interstitial_id) ? n : e.instance._interstitial_id;
            if (i) {
              var o = e.instance._platform.createInterstitialAd({
                adUnitId: i
              });
              o.onError((function(t) {
                e.instance.log("插屏广告加载失败", t)
              })), o.show().then((function() {
                e.instance.log("插屏广告展示成功")
              })).catch((function(t) {
                e.instance.log("插屏广告展示失败", t)
              }))
            } else e.instance.log("插屏id为空")
          }
        }, o.checkSetting = function() {
          return new Promise((function(t) {
            e.instance._platform ? e.instance._platform.getSetting({
              success: function(e) {
                t(e.authSetting["scope.userInfo"])
              },
              fail: function() {
                t(!1)
              }
            }) : t(!1)
          }))
        }, o.ttGetUserInfo = function() {
          var n = t(i().mark((function t() {
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return t.next = 2, e.instance.checkSetting();
                case 2:
                  if (t.t0 = !t.sent, !t.t0) {
                    t.next = 5;
                    break
                  }
                  t.t0 = e.instance._platform;
                case 5:
                  if (!t.t0) {
                    t.next = 9;
                    break
                  }
                  e.instance._platform.getUserInfo({
                    success: function() {
                      e.instance._authBtnCb()
                    },
                    fail: function(t) {
                      e.instance.log(e.instance._platform, "获取用户授权失败", t), e.instance.setLocalStorage("UserInfoDeny", "1"), e.instance._platform.showModal({
                        title: "提示",
                        content: "需要授权才可展示排行榜",
                        success: function(t) {
                          t.confirm && e.instance._platform.openSetting()
                        }
                      })
                    }
                  }), t.next = 10;
                  break;
                case 9:
                  e.instance._authBtnCb();
                case 10:
                case "end":
                  return t.stop()
              }
            }), t)
          })));
          return function() {
            return n.apply(this, arguments)
          }
        }(), o.getUserInfo = function() {
          return new Promise(t(i().mark((function n(o) {
            var a, s, r, c;
            return i().wrap((function(n) {
              for (;;) switch (n.prev = n.next) {
                case 0:
                  if (s = e.instance.getLocalUserInfo(), r = s.userName, c = s.userIcon, !e.instance._platform) {
                    n.next = 11;
                    break
                  }
                  return n.next = 4, e.instance.checkSetting();
                case 4:
                  if (!n.sent) {
                    n.next = 8;
                    break
                  }
                  e.instance._platform.getUserInfo({
                    success: function(t) {
                      r = t.userInfo.nickName, c = t.userInfo.avatarUrl, e.instance.setLocalUserInfo({
                        userName: r,
                        userIcon: c
                      }), o({
                        userName: r,
                        userIcon: c
                      })
                    },
                    fail: (a = t(i().mark((function t(n) {
                      return i().wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                          case 0:
                            e.instance.log(e.instance._platform, "获取用户信息失败", n), o({
                              userName: r,
                              userIcon: c
                            });
                          case 1:
                          case "end":
                            return t.stop()
                        }
                      }), t)
                    }))), function(e) {
                      return a.apply(this, arguments)
                    })
                  }), n.next = 9;
                  break;
                case 8:
                  o({
                    userName: r,
                    userIcon: c
                  });
                case 9:
                  n.next = 12;
                  break;
                case 11:
                  o({
                    userName: r,
                    userIcon: c
                  });
                case 12:
                case "end":
                  return n.stop()
              }
            }), n)
          }))))
        }, o.getLocalUserInfo = function() {
          var t = "玩家_" + e.instance._openid,
            n = "",
            i = e.instance.getLocalStorage("UserInfo:" + this._gameId);
          if (i) {
            var o = JSON.parse(i);
            t = o.userName, n = o.userIcon
          }
          return {
            userName: t,
            userIcon: n
          }
        }, o.setLocalUserInfo = function(t) {
          var n = t.userName,
            i = t.userIcon;
          e.instance.setLocalStorage("UserInfo:" + this._gameId, {
            userName: n,
            userIcon: i
          })
        }, o.platform_checkSession = function() {
          return new Promise((function(t) {
            e.instance._platform.checkSession({
              success: function() {
                t(!0)
              },
              fail: function() {
                t(!1)
              }
            })
          }))
        }, o.platform_login = function() {
          return new Promise((function(t) {
            e.instance._platform.login({
              success: function(e) {
                t(e.code)
              },
              fail: function(n) {
                e.instance.log(e.instance._platform, "登录失败", n), t(null)
              }
            })
          }))
        }, o.um_auth = function(n) {
          var o = "https://gw.api.umgame.cn/api/v1/auth?" + C({
            gid: e.instance._gameId,
            code: n
          });
          return new Promise(t(i().mark((function t(n) {
            var a;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return t.next = 2, e.instance.httpGet(o);
                case 2:
                  a = t.sent, n(a || null);
                case 4:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.um_init = function() {
          return new Promise(t(i().mark((function t(n) {
            var o, a;
            return i().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return o = e.instance._platform.getLaunchOptionsSync(), a = {
                    sdkv: "1.0.0",
                    gid: e.instance._gameId,
                    uid: e.instance._openid,
                    unionid: "",
                    uinfo: {},
                    cid: parseInt(o.query.cid || 0),
                    utmsrc: o.query.utmsrc || "",
                    suid: o.query.suid || "",
                    ssid: o.query.ssid || "",
                    smid: parseInt(o.query.smid || 0),
                    clue_token: o.query.clue_token || "",
                    share_src_uid: o.query.share_src_uid || ""
                  }, t.next = 3, e.instance.httpPost("https://gw.api.umgame.cn/api/v1/init", a);
                case 3:
                  n();
                case 4:
                case "end":
                  return t.stop()
              }
            }), t)
          }))))
        }, o.httpGet = function(t) {
          return new Promise((function(n) {
            e.instance._platform ? e.instance._platform.request({
              url: t,
              method: "GET",
              data: {},
              success: function(t) {
                200 == t.statusCode ? n(t.data) : (e.instance.log("httpGet:请求失败,statusCode:", t.statusCode), n(null))
              },
              fail: function(t) {
                e.instance.log("httpGet:请求失败,err:", t), n(null)
              }
            }) : n(null)
          }))
        }, o.httpPost = function(t, n) {
          return void 0 === n && (n = {}), new Promise((function(i) {
            e.instance._platform ? e.instance._platform.request({
              url: t,
              method: "POST",
              data: n,
              success: function(n) {
                200 == n.statusCode ? i(n.data) : (e.instance.log("httpPost:请求失败,statusCode:", t, n.statusCode), i(null))
              },
              fail: function(n) {
                e.instance.log("httpPost:请求失败,err:", t, n), i(null)
              }
            }) : i(null)
          }))
        }, o.setLocalStorage = function(t, n) {
          e.instance._platform && e.instance._platform.setStorageSync(t, JSON.stringify(n))
        }, o.getLocalStorage = function(t) {
          return e.instance._platform ? e.instance._platform.getStorageSync(t) : null
        }, o.log = function() {
          for (var e, t = arguments.length, n = new Array(t), i = 0; i < t; i++) n[i] = arguments[i];
          (e = console).log.apply(e, ["[um-sdk]==========>"].concat(n))
        }, n(e, [{
          key: "isSideEnter",
          get: function() {
            var t = "",
              n = "";
            return e.instance._launchScene.length >= 4 && (t = e.instance._launchScene.substring(e.instance._launchScene.length - 4)), e.instance._enterScene.length >= 4 && (n = e.instance._enterScene.substring(e.instance._enterScene.length - 4)), !(!t && !n) && (e.instance._platformKey == y.TT && t && u.includes(t) || n && u.includes(n))
          }
        }, {
          key: "isFavoritesEnter",
          get: function() {
            var t = "",
              n = "";
            return e.instance._launchScene.length >= 4 && (t = e.instance._launchScene.substring(e.instance._launchScene.length - 4)), e.instance._enterScene.length >= 4 && (n = e.instance._enterScene.substring(e.instance._enterScene.length - 4)), !(!t && !n) && (e.instance._platformKey == y.WX && t && h.includes(t) || n && h.includes(n))
          }
        }, {
          key: "isDesktopEnter",
          get: function() {
            var t = "",
              n = "";
            return e.instance._launchScene.length > 4 && (t = e.instance._launchScene.substring(e.instance._launchScene.length - 4)), e.instance._enterScene.length > 4 && (n = e.instance._enterScene.substring(e.instance._enterScene.length - 4)), !(!t && !n) && (e.instance._platformKey == y.TT && t && l.includes(t) || n && l.includes(n) || e.instance._platformKey == y.WX && t && g.includes(t) || n && g.includes(n))
          }
        }, {
          key: "isFeedEnter",
          get: function() {
            var t = "",
              n = "";
            return e.instance._launchScene.length > 4 && (t = e.instance._launchScene.substring(e.instance._launchScene.length - 4)), e.instance._enterScene.length > 4 && (n = e.instance._enterScene.substring(e.instance._enterScene.length - 4)), !(!t || !n) && (t && d.includes(t) || n && d.includes(n))
          }
        }], [{
          key: "instance",
          get: function() {
            return e._instance || (e._instance = new e), e._instance
          }
        }]), e
      }())._instance = null, o._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/unlockPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./GameConstant.ts"], (function(e) {
  var t, n, i, o, a, s, r;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Component
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.GameAudioDef, r = e.GameViewDef
    }],
    execute: function() {
      var c;
      n._RF.push({}, "9515eAdUGNJwoYeVjDxXxC1", "unlockPop", void 0);
      var u = i.ccclass;
      i.property, e("default", u(c = function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {}, i.start = function() {}, i.gotoDaychallenge = function() {
          s.btn.play(), this.closeView(), a.getInstance().show(r.daychallenge)
        }, i.closeView = function() {
          s.btn.play(), a.getInstance().enableView(this.node, !1)
        }, n
      }(o)) || c), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UpdateBD.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "f6dd5DOZqhCs7nPeGTOvE4O", "UpdateBD", void 0), e("default", function() {
        function e() {
          this.updateManager = null
        }
        return e.prototype.checkForUpdate = function() {
          var t = this;
          this.updateManager || (this.updateManager = e.env.getUpdateManager()), this.updateManager.onUpdateReady((function() {
            e.env.showModal({
              title: "更新提示",
              content: "新版本已经准备好，是否重启小程序？",
              success: function(e) {
                e.confirm && t.updateManager.applyUpdate()
              }
            })
          })), this.updateManager.onUpdateFailed((function(t) {
            console.log("版本下载失败", t), e.env.showToast({
              title: "新版本下载失败，请稍后再试",
              icon: "none"
            })
          }))
        }, e
      }()).env = window.tt, t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UpdateWX.ts", ["cc"], (function(e) {
  var t;
  return {
    setters: [function(e) {
      t = e.cclegacy
    }],
    execute: function() {
      t._RF.push({}, "7da23O1caRLA64LNy9Yz0QI", "UpdateWX", void 0), e("default", function() {
        function e() {
          this.updateManager = null
        }
        return e.prototype.checkForUpdate = function() {
          var t = this;
          this.updateManager || (this.updateManager = e.env.getUpdateManager()), this.updateManager.onUpdateReady((function() {
            e.env.showModal({
              title: "更新提示",
              content: "新版本已经准备好，是否重启小程序？",
              success: function(e) {
                e.confirm && t.updateManager.applyUpdate()
              }
            })
          })), this.updateManager.onUpdateFailed((function(t) {
            console.log("版本下载失败原因", t), e.env.showToast({
              title: "新版本下载失败，请稍后再试",
              icon: "none"
            })
          }))
        }, e
      }()).env = window.wx, t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UserData.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserVariable.ts", "./GlobalEventManager.ts", "./Utils.ts", "./Tools.ts", "./GameConstant.ts", "./CryptoExt.ts", "./gameModel.ts", "./sdk-manager.ts", "./UmSdk.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f;
  return {
    setters: [function(e) {
      t = e.inheritsLoose, n = e.createClass
    }, function(e) {
      i = e.cclegacy, o = e.sys
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.default
    }, function(e) {
      r = e.default
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.GameEvent, l = e.GameConstant
    }, function(e) {
      d = e.CryptoExt
    }, function(e) {
      h = e.default
    }, function(e) {
      g = e.SdkManager
    }, function(e) {
      f = e.UmSdk
    }],
    execute: function() {
      i._RF.push({}, "ec22d2J18ZBJ5JtJI9kPaBW", "UserData", void 0);
      var p = function() {
        this.saveTime = void 0, this.UserID = void 0, this.userName = void 0, this.loadtime = void 0, this.dayFirstList = void 0, this.gameWinNum = void 0, this.gszVit = void 0, this.gszVitTime = void 0, this.isNewUser = !0, this.openid = void 0, this.zhengdon = void 0, this.isGetSceneRew = void 0, this.gameLv = 1, this.daojuNum = [0, 0, 0], this.isFirst = !0, this.isSzFirst = !0, this.firstHour = 0, this.dayDeskReward = !1, this.dayShowcbl = !1, this.dayShowdesk = !1, this.isGetDingyue = !1, this.isLoseshowDy = !1, this.isGetshare = !1, this.isGetshareReward = !1, this.secondaryVideo = [], this.secondaryArr = [], this.gameSaveData = [], this.saveOnlyId = null, this.isGetEnd = !1, this.dinyuejoin = !1, this.dinyuefuhuo = !1, this.videoNum = 0, this.mainId = 1, this.mainNum = 0, this.energy1 = -1, this.timer1 = 0, this.dayNum = 0, this.dayTzArr = [], this.dayTzRewardArr = [], this.suijiGetLv = !1, this.cblRedPoint = !1, this.shareRedPoint = !1, this.isFirstLose = !1, this.signDay = 0, this.signSuccess = !1, this.isDayshow2sign = !1, this.signVideoSuccess = !1, this.isfirstSign = !0, this.wxTiliTime = 0, this.rankLv = 0, this.getRewardLv = [], this.userType = 0, this.dayRankLv = 0, this.lobbyShowCp = 0, this.winShowCp = 0, this.coin = 0, this.colletArr = [], this.adData = [], this.colletLockArr = [], this.colletPassArr = [], this.colletVideoNumArr = [], this.levelPassLv = [], this.levelUnlockLv = [], this.unlockNum = 0, this.versionData = null, this.skinUnlockArr = [1], this.skinLockVideo = [], this.nowSkin = 1, this.pindouLv = 1, this.pdlevelPassLv = [], this.dayChanllengeData = [], this.isFirstWin = !1
      };
      e("default", function(e) {
        function i() {
          var t;
          return (t = e.call(this, l.GAMENAME || "pindou_0402_wx_gz_wf", i.defaultValue()) || this).data = void 0, t.saveTime = 0, t.data = t.value, t.data.loadtime && r.isNewDay(t.data.loadtime) && (r.isSameWeek(t.data.loadtime, Date.now()), t.data.loadtime = Date.now(), t.data.dayFirstList = [], t.data.dinyuejoin = !1, t.data.dayShowdesk = !1, t.data.dayShowcbl = !1, t.data.isGetSceneRew = !0, t.data.isGetshare = !1, t.data.isGetshareReward = !1, t.data.cblRedPoint = !1, t.data.shareRedPoint = !1, t.data.isLoseshowDy = !1, t.data.isFirstLose = !1, t.data.gszVit = 3, t.data.gszVitTime = 0, t.data.isDayshow2sign = !1, t.data.dayRankLv = 0, t.data.unlockNum = 0, t.data.isFirstWin = !1, i.getInstance().signSuccess && !i.getInstance().signVideoSuccess && (i.getInstance().signDay += 1), t.data.signVideoSuccess = !1, t.data.signSuccess = !1, 7 == i.getInstance().signDay && (i.getInstance().signDay = 0), t.data.isfirstSign = !0, r.isNewMonth(t.data.loadtime) && (t.data.dayTzArr = [], t.data.dayTzRewardArr = [], t.data.dayNum += h.getInstance().getLastMonthDays()), t.saveOnTime()), t
        }
        t(i, e), i.getInstance = function() {
          return i._instance || (i._instance = new i), i._instance
        }, i.defaultValue = function() {
          var e = new p;
          return e.saveTime = Date.now(), e.loadtime = Date.now(), e.UserID = "", e.userName = "", e.isGetSceneRew = !0, e.isNewUser = !0, e.gszVit = 3, e.gszVitTime = 0, e.loadtime = Date.now(), e.zhengdon = !0, e.dayFirstList = [], e.gameLv = 1, e.daojuNum = [0, 0, 0], e.isFirst = !0, e.isSzFirst = !0, e.firstHour = 0, e.dayDeskReward = !1, e.dayShowdesk = !1, e.dayShowcbl = !1, e.isGetDingyue = !1, e.isGetshare = !1, e.isGetshareReward = !1, e.cblRedPoint = !1, e.shareRedPoint = !1, e.gameSaveData = [], e.dinyuejoin = !1, e.dinyuefuhuo = !1, e.isGetEnd = !1, e.energy1 = -1, e.mainId = 1, e.mainNum = 0, e.videoNum = 0, e.dayTzArr = [], e.dayNum = 0, e.suijiGetLv = !1, e.isFirstLose = !1, e.secondaryArr = [], e.secondaryVideo = [], e.signDay = 0, e.signSuccess = !1, e.signVideoSuccess = !1, e.isfirstSign = !0, e.wxTiliTime = 0, e.rankLv = 0, e.isDayshow2sign = !1, e.isFirstWin = !1, e.getRewardLv = [], e.dayTzRewardArr = [], e.userType = 0, e.dayRankLv = 0, e.lobbyShowCp = 0, e.winShowCp = 0, e.coin = 0, e.colletArr = [], e.adData = [], e.colletLockArr = [], e.colletPassArr = [], e.colletVideoNumArr = [], e.levelPassLv = [], e.levelUnlockLv = [], e.unlockNum = 0, e.versionData = null, e.skinUnlockArr = [1], e.skinLockVideo = [], e.nowSkin = 1, e.pindouLv = 1, e.pdlevelPassLv = [], e.dayChanllengeData = [], e
        };
        var a = i.prototype;
        return a.getDataByDay = function(e) {
          return this.data.dayChanllengeData.find((function(t) {
            return t.day == e
          })) || null
        }, a.setDataByDay = function(e, t, n) {
          var i = this.data.dayChanllengeData.find((function(t) {
            return t.day == e
          }));
          i && (i.state[t] = n), this.save()
        }, a.startTimer = function() {
          this.timer <= 0 ? this.timer = Date.now() + h.getInstance().getTiliTime() : this.timer += h.getInstance().getTiliTime()
        }, a.saveOnTime = function() {
          if (this.save(), Date.now() - this.saveTime > 3e4 && (this.saveTime = Date.now(), console.log("可以存档"), h.getInstance().isHttpSdkInit && !o.isBrowser)) {
            var e = JSON.stringify(i.getInstance().data),
              t = d.aesEncrypt(e);
            console.log("存档"), f.instance.setUserDataOnline(t)
          }
        }, a.getGszVit = function() {
          var e = this.data.gszVit,
            t = h.getInstance().getTiliTime(),
            n = h.getInstance().getTiliMax();
          if (e < n) {
            var i = Date.now() - this.data.gszVitTime,
              o = Math.floor(i / 1e3 / t);
            (e = Math.min(n, e + o)) < n ? this.data.gszVitTime += 1e3 * o * t : this.data.gszVitTime = Date.now(), this.data.gszVit = e, this.saveOnTime()
          }
          return {
            vit: this.data.gszVit,
            max: n,
            addTime: Math.round((Date.now() - this.data.gszVitTime) / 1e3)
          }
        }, a.setGszVit = function(e) {
          h.getInstance().getTiliTime();
          var t = h.getInstance().getTiliMax(),
            n = this.getGszVit();
          if (e > 0) this.data.gszVit = n.vit + e;
          else {
            if (this.data.gszVit <= 0) return !1;
            var i = Math.max(0, n.vit + e);
            i == t - 1 && (this.data.gszVitTime = Date.now()), this.data.gszVit = i
          }
          return s.getInstance().emit(u.subAct), this.saveOnTime(), !0
        }, a.resData = function(e) {
          this.data.saveTime = e.saveTime ? e.saveTime : Date.now(), this.data.UserID = e.UserID ? e.UserID : "", this.data.userName = e.userName ? e.userName : "", this.data.isGetSceneRew = !e.isGetSceneRew || e.isGetSceneRew, this.data.gameWinNum = e.gameWinNum ? e.gameWinNum : 0, this.data.gszVit = e.gszVit ? e.gszVit : 3, this.data.gszVitTime = e.gszVitTime ? e.gszVitTime : 0, this.data.loadtime = e.loadtime ? e.loadtime : Date.now(), this.data.zhengdon = !0, this.data.gameLv = e.gameLv ? e.gameLv : 1, this.data.daojuNum = e.daojuNum ? e.daojuNum : [0, 0, 0], this.data.isFirst = e.isFirst, this.data.firstHour = e.firstHour ? e.firstHour : 0, this.data.dayDeskReward = !!e.dayDeskReward && e.dayDeskReward, this.data.dayShowcbl = !!e.dayShowcbl && e.dayShowcbl, this.data.isGetDingyue = !!e.isGetDingyue && e.isGetDingyue, this.data.dayFirstList = e.dayFirstList ? e.dayFirstList : [], this.data.isGetshare = !!e.isGetshare && e.isGetshare, this.data.isGetshareReward = !!e.isGetshareReward && e.isGetshareReward, this.data.gameSaveData = e.gameSaveData ? e.gameSaveData : [], this.data.saveOnlyId = e.saveOnlyId ? e.saveOnlyId : null, this.data.isLoseshowDy = !!e.isLoseshowDy && e.isLoseshowDy, this.data.dinyuejoin = !!e.dinyuejoin && e.dinyuejoin, this.data.dinyuefuhuo = !!e.dinyuefuhuo && e.dinyuefuhuo, this.data.isGetEnd = !!e.isGetEnd && e.isGetEnd, this.data.videoNum = e.videoNum ? e.videoNum : 0, this.data.mainId = e.mainId ? e.mainId : 1, this.data.mainNum = e.mainNum ? e.mainNum : 0, this.data.energy1 = e.energy ? e.energy : -1, this.data.timer1 = e.timer ? e.timer : 0, this.data.shareRedPoint = !!e.shareRedPoint && e.shareRedPoint, this.data.cblRedPoint = !!e.cblRedPoint && e.cblRedPoint, this.data.isFirstLose = !!e.isFirstLose && e.isFirstLose, this.data.isfirstSign = !0, this.data.secondaryArr = e.secondaryArr ? e.secondaryArr : [], this.data.secondaryVideo = e.secondaryVideo ? e.secondaryVideo : [], this.data.getRewardLv = e.getRewardLv ? e.getRewardLv : [], this.data.userType = e.userType ? e.userType : 0, this.data.rankLv = e.rankLv ? e.rankLv : 0, this.data.dayRankLv = e.dayRankLv ? e.dayRankLv : 0, this.data.dayTzRewardArr = e.dayTzRewardArr ? e.dayTzRewardArr : [], this.data.signDay = e.signDay ? e.signDay : 0, this.data.signSuccess = !!e.signSuccess && e.signSuccess, this.data.signVideoSuccess = !!e.signVideoSuccess && e.signVideoSuccess, this.data.isfirstSign = !e.isfirstSign || e.isfirstSign, this.data.wxTiliTime = e.wxTiliTime ? e.wxTiliTime : 0, this.data.isDayshow2sign = e.isDayshow2sign ? e.isDayshow2sign : 0, this.data.dayTzArr = e.dayTzArr ? e.dayTzArr : [], this.data.suijiGetLv = !!e.suijiGetLv && e.suijiGetLv, this.data.isNewUser = !!e.isNewUser && e.isNewUser, this.data.coin = e.coin ? e.coin : 0, this.data.colletVideoNumArr = e.colletVideoNumArr ? e.colletVideoNumArr : []
        }, n(i, [{
          key: "energy",
          get: function() {
            return this.data.energy1
          },
          set: function(e) {
            this.data.energy1 = e;
            var t = h.getInstance().getTiliTime(),
              n = h.getInstance().getTiliMax();
            if (this.data.energy1 < n && this.startTimer(), this.timer > 0 && this.data.energy1 < n) {
              var i = Date.now() - this.timer,
                o = Math.floor(i / 1e3 / t);
              this.data.energy1 = Math.min(n, this.data.energy1 + o), this.data.energy1 < n ? this.timer += 1e3 * o * t : this.timer = 0
            }
            this.saveOnTime()
          }
        }, {
          key: "dayTzArr",
          get: function() {
            return this.data.dayTzArr
          },
          set: function(e) {
            this.data.dayTzArr = e, this.saveOnTime()
          }
        }, {
          key: "dayChanllengeData",
          get: function() {
            return this.data.dayChanllengeData
          },
          set: function(e) {
            this.data.dayChanllengeData = e, this.saveOnTime()
          }
        }, {
          key: "skinLockVideo",
          get: function() {
            return this.data.skinLockVideo
          },
          set: function(e) {
            this.data.skinLockVideo = e, this.saveOnTime()
          }
        }, {
          key: "pdlevelPassLv",
          get: function() {
            return this.data.pdlevelPassLv
          },
          set: function(e) {
            this.data.pdlevelPassLv = e, this.saveOnTime()
          }
        }, {
          key: "skinUnlockArr",
          get: function() {
            return this.data.skinUnlockArr
          },
          set: function(e) {
            this.data.skinUnlockArr = e, this.saveOnTime()
          }
        }, {
          key: "adData",
          get: function() {
            return this.data.adData
          },
          set: function(e) {
            this.data.adData = e, this.saveOnTime()
          }
        }, {
          key: "versionData",
          get: function() {
            return this.data.versionData
          },
          set: function(e) {
            this.data.versionData = e, this.saveOnTime()
          }
        }, {
          key: "colletLockArr",
          get: function() {
            return this.data.colletLockArr
          },
          set: function(e) {
            this.data.colletLockArr = e, this.saveOnTime()
          }
        }, {
          key: "colletPassArr",
          get: function() {
            return this.data.colletPassArr
          },
          set: function(e) {
            this.data.colletPassArr = e, this.saveOnTime()
          }
        }, {
          key: "getRewardLv",
          get: function() {
            return this.data.getRewardLv
          },
          set: function(e) {
            this.data.getRewardLv = e, this.saveOnTime()
          }
        }, {
          key: "dayTzRewardArr",
          get: function() {
            return this.data.dayTzRewardArr
          },
          set: function(e) {
            this.data.dayTzRewardArr = e, this.saveOnTime()
          }
        }, {
          key: "levelPassLv",
          get: function() {
            return this.data.levelPassLv
          },
          set: function(e) {
            this.data.levelPassLv = e, this.saveOnTime()
          }
        }, {
          key: "levelUnlockLv",
          get: function() {
            return this.data.levelUnlockLv
          },
          set: function(e) {
            this.data.levelUnlockLv = e, this.saveOnTime()
          }
        }, {
          key: "lobbyShowCp",
          get: function() {
            return this.data.lobbyShowCp
          },
          set: function(e) {
            this.data.lobbyShowCp = e, this.saveOnTime()
          }
        }, {
          key: "unlockNum",
          get: function() {
            return this.data.unlockNum
          },
          set: function(e) {
            this.data.unlockNum = e, this.saveOnTime()
          }
        }, {
          key: "nowSkin",
          get: function() {
            return this.data.nowSkin
          },
          set: function(e) {
            this.data.nowSkin = e, this.saveOnTime()
          }
        }, {
          key: "coin",
          get: function() {
            return this.data.coin
          },
          set: function(e) {
            this.data.coin = e, s.getInstance().emit(u.exchangeCoin), this.saveOnTime()
          }
        }, {
          key: "winShowCp",
          get: function() {
            return this.data.winShowCp
          },
          set: function(e) {
            this.data.winShowCp = e, this.saveOnTime()
          }
        }, {
          key: "rankLv",
          get: function() {
            return this.data.rankLv
          },
          set: function(e) {
            this.data.rankLv = e, this.saveOnTime()
          }
        }, {
          key: "dayRankLv",
          get: function() {
            return this.data.dayRankLv
          },
          set: function(e) {
            this.data.dayRankLv = e, this.saveOnTime()
          }
        }, {
          key: "userType",
          get: function() {
            return this.data.userType
          },
          set: function(e) {
            this.data.userType = e, this.saveOnTime()
          }
        }, {
          key: "timer",
          get: function() {
            return this.data.timer1
          },
          set: function(e) {
            this.data.timer1 = e, this.saveOnTime()
          }
        }, {
          key: "videoNum",
          get: function() {
            return this.data.videoNum
          },
          set: function(e) {
            this.data.videoNum = e, this.saveOnTime()
          }
        }, {
          key: "dayNum",
          get: function() {
            return this.data.dayNum
          },
          set: function(e) {
            this.data.dayNum = e, this.saveOnTime()
          }
        }, {
          key: "mainId",
          get: function() {
            return this.data.mainId
          },
          set: function(e) {
            this.data.mainId = e, this.saveOnTime()
          }
        }, {
          key: "mainNum",
          get: function() {
            return this.data.mainNum
          },
          set: function(e) {
            this.data.mainNum = e, this.saveOnTime()
          }
        }, {
          key: "dayFirst",
          get: function() {
            return this.data.dayFirstList
          },
          set: function(e) {
            this.data.dayFirstList = e, this.saveOnTime()
          }
        }, {
          key: "colletArr",
          get: function() {
            return this.data.colletArr
          },
          set: function(e) {
            this.data.colletArr = e, this.saveOnTime()
          }
        }, {
          key: "colletVideoNumArr",
          get: function() {
            return this.data.colletVideoNumArr
          },
          set: function(e) {
            this.data.colletVideoNumArr = e, this.saveOnTime()
          }
        }, {
          key: "cblRedPoint",
          get: function() {
            return this.data.cblRedPoint
          },
          set: function(e) {
            this.data.cblRedPoint = e, this.saveOnTime()
          }
        }, {
          key: "isFirstLose",
          get: function() {
            return this.data.isFirstLose
          },
          set: function(e) {
            this.data.isFirstLose = e, this.saveOnTime()
          }
        }, {
          key: "secondaryArr",
          get: function() {
            return this.data.secondaryArr
          },
          set: function(e) {
            this.data.secondaryArr = e, this.saveOnTime()
          }
        }, {
          key: "secondaryVideo",
          get: function() {
            return this.data.secondaryVideo
          },
          set: function(e) {
            this.data.secondaryVideo = e, this.saveOnTime()
          }
        }, {
          key: "signDay",
          get: function() {
            return this.data.signDay
          },
          set: function(e) {
            this.data.signDay = e, this.saveOnTime()
          }
        }, {
          key: "signSuccess",
          get: function() {
            return this.data.signSuccess
          },
          set: function(e) {
            this.data.signSuccess = e, this.saveOnTime()
          }
        }, {
          key: "isDayshow2sign",
          get: function() {
            return this.data.isDayshow2sign
          },
          set: function(e) {
            this.data.isDayshow2sign = e, this.saveOnTime()
          }
        }, {
          key: "isFirstWin",
          get: function() {
            return this.data.isFirstWin
          },
          set: function(e) {
            this.data.isFirstWin = e, this.saveOnTime()
          }
        }, {
          key: "signVideoSuccess",
          get: function() {
            return this.data.signVideoSuccess
          },
          set: function(e) {
            this.data.signVideoSuccess = e, this.saveOnTime()
          }
        }, {
          key: "isfirstSign",
          get: function() {
            return this.data.isfirstSign
          },
          set: function(e) {
            this.data.isfirstSign = e, this.saveOnTime()
          }
        }, {
          key: "shareRedPoint",
          get: function() {
            return this.data.shareRedPoint
          },
          set: function(e) {
            this.data.shareRedPoint = e, this.saveOnTime()
          }
        }, {
          key: "dinyuejoin",
          get: function() {
            return this.data.dinyuejoin
          },
          set: function(e) {
            this.data.dinyuejoin = e, this.saveOnTime()
          }
        }, {
          key: "gameSaveData",
          get: function() {
            return this.data.gameSaveData
          },
          set: function(e) {
            this.data.gameSaveData = e, this.saveOnTime()
          }
        }, {
          key: "isFirst",
          get: function() {
            return this.data.isFirst
          },
          set: function(e) {
            this.data.isFirst = e, this.saveOnTime()
          }
        }, {
          key: "isSzFirst",
          get: function() {
            return this.data.isSzFirst
          },
          set: function(e) {
            this.data.isSzFirst = e, this.saveOnTime()
          }
        }, {
          key: "suijiGetLv",
          get: function() {
            return this.data.suijiGetLv
          },
          set: function(e) {
            this.data.suijiGetLv = e, this.saveOnTime()
          }
        }, {
          key: "isLoseshowDy",
          get: function() {
            return this.data.isLoseshowDy
          },
          set: function(e) {
            this.data.isLoseshowDy = e, this.saveOnTime()
          }
        }, {
          key: "isGetDingyue",
          get: function() {
            return this.data.isGetDingyue
          },
          set: function(e) {
            this.data.isGetDingyue = e, this.saveOnTime()
          }
        }, {
          key: "dayShowcbl",
          get: function() {
            return this.data.dayShowcbl
          },
          set: function(e) {
            this.data.dayShowcbl = e, this.saveOnTime()
          }
        }, {
          key: "dayDeskReward",
          get: function() {
            return this.data.dayDeskReward
          },
          set: function(e) {
            this.data.dayDeskReward = e, this.saveOnTime()
          }
        }, {
          key: "dayShowdesk",
          get: function() {
            return this.data.dayShowdesk
          },
          set: function(e) {
            this.data.dayShowdesk = e, this.saveOnTime()
          }
        }, {
          key: "openId",
          get: function() {
            return this.data.openid
          },
          set: function(e) {
            this.data.openid = e, this.saveOnTime()
          }
        }, {
          key: "firstHour",
          get: function() {
            return this.data.firstHour
          },
          set: function(e) {
            this.data.firstHour = e, this.saveOnTime()
          }
        }, {
          key: "wxTiliTime",
          get: function() {
            return this.data.wxTiliTime
          },
          set: function(e) {
            this.data.wxTiliTime = e, this.saveOnTime()
          }
        }, {
          key: "gameLv",
          get: function() {
            return this.data.gameLv
          },
          set: function(e) {
            g.instance.userSet({
              cur_level: e
            }), this.data.gameLv = e, this.saveOnTime()
          }
        }, {
          key: "pindouLv",
          get: function() {
            return this.data.pindouLv
          },
          set: function(e) {
            this.data.pindouLv = e, this.saveOnTime()
          }
        }, {
          key: "isGetSceneRew",
          get: function() {
            return this.data.isGetSceneRew
          },
          set: function(e) {
            this.data.isGetSceneRew = e, this.saveOnTime()
          }
        }, {
          key: "isNewUser",
          get: function() {
            return this.data.isNewUser
          },
          set: function(e) {
            this.data.isNewUser = e, this.saveOnTime()
          }
        }, {
          key: "isGetshare",
          get: function() {
            return this.data.isGetshare
          },
          set: function(e) {
            this.data.isGetshare = e, this.saveOnTime()
          }
        }, {
          key: "UserID",
          get: function() {
            return this.data.UserID
          },
          set: function(e) {
            this.data.UserID = e, this.saveOnTime()
          }
        }, {
          key: "userName",
          get: function() {
            return "" == this.data.userName && (this.data.userName = "" + c.makeUserName()), this.data.userName
          },
          set: function(e) {
            this.data.userName = e, this.saveOnTime()
          }
        }]), i
      }(a))._instance = void 0, i._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UserDataComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserStorage.ts", "./Audio.ts"], (function(e) {
  var t, n, i, o, a, s;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Component
    }, function(e) {
      a = e.default
    }, function(e) {
      s = e.default
    }],
    execute: function() {
      var r;
      n._RF.push({}, "8d1a0czDflPeYmPZiF/bvpm", "UserDataComponent", void 0);
      var c = i,
        u = c.ccclass;
      c.property, e("default", u(r = function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        t(n, e);
        var i = n.prototype;
        return i.onLoad = function() {
          a.getInstance().init(), new s
        }, i.start = function() {}, i.update = function(e) {}, n
      }(o)) || r), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UserStorage.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./Singleton.ts", "./StorageManager.ts"], (function(e) {
  var t, n, i, o, a;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator
    }, function(e) {
      o = e.default
    }, function(e) {
      a = e.default
    }],
    execute: function() {
      var s;
      n._RF.push({}, "4d39fMxMyJCkrqtr1l3eJSM", "UserStorage", void 0);
      var r = i,
        c = r.ccclass,
        u = (r.property, "userdata");
      e("default", c(s = function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).data = void 0, t.lastDataStr = {}, t
        }
        t(n, e);
        var i = n.prototype;
        return i.init = function() {
          var e;
          this.data || (this.data = null != (e = a.getInstance().get(u)) ? e : {})
        }, i.addData = function(e) {
          this.data[e.key] || (this.data[e.key] = e.value)
        }, i.set = function(e) {
          this.data[e.key] = e.value
        }, i.save = function() {
          var e = JSON.stringify(this.data);
          this.lastDataStr != e && (this.lastDataStr = e, a.getInstance().set(u, e, !1))
        }, i.get = function(e) {
          return this.data[e]
        }, n
      }(o)) || s), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/UserVariable.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./UserStorage.ts"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.createClass
    }, function(e) {
      n = e.cclegacy
    }, function(e) {
      i = e.default
    }],
    execute: function() {
      n._RF.push({}, "711bbwe6m1GMpzYzm8fh0k/", "UserVariable", void 0), e("default", function() {
        function e(e, t) {
          this.key = void 0, this._value = void 0, this.isNew = !1, this._listeners = [], this.key = e;
          var n = i.getInstance().get(e);
          for (var o in this._value = null != n ? n : t, t) null == this._value[o] && (this._value[o] = t[o]);
          this.isNew = null == n, this.key && i.getInstance().addData(this)
        }
        var n = e.prototype;
        return n.on = function(e, t) {
          this._listeners.push({
            listener: e,
            caller: t
          })
        }, n.off = function(e, t) {
          for (var n = this._listeners.length - 1; n >= 0; n--) {
            var i = this._listeners[n];
            if (i.caller == t && i.listener == e) {
              this._listeners.splice(n, 1);
              break
            }
          }
        }, n.clear = function(e) {
          for (var t = this._listeners.length - 1; t >= 0; t--) this._listeners[t].caller == e && this._listeners.splice(t, 1)
        }, n.clearAll = function() {
          this._listeners = []
        }, n.save = function(e) {
          void 0 === e && (e = !0), this.key && e && i.getInstance().save(), this.emit(this._value)
        }, n.emit = function() {
          for (var e = this._listeners.length - 1; e >= 0; e--) {
            var t = this._listeners[e];
            0 == t.caller.isValid && this._listeners.splice(e, 1)
          }
          for (var n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          for (e = 0; e < this._listeners.length; e++) {
            var a, s = this._listeners[e];
            (a = s.listener).call.apply(a, [s.caller].concat(i))
          }
        }, t(e, [{
          key: "value",
          get: function() {
            return this._value
          }
        }]), e
      }()), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/Utils.ts", ["cc", "./Random.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.cclegacy, n = e.Vec2, i = e.log, o = e.v2, a = e.tween, s = e.director, r = e.Animation, c = e.misc, u = e.RenderTexture
    }, function(e) {
      l = e.default
    }],
    execute: function() {
      t._RF.push({}, "b12f229S3tCXYQy3UTf8nTP", "Utils", void 0);
      var d = e("default", function() {
        function e() {}
        return e.getPoint = function(e, t, i, o) {
          for (var a = [], s = Math.PI / 180 * Math.round(360 / o), r = 0; r < o; r++) {
            var c = t + e * Math.sin(s * r),
              u = i + e * Math.cos(s * r);
            a.push(new n(c, u))
          }
          return a
        }, e.randomRange = function(e, t, n) {
          var i = Math.max(e, t),
            o = Math.min(e, t);
          if (null != n) {
            for (var a = [], s = o; s < i + 1; s++) n != s && a.push(s);
            return a[Math.floor(Math.random() * a.length)]
          }
          return Math.round(Math.random() * (i - o)) + o
        }, e.isNewMonth = function(e) {
          null == e && (e = 0);
          var t = new Date(e),
            n = new Date;
          return i(t.getFullYear(), t.getMonth(), t.getDate()), t.getFullYear() != n.getFullYear() || t.getMonth() != n.getMonth()
        }, e.randomMax = function(e) {
          return Math.round(Math.random() * e)
        }, e.floatRandomRange = function(e, t) {
          var n = Math.max(e, t),
            i = Math.min(e, t);
          return Math.random() * (n - i) + i
        }, e.vt2distance = function(e, t, n, i) {
          return Math.sqrt(Math.pow(e - n, 2) + Math.pow(t - i, 2))
        }, e.searchStr = function(e, t) {
          return e.indexOf(t) >= 0
        }, e.findChild = function(e, t) {
          return null
        }, e.getCenterVec2 = function(e, t) {
          return o()
        }, e.shake = function(e, t, n, i) {
          void 0 === t && (t = .1), void 0 === n && (n = 1), void 0 === i && (i = 5), this.shakeTween && this.shakeTween.stop(), this.shakeTween = a(e).repeat(n, a().by(t, {
            x: i,
            y: i
          }).by(t, {
            x: i,
            y: -i
          }).by(t, {
            x: -i,
            y: -i
          }).by(t, {
            x: -i,
            y: i
          }).by(t, {
            x: 0,
            y: 0
          })).start()
        }, e.fadeIn = function(e, t) {}, e.getTimeStr = function(e, t, n) {
          void 0 === t && (t = !1), void 0 === n && (n = ":");
          var i = "";
          if (t) {
            var o = Math.floor(e / 3600).toString();
            1 == o.length && (o = "0" + o), i = o + n
          }
          var a = Math.floor(e / 60 % 60).toString();
          1 == a.length && (a = "0" + a), i += a + n;
          var s = Math.floor(e % 60).toString();
          return 1 == s.length && (s = "0" + s), i + s
        }, e.getXdistance = function(e, t) {
          return Math.abs(e.x - t.x)
        }, e.isNewDay = function(e) {
          null == e && (e = 0);
          var t = new Date(e),
            n = new Date;
          return i(t.getFullYear(), t.getMonth(), t.getDate()), t.getFullYear() != n.getFullYear() || t.getMonth() != n.getMonth() || t.getDate() != n.getDate()
        }, e.transAngle = function(e) {
          return (360 + Math.floor(e) % 360) % 360
        }, e.isSameWeek = function(e, t) {
          var n = new Date(e),
            i = new Date(t),
            o = function(e) {
              var t = new Date(e.getFullYear(), 0, 1),
                n = (e.getTime() - t.getTime()) / 864e5;
              return Math.ceil((n + t.getDay() + 1) / 7)
            };
          return n.getFullYear() === i.getFullYear() && o(n) === o(i)
        }, e.updateNumberAnim = function(e, t, n, i, o, s) {
          void 0 === i && (i = 1);
          var r = {
            num: 0
          };
          r.num = e, n.string = r.num.toString(), a(r).to(i, {
            num: t
          }, {
            progress: function(e, t, i, o) {
              if (n && n.isValid) return n.string = Math.ceil(e + (t - e) * o).toString(), e + (t - e) * o
            }
          }).call((function() {
            o && o.call(s)
          })).start()
        }, e.isRemoteUrl = function(e) {
          return 0 == e.indexOf("http://") || 0 == e.indexOf("https://")
        }, e.processNumFormat = function(e) {
          var t = 0,
            n = Math.floor(e).toString();
          if (n.indexOf("e") >= 0 ? (n = n.substr(n.indexOf("e") + 2), t = Number(n) + 1) : t = n.length, t < 5) return this.fixNum(e, 2);
          var i = Math.floor((t - 1) / 3);
          return e /= Math.pow(1e3, i), this.fixNum(e, 2) + (null != this.units[i] ? this.units[i] : this.units[this.units.length - 1])
        }, e.fixNum = function(e, t) {
          if (t < this.getNumFloatBit(e)) {
            var n = Math.pow(10, t);
            return (e = Math.floor(e * n) / n).toString()
          }
          return e.toString()
        }, e.getNumFloatBit = function(e) {
          var t = 0,
            n = e.toString().split(".")[1];
          return n && (t = n.length), t
        }, e.pauseAllAnims = function() {
          s.getScene().getComponentsInChildren(r).forEach((function(e) {
            e.pause()
          }))
        }, e.resumeAllAnims = function() {
          s.getScene().getComponentsInChildren(r).forEach((function(e) {
            e.resume()
          }))
        }, e.sortPolygonPoints = function(e) {
          if (e && 0 != e.length) {
            for (var t = o(), n = 0, i = 0, a = 0; a < e.length; a++) n += e[a].x, i += e[a].y;
            t.x = Math.floor(n / e.length), t.y = Math.floor(i / e.length);
            for (var s = 0; s < e.length - 1; s++)
              for (var r = 0; r < e.length - s - 1; r++)
                if (this.polyComparePoints(e[r], e[r + 1], t)) {
                  var c = e[r];
                  e[r] = e[r + 1], e[r + 1] = c
                }
          }
        }, e.polyComparePoints = function(e, t, n) {
          if (e.x >= 0 && t.x < 0) return !0;
          if (0 == e.x && 0 == t.x) return e.y > t.y;
          var i = (e.x - n.x) * (t.y - n.y) - (t.x - n.x) * (e.y - n.y);
          return i < 0 || !(i > 0) && (e.x - n.x) * (e.x - n.x) + (e.y - n.y) * (e.y - n.y) > (t.x - n.x) * (t.x - n.x) + (t.y - n.y) * (t.y - n.y)
        }, e.deepCopy = function(e, t) {
          return Object.assign(e, t)
        }, e.lookAt = function(e, t, i) {
          if (void 0 === i && (i = 0), !t.equals(n.ZERO)) {
            var a = o(t).signAngle(o(1, 0));
            e.angle = -c.radiansToDegrees(a) + i
          }
        }, e.interectionPoint = function(e, t, n, i, o) {
          var a = (e.x - n.x) * (t.y - n.y) - (e.y - n.y) * (t.x - n.x),
            s = (e.x - i.x) * (t.y - i.y) - (e.y - i.y) * (t.x - i.x);
          if (a * s >= 0) return !1;
          var r = (n.x - e.x) * (i.y - e.y) - (n.y - e.y) * (i.x - e.x);
          if (r * (r + a - s) >= 0) return !1;
          if (o) {
            var c = r / (s - a),
              u = c * (t.x - e.x),
              l = c * (t.y - e.y);
            o.x = u + e.x, o.y = l + e.y
          }
          return !0
        }, e.weightRandom = function(e, t) {
          void 0 === t && (t = 0), t || e.forEach((function(e) {
            return t += e
          }));
          for (var n = 0, i = l.range(1, t), o = 0; o < e.length; o++) {
            if (i > n && i <= n + e[o]) return o;
            n += e[o]
          }
          return -1
        }, e.CollisionRejection = function(e, t, n, i) {}, e.vecToAngle = function(e) {
          if (!e.equals(n.ZERO)) {
            var t = o(e).signAngle(o(1, 0));
            return -c.radiansToDegrees(t)
          }
        }, e.setParent = function(e, t) {}, e.setTargetPosition = function(e, t, n) {}, e.accAdd = function(e, t) {
          var n, i, o;
          try {
            n = e.toString().split(".")[1].length
          } catch (e) {
            n = 0
          }
          try {
            i = t.toString().split(".")[1].length
          } catch (e) {
            i = 0
          }
          return (e * (o = Math.pow(10, Math.max(n, i))) + t * o) / o
        }, e.reverseVec = function(e) {
          if (e) return o(-e.x, -e.y)
        }, e.toChinesNum = function(t) {
          if (e.chinesWords[t]) return e.chinesWords[t];
          if (t > 10 && t < 20) {
            var n = t.toString().substring(1, 2);
            return e.chinesUnit[1] + e.chinesWords[n]
          }
          if (t > 10) {
            for (var i = "", o = t.toString(), a = 0; a < o.length; ++a) {
              var s = o.substring(a, a + 1),
                r = o.length - a - 1;
              i += e.chinesWords[s] + e.chinesUnit[r]
            }
            return i
          }
          return "零"
        }, e.toThousands = function(e) {
          return e.toString().replace(/(\d)(?=(?:\d{3})+$)/g, "$1,")
        }, e.rotateDirection = function(e) {
          if (!e || e.length < 3) return 1;
          for (var t = 0, n = 0, i = 0; i < e.length - 2; i++) {
            var o = this.area(e[i], e[i + 1], e[i + 2]);
            1 == o ? t++ : -1 == o && n++
          }
          return t >= n ? -1 : 1
        }, e.area = function(e, t, n) {
          var i = e.x * t.y - e.y * t.x + e.y * n.x - e.x * n.y + t.x * n.y - n.x * t.y;
          return i < 0 ? -1 : i > 0 ? 1 : 0
        }, e.snapshot = function(e) {
          return new u
        }, e.formatSeconds = function(e) {
          var t = Math.floor(e / 60),
            n = t + "";
          return t < 10 && (n = "0" + t), n + "_" + (e % 60).toString().padStart(2, "0")
        }, e
      }());
      d.shakeTween = void 0, d.units = ["", "K", "M", "B", "T", "aa", "ab", "ac", "ad", "ae", "af", "ag", "ah", "ai", "aj", "ak", "al", "am", "an"], d.chinesWords = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"], d.chinesUnit = ["", "十", "百", "千", "万", "亿", "十", "百", "千"], t._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ViewCacheComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Component
    }],
    execute: function() {
      var a;
      n._RF.push({}, "b5196Q+NBJBPIdAQsrk09e1", "ViewCacheComponent", void 0);
      var s = i,
        r = s.ccclass,
        c = (s.property, s.menu);
      e("default", r(a = c("UI/ViewCacheComponent")(a = function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        return t(n, e), n
      }(o)) || a) || a), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ViewCloseComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e.Button, r = e.Node, c = e._decorator, u = e.Component
    }, function(e) {
      l = e.default
    }],
    execute: function() {
      var d, h, g, f, p, m, v, y, w, b;
      a._RF.push({}, "91fcbuuuLxEZ6UQ8c/WUU0l", "ViewCloseComponent", void 0);
      var C = c,
        I = C.ccclass,
        N = C.property,
        _ = C.menu,
        S = C.requireComponent;
      e("default", (d = S(s), h = _("UI/ViewCloseComponent"), g = N({
        tooltip: "是否忽略界面缓存模式"
      }), f = N({
        tooltip: "是否忽略界面互斥模式"
      }), p = N({
        type: r,
        tooltip: "受影响的界面顶层节点"
      }), I(m = d(m = h((y = t((v = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "ignoreCache", y, o(t)), i(t, "ignoreExclusive", w, o(t)), i(t, "respondView", b, o(t)), t
        }
        n(t, e);
        var a = t.prototype;
        return a.start = function() {
          this.node.on("click", this.onClickClose, this)
        }, a.onClickClose = function() {
          l.getInstance().enableView(this.respondView, !1, !this.ignoreCache && null, !this.ignoreExclusive && null)
        }, t
      }(u)).prototype, "ignoreCache", [g], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), w = t(v.prototype, "ignoreExclusive", [f], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), b = t(v.prototype, "respondView", [p], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), m = v)) || m) || m) || m)), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ViewConstant.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i;
  return {
    setters: [function(e) {
      t = e.createClass
    }, function(e) {
      n = e.cclegacy
    }, function(e) {
      i = e.default
    }],
    execute: function() {
      n._RF.push({}, "c683dA7XcdOeJHQO1yaEDsh", "ViewConstant", void 0);
      var o = e("ViewConfig", function() {
          function e(e, t) {
            this.viewName = void 0, this.url = void 0, this.bundle = void 0, this.isLoading = !1, this.viewnode = void 0, this.data = {}, this.stackIndex = 0, this.pNode = void 0, this.url = e, this.bundle = t, this.viewName = e.substr(e.lastIndexOf("/") + 1)
          }
          return t(e, [{
            key: "node",
            get: function() {
              return this.viewnode
            },
            set: function(e) {
              this.viewnode = e, i.getInstance().emit("viewLoadEnd", this.node)
            }
          }]), e
        }()),
        a = e("ViewDef", (function() {}));
      a.FreeVitView = new o("prefab/ui/FreeVitView"), a.UnlimitedVitView = new o("prefab/ui/UnlimitVitView"), a.UserAgreementContentView = new o("prefab/ui/UserAgreementContentView"), a.UserAgreementView = new o("prefab/ui/UserAgreementView"), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ViewExclusiveComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e._decorator, o = e.Component
    }],
    execute: function() {
      var a;
      n._RF.push({}, "714c2PtOO9P4oePzHlj+xRe", "ViewExclusiveComponent", void 0);
      var s = i,
        r = s.ccclass,
        c = (s.property, s.menu);
      e("default", r(a = c("UI/ViewExclusiveComponent")(a = function(e) {
        function n() {
          return e.apply(this, arguments) || this
        }
        return t(n, e), n
      }(o)) || a) || a), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ViewManager.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./GameConstant.ts", "./ViewCacheComponent.ts", "./ViewExclusiveComponent.ts", "./ViewPopUpComponent.ts", "./ResManager.ts", "./Singleton.ts", "./GlobalEventManager.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h;
  return {
    setters: [function(e) {
      t = e.inheritsLoose
    }, function(e) {
      n = e.cclegacy, i = e.director, o = e.Vec3, a = e.instantiate
    }, function(e) {
      s = e.GameEvent
    }, function(e) {
      r = e.default
    }, function(e) {
      c = e.default
    }, function(e) {
      u = e.default
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.default
    }],
    execute: function() {
      n._RF.push({}, "bf134nKu8RDy6SI67reHAH4", "ViewManager", void 0), e("default", function(e) {
        function n() {
          for (var t, n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
          return (t = e.call.apply(e, [this].concat(i)) || this).uiParent = void 0, t.views = [], t.stackDatas = [], t
        }
        t(n, e);
        var d = n.prototype;
        return d.show = function(e, t, n, i) {
          h.getInstance().emit(s.openView), i && this.pushStackData(e);
          var o = e.node;
          o && o.isValid ? this.enableView(o, !0) : this.openView(e, t, n, i)
        }, d.close = function(e, t, n) {
          this.enableView(e.node, !1, t, n)
        }, d.enableView = function(e, t, n, i) {
          var o = this;
          if (e && e.active != t) {
            if (t) e.active = !0, this.isExclusive(e, i) && this.enableLastView(e, !1);
            else {
              var a = function() {
                  o.isExclusive(e, i) && o.enableLastView(e, !0), o.isCache(e, n) ? e.active = !1 : (e.removeFromParent(), e.destroy(), o.removeView(e))
                },
                r = e.getComponent(u);
              r || (r = e.getComponentInChildren(u)), r ? r.popOut(a, this) : a()
            }
            h.getInstance().emit(s.hideView)
          }
        }, d.clearAllView = function() {
          this.views = [], this.stackDatas = []
        }, d.isShow = function(e) {
          return e.node && e.node.isValid && e.node.active
        }, d.popStackView = function() {
          if (0 != this.stackDatas.length) {
            var e = this.stackDatas[0];
            this.show(e)
          }
        }, d.pushStackData = function(e) {
          this.stackDatas.indexOf(e) < 0 && this.stackDatas.push(e), e.stackIndex++
        }, d.openView = function(e, t, n, s) {
          var r = this;
          if (!(e.isLoading || s && this.stackDatas.indexOf(e) > 0)) {
            if (e.isLoading = !0, null != e.node) {
              var c = this.views.indexOf(e.node);
              c >= 0 && this.views.splice(c, 1)
            }
            if (e.bundle && e.bundle.includes("prefabs")) {
              var u = this.uiParent ? this.uiParent : i.getScene().getChildByName("Canvas");
              l.getInstance().loadPrefabByBundles(e.url, u, (function(i) {
                null != t && i.setSiblingIndex(t), e.isLoading = !1, e.node = i, r.isExclusive(i, n) && r.enableLastView(i, !1)
              }), new o(0, 0, 0), e.bundle)
            } else l.getInstance().loadRes(e.url, e.bundle, (function(o, s) {
              if (!o) {
                var c = a(s),
                  u = r.uiParent ? r.uiParent : i.getScene().getChildByName("Canvas");
                null != t && c.setSiblingIndex(t), u.addChild(c), e.isLoading = !1, e.node = c, r.addView(c), r.isExclusive(c, n) && r.enableLastView(c, !1)
              }
            }), this)
          }
        }, d.enableLastView = function(e, t) {
          var n = this.getLastView(e);
          n && n.isValid && this.enableView(n, t, !0, !1)
        }, d.addView = function(e) {
          this.views.push(e)
        }, d.removeView = function(e) {
          var t = this.views.indexOf(e);
          if (t >= 0 && this.views.splice(t, 1), (t = this.stackDatas.findIndex((function(t) {
              return t.node == e
            }))) >= 0) {
            var n = this.stackDatas[t];
            n.node = null, n.stackIndex--, n.stackIndex <= 0 && (n.stackIndex = 0), 0 == n.stackIndex && this.stackDatas.splice(t, 1), this.popStackView()
          }
        }, d.getLastView = function(e) {
          var t = this.views.indexOf(e) - 1;
          if (t >= 0) return this.views[t]
        }, d.isExclusive = function(e, t) {
          return null == t && null != e.getComponent(c) || t
        }, d.isCache = function(e, t) {
          return null == t && null != e.getComponent(r) || t
        }, n
      }(d)), n._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ViewPopPosComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Tween, c = e.Vec3, u = e.tween, l = e.v3, d = e.Component
    }],
    execute: function() {
      var h, g, f, p;
      a._RF.push({}, "aed21LXNnVKQ54c0o/89IGA", "ViewPopPosComponent", void 0);
      var m = s,
        v = m.ccclass,
        y = m.property,
        w = m.menu;
      e("default", v(h = w("UI/ViewPopPosComponent")((f = t((g = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "popInDuration", f, o(t)), i(t, "popOutDuration", p, o(t)), t.srcScale = 0, t.srcOpacity = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.onEnable = function() {
          this.popIn()
        }, a.popIn = function() {
          r.stopAllByTarget(this.node), this.node.scale = new c(0, 0, 1), u(this.node).to(this.popInDuration, {
            scale: new c(1, 1, 1),
            position: l(0, 0, 0)
          }, {
            easing: "backOut"
          }).start()
        }, a.popOut = function(e, t) {
          r.stopAllByTarget(this.node), u(this.node).to(this.popOutDuration, {
            scale: new c(0, 0, 1)
          }).call((function() {
            null == e || e.call(t)
          })).start()
        }, t
      }(d)).prototype, "popInDuration", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .3
        }
      }), p = t(g.prototype, "popOutDuration", [y], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .1
        }
      }), h = g)) || h) || h), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/ViewPopUpComponent.ts", ["./rollupPluginModLoBabelHelpers.js", "cc"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Tween, c = e.Vec3, u = e.tween, l = e.Component
    }],
    execute: function() {
      var d, h, g, f;
      a._RF.push({}, "24d73tiZVlK4ouLUeKPa+mu", "ViewPopUpComponent", void 0);
      var p = s,
        m = p.ccclass,
        v = p.property,
        y = p.menu;
      e("default", m(d = y("UI/ViewPopUpComponent")((g = t((h = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "popInDuration", g, o(t)), i(t, "popOutDuration", f, o(t)), t.srcScale = 0, t.srcOpacity = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {}, a.onEnable = function() {
          this.popIn()
        }, a.popIn = function() {
          r.stopAllByTarget(this.node), this.node.scale = new c(0, 0, 1), u(this.node).to(this.popInDuration, {
            scale: new c(1, 1, 1)
          }, {
            easing: "backOut"
          }).start()
        }, a.popOut = function(e, t) {
          r.stopAllByTarget(this.node), u(this.node).to(this.popOutDuration, {
            scale: new c(0, 0, 1)
          }).call((function() {
            null == e || e.call(t)
          })).start()
        }, t
      }(l)).prototype, "popInDuration", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .3
        }
      }), f = t(h.prototype, "popOutDuration", [v], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return .1
        }
      }), d = h)) || d) || d), a._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/winPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./AdManager.ts", "./GameConstant.ts", "./GlobalEventManager.ts", "./Tools.ts", "./UserData.ts", "./sdk-manager.ts", "./UmSdk.ts"], (function(e) {
  var t, n, o, a, s, r, c, u, l, d, h, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k, D, P;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, o = e.initializerDefineProperty, a = e.assertThisInitialized, s = e.asyncToGenerator
    }, function(e) {
      r = e.cclegacy, c = e._decorator, u = e.Label, l = e.Node, d = e.Sprite, h = e.UITransform, g = e.instantiate, f = e.color, p = e.UIOpacity, m = e.Layout, v = e.assetManager, y = e.Component
    }, function(e) {
      w = e.default
    }, function(e) {
      b = e.default
    }, function(e) {
      C = e.default
    }, function(e) {
      I = e.GameAudioDef, N = e.GameConstant, _ = e.GameSceneName, S = e.GameEvent, x = e.GameViewDef
    }, function(e) {
      B = e.default
    }, function(e) {
      L = e.default
    }, function(e) {
      k = e.default
    }, function(e) {
      D = e.SdkManager
    }, function(e) {
      P = e.UmSdk
    }],
    execute: function() {
      var A, T, z, M, R, F, G, U, E, V, O, j, H, W, K, Y;
      r._RF.push({}, "1c96cW2qlZP8oswct2/6SMx", "winPop", void 0);
      var q = c.ccclass,
        X = c.property;
      e("default", (A = X({
        type: u,
        tooltip: ""
      }), T = X({
        type: l,
        tooltip: ""
      }), z = X({
        type: l,
        tooltip: ""
      }), M = X({
        type: l,
        tooltip: ""
      }), R = X({
        type: l,
        tooltip: ""
      }), F = X({
        type: l,
        tooltip: ""
      }), G = X({
        type: l,
        tooltip: ""
      }), q((V = t((E = function(e) {
        function t() {
          for (var t, n = arguments.length, i = new Array(n), s = 0; s < n; s++) i[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(i)) || this, o(t, "wz", V, a(t)), o(t, "jinbi", O, a(t)), o(t, "gotoJb", j, a(t)), o(t, "diNode", H, a(t)), o(t, "imgNode", W, a(t)), o(t, "di1", K, a(t)), o(t, "img1", Y, a(t)), t.levelData = null, t.yx = null, t.imageAsset = null, t.SpriteFrame = null, t
        }
        n(t, e);
        var r = t.prototype;
        return r.onLoad = function() {
          1 != k.getInstance().nowSkin && (this.img1.getChildByName("img").getComponent(d).spriteAtlas = b.getInstance().skinAsset, this.img1.getChildByName("din").getComponent(d).spriteAtlas = b.getInstance().skinAsset)
        }, r.start = function() {
          var e = s(i().mark((function e() {
            var t, n;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return t = this, D.instance.reportCustomEvent("enter_win", {
                    version_id: N.version,
                    level_id: k.getInstance().gameLv,
                    game_mode: b.getInstance().SceneName,
                    level_time: Math.floor(b.getInstance().gameTime),
                    level_version: N.versionName
                  }), this.node.getChildByName("FX_CDTX01").active = !0, this.scheduleOnce((function() {
                    t.node.getChildByName("FX_CDTX01") && (t.node.getChildByName("FX_CDTX01").active = !1)
                  }), 5), 1 == N.gameType ? this.levelData = b.getInstance().getImgById(k.getInstance().gameLv) : 2 == N.gameType ? (this.levelData = b.getInstance().getDayChallenge(), k.getInstance().setDataByDay(b.getInstance().type2Arr.day.day, b.getInstance().type2Arr._index, 2)) : 3 == N.gameType && (this.levelData = b.getInstance().getPinDouById(k.getInstance().pindouLv)), k.getInstance().coin += b.getInstance().gameconfig[0].goldnumber, this.scheduleOnce((function() {
                    var e = {
                      type: 2,
                      nodePos: t.jinbi.getWorldPosition(),
                      gotoPos: t.gotoJb.getWorldPosition()
                    };
                    B.getInstance().emit(S.changeItem, e)
                  }), .5), this.wz.string = "+" + b.getInstance().gameconfig[0].goldnumber, k.getInstance().isNewUser && (k.getInstance().isNewUser = !1), 3 == N.gameType && (this.node.getChildByName("nextBtn").getChildByName("Label").getComponent(u).string = "返回首页"), 1 == N.gameType && (n = b.getInstance().configFm[0].levelNumber, k.getInstance().gameLv < n && (k.getInstance().gameLv += 1), k.getInstance().save()), k.getInstance().isFirstWin || (k.getInstance().isFirstWin = !0, window.tt && window.tt.canIUse("checkFeedSubscribeStatus") && window.tt.checkFeedSubscribeStatus({
                    type: "play",
                    scene: 3,
                    success: function(e) {
                      console.log(e, e.status), e && 0 == e.status && (D.instance.reportCustomEvent("buttonevent", {
                        version: N.version,
                        LVid: b.getInstance().gamelv,
                        gamemode: b.getInstance().SceneName,
                        button: "订阅胜利进入",
                        ab_test: k.getInstance().userType
                      }), w.getInstance().show(x.dingyuePop))
                    },
                    fail: function(e) {
                      console.log(e.errMsg)
                    }
                  })), k.getInstance().mainNum += 1, b.getInstance().isShowFp = !0, k.getInstance().rankLv += 1, void 0 !== k.getInstance().dayRankLv ? k.getInstance().dayRankLv += 1 : k.getInstance().dayRankLv = 1, e.next = 9, P.instance.checkIsSq();
                case 9:
                  if (e.t0 = e.sent, !e.t0) {
                    e.next = 12;
                    break
                  }
                  b.getInstance().checkIsOpenUser() || (P.instance.setRank(3, k.getInstance().rankLv), P.instance.setRank(4, k.getInstance().dayRankLv));
                case 12:
                  1 == N.gameType || 2 == N.gameType && k.getInstance().dayTzArr.indexOf(N.nowTzDay) < 0 && (k.getInstance().data.dayTzArr.push(N.nowTzDay), k.getInstance().save()), k.getInstance().save(), b.getInstance().isZidon && this.scheduleOnce((function() {
                    t.jixuGame()
                  }), 2), B.getInstance().emit(S.openWin), this.showImgGroup();
                case 17:
                case "end":
                  return e.stop()
              }
            }), e, this)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(), r.showImgGroup = function() {
          var e = this,
            t = this.levelData.levelData.length,
            n = 400 / (120 * this.levelData.levelData[0].split(",").length),
            i = 400 / (120 * t),
            o = Math.min(i, n),
            a = Number(o.toFixed(2));
          this.diNode.getComponent(h).width = 120 * this.levelData.levelData[0].split(",").length, this.imgNode.getComponent(h).width = 120 * this.levelData.levelData[0].split(",").length, this.diNode.setScale(a, a, 1), this.imgNode.setScale(a, a, 1);
          for (var s = 0; s < this.levelData.levelData.length; s++)
            for (var r = this.levelData.levelData[s].split(","), c = 0; c < r.length; c++) {
              var u = r[c],
                l = g(this.di1);
              l.active = !0, l.parent = this.diNode;
              var v = g(this.img1);
              v.active = !0, v.parent = this.imgNode, 3 == k.getInstance().nowSkin ? (v.getChildByName("img").getComponent(d).spriteFrame = v.getChildByName("img").getComponent(d).spriteAtlas.getSpriteFrame(b.getInstance().imgName[u] + "2"), v.getChildByName("din").active = !0, v.getChildByName("din").y = 0, v.getChildByName("din").getComponent(d).spriteFrame = v.getChildByName("img").getComponent(d).spriteAtlas.getSpriteFrame(b.getInstance().imgName[u] + "2_1")) : 1 == k.getInstance().nowSkin ? (v.getChildByName("din").active = !1, v.getChildByName("img").getComponent(d).spriteFrame = v.getChildByName("img").getComponent(d).spriteAtlas.getSpriteFrame(b.getInstance().imgName[u] + "1")) : (v.getChildByName("din").active = !1, v.getChildByName("img").getComponent(d).color = f().fromHEX("#ffffff"), v.getChildByName("img").getComponent(d).spriteFrame = v.getChildByName("img").getComponent(d).spriteAtlas.getSpriteFrame(b.getInstance().imgName[u] + "4")), Number(r[c]) ? 2 != k.getInstance().nowSkin && (l.getComponent(d).color = f().fromHEX(b.getInstance().colorArr[Number(u)])) : (l.getComponent(p).opacity = 0, v.getComponent(p).opacity = 0)
            }
          this.scheduleOnce((function() {
            e.imgNode.getComponent(m).enabled = !1, e.diNode.getComponent(m).enabled = !1
          }))
        }, r.shuangBei = function() {
          C.instance.vibrate(), this.scheduleOnce((function() {
            C.instance.vibrate()
          }), .1), I.btn.play(), C.instance.showRewardVideo((function(e) {
            e && (b.getInstance().getLvData() && (k.getInstance().coin += 2 * b.getInstance().gameconfig[0].goldnumber), 1 == N.gameType ? L.startGame(_.gameScene) : L.startGame(_.Lobby))
          }), this, "结算双倍领取", N.isNoVideo, b.getInstance().SceneName)
        }, r.jixuGame = function() {
          C.instance.vibrate(), this.scheduleOnce((function() {
            C.instance.vibrate()
          }), .1), I.btn.play(), 1 == N.gameType ? L.startGame(_.gameScene) : 2 == N.gameType ? L.startGame(_.Lobby, "", (function() {
            B.getInstance().emit(S.tiaozhuan, 2)
          })) : 3 == N.gameType || 6 == N.gameType ? L.startGame(_.Lobby, "", (function() {
            B.getInstance().emit(S.tiaozhuan, 3)
          })) : k.getInstance().getGszVit().vit > 0 ? (k.getInstance().setGszVit(-1), L.startGame(_.gameScene)) : w.getInstance().show(x.addTiliPop)
        }, r.settingBtn = function() {
          I.btn.play(), N.gameStop = !0, x.settingPop.data = {
            type: 2
          }, w.getInstance().show(x.settingPop)
        }, r.closeView = function() {
          I.btn.play(), w.getInstance().enableView(this.node, !1)
        }, r.onDestroy = function() {
          var e;
          this.imageAsset && v.releaseAsset(this.imageAsset), this.SpriteFrame && (null == (e = this.SpriteFrame.texture) || e.destroy(), this.SpriteFrame.destroy(), this.SpriteFrame = null)
        }, t
      }(y)).prototype, "wz", [A], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), O = t(E.prototype, "jinbi", [T], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), j = t(E.prototype, "gotoJb", [z], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), H = t(E.prototype, "diNode", [M], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), W = t(E.prototype, "imgNode", [R], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), K = t(E.prototype, "di1", [F], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Y = t(E.prototype, "img1", [G], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), U = E)) || U)), r._RF.pop()
    }
  }
})), System.register("chunks:///_virtual/wxsdk.js", ["./cjs-loader.mjs"], (function(t, n) {
  var o;
  return {
    setters: [function(e) {
      o = e.default
    }],
    execute: function() {
      function a(e, t, n, i, o, a, s) {
        try {
          var r = e[a](s),
            c = r.value
        } catch (e) {
          return void n(e)
        }
        r.done ? t(c) : Promise.resolve(c).then(i, o)
      }

      function s(e) {
        return function() {
          var t = this,
            n = arguments;
          return new Promise((function(i, o) {
            var s = e.apply(t, n);

            function r(e) {
              a(s, i, o, r, c, "next", e)
            }

            function c(e) {
              a(s, i, o, r, c, "throw", e)
            }
            r(void 0)
          }))
        }
      }

      function r() {
        return (r = Object.assign ? Object.assign.bind() : function(e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i])
          }
          return e
        }).apply(this, arguments)
      }

      function c(e, t) {
        var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (n) return (n = n.call(e)).next.bind(n);
        if (Array.isArray(e) || (n = function(e, t) {
            if (e) {
              if ("string" == typeof e) return u(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
            }
          }(e)) || t && e && "number" == typeof e.length) {
          n && (e = n);
          var i = 0;
          return function() {
            return i >= e.length ? {
              done: !0
            } : {
              done: !1,
              value: e[i++]
            }
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }

      function u(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, i = new Array(t); n < t; n++) i[n] = e[n];
        return i
      }

      function l(e, t) {
        e.prototype = Object.create(t.prototype), e.prototype.constructor = e,
          function(e, t) {
            (Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
              return e.__proto__ = t, e
            })(e, t)
          }(e, t)
      }
      t("default", void 0);
      var d = t("__cjsMetaURL", n.meta.url);
      o.define(d, (function(n, o, a, u, d) {
        function h(e, t) {
          var n = g();
          return (h = function(t, i) {
            var o = n[t -= 215];
            if (void 0 === h.kjiLdm) {
              var a = function(e) {
                for (var t, n, i = "", o = "", a = 0, s = 0; n = e.charAt(s++); ~n && (t = a % 4 ? 64 * t + n : n, a++ % 4) ? i += String.fromCharCode(255 & t >> (-2 * a & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
                for (var r = 0, c = i.length; r < c; r++) o += "%" + ("00" + i.charCodeAt(r).toString(16)).slice(-2);
                return decodeURIComponent(o)
              };
              h.sYBUmY = a, e = arguments, h.kjiLdm = !0
            }
            var s = n[0],
              r = t + s,
              c = e[r];
            return c ? o = c : (o = h.sYBUmY(o), e[r] = o), o
          })(e, t)
        }

        function g() {
          var e = ["q3vZDg9TsgLKzq", "r2v0v29YBgrsyw5RtgLZDe5LDW", "Aw50zxiGB25dBg9Zzq", "y2fSBa", "zgvSzxrLrg93BMXVywrLze1VzhvSzq", "ywz0zxi", "z2v0u3LZDgvTsw5MB1bYB21PC2u", "x3n0B3jHz2veyxrHvgLTzuTLEq", "ywnJzxb0", "B2jQlMfKvw5PDeLKigLZihjLCxvPCMvKigj5ignYzwf0zuLUDgvYC3rPDgLHBefKkg9IAIK", "y3jLyxrLtMf0AxzLqwq", "y29UzMLN", "r0vu", "Aw5JBhvKzxm", "x3nOB3DtAw5NBgvwAwrLBW", "C2HHCMvFB2XK", "Ahr0Chm6lY9NAY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9Wzw5KAw5Nx29YzgvYCW", "B3bLBKn1C3rVBwvYu2vYDMLJzunVBNzLCNnHDgLVBG", "y2fUx2rLBgL2zxj5", "B2jQlNnSB3rjzcbPCYbYzxf1AxjLzcbIEsbJCMvHDgvjy29UqwqOB2jQkq", "B25iAwrL", "q3vZDg9TihnOB3CGy2f0y2G", "zgLZywjSzq", "C2nYzwvUv2LKDgG", "uMv0CNK", "zw52vMvYC2LVBG", "vxbKyxrLr2fTzufYy2HPDMvtDwnJzxnZ", "yMfUBMvY", "x3vYBfbHDgG", "C2HHCMvnyxrLCMLHBa", "x3vZzxjjy29U", "r2v0vxnLCLbYB3zPBMnL", "z2v0tgf1BMnOt3b0Aw9UC1n5BMm", "AxnbCNjHEq", "z2v0vgLTzxPVBMvpzMzZzxq", "vMfSDwu", "yMXHy2TSAxn0", "zg90", "C2nVCMu", "nZe1nZC2mfjADKP5wG", "u0rlrxzLBNrcDxm", "r2v0qMfU", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms91ChnLCNrFy29TBw9Ux3jHBMTPBMC", "D2fPDdrPBML0", "z29VzhnFBMfTzq", "y2XPy2S", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9ZBg90", "z2v0u3rVCMfNzvn5BMm", "C2rRrxzLBNq", "z2v0r2LMDa", "x2LUDgvYC3rPDgLHBefK", "Bg9J", "x0LUAxrjBNrLCG", "uMv3yxjKswq", "uMvXDwvZDcbZDwnJzxnZoG", "x2LUDgvYsw5KzxG", "Aw5PDgvK", "B2zMtg9Hza", "sxnjBML0zwq", "Aw1WDxjS", "ANnVBG", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9XDwvYEv9KAw1LBNnPB25FCMfUA2LUz19SAxn0", "u2HVD0zYAwvUzfjHBMS", "B2jQlMfKvw5PDeLKigLZihjLCxvPCMvKigj5ignYzwf0zvjLD2fYzgvKvMLKzw9bzcHVyMOPoW", "x1zPzgvVq0i", "x0jHBM5LCKfKCW", "ChjLCgf5Au9t", "CMvWB3j0rxzLBNq", "C2rRigLUAxqG5A6m5OIqihvPzd0", "x1bVC1jLywXdywXSvgLTzq", "y3jLyxrLq3vZDg9Tqwq", "x3n0B3jHz2veyxrHs2v5", "C2nYzwvUsgvPz2H0", "BwLUx3nPEMu", "zxjY", "BMf2AwDHDgvuB01PBMLqCM9NCMfToM9R", "CgX2", "vMvY", "u0rlu3rVCMfNzvrPBwu", "C2HHCMu", "ChjLCgf5igzHAwW", "qMfUBMvYsw5KzxHZ", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9ZExn0zw1FDgLTzt9NAwq9", "B2zMzxjjza", "Aw50zxiGC2HVDYbJyxrJAa", "y3jLyxrLuMv3yxjKzwrwAwrLB0fK", "mZe4ndnxufDvvM4", "C2HVD2vK", "DMLKzw8", "C3nPza", "B25tAg93", "qwreyxrHCW", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92mI9VCMrLCL9Yzxn0B3jL", "x1bHz2vdqG", "x1zPzgvVrMfPBenc", "BM93", "u2v0u3rYB2fNzu5LzwrszwfSrgf0yq", "sg9YvMfSDwu", "zw5HyMXL", "BgvMDa", "BgLTAxq", "vxbKyxrLr2fTzufYy2HPDMvgywLS", "Dg9tDhjPBMC", "ChjVDMLUy2u", "x2DHBwvwzxjZAw9U", "5lIn5y+V5lUL6yEn6k+v", "sZe5oumYmtrvnfb1q2jQmW", "u2HVD05HDgLVBLjHBMS", "x0LUAxrtAw1WBgvdDxn0B20", "B25dBg9Zzq", "D3HFCMvZDwX0", "Aw50zxjZDgL0AwfS", "Bw9KzwW", "x0LUAxrdDxn0B20", "DxbSB2fKrMLSzq", "B3rOzxjdAgfUy2vZ", "ChjVDMLUy2vFEMG", "x19Fx19Fx19Fx19Fx19Fx19WBgf0zM9YBs5VBKHPzgvFx19Fx19FxW", "uMvXDwvZDcbZDwnJzxnZoIa", "Aw5KzxHpzG", "uxvLCNLhyw1LqxjJAgL2zvn1y2nLC3m", "Aw50zxiGBM9Uzq", "A2v5CW", "mtfesNLXtxC", "ChjLCgf5u3vJy2vZCW", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9LDMvUDgj1CW", "y3vYx3rPBwu", "CNvUDgLTzq", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms91CgXVywrFBw9KDwXLx2LTywDL", "C2HHCMvFC3jJx3vPza", "DxjS", "y2LK", "nZeWntK0t0PdAeXt", "ufvu", "txnNu2vJq2HLy2S", "z2v0vxnLCKLK", "Au9tqNv5vgL0Bgu", "r2v0u2HHCMvmAxn0ihnOyxjLx3vZzxiG5PYj6k+V", "CMvZDwX0", "BwvZC2fNzq", "mK5kwgPhrq", "uMvZDg9Yzq", "x3n0B3jHz2vszwDuAw1Ls2v5", "uhjLugf5u3vJy2vZCW", "x0nYzwf0zujHBM5LCG", "AgLKzq", "txnNu2vJq2HLy2TtDwnJzxnZ", "y2f0y2G", "CMfUzg9Tia", "Bg9JyxrPB24", "Bg9NAw5qCM9TAxnL", "x0jHBM5LCKfKC0LUzgv4", "y29PBG", "x0DLDfn0zxbcEurHDge", "mtaXnta0otbMvgrdtvq", "x3n0B3jHz2vbzeTLEq", "ywrjBNrLCNzHBhm", "BgLZDerVD25SB2fKzwrnB2r1BgvZ", "rgvSzxrLq3vZDg9Tr2fTzufYy2HPDMu", "x3D4u3LZDgvTsw5MBW", "ChjLCgf5Au9tifn1y2nLC3m", "uMvNAxn0ugfNzq", "y3jLyxrLswnVBKfK", "mJi1nZyYmZzJBKzRDNa", "r2v0u3LZDgvTvgLTzq", "zxjYx21ZzW", "x05LEhrcyw5Uzxi", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9KzwXLDgvFy3vZDg9Tx2DHBwvFyxjJAgL2zq", "z3jPzenVDw50", "Dg9mB3DLCKnHC2u", "yxv0AfbYB21PC2u", "yMLUza", "Aw50zxiGB25mB2fK", "v1HozwvKuMvHBerHDgfZ", "C2HHCMvbChbnzxnZywDL", "u2v0v29YBgrsyw5R", "x0fKvgLTzuLK", "z2fTzuLK", "C2vHCMnO", "x3D4swq", "C3rYAw5N", "B25mB2fKq2fSBgjHy2TZ", "qMfUBMvYswrZ", "BwLKyxnqyxK", "r2v0v29YBgrsyw5RtgLZDa", "y2HLy2SUANnVBIbLCNjVCG", "C2v0vxnLCKLK", "r2v0v29YBgrsyw5RtgLZDe5LDYbZDgfYDa", "z2v0u3LZDgvTsw5MBW", "u2v0u3rYB2fNzu5LzwreyxrH", "x3nKA1zLCNnPB24", "uMv3yxjKswrZ", "C2vZC2LVBKzYB20", "Dw5PB25Pza", "r2v0t3bLBKLe", "uMvZDg9Yzvn1y2nLC3m", "Aw5PDa", "B2jQlMfKvw5PDeLKigLZihjLCxvPCMvKigj5ignYzwf0zu5HDgL2zufKkg9IAIK", "D2LKDgG", "B3bLBMLK", "y3jLyxrLsw50zxjZDgL0AwfSqwq", "BM9Uzq", "ChjVzhvJDf9Uyw1L", "jNnZAwq9", "u3vJy2vZCW", "5QcH6AQm5AsX6lsL77Ym5lIn5y+V5lUL6yEn6k+v", "revmrvrf", "Dw1ZzgS6yxv0AdO", "r2v0v29YBgrsyw5RtgLZDe5LDYbZDgfYDcbHzNrLCG", "zMLSzq", "x0DLDePZB24", "C3vJy2vZCW", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9PBML0", "y2L0Ev96Aa", "r2v0u3rYB2fNzu5LzwrszwfSrgf0yq", "C3rHCNruAw1L", "q3vZDg9Tig9Utg9Hza", "r2v0vxnLCKLUzM9gCM9Tu0rl", "Dw1ZzgS6zg93BMXVywrLzf9TB2r1BgvZ", "rgvJCNLWDerHDgeG5OIq5yQF", "C3rLChm", "DMvY", "x3nOB3DwAwrLBW", "sgvPz2H0", "zNjVBunOyxjdB2rL", "C3rHDhvZ", "DxnLCKLK", "C2HHCMvFBMv3", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9NAwz0pW", "ms4WlJa", "z2fTzv9HCMnOAxzL", "t3rOzxjezwXHEq", "z2v0ia", "Dw1ZzgS", "z2fW", "x2LUAxrxEefK", "BMf0AxzL", "AwrZ", "CMv0CNLHyMXL", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms93zwnOyxrFzgvJCNLWDf9KyxrH", "C2HVD05LzwroDw0", "x0LUAxrwAwrLBW", "CgfNzq", "CMvXDwvZDe1PzgfZugf5BwvUDa", "mZq0mtG1nwLqCeDOtW", "x3vZzxjoyw1L", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms91CgrHDgvFBw9KDwXL", "r2v0u2HHCMvmAxn0", "C29YDa", "C2rR", "r2v0uhjVDMLUy2vsyw5R", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9HDxrOpW", "EhH4EhH4EhH4EhH4EhH4EhL4EhH4EhH4EhH4EhH4EhG", "CMvXDwvZDa", "C2v0", "y3jLyxrLvxnLCKLUzM9cDxr0B24", "y2HLy2TtzxnZAw9U", "Chv0", "uhjLugf5", "yMvNAw4", "r2v0qwrcEuLK", "Dw1ZzgS6zg93BMXVywrLzf9TB2r1Bgu6", "B25mB2fKq2fSBgjHy2S", "C2HVD1rVyxn0", "B2zMrxjYB3i", "z2v0u2v0DgLUzW", "DxbKyxrLtw9KDwXL", "r2v0u2HHCMvmAxn0igzHAwW", "uxvLCNLhyw1LqxjJAgL2zuzHAwW", "AxrZ", "rxzLBNrcDxm", "zNvUy3rPB24", "ChjVDg90ExbL", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9ZzwfYy2HFBw9KDwXLpW", "yMfUBMvYigHPzguGy2f0y2G", "CMf3x2rHDge", "z2v0ig90AgvY", "zwLK", "C3rHDhvZqMfYsgvPz2H0", "x2LUDgvYq0i", "C29Tzq", "x3n1y2nLC1rPBwvZ", "BMvLze51Bq", "sw5PDfnKAW", "C3rHDhvZq29Kzq", "C3rHDhvZvgv4Da", "ieC6", "C2nLBMvdB25MAwC", "AxntAgfYzurPywXVz1zPC2LIBgu", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9SAxn0x2n1C3rVBv9Nyw1Lx2fYy2HPDMu", "mc4WlJCUnW", "Aw1Hz2u", "C3LZDgvT", "D3HZzgS", "y3jLyxrLzf9HDf9IzwDPBG", "zgvZDhjVEq", "D2LUzg93sgvPz2H0", "z2v0vw5PB25jza", "B3jKzxjZ", "Bg9NAw4", "x2DLBMvYyxrLuMfUzg9Tvvvjra", "Ahr0Chm6lY9NAY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9Jyw5FzgvSAxzLCNK", "zMv0y2HtAgfYzurHDge", "DgLKCW", "zMXVB3i", "zg93BMXVywrnB2r1Bgu", "DMLKzw9Fywq", "B2jQlMfKvw5PDeLKigLZihjLCxvPCMvKigj5ignYzwf0zuDYAwrbzcHVyMOP", "x2DLDfn0B3jHz2u", "vgLTzq", "yMfUBMvYig9Utg9Hza", "Cg9ZAxrPB24", "Aw50zxiGB25fCNjVCG", "zMv0y2HtDwjqyxjHBxm", "zgvSzxrL", "C2HVD05Lzwq", "y29UzMLNuhjVBwLZzq", "Ahr0Chm6lY9NAY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9WyxLFBgLUAW", "CMvXDwvZDe1PzgfZugf5BwvUDcbZDwnJzxnZ", "Ahr0Chm6lY9NAY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9WCMvWyxK", "uMvZDg9YzuzHAwW", "C2HHCMvuAw1LBgLUzq", "u2v0u3rVCMfNzq", "u0rlvMvYC2LVBG", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9HzgrFy3vZDg9Tx2DHBwvFyxjJAgL2zq", "q2HLy2TgCMvLqwq", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9ZDwi", "B2jQlMfKvw5PDeLKigLZihjLCxvPCMvKigj5ignYzwf0zujHBM5LCKfKkg9IAIK", "BMLJA25HBwu", "x0LUAxrcyw5Uzxi", "q3vZDg9TswrZ", "q3vZDg9Tig9Uq2XVC2u", "DxbKyxrLzf9HDf9IzwDPBG", "5PYQ5O6i5P2d6i635y+w55sO5OI35l+H5OgVlEs4IUs8OoAoKUIHJoAMNos/OEAbRW", "vxbKyxrLr2fTzufYy2HPDMu", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9WB3nPDgLVBL9TB2r1BgvZpW", "qMfUBMvYu3r5BgvZ", "ChvZAa", "B25fCNjVCKnHBgXIywnR", "AM9PBG", "B2jQlNnSB3rjzcbPCYbYzxf1AxjLzcbIEsbJCMvHDgvhCMLKqwqOB2jQkq", "DhLWzxm", "z2v0u2v0DgLUz1bYB21PC2u", "nfDuy3P3za", "x0jHBM5LCKfKC0rLC3rVCNK", "C3vIx3bHCMfTCW", "zxjYtxnN", "D2LUzg93v2LKDgG", "x0jHBM5LCLrPBwvpDxrjzhm", "ugvUzgLUz09YzgvYCYbgywLS", "y2fUx2rLBgL2zxj5iezHAwW", "z2v0uhjPDMfJEvnLDhrPBMC", "v1HbrerHDgfZ", "yxzHDgfYvxjS", "C2HVDW", "AxrLBvnLDhrPBMDZ", "BMvLzef1DgHVCML6yxrPB24", "zgf0yq", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9KzwXLDgvFBw9KDwXL", "yw5KCM9Pza", "CgfNzv9ZAxPL", "C2HHCMvtDgf0CW", "C2nVCguUDxnLCKLUzM8", "q3vZDg9Tu3r5BgvZ", "Cgf0Aa", "sgLKzvn1yKrVBwfPBG", "y3jLyxrLtw9KDwXL", "B3bLBG", "uMv3yxjKswrmAxn0", "q2L0Eq", "DgHLBG", "tgLZDen1C3rVBuDHBwvbCMnOAxzL", "CMvXDwvZDdPMywLSihrPBwvVDxq", "Cg9ZDa", "B2jQlNnSB3rjzcbPCYbYzxf1AxjLzcbIEsbJCMvHDgvcyw5UzxjbzcHVyMOP", "y2rU", "DhjPBq", "C3vIC2nYAwjLqxbWtxnNoM9R", "CgfYyw1Z", "y29Kzq", "vMLKzw8", "B2zMq2XVC2u", "BMLJA05HBwu", "yMfUBMvYigHPzgu", "C2XVDeLK", "x3bSyxrMB3jT", "ue9tva", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms91CgrHDgvFzgLTzw5ZAw9Ux3jHBMTPBMC", "DwLK", "5BEY5O6i5P2d6i635y+w55sO5OI35l+H5OgVlEs4IUs8OoAoKUIHJoAMNos/OEAbRW", "u3rHDhvZ", "re9orq", "q3vZDg9T", "C21Pza", "q3vZDg9Tig9UrxjYB3i", "CgfYC2u", "q2fUrgvSAxzLCNK", "l290AgvYlMPZB24/DgLTzvn0yw1Wpq", "x0v2zw50qNvZ", "x2LZrNjLzufK", "BgLMzu1HEa", "zMfPBa", "C3rYAw5NAwz5", "B25dBg9ZzunHBgXIywnRCW", "yMfU", "Bg9N", "CMfUzg9T", "CMvWBgfJzq", "r2v0u3rYB2fNzu5LzwreyxrH", "BMvLza", "Au9tqNv5sw1N", "vg9HC3q", "u2v0uMfUAW", "ms4WlJm", "Aw9Z", "x3n0B3jHz2vozwvKuMvHBeTLEq", "uMv3yxjKsw5KzxG", "C2HVD05LzwrezwzHDwX0", "y29TCgXLDgu", "BwLUAwDHBwu", "r2v0u3rVCMfNzq", "CMfUzg9TtMv4Dca", "z2v0ig90AgvYigzHAwWGz290BYbNzxqG", "BgLZDe15tw9KDwXLCW", "zgvSAxzLCNK", "ugvUzgLUz09YzgvYCW", "Bg9Hzef0DhjmAwi", "C2LK", "C3vIC2nYAwjLug9ZDa", "vxbKyxrLuhjVDMLUy2vsyw5R", "q05z", "Aw1Hz2vvCMW", "AwnVBG", "rMLYC3ruAw1LvMLKzw8", "zwrPDf8", "x2rHEu9MwwvHCG", "DgfSBa", "x1bVC0nHBgXuAw1L", "AgvPz2H0", "B25fCNjVCKnHBgXIywnRCW", "B25YzwfKExn0yxrLy2HHBMDL", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9TEv9TB2r1BgvZpW", "DgL0Bgu", "x2nVBMzPzW", "uxvLCNLhyw1LqxjJAgL2zq", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9KB3DUBg9Hzf9TB2r1Bgu/", "yxnZAwDU", "r2vUvhjHzgvYugf5u2LNBL9dyw5ezwXPDMvYEq", "5O6L5y+J6lcd55sO5AsX6lsL", "zMLYC3q", "Ahr0Chm6lY9LDMvUDc5HCgKUDw1Nyw1LlMnUl2fWAs92ms9LDMvUDd8", "z2v0", "x0HPzgvcyw5Uzxi", "C3vIv2LKDgG", "ugf5", "DxbSB2fKtw9KDwXLsw1Hz2u", "x2v2zw50tgLZDa", "DxrTC3jJ", "r2v0q29UzMLNqNLjza", "zxH0CMfeyxrH", "Bxa6", "B3bLBKn1C3rVBwvYu2vYDMLJzunVBNzLCNnHDgLVBIbMywLSia", "Bwq1", "x2LZsw5PDgvK", "C2vHCMnOtw9KDwXL", "u2v0u3vIrg9TywLU", "y2HHCKf0", "ugvUzgLUz09YzgvYCYbtDwnJzxnZia", "x0nHBgXdDxn0B21JyG", "y3jLyxrLr3jPzefK", "zMv0y2HmB2nHDgLVBG", "y2HHBMnLCW", "ywrvBML0swq", "BgfUzW", "C2rRDG", "Dg9W", "q2HLy2TpCMrLCG", "yMvMB3jL", "zxH0CMfFzgf0yq", "tg9N", "B2jQlNnSB3rjzcbPCYbYzxf1AxjLzcbIEsbJCMvHDgvszxDHCMrLzfzPzgvVqwqOB2jQkq", "Ahr0Chm6lY90CMfJA2LUzY51BwDHBwuUy24VyxbPl3yXl2LWx2LUzM8", "DxbKyxrLzf9HDf9LBMq", "DxnLCKLUzM8", "v1HozwvKrgf0yxm", "x1nOB3DjBNrLCG", "CMvHzhLtDgf0zq", "CM93CW", "y3jLyxrLqwq", "x3n0B3jHz2vozwvKs2v5", "z2v0x2fK", "B2zMuMvZAxPL", "x0n1C3rVBufKCW", "Bg9Hza", "BwLK", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9ZDwiVCgfYyw1Z", "C2HHCMvFDxnLCG", "qMfY", "C3vNz2vZDa", "546P5A625l+H5OgV", "C3DPDgnO", "y2XRDxjS", "rMfPBa", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9Yyw5Rx21VzhvSzxm/", "BgLZDfjHBMTnB2r1BgvZ", "y2HHCKnVzgvbDa", "z2v0u3rVCMfNzq", "mta2ohPXruT5sq", "zgvMyxvSDa", "B25fCNjVCG", "z2v0t3bLBKrHDgfdB250zxH0", "CMvZCg9UC2u", "uMvXDwvZDcbMywLSzwq6ia", "x1nOB3DdDxn0B20", "sg9Y", "zxjYx3bVCW", "Dg9Wx24", "DMfSDwvZ", "x2XPzMvbzfrPBwvZ", "z2v0rNvSBfLLyxi", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9XDwvYEv9Nyw1Lx2fYy2HPDMu", "CxvLCNK", "C2v0u3rVCMfNzvn5BMm", "r2v0uMfUA0XPC3q", "y3jLyxrLzf9HDf9LBMq", "zMv0y2HtAgfYzvf1zxj5", "l2zYzwuTywqUANnVBJ90Aw1Lu3rHBxa9", "r2v0q3vZDg9Tr2fTzufYy2HPDMu", "C3r5Bgu", "Aw1W", "C3vIC3rY", "x0jHBM5LCKfKC1n0yxr1CW", "z2v0igrLzMf1Bhq", "otu4nde0nffIwejzra", "y2f0igfUzcbHy3qGAxmGCMvXDwLYzwqGyNKGzxzLBNqOy2f0lcbHy3qSihbHCMfTCYK", "5PsV5lUy5y+c5PwW5lIn6io95RkH5PYjy29PBUwTL+AUTq", "BgvUz3rO", "DMLKzw8GB25mB2fK", "qMfUBMvYrgvZDhjVEvjLzNjLC2G", "Cg9ZDe1LC3nHz2u", "ifrVyxn0ia", "C3r5Cgu", "zxHPDa", "Aw5PDfbYB21PC2u", "y2L0Eq", "r2v0u2HHCMvmAxn0ig51BgW", "x3jLz1rPBwu", "zxzLBNq", "rNjVBurHDgeG", "y3jLyxrLqMfUBMvYqwq", "uMvXDwvZDcbMywLSzwq6", "yxv0AfnLDhrPBMC", "zMv0y2HmyxvUy2HpChrPB25Z", "6i635y+w55sO5OI35l+H5OgV", "x2zPCNn0vgLTzvzPzgvV", "vMvYvMfSDwu", "u2v0v29YBgrsyw5RtMv3", "yxbWAwq", "Au9t", "rxjYB3i", "ChjLCgf5", "x1jLCxvLC3q", "5B2t5yMnDwLK5lI6ia", "y3jVAwq", "AxnfBMrLza", "DxnLCKLJB24", "rxHJAgfUz2u", "rgvJCNLWDerHDge", "tc5QC29Up3rPBwvtDgfTCd0", "z2v0vgLTzq", "sw50zxjjza", "x19WCM90B19F", "B25szxnPEMu", "C2nLBMu", "D2HPDgvSAxn0", "u0rlu3rVCMfNzurHDgfZ", "Ahr0Chm6lY9NDY5HCgKUDw1Nyw1LlMnUl2fWAs92ms9NzxrFy3vZDg9Tx2DHBwvFyxjJAgL2zq", "x2DHBwvjza", "rxzLBNq", "B3rOzxjbzhm", "B25tAgfYzufWCe1LC3nHz2u", "C3vIsgvPz2H0", "BgLZDfbVC2L0Aw9Utw9KDwXLCW", "y2fUx2rLBgL2zxj5ifn1y2nLC3m", "B2jQlNnSB3rjzcbPCYbYzxf1AxjLzcbIEsbJCMvHDgvjBNrLCNn0AxrPywXbzcHVyMOP", "yNjHBMq", "zMLSDgvYvhLWzq", "y3nxzwnOyxrqyxK", "qMfUBMvYsgLKzq", "B25uyxa", "DxnLCK5HBwu", "zMLSDgvY", "yMfSza", "Bwf4", "x3jLD2fYzgvKvMLKzw9bzhm", "qMfUBMvYuMvMCMvZAfrPBwu", "z2LK", "BMf0Aw9U", "y2HLy2TpCMrLCG", "5BEY5O6i5P2d6i635y+w55sO5OI35l+H5OgV", "r2v0u3rYB2fNzurHDge", "C3vIC3rYAw5N", "v2LKDgG", "yMfUBMvYihnOB3C", "CgXHDgzVCM0", "sw50zxi", "x0HPzgvdDxn0B20", "ChjLCgf5Au9tigzHAwW", "B25mB2fK", "C3bSAxq", "rxzLBNrdB250CM9S", "rwrPDen1C3rVBuDHBwvbCMnOAxzL", "BxvSDgL0B24", "z2v0vxnLCKLUzM8", "x1nOB3Dcyw5Uzxi", "oufVBNfiAW", "qwrKq3vZDg9Tr2fTzufYy2HPDMu", "u2nLBMu", "ywXS", "x3n0B3jHz2veyxrH", "q3vZDg9Tig9UsgLKzq", "t3bLBKLe", "y2X1zv90B2TLBG", "x0n1C3rVBuncCW", "z2fTzq", "Dw5ZAgLMDa"];
          return (g = function() {
            return e
          })()
        }(function(e, t) {
          for (var n = h, i = e();;) try {
            if (904335 == parseInt(n(722)) / 1 * (parseInt(n(714)) / 2) + -parseInt(n(826)) / 3 * (-parseInt(n(299)) / 4) + -parseInt(n(621)) / 5 + parseInt(n(463)) / 6 * (parseInt(n(668)) / 7) + -parseInt(n(489)) / 8 + -parseInt(n(571)) / 9 * (parseInt(n(736)) / 10) + -parseInt(n(705)) / 11 * (-parseInt(n(745)) / 12)) break;
            i.push(i.shift())
          } catch (e) {
            i.push(i.shift())
          }
        })(g),
        function() {
          var t = 753,
            n = h,
            o = function() {
              var e = h,
                t = window.wx,
                n = function(t, n, i, o, a, s) {
                  function r(e, t) {
                    var n = h;
                    this[n(709)] = t, this[n(313)] = {
                      sid: e[n(340)]
                    }, this.ad = e[n(444)](e.params), this.ad[n(465)]((function(e) {}))
                  }
                  var c = r.prototype;
                  return c[t] = function() {
                    var t = e;
                    return this.ad[t(449)]()
                  }, c[n] = function() {
                    var t = e,
                      n = this;
                    return this.ad[t(310)]().then((function() {
                      var e = t;
                      n.runtime[e(503)]("ad", e(485), {
                        lbl: n.data[e(497)],
                        val: 0,
                        sub5: n.data[e(383)]
                      })
                    }), (function(e) {
                      throw e
                    }))
                  }, c[i] = function() {
                    var t = e;
                    this.ad[t(251)]()
                  }, c[o] = function(t) {
                    var n = e;
                    this.ad[n(691)](t)
                  }, c.offClose = function(e) {
                    this.ad.offClose(e)
                  }, c[a] = function(t) {
                    var n = e;
                    this.ad[n(564)](t)
                  }, c.offLoad = function(t) {
                    var n = e;
                    this.ad[n(639)](t)
                  }, c[s] = function(t) {
                    var n = e;
                    this.ad[n(465)](t)
                  }, c.offError = function(e) {
                    this.ad.offError(e)
                  }, r
                }(e(449), e(310), e(251), e(691), e(564), e(465)),
                i = function(t, n, i, o, a) {
                  function s(n, i) {
                    var o, a = e;
                    return (o = t.call(this, n, i) || this).data[a(497)] = a(609), o[a(669)] = !1, o
                  }
                  l(s, t);
                  var r = s.prototype;
                  return r[n] = function() {
                    var t = e,
                      n = this;
                    return this.ad[t(310)]()[t(326)]((function() {
                      var e = t;
                      n.showed || (n[e(669)] = !0, n.runtime[e(503)]("ad", e(485), {
                        lbl: n[e(313)].stype,
                        val: 0,
                        sub5: n[e(313)][e(383)]
                      }))
                    }), (function(e) {
                      throw e
                    }))
                  }, r[i] = function() {
                    this.ad.hide()
                  }, r[o] = function(t) {
                    var n = e;
                    this.ad[n(447)](t)
                  }, r[a] = function(t) {
                    var n = e;
                    this.ad[n(528)](t)
                  }, s
                }(n, e(310), e(727), e(447), e(528)),
                o = function(t) {
                  function n(n, i) {
                    var o, a = e;
                    return (o = t.call(this, n, i) || this)[a(313)].stype = a(693), o
                  }
                  return l(n, t), n
                }(n),
                a = function(t, n, i, o, a) {
                  function s(n, i) {
                    var o, a = e;
                    return (o = t.call(this, n, i) || this)[a(313)].stype = a(670), o[a(428)] = n[a(428)], o[a(359)] = [], o[a(763)] = [], o.onErrorCallbacks = [], o
                  }
                  l(s, t);
                  var r = s.prototype;
                  return r[n] = function() {
                    var t = e,
                      n = this;
                    return this.ad[t(220)](), this.ad[t(465)]((function(e) {
                      for (var i, o = c(n[t(395)]); !(i = o()).done;)(0, i.value)(e)
                    })), this.ad.offLoad(), this.ad.onLoad((function() {
                      for (var e, i = c(n[t(763)]); !(e = i()).done;)(0, e.value)()
                    })), this.ad[t(449)]()
                  }, r.show = function() {
                    var t = e,
                      n = this;
                    return this.ad[t(337)](), this.ad[t(691)]((function(e) {
                      var i = t;
                      (e && e[i(520)] || void 0 === e) && n[i(709)][i(503)]("ad", i(485), {
                        lbl: n[i(313)][i(497)],
                        val: 0,
                        sub5: n[i(313)][i(383)]
                      });
                      for (var o, a = c(n[i(359)]); !(o = a()).done;)(0, o.value)(e)
                    })), this.ad[t(310)]()
                  }, r[i] = function(t) {
                    this[e(359)].push(t)
                  }, r[o] = function(t) {
                    var n = e;
                    this[n(763)][n(293)](t), this.ad[n(639)](), this.ad.onLoad(t)
                  }, r[a] = function(t) {
                    var n = e;
                    this[n(395)][n(293)](t), this.ad[n(220)](), this.ad.onError((function(e) {
                      t(e)
                    }))
                  }, s
                }(n, e(449), e(691), e(564), e(465)),
                s = function(t) {
                  function n(n, i) {
                    var o, a = e;
                    return (o = t.call(this, n, i) || this)[a(313)][a(497)] = a(818), o
                  }
                  return l(n, t), n
                }(n),
                u = function(t) {
                  function n(n, i) {
                    var o, a = e;
                    return (o = t.call(this, n, i) || this)[a(313)][a(497)] = "grid", o
                  }
                  return l(n, t), n
                }(n);

              function d(t, n) {
                var i = e;
                if (!t) {
                  var o = (t = window[i(731)][i(760)])[i(701)]("?"); - 1 != o && (t = t[i(486)](o + 1))
                }
                for (var a = {}, s = t[i(565)](n || "&"), r = 0; r < s[i(492)]; r++)
                  if (s[r]) {
                    var c = s[r][i(565)]("=");
                    a[c[0][i(332)]()] = decodeURIComponent(c[1].trim())
                  } return a
              }

              function g(t, n) {
                var i = e,
                  o = [];
                for (var a in t) t[a] && o.push(a + "=" + encodeURIComponent(t[a]));
                return o[i(295)](n || "&")
              }

              function f(t) {
                for (var n = e, i = "", o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", a = 0; a < t; a++) i += o[n(422)](Math[n(260)](Math[n(362)]() * o[n(492)]));
                return i
              }

              function p(t, n) {
                var i = e;
                for (var o in t) i(527) != o && t[o] && (n[o] = t[o]);
                return n
              }

              function m(e, n, i, o) {
                return new Promise((function(a, s) {
                  var r;
                  r = {
                    url: n,
                    method: e,
                    header: i,
                    data: o,
                    success: function(e) {
                      200 == e[h(240)] ? a(e.data) : s(Error(e.statusCode))
                    },
                    fail: function(e) {
                      s(e)
                    }
                  }, t[h(835)](r)
                }))
              }
              var v = new(function(t, n, i) {
                function o() {}
                var a = o.prototype;
                return a.get = function(t, n) {
                  var i = e;
                  return m(i(594), t, n)[i(729)]((function(e) {
                    var o = i;
                    if ("request:fail timeout" == e.errMsg) return m(o(594), t, n);
                    throw e
                  }))
                }, a[t] = function(t, n, i) {
                  var o = e;
                  return m(o(342), t, n, i)[o(729)]((function(e) {
                    var a = o;
                    if ("request:fail timeout" == e.errMsg) return m(a(342), t, n, i);
                    throw e
                  }))
                }, a[n] = function(t, n, i) {
                  var o = e;
                  return m(o(715), t, n, i)[o(729)]((function(e) {
                    var a = o;
                    if (a(328) == e[a(302)]) return m("PUT", t, n, i);
                    throw e
                  }))
                }, a[i] = function(t, n, i) {
                  var o = e;
                  return m(o(788), t, n, i)[o(729)]((function(e) {
                    var a = o;
                    if (a(328) == e[a(302)]) return m(a(788), t, n, i);
                    throw e
                  }))
                }, o
              }(e(329), e(839), e(270)));

              function y(n) {
                t[e(255)](n)
              }

              function w(n) {
                t[e(462)](n)
              }

              function b(e) {
                t.setStorage(e)
              }

              function C(n) {
                t[e(536)](n)
              }

              function I(e) {
                t.shareAppMessage(e)
              }
              var N = function(n) {
                  function i(i, o) {
                    var a, s = e;
                    return i[s(444)] = t[s(505)], i.params = {
                      adUnitId: i.adUnitId,
                      adIntervals: i[s(738)],
                      style: i[s(484)]
                    }, (a = n.call(this, i, o) || this)[s(484)] = a.ad[s(484)], a
                  }
                  return l(i, n), i
                }(i),
                _ = function(n) {
                  function i(i, o) {
                    var a = e;
                    return i.createAd = t[a(782)], i[a(334)] = {
                      adUnitId: i[a(428)]
                    }, n.call(this, i, o) || this
                  }
                  return l(i, n), i
                }(o),
                S = function(n) {
                  function i(i, o) {
                    var a = e;
                    return i[a(444)] = t[a(667)], i.params = {
                      adUnitId: i.adUnitId,
                      multiton: i[a(568)]
                    }, n.call(this, i, o) || this
                  }
                  return l(i, n), i
                }(a),
                x = function(n) {
                  function i(i, o) {
                    var a = e;
                    return i[a(444)] = t.createCustomAd, i.params = {
                      adUnitId: i[a(428)],
                      adIntervals: i[a(738)],
                      style: i[a(484)]
                    }, n.call(this, i, o) || this
                  }
                  return l(i, n), i
                }(s),
                B = function(n) {
                  function i(i, o) {
                    var a = e;
                    return i.createAd = t[a(425)], i[a(334)] = {
                      adUnitId: i[a(428)],
                      adIntervals: i[a(738)],
                      style: i[a(484)],
                      adTheme: i.adTheme,
                      gridCount: i[a(750)]
                    }, n.call(this, i, o) || this
                  }
                  return l(i, n), i
                }(u),
                L = function(n) {
                  function i(t, n) {
                    var i = e;
                    this[i(313)] = {}, p(t, this[i(313)]), this[i(709)] = n, this[i(669)] = !1
                  }
                  var o = i.prototype;
                  return o.show = function(t) {
                    var n = e;
                    if (!this.showed) {
                      var i = this[n(313)].impurl,
                        o = {},
                        a = this[n(313)][n(641)][n(701)]("?"); - 1 != a && (i = this.data[n(641)][n(486)](0, a), o = d(this[n(313)][n(641)][n(486)](a + 1))), t && (o.em = t, o.ec = -1), i = i + "?" + g(o), v.get(i), this[n(669)] = !0
                    }
                  }, o[n] = function(e) {
                    var n, i, o;
                    e = e || {}, n = this.data, i = e, o = h, t.navigateToMiniProgram({
                      appId: n[o(513)],
                      path: n[o(320)],
                      extraData: i[o(415)],
                      envVersion: i[o(607)],
                      success: i[o(793)],
                      fail: i[o(357)],
                      complete: function(e) {
                        var t = o,
                          a = n[t(457)],
                          s = {},
                          r = n.clkurl[t(701)]("?"); - 1 != r && (a = n[t(457)].substr(0, r), s = d(n[t(457)][t(486)](r + 1))), t(657) != e[t(302)] && (s.em = e[t(302)], s.ec = -1), a = a + "?" + g(s), v[t(407)](a), i[t(374)] && i[t(374)](e)
                      }
                    })
                  }, o.dot = function() {
                    var t = e;
                    return this[t(313)][t(619)]
                  }, i
                }(e(627));
              return new(function(n, i, o, a, s, c, u, l, d, m, k, D, P, A, T, z, M, R, F, G, U, E, V, O, j, H, W, K, Y, q, X) {
                function Z() {}
                var J = Z.prototype;
                return J[n] = function(n) {
                  var i = e;
                  if (this[i(588)] = null, this[i(298)] = null, this[i(752)] = null, this.initPromise = null, this[i(272)] = null, this[i(732)] = null, !n[i(759)]) throw Error("obj.gameId is required by init(obj)");
                  var o = t[i(614)]();
                  this[i(313)] = {
                    sdkv: i(369),
                    gid: parseInt(n.gameId),
                    uid: n.uid,
                    unionid: "",
                    uinfo: n.userInfo || {},
                    cid: parseInt(o.query[i(713)] || 0),
                    utmsrc: o[i(477)][i(413)] || "",
                    suid: o[i(477)].suid || "",
                    ssid: o[i(477)][i(671)] || "",
                    smid: parseInt(o[i(477)].smid || 0),
                    clue_token: o[i(477)][i(578)] || "",
                    share_src_uid: o[i(477)][i(711)] || ""
                  };
                  var a, s = this;
                  this.getSystemInfoPromise = new Promise((function(e, n) {
                    new Promise((function(e, n) {
                      var i = h;
                      t[i(770)]({
                        success: function(t) {
                          var n = i,
                            o = t[n(248)][n(565)](" "),
                            a = o[0],
                            s = o[1],
                            r = {
                              lang: t.language,
                              os: a,
                              osv: s,
                              make: t[n(541)],
                              model: t[n(694)],
                              width: t[n(605)],
                              height: t[n(654)],
                              pv: t.version,
                              plv: t[n(279)]
                            };
                          t[n(303)] > t[n(252)] ? r.o = "landscape" : r.o = "portrait", e(r)
                        },
                        fail: n
                      })
                    })).then((function(t) {
                      p(t, s[h(313)]), e(t)
                    }), n)
                  })), this[i(298)] = new Promise((function(e, n) {
                    var i;
                    i = {
                      withSubscriptions: !0,
                      success: function(t) {
                        var n = h,
                          i = (t.subscriptionsSetting || {})[n(311)] || {},
                          o = [];
                        for (var a in i) n(590) == i[a] && o[n(293)](a);
                        s.data[n(259)] = o, e(t)
                      },
                      fail: n
                    }, t[h(221)](i)
                  })), this.authPromise = new Promise((function(e, t) {
                    var o = i;
                    n.userId ? (s[o(768)](n[o(808)]), e({
                      openid: n[o(808)]
                    })) : s[o(255)]().then((function(t) {
                      var n = o;
                      s.setUserId(t[n(781)]), t[n(775)] && s.setUnionId(t[n(775)]), e(t)
                    }), t)
                  })), this[i(499)] = Promise[i(574)]([this[i(588)], this[i(298)], this[i(752)]]).catch((function(e) {
                    var t = i;
                    s[t(313)][t(656)] = e[t(721)]
                  }))[i(326)]((function() {
                    return v[i(329)](i(794), {}, s.data)[i(326)]((function(e) {
                      var t, n = i;
                      if (0 !== e.c) throw Error(e.m);
                      return s.data.inited = 1, s[n(313)][n(713)] = e.d[n(713)], s.data.utmsrc = e.d[n(413)], s[n(313)][n(225)] = e.d[n(225)], s.bald = e.d[n(548)], s[n(313)][n(360)] = null != (t = e.d[n(360)]) && t, s.config = e.d[n(334)] || {}, s[n(611)] = e.d.share_material || {}, s[n(317)] = {
                        new: e.d[n(809)],
                        exists: e.d[n(597)]
                      }, s[n(633)] = {
                        province: e.d[n(685)],
                        city: e.d[n(500)]
                      }, s[n(301)] = e.d[n(301)], !0
                    }))
                  }))[i(729)]((function(e) {
                    return s.data[i(638)] = 0, !1
                  })), this[i(272)] = this[i(499)][i(326)]((function() {
                    return s[i(593)]
                  })), this[i(797)] = Date[i(677)](), a = function(e) {
                    var t = i;
                    s.isShareDialogVisible ? s[t(244)] = !1 : s[t(797)] = Date[t(677)]()
                  }, t[i(672)](a), t[i(602)]((function(e) {
                    var t = i;
                    if (!s[t(244)]) {
                      var n = Date[t(677)](),
                        o = parseInt((n - s[t(797)]) / 1e3);
                      s[t(503)](t(831), t(498), {
                        val: o
                      })
                    }
                  }))
                }, J[i] = function() {
                  var n = e,
                    i = this;
                  return this[n(732)] = new Promise((function(e, o) {
                    var a = n,
                      s = a(789) + i[a(313)][a(552)],
                      r = {
                        success: function(t) {
                          var n = a;
                          if (t.code) {
                            var r = n(833) + g({
                              gid: i[n(313)][n(552)],
                              code: t[n(335)]
                            }, "&");
                            v[n(407)](r)[n(326)]((function(t) {
                              0 === t.c ? b({
                                key: s,
                                data: JSON.stringify(t.d),
                                complete: function(n) {
                                  e(t.d)
                                }
                              }) : o(Error(t.m))
                            }))[n(729)](o)
                          } else o(t)
                        },
                        fail: function(e) {
                          var t = a;
                          o(e), i[t(732)] = null
                        }
                      };
                    w({
                      key: s,
                      success: function(n) {
                        var i, o = a,
                          s = JSON.parse(n[o(313)]);
                        i = {
                          success: function() {
                            e(s)
                          },
                          fail: function() {
                            y(r)
                          }
                        }, t[o(838)](i)
                      },
                      fail: function(e) {
                        y(r)
                      }
                    })
                  })), this[n(732)]
                }, J[o] = function() {
                  var e = this;
                  return new Promise((function(n, i) {
                    var o = h,
                      a = "umsdk:userinfo:" + e[o(313)].gid;
                    w({
                      key: a,
                      success: function(e) {
                        var t = o,
                          i = JSON[t(351)](e[t(313)]);
                        n(i)
                      },
                      fail: function(s) {
                        var r = o;
                        (e[r(732)] || e.login())[r(326)]((function(e) {
                          var o;
                          o = {
                            success: function(e) {
                              var t = h;
                              b({
                                key: a,
                                data: JSON[t(358)](e[t(439)]),
                                complete: function(t) {
                                  n(e.userInfo)
                                }
                              })
                            },
                            fail: i
                          }, t[r(569)](o)
                        }))
                      }
                    })
                  }))
                }, J.setUserId = function(t) {
                  var n = e;
                  this.data[n(344)] = t
                }, J[a] = function() {
                  return this[e(313)].uid
                }, J.setUnionId = function(e) {
                  this.data.unionid = e
                }, J[s] = function() {
                  return this[e(313)].unionid
                }, J[c] = function() {
                  return this[e(298)]
                }, J[u] = function(t, n) {
                  var i = e;
                  if (!t) throw Error("function fn is required by loadAttrLib(fn)");
                  var o = this;
                  this[i(499)][i(326)]((function(e) {
                    e && (o.bald && !n || t())
                  }))
                }, J.fetchConfig = function() {
                  return this.configPromise
                }, J[l] = function() {
                  var t = e,
                    n = this;
                  return this[t(499)][t(326)]((function() {
                    return n[t(633)]
                  }))
                }, J[d] = function() {
                  var e = this;
                  return this.initPromise.then((function() {
                    return e[h(301)]
                  }))
                }, J[m] = function() {
                  var t = e,
                    n = this;
                  return this[t(499)][t(326)]((function() {
                    return n[t(317)]
                  }))
                }, J[k] = function() {
                  var t = e,
                    n = this;
                  return this[t(499)][t(326)]((function() {
                    var e = t;
                    return {
                      cid: n[e(313)][e(713)],
                      src: n[e(313)][e(413)],
                      its: n[e(313)][e(225)]
                    }
                  }))
                }, J[D] = function() {
                  var t = e,
                    n = this;
                  return this[t(499)][t(326)]((function() {
                    return g({
                      utmsrc: t(661),
                      cid: n[t(313)][t(713)],
                      suid: n.data.uid,
                      smid: n[t(611)][t(349)]
                    })
                  }))
                }, J.subscribe = function(t) {
                  var n = e,
                    i = this;
                  this[n(625)]()[n(326)]((function() {
                    var e = n,
                      o = {};
                    p(i[e(313)], o), e(333) == t[e(302)] && (o[e(392)] = 1), t[e(819)] && (o[e(259)] = t.ids), v[e(329)](e(282), {}, o)
                  }))
                }, J[P] = function(t) {
                  var n = e,
                    i = this;
                  this[n(625)]().then((function() {
                    var e = n,
                      o = {};
                    p(i.data, o), o[e(301)] = t, v[e(329)](e(451), {}, o)
                  }))
                }, J.GetRankList = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h,
                      a = "https://gw.api.umgame.cn/api/v1/query_common_ranking_list?" + g({
                        gid: t[o(313)][o(552)],
                        type: e.type,
                        top_n: e[o(472)],
                        created_at_begin: e[o(250)],
                        created_at_end: e[o(480)],
                        updated_at_begin: e[o(288)],
                        updated_at_end: e[o(438)],
                        page: e[o(824)],
                        page_size: e[o(316)]
                      }, "&");
                    v[o(407)](a)[o(326)]((function(e) {
                      0 === e.c ? n(e.d) : i(Error(e.m))
                    }))[o(729)](i)
                  }))
                }, J[A] = function(t) {
                  var n = e,
                    i = this;
                  this[n(625)]().then((function() {
                    var e = n;
                    p(i[e(313)], t), v[e(329)](e(624), {}, t)
                  }))
                }, J[T] = function(t) {
                  var n = e,
                    i = this;
                  this[n(625)]().then((function() {
                    var e = n;
                    p(i.data, t), v[e(329)](e(707), {}, t)
                  }))
                }, J[z] = function() {
                  return this[e(499)]
                }, J[M] = function(t, n, i) {
                  var o = 313,
                    a = e;
                  if (!t || !n) throw Error(a(490));
                  var s = this;
                  return this[a(625)]()[a(326)]((function() {
                    var e = a,
                      r = {
                        app: e(375),
                        cat: t,
                        act: n,
                        rid: f(16),
                        lang: s[e(313)][e(429)],
                        os: s[e(313)].os,
                        osv: s[e(o)].osv,
                        make: s[e(o)].make,
                        model: s[e(313)][e(694)],
                        w: s.data[e(780)],
                        h: s[e(313)][e(394)],
                        did: s[e(313)].uid,
                        sub1: s[e(313)][e(430)],
                        sub2: s.data.pv,
                        sub3: s[e(313)][e(658)],
                        sub4: s[e(o)][e(413)],
                        subi1: s[e(313)][e(552)],
                        subi2: s[e(o)][e(713)],
                        subi3: s[e(313)][e(225)],
                        subi7: s.data.inited
                      };
                    i && p(i, r);
                    var c = e(406) + g(r, "&");
                    return v[e(407)](c)
                  }))
                }, J.onShareAppMessage = function(t, n) {
                  var i = e,
                    o = this;
                  this[i(481)]()[i(326)]((function(e) {
                    C((function() {
                      var i = h,
                        a = n();
                      return o.shareMaterial.title && (a[i(398)] = o.shareMaterial[i(398)]), o[i(611)][i(247)] && (a.imageUrl = o[i(611)][i(247)]), a[i(477)] ? a[i(477)] = a[i(477)] + "&" + e : a[i(477)] = e, a[i(477)] = a[i(477)] + "&ssid=" + t, o[i(244)] = !0, a
                    }))
                  }), (function(e) {
                    o[i(244)] = !0, C(n)
                  }))
                }, J.shareAppMessage = function(t) {
                  var n = e;
                  if (!t[n(340)] || !t.data) throw Error("`obj.slotId` and `obj.data` are required by shareAppMessage");
                  var i = this;
                  this[n(481)]().then((function(e) {
                    var o = n;
                    if (i[o(611)].title && (t[o(313)][o(398)] = i.shareMaterial.title), i[o(611)][o(247)] && (t[o(313)][o(387)] = i.shareMaterial[o(247)]), t[o(313)][o(477)] ? t[o(313)][o(477)] = t[o(313)][o(477)] + "&" + e : t[o(313)][o(477)] = e, t[o(313)].query = t[o(313)].query + o(785) + t[o(340)], i[o(244)] = !0, t[o(313)][o(793)]) {
                      var a = t.data[o(793)];
                      t.data[o(793)] = function() {
                        a()
                      }, I(t[o(313)])
                    } else I(t[o(313)])
                  }), (function(e) {
                    var o = n;
                    i[o(244)] = !0, I(t[o(313)])
                  }))
                }, J[R] = function(t) {
                  var n = e;
                  if (!t[n(340)]) throw Error(n(601));
                  return new(function(e, t) {
                    function i(e, t) {
                      var i = n;
                      this[i(709)] = t, this[i(313)] = {
                        stype: i(388),
                        sid: e[i(340)],
                        limit: e.limit || 10,
                        min_size: e[i(655)] || 0,
                        max_size: e.max_size || 0,
                        cdn: e[i(331)]
                      }, this.data[i(682)] <= 0 && (this[i(313)][i(682)] = 1)
                    }
                    var o = i.prototype;
                    return o.load = function() {
                      var e = n,
                        t = this;
                      return t[e(709)][e(625)]()[e(326)]((function() {
                        var n = e,
                          i = {};
                        return p(t[n(313)], i), p(t.runtime[n(313)], i), v[n(329)](n(628), {}, i)[n(326)]((function(e) {
                          var i = n;
                          if (0 !== e.c) throw Error(e.m);
                          for (var o = e.d, a = [], s = 0; s < o[i(492)]; s++) {
                            o[s].sid = t.data[i(383)];
                            var r = new L(o[s], t.runtime);
                            a[i(293)](r)
                          }
                          return t[i(218)] && t[i(218)](a), a
                        })).catch((function(e) {
                          return t[n(294)] && t.onErrorCallback(e), e
                        }))
                      }))
                    }, o[e] = function(e) {
                      this[n(218)] = e
                    }, o[t] = function(e) {
                      this[n(294)] = e
                    }, i
                  }(n(564), n(465)))(t, this)
                }, J[F] = function(t) {
                  var n = e;
                  if (!t[n(428)]) throw Error(n(283));
                  if (!t[n(340)]) throw Error(n(330));
                  return new N(t, this)
                }, J.createInterstitialAd = function(t) {
                  var n = e;
                  if (!t[n(428)]) throw Error(n(591));
                  if (!t[n(340)]) throw Error(n(540));
                  return new _(t, this)
                }, J[G] = function(t) {
                  var n = e;
                  if (!t[n(428)]) throw Error(n(645));
                  if (!t[n(340)]) throw Error(n(436));
                  return new S(t, this)
                }, J[U] = function(t) {
                  var n = e;
                  if (!t[n(428)]) throw Error(n(779));
                  if (!t[n(340)]) throw Error("obj.slotId is required by createNativeAd(obj)");
                  return new x(t, this)
                }, J.createGridAd = function(t) {
                  var n = e;
                  if (!t[n(428)]) throw Error(n(263));
                  if (!t[n(340)]) throw Error(n(296));
                  return new B(t, this)
                }, J[E] = function(e) {
                  var t = this;
                  return new Promise((function(e, n) {
                    var i = h,
                      o = i(397) + g({
                        sdkv: t[i(313)].sdkv,
                        gid: t[i(313)][i(552)],
                        uid: t[i(313)][i(344)]
                      }, "&");
                    v[i(407)](o)[i(326)]((function(t) {
                      0 === t.c ? e(t.d) : n(Error(t.m))
                    }))[i(729)](n)
                  }))
                }, J[V] = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h,
                      a = o(291) + g({
                        sdkv: t[o(313)][o(430)],
                        gid: t[o(313)][o(552)],
                        uid: t.data[o(344)],
                        position: e[o(267)],
                        page: e[o(824)],
                        page_size: e[o(316)]
                      }, "&");
                    v.get(a)[o(326)]((function(e) {
                      0 === e.c ? n(e.d) : i(Error(e.m))
                    }))[o(729)](i)
                  }))
                }, J[O] = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h,
                      a = o(459) + g({
                        sdkv: t.data[o(430)],
                        gid: t[o(313)][o(552)],
                        uid: t[o(313)].uid,
                        page: e[o(824)],
                        page_size: e.page_size
                      }, "&");
                    v[o(407)](a)[o(326)]((function(e) {
                      0 === e.c ? n(e.d) : i(Error(e.m))
                    })).catch(i)
                  }))
                }, J[j] = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h;
                    v[o(329)]("https://gw.api.umgame.cn/api/v1/create_module", {}, p(t.data, {
                      introduction: e.introduction,
                      data: e[o(313)]
                    }))[o(326)]((function(e) {
                      0 === e.c ? n(e.d) : i(Error(e.m))
                    }))[o(729)](i)
                  }))
                }, J[H] = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h;
                    v[o(329)](o(828), {}, p(t[o(313)], {
                      mid: e[o(450)],
                      introduction: e.introduction,
                      data: e[o(313)]
                    }))[o(326)]((function(e) {
                      0 === e.c ? n(e.d) : i(Error(e.m))
                    }))[o(729)](i)
                  }))
                }, J[W] = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h,
                      a = o(401) + g({
                        sdkv: t[o(313)][o(430)],
                        gid: t[o(313)][o(552)],
                        uid: t.data.uid,
                        mid: e[o(450)]
                      }, "&");
                    v[o(407)](a).then((function(a) {
                      var s = o;
                      if (0 === a.c) {
                        var c = a.d;
                        if (e.add_to_downloaded_modules) {
                          var u = r({}, c);
                          delete u[s(313)], b({
                            key: s(217) + e[s(450)],
                            data: JSON[s(358)](c)
                          }), t[s(739)]()[s(326)]((function(t) {
                            var n = s;
                            (t = t[n(547)]((function(t) {
                              return t.mid !== e[n(450)]
                            })))[n(581)](u), b({
                              key: n(800),
                              data: JSON[n(358)](t)
                            })
                          }))
                        }
                        n(c)
                      } else i(Error(a.m))
                    })).catch(i)
                  }))
                }, J[K] = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h,
                      a = o(229) + g({
                        sdkv: t.data[o(430)],
                        gid: t[o(313)].gid,
                        mid: e[o(450)]
                      }, "&");
                    v[o(407)](a)[o(326)]((function(e) {
                      0 === e.c ? n(e.d) : i(Error(e.m))
                    }))[o(729)](i)
                  }))
                }, J.deleteModule = function(e) {
                  var t = this;
                  return new Promise((function(n, i) {
                    var o = h;
                    v[o(329)](o(314), {}, p(t[o(313)], {
                      mid: e[o(450)]
                    }))[o(326)]((function(e) {
                      0 === e.c ? n(e.d) : i(Error(e.m))
                    }))[o(729)](i)
                  }))
                }, J.listDownloadedModules = function() {
                  return new Promise((function(e, t) {
                    var n = h;
                    w({
                      key: n(800),
                      success: function(t) {
                        var i = n;
                        e(JSON.parse(t[i(313)]))
                      },
                      fail: function(t) {
                        e([])
                      }
                    })
                  }))
                }, J[Y] = function(e) {
                  return new Promise((function(t, n) {
                    var i = h,
                      o = i(800);
                    w({
                      key: o,
                      success: function(n) {
                        var a = i,
                          s = JSON.parse(n[a(313)]);
                        s = s[a(547)]((function(t) {
                          return t.mid !== e[a(450)]
                        })), b({
                          key: o,
                          data: JSON[a(358)](s),
                          complete: function(e) {
                            t()
                          }
                        })
                      },
                      fail: function(e) {
                        t()
                      }
                    })
                  }))
                }, J.getDownloadedModule = function(e) {
                  return new Promise((function(t, n) {
                    var i = h;
                    w({
                      key: i(217) + e.mid,
                      success: function(e) {
                        var n = i;
                        t(JSON[n(351)](e[n(313)]))
                      },
                      fail: function(e) {
                        t(null)
                      }
                    })
                  }))
                }, J[q] = function(e) {
                  var n = this;
                  return new Promise((function(i, o) {
                    var a, s = h;
                    a = {
                      url: s(710),
                      filePath: e[s(320)],
                      name: s(791),
                      formData: n.data,
                      success: function(e) {
                        var t = s,
                          n = JSON[t(351)](e[t(313)]);
                        0 === n.c ? i(n.d[t(712)]) : o(Error(n.m))
                      },
                      fail: function(e) {
                        i(e)
                      }
                    }, t[h(696)](a)
                  }))
                }, J[X] = function() {
                  var e = this;
                  return new Promise((function(t, n) {
                    var i = h,
                      o = i(810) + g({
                        sdkv: e[i(313)][i(430)],
                        gid: e[i(313)].gid,
                        uid: e[i(313)][i(344)]
                      }, "&");
                    v[i(407)](o).then((function(e) {
                      0 === e.c ? t(e.d.orders) : n(Error(e.m))
                    }))[i(729)](n)
                  }))
                }, Z
              }(e(778), e(255), e(569), e(717), e(253), e(221), e(382), e(426), e(269), e(258), e(508), e(481), e(384), e(368), e(226), e(625), e(503), e(744), e(505), e(667), e(592), e(379), e(538), e(460), e(322), e(222), e(261), e(420), e(586), e(411), e(631)))
            }(),
            a = new(function(t, a, r, c, u, l, d, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B, L, k, D, P, A, T, z, M, R, F, G, U, E, V, O, j, H, W, K, Y, q, X, Z, J, Q, $, ee, te, ne, ie, oe, ae, se) {
              function re() {
                var e = h;
                this[e(772)] = e(246), this._urlPath = "https://aliyun.umgame.cn/game-assets/wxconfig/main/", this[e(632)] = [], this._interIndex = -1, this[e(550)] = [], this[e(647)] = [], this[e(487)] = [], this[e(733)] = [], this[e(300)] = [], this[e(448)] = [], this._CustomCBs = [], this[e(304)] = [], this[e(393)] = {}, this[e(651)] = {}, this._PageCB = {}, this[e(510)] = 0, this._platform = window.wx, this._succesTimes = {}, this[e(474)] = {}, this[e(653)] = e(531), this[e(589)] = e(660), this[e(737)] = e(308), this[e(445)] = e(440), this[e(371)] = e(755), this[e(575)] = {}, this._getStorage = !1, this._lastTimeSendStorage = 0, this[e(724)] = "WXRegTime", this[e(502)] = 0, this[e(827)] = "", this[e(612)] = "", this[e(419)] = !1, this[e(815)] = o, this[e(355)] = !1, this[e(412)] = []
              }
              var ce = re.prototype;
              return ce[t] = s(i().mark((function e(t, o, a, r) {
                var c, u, l, d, h, g;
                return i().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return c = this, 756, 277, u = 341, 602, 724, 502, 502, 341, 478, 364, 796, 614, 533, 761, 361, 772, 242, 686, 533, 815, 815, 625, 361, 650, 313, 344, 361, 699, 492, 226, 412, 492, l = n, d = new Date, h = new Date(d[l(475)](), 0, 0), g = d - h + 60 * (h[l(616)]() - d.getTimezoneOffset()) * 1e3, e.abrupt("return", (this[l(391)] = Math.floor(g / 864e5), new Promise(s(i().mark((function e(n, s) {
                        var r, d;
                        return i().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if (r = l, !c._platform) {
                                e.next = 17;
                                break
                              }
                              return c._platform.showShareMenu({
                                menus: [r(756), r(277)]
                              }), c[r(u)][r(602)]((function() {
                                var e = r;
                                console[e(361)](e(699), c._eventList), 0 !== c._eventList[e(492)] && (c[e(226)](c[e(412)]), c[e(412)][e(492)] = 0)
                              })), (d = c[r(u)].getStorageSync(c[r(724)])) ? c[r(502)] = parseInt(d) : (c[r(502)] = (new Date).getTime(), c[r(341)][r(478)](c._storageRegTimeKey, c[r(502)] + "")), c.GetStroageData(), c[r(364)](), c[r(796)](), c[r(u)][r(614)](), c._wxSystemInfo = c[r(u)].getSystemInfoSync(), c._gameVersion = o, c[r(533)] = parseInt(t), c[r(761)] = a, c[r(361)]("V:" + c[r(772)] + r(242) + c[r(686)] + " I:" + c[r(533)]), e.next = 13, c[r(815)].init({
                                gameId: c._gameId
                              });
                            case 13:
                              return e.next = 15, c[r(815)][r(625)]();
                            case 15:
                              c[r(361)](r(650), c[r(815)][r(313)][r(344)]), c._isInited = !0;
                            case 17:
                              n();
                            case 18:
                            case "end":
                              return e.stop()
                          }
                        }), e)
                      }))))));
                    case 2:
                    case "end":
                      return e.stop()
                  }
                }), e, this)
              }))), ce[a] = function() {
                return this._isInited
              }, ce[r] = function(e) {
                var t = n;
                if (t(577) == e) return console[t(361)](t(518) + this.umsdk[t(313)].uid), this.umsdk[t(313)][t(344)] || "";
                var i = "";
                return this._config && this[t(399)][t(617)] && null != this[t(399)].Value[e] && (i = this[t(399)].Value[e]), this[t(361)]("3", e, i), i
              }, ce[c] = function(t) {
                var n = this;
                return new Promise(s(i().mark((function o(a, s) {
                  var r, c, u, l, d, g, f, p, m, v, y, w, b, C, I, N;
                  return i().wrap((function(i) {
                    for (;;) switch (i.prev = i.next) {
                      case 0:
                        if (r = h, 1017 != t) {
                          i.next = 7;
                          break
                        }
                        return i.next = 4, n[r(517)]("" + n[r(610)] + n[r(533)] + "/check.json?timeStamp=" + (new Date)[r(525)]());
                      case 4:
                        if (c = i.sent, r(762) == e(c) && n[r(361)](r(767)), !c) {
                          i.next = 7;
                          break
                        }
                        return i.abrupt("return", (n[r(361)]("get check"), n.log(-5), void a(c)));
                      case 7:
                        if (u = t[r(684)](), l = null, i.t0 = n[r(741)][r(605)] < n[r(741)][r(654)] ? n[r(741)][r(654)] / n._wxSystemInfo[r(605)] > 2 : n[r(741)][r(605)] / n[r(741)].screenHeight > 2, !i.t0) {
                          i.next = 13;
                          break
                        }
                        return i.next = 12, n[r(517)]("" + n[r(610)] + n[r(533)] + "/" + n[r(686)] + r(524) + (new Date)[r(525)]());
                      case 12:
                        l = i.sent;
                      case 13:
                        if (i.t1 = l, i.t1) {
                          i.next = 18;
                          break
                        }
                        return i.next = 17, n[r(517)]("" + n[r(610)] + n[r(533)] + "/" + n[r(686)] + ".json?timeStamp=" + (new Date)[r(525)]());
                      case 17:
                        l = i.sent;
                      case 18:
                        if (r(762) == e(l) && n.log(n._gameVersion + ".json error"), d = !1, g = !1, !l) {
                          i.next = 29;
                          break
                        }
                        if (void 0 === l[r(813)] && (l[r(813)] = 999999), 0 == l[r(346)] && (n.log(-6), d = !0), l.Scene[r(595)](u) && (n[r(361)](-7, l[r(573)], u), d = !0), d || !(l[r(325)][r(492)] > 0)) {
                          i.next = 26;
                          break
                        }
                        return i.next = 24, n._Request(r(437));
                      case 24:
                        0 == (f = i.sent).c ? "" == f.d.city_zh || "" == f.d[r(698)] ? (n[r(361)](-9, l[r(325)], f), d = !0, n._platform && r(227) == e(n[r(341)].reportEvent) && n._platform[r(649)](r(471), {
                          key: f.d[r(698)] + f.d[r(795)]
                        })) : (l[r(325)][r(595)](f.d[r(795)]) || l[r(325)].includes(f.d[r(698)])) && (n[r(361)](-8, l[r(325)], f.d[r(795)], f.d[r(698)]), d = !0) : d = !0;
                      case 26:
                        d || n[r(502)] + 3600 * l.OtherDelay * 1e3 < (new Date)[r(525)]() && (g = !0), i.next = 30;
                        break;
                      case 29:
                        d = !0;
                      case 30:
                        if (!d) {
                          i.next = 40;
                          break
                        }
                        return n.log(r(488)), i.next = 34, n[r(517)]("" + n[r(610)] + n._gameId + "/default.json?timeStamp=" + (new Date)[r(525)]());
                      case 34:
                        if (i.t2 = e(l = i.sent), i.t3 = "string" == i.t2, !i.t3) {
                          i.next = 38;
                          break
                        }
                        n[r(361)]("default.json error");
                      case 38:
                        i.next = 73;
                        break;
                      case 40:
                        if (!g) {
                          i.next = 48;
                          break
                        }
                        return n[r(361)](r(232)), i.next = 44, n._Request("" + n._urlPath + n[r(533)] + r(353) + (new Date)[r(525)]());
                      case 44:
                        p = i.sent, r(762) == e(p) && (n[r(361)]("other.json error"), p = null), p ? l = p : n.log(r(378) + n[r(686)]), i.next = 73;
                        break;
                      case 48:
                        if (n[r(361)](r(814) + n._gameVersion), !(m = l.SceneList)) {
                          i.next = 73;
                          break
                        }
                        v = 0;
                      case 52:
                        if (!(v < m[r(492)])) {
                          i.next = 73;
                          break
                        }
                        y = m[v][r(565)](","), w = !1, b = 0;
                      case 54:
                        if (!(b < y[r(492)] - 1)) {
                          i.next = 62;
                          break
                        }
                        if ((C = y[b]) != u) {
                          i.next = 59;
                          break
                        }
                        return w = !0, n.log(r(243), C), i.abrupt("break", 62);
                      case 59:
                        b++, i.next = 54;
                        break;
                      case 62:
                        if (!w) {
                          i.next = 70;
                          break
                        }
                        return n[r(361)](r(243), y[y[r(492)] - 1]), I = y[y[r(492)] - 1], i.next = 67, n[r(517)]("" + n._urlPath + n[r(533)] + "/" + I + ".json?timeStamp=" + (new Date).getTime());
                      case 67:
                        return (N = i.sent) && (l = N), i.abrupt("break", 73);
                      case 70:
                        v++, i.next = 52;
                        break;
                      case 73:
                        a(l);
                      case 74:
                      case "end":
                        return i.stop()
                    }
                  }), o)
                }))))
              }, ce[u] = s(i().mark((function t(n) {
                var o;
                return i().wrap((function(t) {
                  for (;;) switch (t.prev = t.next) {
                    case 0:
                      return o = this, t.abrupt("return", new Promise(s(i().mark((function t(a, s) {
                        var r, c, u, l, d, g, f, p, m, v, y, w, b, C, I, N, _, S, x, B;
                        return i().wrap((function(t) {
                          for (;;) switch (t.prev = t.next) {
                            case 0:
                              if (o[(r = h)(341)] && r(227) == e(o[r(341)][r(649)]) && o[r(341)].reportEvent(r(446), {
                                  key: n[r(751)]()
                                }), o[r(361)](0, n), !o._isFreeAd) {
                                t.next = 3;
                                break
                              }
                              return t.abrupt("return", (o[r(361)](-10), void a("Video" === n ? r(786) : "")));
                            case 3:
                              if (null != o._config) {
                                t.next = 5;
                                break
                              }
                              return t.abrupt("return", (o.log(-1), void a("")));
                            case 5:
                              if (null != o[r(399)][r(673)]) {
                                t.next = 7;
                                break
                              }
                              return t.abrupt("return", (o[r(361)](-2), void a("")));
                            case 7:
                              if (null != (c = o[r(399)][r(673)][n])) {
                                t.next = 10;
                                break
                              }
                              return t.abrupt("return", (o.log(-3), void a("")));
                            case 10:
                              if (r(336) != n && r(389) != n) {
                                for (u = 0; u < o._BannerAds.length; u++) o[r(408)](u);
                                for (l = 0; l < o[r(448)][r(492)]; l++) o[r(562)](l);
                                0 != o._AdTimeId && (clearTimeout(o._AdTimeId), o[r(758)] = 0)
                              }
                              if (!c[r(365)]) {
                                t.next = 16;
                                break
                              }
                              for (o.log(c.need), d = !0, g = 0; g < c[r(365)][r(492)]; g++) f = c[r(365)][g], o[r(393)][f] ? c[r(238)] && c[r(238)][g] > 0 && o._PosCallTime[f] < c[r(238)][g] && (o.log(f, o[r(393)][f], c[r(238)][g], !1), d = !1) : d = !1;
                              if (d) {
                                t.next = 16;
                                break
                              }
                              return t.abrupt("return", void a(""));
                            case 16:
                              if (!c[r(271)]) {
                                t.next = 25;
                                break
                              }
                              for (d = !0, p = 0; p < c[r(271)][r(492)]; p++) m = c[r(271)][p], o[r(651)][m] ? c[r(822)] && c[r(822)][p] > 0 && o._PosRealCallTime[m] < c.showNeedNum[p] && (d = !1) : d = !1;
                              if (d) {
                                t.next = 25;
                                break
                              }
                              if (t.t0 = c[r(373)], !t.t0) {
                                t.next = 24;
                                break
                              }
                              return t.next = 24, o[r(216)](c[r(373)]);
                            case 24:
                              return t.abrupt("return", void a(""));
                            case 25:
                              if (o[r(393)][n] ? (o[r(393)][n]++, o[r(771)]()) : (o[r(393)][n] = 1, o[r(771)]()), o[r(361)](1, o._PosCallTime[n]), 1 != o[r(393)][n] || !c.first) {
                                t.next = 33;
                                break
                              }
                              return t.t1 = a, t.next = 29, o.GetAdById(c[r(405)]);
                            case 29:
                              t.t2 = t.sent, (0, t.t1)(t.t2), t.next = 107;
                              break;
                            case 33:
                              if (!(c[r(215)] && o[r(393)][n] < c[r(215)])) {
                                t.next = 40;
                                break
                              }
                              if (o[r(361)](101, c[r(464)]), t.t3 = c[r(464)], !t.t3) {
                                t.next = 39;
                                break
                              }
                              return t.next = 39, o[r(216)](c[r(464)]);
                            case 39:
                              return t.abrupt("return", void a(""));
                            case 40:
                              if (!c.gap || (o[r(393)][n] - (c.begin ? c[r(215)] : 0)) % c[r(816)] == 0) {
                                t.next = 47;
                                break
                              }
                              if (o[r(361)](102, c[r(464)]), t.t4 = c.default, !t.t4) {
                                t.next = 46;
                                break
                              }
                              return t.next = 46, o[r(216)](c[r(464)]);
                            case 46:
                              return t.abrupt("return", void a(""));
                            case 47:
                              if (!(c.max && c[r(549)] > 0 && o[r(237)][n] && o[r(237)][n] >= c[r(549)])) {
                                t.next = 54;
                                break
                              }
                              if (o.log(103, o._succesTimes[n], c.max), t.t5 = c.default, !t.t5) {
                                t.next = 53;
                                break
                              }
                              return t.next = 53, o[r(216)](c[r(464)]);
                            case 53:
                              return t.abrupt("return", void a(""));
                            case 54:
                              if (!(c[r(356)] && c.lifeMax > 0 && o[r(474)][n] && o._lifeAdTimes[n] >= c[r(356)])) {
                                t.next = 61;
                                break
                              }
                              if (o[r(361)](104, o._lifeAdTimes[n], c.lifeMax), t.t6 = c.default, !t.t6) {
                                t.next = 60;
                                break
                              }
                              return t.next = 60, o[r(216)](c[r(464)]);
                            case 60:
                              return t.abrupt("return", void a(""));
                            case 61:
                              if (!(c[r(697)] && c[r(535)] && c[r(697)][r(492)] == c[r(535)][r(492)] && c.otherAds[r(492)] > 0)) {
                                t.next = 74;
                                break
                              }
                              for (v = 0, y = 0; y < c.otherChances[r(492)]; y++) v += c.otherChances[y];
                              w = Math[r(362)]() * (v >= 1 ? v : 1), o[r(361)](r(730) + w), b = 0;
                            case 66:
                              if (!(b < c[r(697)][r(492)])) {
                                t.next = 74;
                                break
                              }
                              if (w -= c.otherChances[b], o[r(361)](r(377) + w), !(w <= 0)) {
                                t.next = 71;
                                break
                              }
                              return t.next = 70, o[r(216)](c[r(535)][b]);
                            case 70:
                              return t.abrupt("return", void a(""));
                            case 71:
                              b++, t.next = 66;
                              break;
                            case 74:
                              if (o[r(651)][n] ? (o._PosRealCallTime[n]++, o[r(678)]()) : (o[r(651)][n] = 1, o[r(678)]()), o[r(361)](10, o[r(651)][n]), !c.before) {
                                t.next = 83;
                                break
                              }
                              C = 0;
                            case 76:
                              if (!(C < c[r(433)][r(492)])) {
                                t.next = 83;
                                break
                              }
                              return I = c[r(433)][C], t.next = 80, o[r(216)](I);
                            case 80:
                              C++, t.next = 76;
                              break;
                            case 83:
                              _ = 1;
                            case 84:
                              if (!(_ > 0)) {
                                t.next = 96;
                                break
                              }
                              S = 0;
                            case 86:
                              if (!(S < c.steps[r(492)])) {
                                t.next = 93;
                                break
                              }
                              return t.next = 89, o._GetStepByData(c, S);
                            case 89:
                              N = t.sent;
                            case 90:
                              S++, t.next = 86;
                              break;
                            case 93:
                              _--;
                            case 94:
                              t.next = 84;
                              break;
                            case 96:
                              if (!c[r(587)]) {
                                t.next = 106;
                                break
                              }
                              x = 0;
                            case 98:
                              if (!(x < c[r(587)][r(492)])) {
                                t.next = 106;
                                break
                              }
                              return B = c[r(587)][x], t.next = 102, o[r(216)](B);
                            case 102:
                              N = t.sent;
                            case 103:
                              x++, t.next = 98;
                              break;
                            case 106:
                              c[r(549)] && c.max > 0 && (o[r(237)][n] ? o[r(237)][n]++ : o[r(237)][n] = 1), c[r(356)] && c.lifeMax > 0 && (o[r(474)][n] ? o[r(474)][n]++ : o[r(474)][n] = 1, o[r(341)][r(478)](o[r(737)], JSON[r(358)](o[r(474)]))), a(N);
                            case 107:
                            case "end":
                              return t.stop()
                          }
                        }), t)
                      })))));
                    case 2:
                    case "end":
                      return t.stop()
                  }
                }), t, this)
              }))), ce[l] = function(e, t) {
                var n = this;
                return new Promise((function(i, o) {
                  var a = h,
                    s = e[a(297)][t],
                    r = e.steps[t];
                  if (n[a(361)](2, s, r), null == s || null == s) return n[a(361)](200, s), void i(void 0);
                  var c, u = e[a(802)][t + 1],
                    l = e[a(427)] ? e[a(427)][t] : 1,
                    d = Math[a(362)]();
                  if (d > l) return n.log(201, d, l), void i(void 0);
                  if (null != u && 0 == u || r == u) {
                    if (a(336) == s) n._showVideo();
                    else if (a(561) == s) n[a(441)]((function() {}));
                    else if (s[a(595)](a(348)))
                      if (s[a(595)](a(582))) {
                        var g = (c = s[a(565)]("_")).length > 1 ? Number(c[1]) : 0;
                        n[a(562)](g)
                      } else g = (c = s[a(565)]("_"))[a(492)] > 1 ? Number(c[1]) : 0, n[a(469)](g);
                    else if (s.includes("Banner")) s.includes(a(544)) ? (g = (c = s[a(565)]("_")).length > 1 ? Number(c[1]) : 0, n[a(408)](g)) : (g = (c = s[a(565)]("_"))[a(492)] > 1 ? Number(c[1]) : 0, n[a(570)](g));
                    else {
                      if (s[a(595)](a(265))) {
                        var f = (c = s[a(565)]("_"))[a(492)] > 1 ? Number(c[1]) : 0;
                        return void(n._AdTimeId = setTimeout((function() {
                          n[a(758)] = -1, i(void 0)
                        }), 1e3 * f))
                      }
                      var p = (c = s.split("_"))[0];
                      if (g = c.length > 1 ? Number(c[1]) : 0, n._PageCB[p]) return void n._PageCB[p](g)[a(326)]((function() {
                        i(void 0)
                      }))[a(729)]((function() {
                        i(void 0)
                      }))
                    }
                    return n[a(361)](202, s), void i(void 0)
                  }
                  a(336) == s ? n[a(804)]((function(e) {
                    i(e)
                  }), (function() {
                    i(a(515))
                  })) : a(561) == s ? n[a(441)]((function() {
                    i(void 0)
                  })) : s[a(595)]("Custom") ? s.includes(a(582)) ? (g = (c = s.split("_"))[a(492)] > 1 ? Number(c[1]) : 0, n._HideCustom(g), i(void 0)) : (g = (c = s[a(565)]("_"))[a(492)] > 1 ? Number(c[1]) : 0, n[a(469)](g, (function() {
                    i(void 0)
                  }))) : s.includes("Banner") ? s[a(595)]("BannerHide") ? (g = (c = s[a(565)]("_")).length > 1 ? Number(c[1]) : 0, n._HideBanner(g), i(void 0)) : (g = (c = s[a(565)]("_")).length > 1 ? Number(c[1]) : 0, n[a(570)](g), i(void 0)) : s.includes(a(265)) ? (f = (c = s[a(565)]("_"))[a(492)] > 1 ? Number(c[1]) : 0, n[a(758)] = setTimeout((function() {
                    n._AdTimeId = -1, i(void 0)
                  }), 1e3 * f)) : (p = (c = s[a(565)]("_"))[0], g = c.length > 1 ? Number(c[1]) : 0, null != n[a(675)][p] ? n[a(675)][p](g)[a(326)]((function() {
                    i(void 0)
                  })).catch((function() {
                    i(void 0)
                  })) : i(void 0))
                }))
              }, ce.RegistPage = function(e, t) {
                var i = n;
                this.log("4", e), this[i(675)][e] = t
              }, ce[d] = function() {
                var e = this;
                return new Promise(s(i().mark((function t(n, o) {
                  var a;
                  return i().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        a = h, e._InitBanner(), e[a(823)](), e[a(634)](), e._InitCustom(), n();
                      case 2:
                      case "end":
                        return t.stop()
                    }
                  }), t)
                }))))
              }, ce[g] = function() {
                var e = n;
                if (null != this[e(399)])
                  for (var t = this._wxSystemInfo.windowWidth, i = this[e(741)][e(252)], o = this[e(741)][e(234)], a = 0; a < this[e(399)][e(286)][e(492)]; a++) {
                    var s = this[e(399)][e(286)][a],
                      r = this[e(399)][e(319)][a];
                    null == r && (r = this[e(399)][e(319)][0]);
                    var c = 0;
                    switch (r.Hor) {
                      case -1:
                        c = r.HorValue;
                        break;
                      case 0:
                        c = t / 2 + r.HorValue;
                        break;
                      case 1:
                        c = t - r[e(679)]
                    }
                    var u = 0;
                    switch (r[e(659)]) {
                      case -1:
                        u = r[e(453)] ? r.VerValue + o : r[e(511)];
                        break;
                      case 0:
                        u = i / 2 + r[e(511)];
                        break;
                      case 1:
                        u = i - r[e(511)]
                    }
                    var l = {};
                    l[e(428)] = s, l.style = {
                      left: c,
                      top: u,
                      width: r.Width ? r[e(558)] : 320
                    }, l[e(738)] = 30, this[e(690)](l, s, a)
                  }
              }, ce[f] = function(e, t, i) {
                var o = this,
                  a = n,
                  s = this[a(341)][a(652)](e);
                this[a(448)][i] = s, s.onLoad((function() {
                  return o[a(361)](a(798), t)
                })), s[a(465)]((function(e) {
                  return o[a(361)](a(350), t, JSON[a(358)](e))
                })), s.onClose((function() {
                  var n = a;
                  o.log(n(287), t), o[n(424)](i);
                  var s = setTimeout((function() {
                    o[n(690)](e, t, i), clearTimeout(s)
                  }), 1e3)
                })), s[a(602)]((function() {
                  var e = a;
                  o.log(e(576), t), o[e(424)](i)
                }))
              }, ce._ShowCustom = function(e, t) {
                var i = this,
                  o = n;
                null != this[o(741)] ? (this._CustomCBs[e] = t, this[o(448)][e][o(310)]()[o(326)]((function() {
                  return i[o(361)]("Custom show", i[o(399)] ? i[o(399)].CustomIds[e] : void 0)
                }))[o(729)]((function(t) {
                  var n = o;
                  i[n(361)](n(603), i[n(399)] ? i[n(399)].CustomIds[e] : void 0), i[n(424)](e)
                }))) : t && t()
              }, ce._HideCustom = function(e) {
                var t = n;
                null != this[t(741)] && this[t(448)][e][t(727)]()
              }, ce[p] = function(e) {
                var t = n;
                this[t(579)][e] && this[t(579)][e](), this[t(579)][e] = null
              }, ce[m] = function() {
                var e = this,
                  t = n;
                if (null != this[t(399)])
                  for (var i = 0; i < this[t(399)][t(526)][t(492)]; i++) {
                    var o = this[t(399)][t(526)][i],
                      a = {};
                    a[t(428)] = o;
                    var s = this[t(341)][t(782)](a);
                    s.onLoad((function() {
                      var n = t;
                      e.log(n(754))
                    })), s[t(465)]((function(n) {
                      var i = t;
                      e[i(361)](i(268), JSON.stringify(n))
                    })), s[t(691)]((function(n) {
                      var i = t;
                      e[i(361)](i(584)), null != e[i(235)] && (e[i(235)](), e[i(235)] = void 0)
                    })), this[t(632)][t(293)](s)
                  }
              }, ce._ShowInter = function(e) {
                var t = this,
                  i = n;
                null != this[i(741)] ? 0 != this[i(632)].length ? (this[i(637)]++, this[i(637)] >= this[i(632)].length && (this[i(637)] = 0), this[i(235)] = void 0, null != e && (this[i(235)] = e), this[i(632)][this._interIndex][i(310)]()[i(729)]((function(e) {
                  var n = i;
                  t[n(361)](n(666), JSON[n(358)](e)), null != t._interCB && (t._interCB(), t._interCB = void 0)
                }))) : this[i(361)](i(703)) : e && e()
              }, ce[v] = function() {
                var t = this,
                  i = n;
                if (null != this[i(399)]) {
                  var o = [];
                  if (o[i(293)](this._config[i(635)]), null != this[i(399)][i(324)] && this[i(399)][i(324)][i(492)] > 0) o = this[i(399)][i(324)];
                  else if (this._config.RewardIds)
                    if (null != this._config[i(372)]) o[0] = this._config[i(773)][this[i(399)][i(372)]], this[i(361)](1021, this[i(399)][i(372)]);
                    else {
                      var a = this[i(391)] % this[i(399)][i(773)].length;
                      o[0] = this[i(399)].RewardIds[a], this[i(361)](1022, a)
                    } for (var s, r = function() {
                      var n = o[c],
                        a = {};
                      a[i(428)] = n, a[i(568)] = !0, (s = t[i(341)].createRewardedVideoAd(a))[i(564)]((function() {
                        var e = i;
                        t[e(361)](e(493)), 0 == t._firstTimeVideo && (t[e(510)]++, t[e(216)](e(389)))
                      })), s[i(465)]((function(e) {
                        t.log("video onError", n, JSON.stringify(e))
                      })), s.onClose((function(n) {
                        var o = i;
                        n && n[o(520)] || void 0 === n ? (t[o(341)] && o(227) == e(t[o(341)][o(649)]) && t[o(341)][o(649)](o(262), {
                          key: o(793)
                        }), t[o(646)] && (t[o(646)]("Success"), t._VideoCB = void 0)) : (t[o(341)] && "function" == typeof t[o(341)][o(649)] && t[o(341)].reportEvent(o(262), {
                          key: o(357)
                        }), t[o(646)] && (t[o(646)](o(458)), t[o(646)] = void 0)), s[o(449)]()
                      })), s[i(449)](), t[i(550)][i(293)](s)
                    }, c = 0; c < o[i(492)]; c++) r()
                }
              }, ce._showVideo = function(e, t) {
                var i = n;
                null != this[i(741)] ? (this[i(646)] = e, this._VideoFailCB = t, this[i(596)](0)) : e && e(i(786))
              }, ce[y] = function(t) {
                var i = this,
                  o = n;
                this[o(550)][t] ? (this[o(341)] && o(227) == e(this[o(341)][o(649)]) && this[o(341)][o(649)](o(262), {
                  key: "play"
                }), this._rewardedVideoAds[t][o(310)]()[o(326)]((function() {
                  return i[o(361)]("video show")
                }))[o(729)]((function() {
                  return i._showSingleVideo(t + 1)
                }))) : this[o(676)] && this[o(676)]()
              }, ce[w] = function() {
                var e = n;
                if (null != this._config)
                  for (var t = 0; t < this._config[e(764)][e(492)]; t++) this[e(726)](t)
              }, ce[b] = function(e) {
                var t = this,
                  i = n;
                if (null != this[i(399)]) {
                  var o = this[i(741)].windowWidth,
                    a = this._wxSystemInfo[i(252)],
                    s = "";
                  if (this[i(399)][i(764)][i(236)]((function(e) {
                      return e instanceof Array
                    }))) {
                    var r = 0;
                    this[i(399)][i(663)] ? (r = this[i(399)][i(663)][e] || 0, this[i(361)](1011, e, r)) : (r = this[i(391)] % this[i(399)][i(764)][e][i(492)], this.log(1012, e, r)), s = this[i(399)].BannerIds[e][r]
                  } else s = this[i(399)].BannerIds[e];
                  var c = s[i(565)](","),
                    u = this[i(399)].BannerStyles[e];
                  if (null == u && (u = this._config[i(292)][0]), this._BannerAds[e])
                    for (var l in this[i(647)][e])
                      if (Object[i(228)].hasOwnProperty[i(585)](this[i(647)][e], l)) {
                        var d = this[i(647)][e][l];
                        d && d[i(251)]()
                      } this[i(647)][e] = [], this._BannerAdsStatus[e] = !1, 0 != c[i(492)] && (this[i(733)][e] = Math[i(260)](Math[i(362)]() * c[i(492)] * 20) % c[i(492)]), this[i(300)][e] = 0;
                  for (var h, g, f, p, m = function() {
                      var n = c[v],
                        s = {};
                      switch (s[i(428)] = n, h = 0, g = 0, f = u.Width ? u[i(558)] : 320, p = u[i(805)], u[i(470)]) {
                        case -1:
                          h = u[i(679)];
                          break;
                        case 0:
                          h = (o - f) / 2 + u[i(679)];
                          break;
                        case 1:
                          h = o - u.HorValue
                      }
                      switch (u.Ver) {
                        case -1:
                          g = u[i(511)];
                          break;
                        case 0:
                          g = (a - p) / 2 + u[i(511)];
                          break;
                        case 1:
                          g = a - p - u[i(511)]
                      }
                      s[i(484)] = {
                        left: h,
                        top: g,
                        width: u[i(558)] ? u[i(558)] : 320,
                        height: u.Height
                      };
                      var r = t._platform[i(505)](s);
                      t[i(647)][e][i(293)](r), r.onError((function(e) {
                        t[i(361)]("banner onError", n, JSON.stringify(e))
                      })), r.onLoad((function() {
                        var e = i;
                        t.log(e(266))
                      })), r[i(528)]((function(e) {
                        var t = i;
                        switch (u.Hor) {
                          case -1:
                            r.style[t(681)] = u[t(679)];
                            break;
                          case 0:
                            r[t(484)][t(681)] = (o - e[t(780)]) / 2 + u[t(679)];
                            break;
                          case 1:
                            r[t(484)].left = o - u.HorValue
                        }
                        switch (u[t(659)]) {
                          case -1:
                            r[t(484)].top = u.VerValue;
                            break;
                          case 0:
                            r[t(484)][t(431)] = (a - e[t(394)]) / 2 + u[t(511)];
                            break;
                          case 1:
                            r.style[t(431)] = a - e[t(394)] - u[t(511)]
                        }
                      }))
                    }, v = 0; v < c[i(492)]; v++) m()
                }
              }, ce[C] = function(e) {
                var t = this,
                  i = n;
                null != this[i(741)] && null != this._config && (this[i(487)][e] = !0, -1 != this[i(304)][e] && (clearTimeout(this[i(304)][e]), this._BannerTimeOutIds[e] = -1), this._BannerAdsIndex[e] >= this[i(647)][e][i(492)] && (this[i(733)][e] = 0), this[i(647)][e][this[i(733)][e]].show()[i(326)]((function() {
                  var n = i;
                  t.log(n(559));
                  var o = setTimeout((function() {
                    var i = n;
                    t[i(487)][e] && (t[i(408)](e, !1), t[i(748)](e), t._ShowBanner(e))
                  }), 1e3 * (t._config ? t[n(399)][n(551)] : 0));
                  t[n(304)][e] = o
                })).catch((function(n) {
                  var o = i;
                  t[o(361)]("banner show catch", JSON[o(358)](n)), t[o(748)](e), t[o(487)][e] && t._ShowBanner(e)
                })))
              }, ce[I] = function(e) {
                var t = n;
                this._BannerAdsIndex[e]++, this[t(733)][e] >= this[t(647)][e][t(492)] && (this[t(733)][e] = 0, this._BannerAdsDestory[e]++, this[t(300)][e] > (this[t(399)] ? this[t(399)][t(494)] : 9999) && this[t(726)](e))
              }, ce._HideBanner = function(e, t) {
                var i = this;
                void 0 === t && (t = !0);
                var o = n;
                null != this[o(741)] && (this[o(487)][e] = !1, this._BannerAds[e][this[o(733)][e]][o(727)]()[o(326)]((function() {
                  return i.log(o(339))
                }))[o(729)]((function(e) {
                  return i.log(o(230), JSON[o(358)](e))
                })), t && -1 != this._BannerTimeOutIds[e] && (clearTimeout(this._BannerTimeOutIds[e]), this[o(304)][e] = -1))
              }, ce.CheckFreeAd = function() {
                var e = s(i().mark((function e() {
                  var t, o;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return t = n, e.next = 3, this[t(517)]("" + this._urlPath + this[t(533)] + t(482) + (new Date)[t(525)]());
                      case 3:
                        return o = e.sent, e.abrupt("return", !!Array[t(615)](o) && (this[t(355)] = -1 !== o[t(701)](this[t(776)]()), this[t(355)]));
                      case 5:
                      case "end":
                        return e.stop()
                    }
                  }), e, this)
                })));
                return function() {
                  return e.apply(this, arguments)
                }
              }(), ce.GetUserInfo = function() {
                var e = this,
                  t = n,
                  i = this[t(741)][t(605)],
                  o = this[t(741)][t(654)];
                return new Promise((function(n, a) {
                  var s = 439,
                    r = t;
                  e[r(341)] ? e[r(341)][r(221)]({
                    success: function(t) {
                      var c = r;
                      if (t[c(507)][c(318)]) e._platform[c(569)]({
                        success: function(t) {
                          var i = c;
                          console[i(361)](t[i(439)], i(555)), e[i(827)] = t[i(439)][i(338)], e._userIcon = t.userInfo[i(309)], n()
                        }
                      });
                      else {
                        var u = e[c(341)][c(837)]({
                          type: c(247),
                          image: "",
                          withCredentials: !1,
                          style: {
                            left: 0,
                            top: 0,
                            width: i,
                            height: o
                          }
                        });
                        u.onTap((function(t) {
                          var i = c,
                            o = t;
                          null != o && null != o[i(s)] ? (console.log(o[i(s)], "获取用户信息"), e[i(827)] = o[i(s)][i(338)], e[i(612)] = o[i(s)][i(309)], u[i(251)](), n()) : (u[i(251)](), a())
                        }))
                      }
                    },
                    fail: function() {
                      var t = r;
                      console[t(361)](t(404));
                      var s = e._platform[t(837)]({
                        type: t(247),
                        image: "",
                        withCredentials: !1,
                        style: {
                          left: 0,
                          top: 0,
                          width: i,
                          height: o
                        }
                      });
                      s[t(545)]((function(i) {
                        var o = t,
                          r = i;
                        null != r && null != r[o(439)] ? (console[o(361)](r[o(439)], o(509)), e._userName = r[o(439)][o(338)], e[o(612)] = r.userInfo[o(309)], s.destroy(), n()) : (s.destroy(), a())
                      }))
                    }
                  }) : a()
                }))
              }, ce.GetUserInfoFromSDK = function() {
                var e = this;
                return new Promise(s(i().mark((function t(n, o) {
                  var a;
                  return i().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return a = h, t.next = 3, e.GetUserInfo();
                      case 3:
                        n({
                          userName: e._userName,
                          userIcon: e[a(612)],
                          uid: e[a(815)][a(313)][a(344)]
                        });
                      case 4:
                      case "end":
                        return t.stop()
                    }
                  }), t)
                }))))
              }, ce.GetOpenID = function() {
                var e = n;
                return this[e(815)][e(313)] && this.umsdk[e(313)][e(344)] || ""
              }, ce[N] = function() {
                var e = this;
                return new Promise(s(i().mark((function t(n, o) {
                  var a, s;
                  return i().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        361, 223, a = 313, 452, 361, 829, 313, 452, 313, 719, 501, e[(s = h)(341)].request({
                          url: "https://gw.api.umgame.cn/api/v1/share_uids",
                          method: s(594),
                          data: {
                            gid: e[s(533)],
                            uid: e.umsdk[s(717)]()
                          },
                          success: function(t) {
                            var i = s;
                            t[i(a)] && t[i(a)].d ? t[i(a)].d[i(452)] ? (e[i(361)](i(829), t[i(313)].d[i(452)]), n(t[i(313)].d[i(452)])) : (e.log(i(719), t[i(a)].d), n([])) : (e[i(361)](i(501), t), n([]))
                          },
                          fail: function(t) {
                            var i = s;
                            n([]), e[i(361)](i(223), t)
                          }
                        });
                      case 2:
                      case "end":
                        return t.stop()
                    }
                  }), t)
                }))))
              }, ce[_] = function(e, t, i, o, a, s) {
                return this[n(815)].GetRankList({
                  type: e,
                  top_n: t,
                  created_at_begin: i,
                  created_at_end: o,
                  updated_at_begin: a,
                  updated_at_end: s,
                  page: 1,
                  page_size: t
                })
              }, ce[S] = function(e, t, i) {
                this[n(815)].SetRank({
                  type: e,
                  score: t,
                  extra_data: JSON.stringify(i)
                })
              }, ce.SetWorldRank = function() {
                var e = s(i().mark((function e(t, o, a) {
                  var s, r, c, u, l;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return s = n, e.next = 3, this.GetUserInfo();
                      case 3:
                        for (r = {}, c = Object[s(704)](a), u = Object[s(473)](a), l = 0; l < c[s(492)]; l++) r[c[l]] = u[l];
                        r[s(546)] = this[s(827)], r[s(521)] = this[s(612)], "" != this[s(827)] && this.umsdk[s(368)]({
                          type: t,
                          score: o,
                          uid: this.umsdk[s(313)][s(344)],
                          extra_data: JSON[s(358)](r)
                        });
                      case 5:
                      case "end":
                        return e.stop()
                    }
                  }), e, this)
                })));
                return function(t, n, i) {
                  return e.apply(this, arguments)
                }
              }(), ce[x] = s(i().mark((function e(t, o, a) {
                var s, r, c, u, l, d;
                return i().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      for (s = this, 361, 439, 345, 546, 439, 338, 521, 815, 313, 344, r = n, c = {}, u = Object[r(704)](a), l = Object[r(473)](a), d = 0; d < u[r(492)]; d++) c[u[d]] = l[d];
                      this._platform[r(221)]({
                        success: function(e) {
                          var n = r;
                          e[n(507)][n(318)] ? s[n(341)][n(569)]({
                            success: function(e) {
                              var i = n;
                              s[i(361)](e[i(439)], i(345)), c[i(546)] = e[i(439)][i(338)], c[i(521)] = e[i(439)].avatarUrl, s[i(815)].SetRank({
                                type: t,
                                score: o,
                                uid: s[i(815)][i(313)][i(344)],
                                extra_data: JSON.stringify(c)
                              })
                            }
                          }) : (s[n(361)](e.userInfo, n(289)), c.userName = "玩家_" + s.umsdk[n(313)][n(344)], c.userIcon = "", s.umsdk.SetRank({
                            type: t,
                            score: o,
                            uid: s[n(815)][n(313)][n(344)],
                            extra_data: JSON[n(358)](c)
                          }))
                        }
                      });
                    case 2:
                    case "end":
                      return e.stop()
                  }
                }), e, this)
              }))), ce[B] = s(i().mark((function e(t, o, a, s, r, c, u, l) {
                var d, h, g, f, p, m, v, y, w;
                return i().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return d = n, e.next = 3, this.umsdk[d(479)]({
                        type: t,
                        top_n: o,
                        created_at_begin: a,
                        created_at_end: s,
                        updated_at_begin: r,
                        updated_at_end: c,
                        page: 1,
                        page_size: o
                      });
                    case 3:
                      return h = e.sent, g = !1, e.next = 7, this.GetUserInfo();
                    case 7:
                      for (f = {}, p = Object[d(704)](l), m = Object.values(l), v = 0; v < p[d(492)]; v++) f[p[v]] = m[v];
                      f[d(546)] = this[d(827)], f.userIcon = this._userIcon, y = 0;
                    case 10:
                      if (!(y < h[d(492)])) {
                        e.next = 16;
                        break
                      }
                      if (h[y].uid != this[d(815)][d(313)][d(344)]) {
                        e.next = 13;
                        break
                      }
                      return e.abrupt("return", (h[y][d(620)] = u, h[y][d(434)] = JSON.stringify(f), g = !0, h));
                    case 13:
                      y++, e.next = 10;
                      break;
                    case 16:
                      return g || (w = {
                        type: t,
                        score: u,
                        uid: this[d(815)][d(313)][d(344)],
                        extra_data: JSON[d(358)](f)
                      }, h.push(w)), e.abrupt("return", h);
                    case 18:
                    case "end":
                      return e.stop()
                  }
                }), e, this)
              }))), ce.GetWorldRankListNew = function() {
                var e = s(i().mark((function e(t, o, a, s, r, c, u, l) {
                  var d, h, g, f, p, m, v, y, w, b, C, I, N, _;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return d = this, h = 341, g = 361, f = 341, p = 569, m = n, e.next = 8, this[m(815)][m(479)]({
                          type: t,
                          top_n: o,
                          created_at_begin: a,
                          created_at_end: s,
                          updated_at_begin: r,
                          updated_at_end: c,
                          page: 1,
                          page_size: o
                        });
                      case 8:
                        return null == (v = e.sent) && (v = []), y = !1, this[m(361)](m(769), v), e.next = 14, new Promise((function(e, t) {
                          var n = m;
                          d[n(341)][n(307)]({
                            success: function(t) {
                              var i = n;
                              d[i(361)](i(307), t), e(!t[i(312)])
                            },
                            fail: function() {
                              e(null)
                            }
                          })
                        }));
                      case 14:
                        if (e.t0 = e.sent, !e.t0) {
                          e.next = 18;
                          break
                        }
                        return e.next = 18, new Promise((function(e, t) {
                          var n = m;
                          d[n(h)].getSetting({
                            success: function(t) {
                              var i = n;
                              d[i(g)]("GetWorldRankList ", t), t.authSetting["scope.userInfo"] ? d[i(f)][i(p)]({
                                success: function(t) {
                                  var n = i;
                                  d[n(827)] = t[n(439)][n(338)], d[n(612)] = t[n(439)][n(309)], e()
                                }
                              }) : e()
                            },
                            fail: function() {
                              e()
                            }
                          })
                        }));
                      case 18:
                        for (this[m(361)](m(790)), w = {}, b = Object[m(704)](l), C = Object.values(l), I = 0; I < b[m(492)]; I++) w[b[I]] = C[I];
                        w.userName = this[m(827)], w[m(521)] = this[m(612)], N = 0;
                      case 22:
                        if (!(N < v[m(492)])) {
                          e.next = 28;
                          break
                        }
                        if (v[N][m(344)] != this[m(815)][m(313)][m(344)]) {
                          e.next = 25;
                          break
                        }
                        return e.abrupt("return", (v[N].score = u, v[N][m(434)] = JSON[m(358)](w), y = !0, v));
                      case 25:
                        N++, e.next = 22;
                        break;
                      case 28:
                        return y || (w[m(521)] = "", _ = {
                          type: t,
                          score: u,
                          uid: this[m(815)][m(313)][m(344)],
                          extra_data: JSON.stringify(w)
                        }, v[m(293)](_), v[m(830)]((function(e, t) {
                          return t[m(620)] - e[m(620)]
                        }))), e.abrupt("return", v);
                      case 30:
                      case "end":
                        return e.stop()
                    }
                  }), e, this)
                })));
                return function(t, n, i, o, a, s, r, c) {
                  return e.apply(this, arguments)
                }
              }(), ce[L] = function() {
                var e = n;
                this[e(341)][e(466)]()[e(495)]({
                  event: e(604)
                })
              }, ce.SetSubDomain = function(e, t, i) {
                var o = n;
                this[o(341)][o(466)]().postMessage({
                  event: o(836),
                  key: e,
                  value: t,
                  rankKeyList: i
                })
              }, ce.ShowNationRank = function(e, t, i, o, a, s, r, c) {
                void 0 === o && (o = 50), void 0 === a && (a = ["排名", n(455), "分数"]), void 0 === s && (s = {
                  width: 700,
                  height: 700
                }), void 0 === r && (r = ["分"]), void 0 === c && (c = n(553));
                for (var u = n, l = this[u(815)].data[u(344)], d = {}, h = [], g = 0; g < i.length; g++) {
                  var f = i[g].extra_data,
                    p = JSON[u(351)](f),
                    m = p[u(546)],
                    v = p[u(521)],
                    y = i[g][u(344)],
                    w = {
                      avatarUrl: v,
                      nickname: m,
                      score: i[g][u(620)]
                    };
                  y == l && ("" == w[u(284)] && (w.nickname = "你", w.avatarUrl = ""), d = w), h[u(293)](w)
                }
                this._platform[u(466)]()[u(495)]({
                  event: u(680),
                  type: e,
                  titleList: a,
                  strList: r,
                  listSize: s,
                  rankType: c,
                  nationData: h,
                  rankNum: o,
                  ownerData: d,
                  stage: {
                    width: t[u(605)],
                    height: t[u(654)]
                  },
                  rect: {
                    x: t.x,
                    y: t.y,
                    width: t.subWidth,
                    height: t[u(537)]
                  }
                })
              }, ce[k] = function(e, t, i, o, a, s) {
                void 0 === i && (i = ["排名", "玩家信息", "分数"]), void 0 === o && (o = {
                  width: 700,
                  height: 700
                }), void 0 === a && (a = ["分"]), void 0 === s && (s = "friend");
                var r = n;
                this._platform[r(466)]()[r(495)]({
                  event: r(680),
                  type: e,
                  titleList: i,
                  strList: a,
                  listSize: o,
                  rankType: s,
                  stage: {
                    width: t[r(605)],
                    height: t.screenHeight
                  },
                  rect: {
                    x: t.x,
                    y: t.y,
                    width: t[r(409)],
                    height: t.subHeight
                  }
                })
              }, ce.GetProvinceRank = function(e, t) {
                var n = this;
                return new Promise(s(i().mark((function o(a, s) {
                  var r;
                  return i().wrap((function(i) {
                    for (;;) switch (i.prev = i.next) {
                      case 0:
                        n[(r = h)(341)][r(835)]({
                          url: r(643),
                          method: r(594),
                          data: {
                            gid: n[r(533)],
                            score: 1,
                            page: 1,
                            page_size: t,
                            top_users: e
                          },
                          success: function(e) {
                            var t = r;
                            console[t(361)](e), e[t(313)] && 0 === e.data.c ? a(e.data.d) : s()
                          },
                          fail: function(e) {
                            s()
                          }
                        });
                      case 2:
                      case "end":
                        return i.stop()
                    }
                  }), o)
                }))))
              }, ce[D] = function() {
                var e = this;
                return new Promise(s(i().mark((function t(n, o) {
                  var a;
                  return i().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return a = h, t.t0 = n, t.next = 4, e[a(517)](a(437));
                      case 4:
                        t.t1 = a(698), t.t2 = t.sent.d[t.t1], (0, t.t0)(t.t2);
                      case 7:
                      case "end":
                        return t.stop()
                    }
                  }), t)
                }))))
              }, ce[P] = function(e, t, n, o) {
                var a = this;
                return new Promise(s(i().mark((function s(r, c) {
                  var u;
                  return i().wrap((function(i) {
                    for (;;) switch (i.prev = i.next) {
                      case 0:
                        a[(u = h)(341)][u(835)]({
                          url: u(343),
                          method: "POST",
                          data: {
                            gid: a._gameId,
                            uid: a[u(815)].data[u(344)],
                            sub1: e,
                            sub2: t,
                            sub3: "",
                            score: n,
                            extra_data: JSON[u(358)](o),
                            score_order: 1,
                            top_users: 20,
                            incr_total_users: !0
                          },
                          success: function(e) {
                            var t = u;
                            console[t(361)](e), e[t(313)] && 0 === e.data.c ? r(e) : c()
                          },
                          fail: function(e) {
                            c()
                          }
                        });
                      case 2:
                      case "end":
                        return i.stop()
                    }
                  }), s)
                }))))
              }, ce[A] = function(e) {
                var t, i, o = n,
                  a = [],
                  s = null === (i = null === (t = this[o(399)]) || void 0 === t ? void 0 : t[o(566)]) || void 0 === i ? void 0 : i[o(630)];
                if (s) {
                  if ("off" != s[o(456)]) {
                    if ("whitelist" == s[o(542)]) {
                      this[o(361)](o(504), e), this[o(361)](o(530));
                      for (var r = 0; r < e[o(492)]; r++) {
                        var c = e[r];
                        s.filter[o(595)](c[o(503)]) && a[o(293)](c)
                      }
                    } else {
                      if (o(618) != s[o(542)]) return void this._EventBus(e);
                      this[o(361)](o(504), e), this.log(o(618));
                      for (var u = 0; u < e[o(492)]; u++) {
                        var l = e[u];
                        s[o(547)][o(595)](l[o(503)]) || a[o(293)](l)
                      }
                    }
                    this[o(354)](a)
                  }
                } else this[o(354)](e)
              }, ce[T] = function(e) {
                var t, i, o = n,
                  a = [],
                  s = null === (i = null === (t = this[o(399)]) || void 0 === t ? void 0 : t[o(566)]) || void 0 === i ? void 0 : i.gameEvent;
                if (s) {
                  if ("off" != s.switch) {
                    if ("whitelist" == s.filterType) {
                      this.log(o(504), e), this[o(361)](o(530));
                      for (var r = 0; r < e[o(492)]; r++) {
                        var c = e[r];
                        s[o(547)][o(595)](c[o(503)]) && a[o(293)](c)
                      }
                    } else {
                      if (o(618) != s[o(542)]) return void this._EventBus(e);
                      this[o(361)](o(504), e), this[o(361)](o(618));
                      for (var u = 0; u < e.length; u++) {
                        var l = e[u];
                        s[o(547)][o(595)](l.event) || a[o(293)](l)
                      }
                    }
                    this._EventBus(a)
                  }
                } else this[o(354)](e)
              }, ce[z] = function(e) {
                var t = n;
                if (null != e && 0 != e[t(492)]) {
                  for (var i = Math.floor((new Date)[t(525)]() / 1e3), o = 0; o < e[t(492)]; o++) e[o][t(233)] = this[t(256)](), e[o].ts = i;
                  this[t(361)]("Final EventBus Data", e), this[t(815)][t(226)]({
                    rid: this[t(256)](),
                    events: e
                  })
                }
              }, ce[M] = function(e, t) {
                void 0 === t && (t = null);
                var i = n;
                this[i(412)][i(293)]({
                  event: e,
                  data: t
                })
              }, ce[R] = function() {
                var e, t = n;
                null != (e = this[t(341)][t(629)](this._storageAdKey)) && "" != e && (this[t(474)] = JSON[t(351)](e)), this[t(341)].setStorageSync(this[t(737)], JSON[t(358)](this[t(474)]))
              }, ce[F] = function() {
                var e, t = n;
                null != (e = this[t(341)][t(629)](this[t(445)])) && "" != e && (this[t(393)] = JSON[t(351)](e)), this[t(771)]()
              }, ce[G] = function() {
                var e, t = n;
                null != (e = this[t(341)][t(629)](this[t(371)])) && "" != e && (this[t(651)] = JSON[t(351)](e)), this[t(678)]()
              }, ce[U] = function() {
                var e = n;
                this[e(341)][e(478)](this._storageNeedKey, JSON.stringify(this[e(393)]))
              }, ce.SetStroageNeedRealData = function() {
                var e = n;
                this[e(341)].setStorageSync(this[e(371)], JSON[e(358)](this[e(651)]))
              }, ce.getLocalData = function() {
                var e = n,
                  t = this[e(341)][e(629)](this[e(653)]);
                return null != t && "" != t ? JSON[e(351)](t) : null
              }, ce[E] = s(i().mark((function e() {
                var t;
                return i().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return t = n, e.next = 3, this[t(400)]();
                    case 3:
                      this[t(575)] = e.sent, this._getStorage = !0;
                    case 5:
                    case "end":
                      return e.stop()
                  }
                }), e, this)
              }))), ce.GetStorage = function(e) {
                var t = n;
                try {
                  return this[t(264)] ? null != this[t(575)] ? this._storageData : "" : t(458)
                } catch (e) {
                  return ""
                }
              }, ce.SetStorage = function(e) {
                this.UpdateGameArchive(e)
              }, ce.QueryGameArchive = function() {
                var e = this,
                  t = n,
                  o = {
                    gid: this[t(533)],
                    uid: this[t(815)].data[t(344)]
                  };
                return new Promise(s(i().mark((function n(a, s) {
                  var r;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        e[(r = t)(341)][r(835)]({
                          url: r(476),
                          method: r(342),
                          data: o,
                          success: function(e) {
                            var t = r;
                            console.log(t(702)), console[t(361)](e), e[t(313)] && 0 == e[t(313)].c && null != e[t(313)].d[t(812)] ? a(e[t(313)].d.game_archive) : a({})
                          },
                          fail: function(e) {
                            var t = r;
                            console[t(361)](t(224)), console[t(361)](e), a({})
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce[V] = function(e) {
                var t = this,
                  o = n,
                  a = {
                    gid: this._gameId,
                    uid: this[o(815)][o(313)][o(344)],
                    game_archive: e
                  };
                return new Promise(s(i().mark((function e(n, s) {
                  var r;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        608, t[(r = o)(341)][r(835)]({
                          url: "https://gw.api.umgame.cn/api/v1/update_game_archive",
                          method: "POST",
                          data: a,
                          success: function(e) {
                            var t = r;
                            console.log(t(608)), console.log(e), n(e)
                          },
                          fail: function(e) {
                            var t = r;
                            console.log(t(683)), console[t(361)](e), n(null)
                          }
                        });
                      case 2:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                }))))
              }, ce[O] = function() {
                var e = this;
                return new Promise(s(i().mark((function t(n, o) {
                  var a;
                  return i().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        313, 443, a = h, e._platform[a(835)]({
                          url: a(245),
                          method: "POST",
                          data: {
                            gid: e[a(533)],
                            uid: e[a(815)][a(313)][a(344)]
                          },
                          success: function(e) {
                            var t = a;
                            0 === e[t(313)].c ? n(e.data.d[t(443)] || []) : n([])
                          },
                          fail: function(e) {
                            return n([])
                          }
                        });
                      case 2:
                      case "end":
                        return t.stop()
                    }
                  }), t)
                }))))
              }, ce[j] = function(e) {
                var t = this;
                return new Promise(s(i().mark((function n(o, a) {
                  var s;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        t[(s = h)(341)].request({
                          url: s(280),
                          method: "POST",
                          data: {
                            gid: t._gameId,
                            uid: t[s(815)][s(313)][s(344)],
                            title: e[s(398)] || "",
                            ver: e[s(803)] || s(811),
                            game_archive: e[s(812)]
                          },
                          success: function(e) {
                            return o(0 === e[s(313)].c ? e[s(313)].d.id : -1)
                          },
                          fail: function(e) {
                            return o(-1)
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce[H] = function(e) {
                var t = this;
                return new Promise(s(i().mark((function n(o, a) {
                  var s;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        t[(s = h)(341)][s(835)]({
                          url: s(532),
                          method: s(342),
                          data: {
                            gid: t._gameId,
                            uid: t.umsdk.data[s(344)],
                            id: e
                          },
                          success: function(e) {
                            return o(0 === e.data.c ? e[s(313)].d : null)
                          },
                          fail: function(e) {
                            return o(null)
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce.EditCustomGameArchive = function(e) {
                for (var t = this, o = n, a = {
                    gid: this[o(533)],
                    uid: this.umsdk[o(313)][o(344)],
                    id: e.id
                  }, r = 0, c = [o(398), "game_archive", o(803)]; r < c.length; r++) {
                  var u = c[r];
                  void 0 !== e[u] && (a[o(390) + u] = {
                    val: e[u]
                  })
                }
                return new Promise(s(i().mark((function e(n, s) {
                  var r;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        r = o, t._platform[r(835)]({
                          url: "https://gw.api.umgame.cn/api/v1/edit_custom_game_archive",
                          method: r(342),
                          data: a,
                          success: function(e) {
                            return n(0 === e[r(313)].c)
                          },
                          fail: function(e) {
                            return n(!1)
                          }
                        });
                      case 2:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                }))))
              }, ce[W] = function(e) {
                var t = this;
                return new Promise(s(i().mark((function n(o, a) {
                  var s;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        t[(s = h)(341)][s(835)]({
                          url: s(749),
                          method: s(342),
                          data: {
                            gid: t._gameId,
                            uid: t[s(815)][s(313)][s(344)],
                            id: e
                          },
                          success: function(e) {
                            return o(0 === e.data.c)
                          },
                          fail: function(e) {
                            return o(!1)
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce[K] = function() {
                var e = n;
                return e(834)[e(363)](/[xy]/g, (function(t) {
                  var n = e,
                    i = 16 * Math.random() | 0;
                  return ("x" === t ? i : 3 & i | 8)[n(684)](16)
                }))[e(557)](0, 32)
              }, ce.Pay = function(e) {
                var t = this;
                return new Promise(s(i().mark((function n(o, a) {
                  var s, r;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        if (s = h, console.log("Pay", e), null != e[s(734)]) {
                          n.next = 3;
                          break
                        }
                        return n.abrupt("return", (t[s(367)]("支付参数不能没有coin字段"), void a(s(491))));
                      case 3:
                        r = t[s(741)].platform, console.log("nowPlatform", r), s(370) == r ? t[s(648)](e).then((function(e) {
                          o(e)
                        }))[s(729)]((function(e) {
                          a(e)
                        })) : t[s(516)](e)[s(326)]((function(e) {
                          o(e)
                        })).catch((function(e) {
                          a(e)
                        }));
                      case 5:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce[Y] = function(e) {
                return this[n(600)](e)
              }, ce[q] = function(e) {
                var t = this,
                  o = n,
                  a = {
                    gid: this._gameId,
                    uid: this[o(815)][o(313)].uid,
                    game_archive: e
                  };
                return new Promise(s(i().mark((function e(n, s) {
                  var r;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        361, 777, 313, 812, t[(r = o)(341)][r(835)]({
                          url: r(674),
                          method: "POST",
                          data: a,
                          success: function(e) {
                            var t = r;
                            console[t(361)](t(777)), console[t(361)](e), e[t(313)] && 0 === e.data.c ? n(e[t(313)].d[t(812)]) : n(null)
                          },
                          fail: function(e) {
                            var t = r;
                            console[t(361)](t(276)), console[t(361)](e), n(null)
                          }
                        });
                      case 2:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                }))))
              }, ce[X] = function(e) {
                var t = this,
                  a = n,
                  r = {
                    env: 0,
                    buy_quantity: e[a(734)] / 10
                  },
                  c = {
                    product_name: e[a(626)],
                    os: a(315)
                  },
                  u = {
                    extra_data: JSON[a(358)](c),
                    midas_pay: r,
                    gid: this[a(533)]
                  },
                  l = {
                    app: a(416) + this._wxId,
                    os: a(315)
                  },
                  d = Object.assign(Object.assign(Object[a(402)]({}, o[a(313)]), u), l);
                return this[a(367)](a(840)), new Promise(s(i().mark((function n(o, s) {
                  var r;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        367, 302, 226, 626, r = a, t._platform.request({
                          url: r(275),
                          method: r(342),
                          data: d,
                          success: function(n) {
                            var i = r;
                            if (0 != n[i(313)].c) return t.Toast(i(662) + n[i(313)].m), void s(n[i(313)].m);
                            t[i(367)](i(725)), console[i(361)](i(706), n);
                            var a = n[i(313)].d[i(519)],
                              c = t[i(414)](i(665));
                            t._platform[i(825)]({
                              mode: i(580),
                              env: 0,
                              offerId: c,
                              currencyType: i(386),
                              platform: "android",
                              buyQuantity: e[i(734)],
                              outTradeNo: a,
                              success: function(n) {
                                var s = i;
                                t.EventBus([{
                                  event: s(765),
                                  data: {
                                    order_id: a,
                                    sku: e.goods_name,
                                    midas_success: !0,
                                    midas_errmsg: ""
                                  }
                                }]), t[s(367)](s(274) + n[s(302)]), o(a)
                              },
                              fail: function(n) {
                                var o = i;
                                t[o(367)]("requestMidasPayment fail" + n[o(302)]), t[o(226)]([{
                                  event: "midasPay",
                                  data: {
                                    order_id: a,
                                    sku: e[o(626)],
                                    midas_success: !1,
                                    midas_errmsg: n[o(302)]
                                  }
                                }]), s(null)
                              }
                            })
                          },
                          fail: function(e) {
                            var n = r;
                            t[n(367)](e[n(302)]), console[n(361)]("prepayFail"), console[n(361)](e), o(null)
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce[Z] = function(e) {
                var t = this,
                  a = n,
                  r = {
                    product_name: e[a(626)],
                    os: a(514)
                  },
                  c = {
                    extra_data: JSON[a(358)](r),
                    gid: this[a(533)],
                    plat: 12,
                    price: e[a(734)] / 10,
                    env: 0
                  },
                  u = {
                    app: a(416) + this[a(761)],
                    os: a(514)
                  },
                  l = Object[a(402)](Object[a(402)](Object.assign({}, o.data), c), u);
                return this[a(367)]("prepayiOS"), new Promise(s(i().mark((function n(o, s) {
                  var r, c;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        r = 313, 367, 563, 361, 367, 742, 519, 361, 313, 519, 313, 414, 718, 414, 366, 341, 599, 774, 226, 543, 367, 417, t[(c = a)(341)].request({
                          url: c(273),
                          method: c(342),
                          data: l,
                          success: function(n) {
                            var i = c;
                            if (0 != n[i(r)].c) return t[i(367)](i(563) + n[i(r)].m), console[i(361)]("prepayiOS fail", n[i(r)]), void s(n[i(r)].m);
                            t[i(367)](i(742) + n[i(r)].d[i(519)]), console[i(361)]("prepayiOS Success", n);
                            var a = n[i(313)].d[i(519)],
                              u = n[i(313)].d.wx_cs_params,
                              l = t[i(414)](i(718)),
                              d = t[i(414)](i(366));
                            t[i(341)][i(599)]({
                              sessionFrom: u[i(774)],
                              showMessageCard: !0,
                              sendMessageTitle: l,
                              sendMessagePath: "",
                              sendMessageImg: d,
                              success: function(n) {
                                var s = i;
                                t[s(226)]([{
                                  event: s(543),
                                  data: {
                                    order_id: a,
                                    sku: e.goods_name,
                                    price: e[s(734)] / 10
                                  }
                                }]), t[s(367)]("openCustomerServiceConversation success " + a), o(a)
                              },
                              fail: function(n) {
                                var o = i;
                                t[o(226)]([{
                                  event: o(543),
                                  data: {
                                    order_id: a,
                                    sku: e.goods_name,
                                    price: e.coin / 10
                                  }
                                }]), t[o(367)](o(417) + a), s(a)
                              }
                            })
                          },
                          fail: function(e) {
                            var n = c;
                            t[n(367)]("prepayFail" + e.errMsg), console[n(361)](e), o(null)
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce[J] = function(e) {
                var t = this,
                  a = n,
                  r = {
                    croid: e
                  },
                  c = this[a(741)][a(560)],
                  u = {
                    app: "mp:" + this[a(761)],
                    os: a(370) == c ? "IOS" : "android"
                  };
                this[a(367)](a(600) + e);
                var l = Object.assign(Object[a(402)](Object[a(402)]({}, o[a(313)]), r), u);
                return new Promise(s(i().mark((function n(o, s) {
                  var r, c;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        306, 313, 367, 306, 539, 688, 787, 226, 458, 380, 367, r = 554, 747, 367, 606, 367, 687, t[(c = a)(341)][c(835)]({
                          url: c(257),
                          method: "POST",
                          data: l,
                          success: function(n) {
                            var i = c;
                            if (0 != n[i(313)].c) return t[i(367)](i(306) + e), void o(null);
                            t[i(367)](i(539) + e);
                            var a = n.data.d;
                            if (a.pay_sign !== t.GenTraderPaySign_CanDelivery(i(688), a)) return t[i(367)](e + i(787)), t[i(226)]([{
                              event: "checkOrder",
                              data: {
                                order_id: e,
                                resolve: {
                                  param: i(458),
                                  not_receive: !0
                                },
                                res: n
                              }
                            }]), void o({
                              param: i(458),
                              not_receive: !0
                            });
                            a && a.success ? a[i(380)] ? (t[i(367)](e + "没发过货 可以下发"), t.EventBus([{
                              event: i(r),
                              data: {
                                order_id: e,
                                resolve: {
                                  not_receive: !1
                                },
                                res: n
                              }
                            }]), o({
                              not_receive: !1
                            })) : (t.Toast(e + "可能发过了 可以下发"), t.EventBus([{
                              event: i(r),
                              data: {
                                order_id: e,
                                resolve: {
                                  not_receive: !1
                                },
                                res: n
                              }
                            }]), o({
                              not_receive: !1
                            })) : (t.Toast(a[i(747)]), a.retryable ? (t[i(367)](e + "可以重试"), t.EventBus([{
                              event: i(r),
                              data: {
                                order_id: e,
                                resolve: {
                                  param: i(606),
                                  not_receive: !0
                                },
                                res: n
                              }
                            }]), o({
                              param: "Retry",
                              not_receive: !0
                            })) : (t[i(367)](e + i(687)), t[i(226)]([{
                              event: i(r),
                              data: {
                                order_id: e,
                                resolve: {
                                  param: "Fail",
                                  not_receive: !0
                                },
                                res: n
                              }
                            }]), o({
                              param: "Fail",
                              not_receive: !0
                            })))
                          },
                          fail: function(e) {
                            var n = c;
                            t.Toast(n(306)), o(null)
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce.Toast = function(e) {
                var t = n;
                this._config && this[t(399)][t(367)] && this[t(341)][t(219)]({
                  title: e,
                  icon: t(783)
                }), console[t(361)](t(496) + e)
              }, ce[Q] = function() {
                var e = this,
                  t = n;
                this[t(367)]("PendingOrders");
                var a = Object[t(402)](Object[t(402)]({}, o.data), {
                  app: t(416) + this[t(761)]
                });
                return new Promise(s(i().mark((function n(o, s) {
                  var r;
                  return i().wrap((function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        367, 305, 295, 313, 367, 423, 226, 254, 492, 519, 351, 434, 784, 361, 295, e[(r = t)(341)].request({
                          url: r(598),
                          method: "POST",
                          data: a,
                          success: function(t) {
                            var n = r;
                            if (0 != t[n(313)].c) return e[n(367)]("PendingOrders Fail"), void o([].join(","));
                            var i = t.data.d;
                            if (e[n(367)](n(423) + i.orders), i && i.orders.length > 0) {
                              e[n(226)]([{
                                event: "pendingOrders",
                                data: {
                                  order_list: i[n(254)]
                                }
                              }]);
                              for (var a = "", s = 0; s < i.orders[n(492)]; s++) {
                                var c = i[n(254)][s];
                                a += c[n(519)] + "," + JSON[n(351)](c[n(434)])[n(784)], s < i[n(254)][n(492)] - 1 && (a += ",")
                              }
                              console[n(361)](a), o(a)
                            } else o([][n(295)](","))
                          },
                          fail: function(t) {
                            var n = r;
                            e[n(367)](n(305)), o([][n(295)](","))
                          }
                        });
                      case 2:
                      case "end":
                        return n.stop()
                    }
                  }), n)
                }))))
              }, ce[$] = function() {
                var e, t = n;
                return null !== (e = this[t(815)][t(313)][t(360)]) && void 0 !== e && e
              }, ce[ee] = function(e, t) {
                var i = n;
                return this.GenTraderPaySign(e, i(352), t)
              }, ce.GenTraderPaySign = function(e, t, i) {
                for (var o = n, a = [], s = [
                    ["ts", 1],
                    [o(519), 2],
                    ["success", 3],
                    [o(820), 3],
                    [o(380), 3]
                  ], r = 0; r < s[o(492)]; r++) {
                  var c = s[r],
                    u = c[0],
                    l = i[u];
                  null == l && (1 == c[1] ? l = 0 : 2 == c[1] ? l = "" : 3 == c[1] && (l = !1)), a.push(u + "=" + l)
                }
                a[o(830)]();
                var d = e + "&" + t + "&" + a.join("&");
                return this[o(418)](d)
              }, ce[te] = s(i().mark((function e(t) {
                var o, a;
                return i().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return o = n, e.next = 3, this._Request(o(664) + t);
                    case 3:
                      return a = e.sent, e.abrupt("return", 0 === a.c && a.d && a.d.cur_time ? 1e3 * a.d[o(708)] : Date[o(677)]());
                    case 5:
                    case "end":
                      return e.stop()
                  }
                }), e, this)
              }))), ce[ne] = function() {
                for (var e = n, t = 1, i = arguments.length, o = new Array(i), a = 0; a < i; a++) o[a] = arguments[a];
                this[e(399)] && (t = this[e(399)][e(435)]), t && console.log("[WxSDK] ", o)
              }, ce[ie] = s(i().mark((function e(t, n) {
                var o;
                return i().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return o = this, void 0 === n && (n = 0), 517, 240, 361, 700, 313, e.abrupt("return", new Promise((function(e, i) {
                        var a = h;
                        if (o[a(341)] && o[a(341)][a(835)]) o[a(341)][a(835)]({
                          url: t,
                          method: a(594),
                          dataType: a(642),
                          timeout: 1e4,
                          success: function(t) {
                            var n = a;
                            200 === t[n(240)] ? (o[n(361)](n(700), t[n(313)]), e(t[n(313)])) : r(e)
                          },
                          fail: function(t) {
                            var n = a;
                            o[n(361)](n(468), t), r(e)
                          }
                        });
                        else {
                          var s = new XMLHttpRequest;
                          s[a(396)] = function() {
                            var t = a;
                            s[t(442)] === XMLHttpRequest[t(347)] && (200 === s[t(807)] ? (o.log(t(636), s[t(467)]), e(JSON.parse(s[t(467)]))) : (o[t(361)](t(506), s[t(241)]), r(e)))
                          }, s[a(323)](a(594), t + (-1 === t[a(701)]("?") ? "?" : "&") + "timeStamp=" + (new Date)[a(525)]()), s.send()
                        }
                        var r = function(e) {
                          e(n < 3 ? o[a(517)](t, n + 1) : void 0)
                        }
                      })));
                    case 4:
                    case "end":
                      return e.stop()
                  }
                }), e, this)
              }))), ce[oe] = function(e) {
                var t = n;

                function i(e, t) {
                  return e << t | e >>> 32 - t
                }

                function o(e, t) {
                  var n, i, o, a, s;
                  return o = 2147483648 & e, a = 2147483648 & t, s = (1073741823 & e) + (1073741823 & t), (n = 1073741824 & e) & (i = 1073741824 & t) ? 2147483648 ^ s ^ o ^ a : n | i ? 1073741824 & s ? 3221225472 ^ s ^ o ^ a : 1073741824 ^ s ^ o ^ a : s ^ o ^ a
                }

                function a(e, t, n, a, s, r, c) {
                  return e = o(e, o(o((u = t) & n | ~u & a, s), c)), o(i(e, r), t);
                  var u
                }

                function s(e, t, n, a, s, r, c) {
                  return e = o(e, o(o(t & (u = a) | n & ~u, s), c)), o(i(e, r), t);
                  var u
                }

                function r(e, t, n, a, s, r, c) {
                  return e = o(e, o(o(t ^ n ^ a, s), c)), o(i(e, r), t)
                }

                function c(e, t, n, a, s, r, c) {
                  return e = o(e, o(o(n ^ (t | ~a), s), c)), o(i(e, r), t)
                }

                function u(e) {
                  var t, n = h,
                    i = "",
                    o = "";
                  for (t = 0; t <= 3; t++) i += (o = "0" + (e >>> 8 * t & 255)[n(684)](16))[n(486)](o.length - 2, 2);
                  return i
                }
                var l, d, g, f, p, m, v, y, w, b = Array();
                for (b = function(e) {
                    for (var t, n = e[h(492)], i = n + 8, o = 16 * ((i - i % 64) / 64 + 1), a = Array(o - 1), s = 0, r = 0; r < n;) s = r % 4 * 8, a[t = (r - r % 4) / 4] = a[t] | e.charCodeAt(r) << s, r++;
                    return s = r % 4 * 8, a[t = (r - r % 4) / 4] = a[t] | 128 << s, a[o - 2] = n << 3, a[o - 1] = n >>> 29, a
                  }(e = function(e) {
                    var t = h;
                    e = e[t(363)](/\r\n/g, "\n");
                    for (var n = "", i = 0; i < e[t(492)]; i++) {
                      var o = e[t(461)](i);
                      o < 128 ? n += String[t(806)](o) : o > 127 && o < 2048 ? (n += String[t(806)](o >> 6 | 192), n += String[t(806)](63 & o | 128)) : (n += String[t(806)](o >> 12 | 224), n += String.fromCharCode(o >> 6 & 63 | 128), n += String[t(806)](63 & o | 128))
                    }
                    return n
                  }(e)), m = 1732584193, v = 4023233417, y = 2562383102, w = 271733878, l = 0; l < b[t(492)]; l += 16) d = m, g = v, f = y, p = w, m = a(m, v, y, w, b[l + 0], 7, 3614090360), w = a(w, m, v, y, b[l + 1], 12, 3905402710), y = a(y, w, m, v, b[l + 2], 17, 606105819), v = a(v, y, w, m, b[l + 3], 22, 3250441966), m = a(m, v, y, w, b[l + 4], 7, 4118548399), w = a(w, m, v, y, b[l + 5], 12, 1200080426), y = a(y, w, m, v, b[l + 6], 17, 2821735955), v = a(v, y, w, m, b[l + 7], 22, 4249261313), m = a(m, v, y, w, b[l + 8], 7, 1770035416), w = a(w, m, v, y, b[l + 9], 12, 2336552879), y = a(y, w, m, v, b[l + 10], 17, 4294925233), v = a(v, y, w, m, b[l + 11], 22, 2304563134), m = a(m, v, y, w, b[l + 12], 7, 1804603682), w = a(w, m, v, y, b[l + 13], 12, 4254626195), y = a(y, w, m, v, b[l + 14], 17, 2792965006), m = s(m, v = a(v, y, w, m, b[l + 15], 22, 1236535329), y, w, b[l + 1], 5, 4129170786), w = s(w, m, v, y, b[l + 6], 9, 3225465664), y = s(y, w, m, v, b[l + 11], 14, 643717713), v = s(v, y, w, m, b[l + 0], 20, 3921069994), m = s(m, v, y, w, b[l + 5], 5, 3593408605), w = s(w, m, v, y, b[l + 10], 9, 38016083), y = s(y, w, m, v, b[l + 15], 14, 3634488961), v = s(v, y, w, m, b[l + 4], 20, 3889429448), m = s(m, v, y, w, b[l + 9], 5, 568446438), w = s(w, m, v, y, b[l + 14], 9, 3275163606), y = s(y, w, m, v, b[l + 3], 14, 4107603335), v = s(v, y, w, m, b[l + 8], 20, 1163531501), m = s(m, v, y, w, b[l + 13], 5, 2850285829), w = s(w, m, v, y, b[l + 2], 9, 4243563512), y = s(y, w, m, v, b[l + 7], 14, 1735328473), m = r(m, v = s(v, y, w, m, b[l + 12], 20, 2368359562), y, w, b[l + 5], 4, 4294588738), w = r(w, m, v, y, b[l + 8], 11, 2272392833), y = r(y, w, m, v, b[l + 11], 16, 1839030562), v = r(v, y, w, m, b[l + 14], 23, 4259657740), m = r(m, v, y, w, b[l + 1], 4, 2763975236), w = r(w, m, v, y, b[l + 4], 11, 1272893353), y = r(y, w, m, v, b[l + 7], 16, 4139469664), v = r(v, y, w, m, b[l + 10], 23, 3200236656), m = r(m, v, y, w, b[l + 13], 4, 681279174), w = r(w, m, v, y, b[l + 0], 11, 3936430074), y = r(y, w, m, v, b[l + 3], 16, 3572445317), v = r(v, y, w, m, b[l + 6], 23, 76029189), m = r(m, v, y, w, b[l + 9], 4, 3654602809), w = r(w, m, v, y, b[l + 12], 11, 3873151461), y = r(y, w, m, v, b[l + 15], 16, 530742520), m = c(m, v = r(v, y, w, m, b[l + 2], 23, 3299628645), y, w, b[l + 0], 6, 4096336452), w = c(w, m, v, y, b[l + 7], 10, 1126891415), y = c(y, w, m, v, b[l + 14], 15, 2878612391), v = c(v, y, w, m, b[l + 5], 21, 4237533241), m = c(m, v, y, w, b[l + 12], 6, 1700485571), w = c(w, m, v, y, b[l + 3], 10, 2399980690), y = c(y, w, m, v, b[l + 10], 15, 4293915773), v = c(v, y, w, m, b[l + 1], 21, 2240044497), m = c(m, v, y, w, b[l + 8], 6, 1873313359), w = c(w, m, v, y, b[l + 15], 10, 4264355552), y = c(y, w, m, v, b[l + 6], 15, 2734768916), v = c(v, y, w, m, b[l + 13], 21, 1309151649), m = c(m, v, y, w, b[l + 4], 6, 4149444226), w = c(w, m, v, y, b[l + 11], 10, 3174756917), y = c(y, w, m, v, b[l + 2], 15, 718787259), v = c(v, y, w, m, b[l + 9], 21, 3951481745), m = o(m, d), v = o(v, g), y = o(y, f), w = o(w, p);
                return (u(m) + u(v) + u(y) + u(w))[t(751)]()
              }, ce.Exchange = function(e, t) {
                var n = this;
                return new Promise(s(i().mark((function o(a, s) {
                  var r;
                  return i().wrap((function(i) {
                    for (;;) switch (i.prev = i.next) {
                      case 0:
                        313, n[(r = h)(341)][r(835)]({
                          url: "https://gw.api.umgame.cn/api/v1/transfer",
                          method: r(342),
                          data: {
                            openid: n[r(815)][r(313)][r(344)],
                            amount: e,
                            device_info: "",
                            user_name: "",
                            appid: t
                          },
                          success: function(e) {
                            var t = r;
                            console.log(e), e[t(313)] && 0 === e.data.c ? a() : s()
                          },
                          fail: function(e) {
                            s()
                          }
                        });
                      case 2:
                      case "end":
                        return i.stop()
                    }
                  }), o)
                }))))
              }, ce[ae] = function(e) {
                var t = this,
                  o = n,
                  a = {
                    gid: this[o(533)],
                    uid: this.umsdk[o(313)][o(344)],
                    wx_params: {
                      version: 2,
                      openid: this[o(815)].data[o(344)],
                      scene: 1,
                      content: e
                    }
                  };
                return new Promise(s(i().mark((function e(n, s) {
                  var r;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        361, r = o, t._platform[r(835)]({
                          url: "https://gw.api.umgame.cn/api/v1/wechat_msg_sec_check",
                          method: r(342),
                          data: a,
                          success: function(e) {
                            var t = r;
                            console[t(361)](t(728), e), e.data && e[t(313)][t(692)] && e[t(313)].wx_result[t(720)] ? n("pass" === e.data[t(692)].result[t(454)]) : n(!1)
                          },
                          fail: function(e) {
                            console[r(361)]("MsgSecCheckFail", e), n(!1)
                          }
                        });
                      case 2:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                }))))
              }, ce[se] = function(e, t, o, a) {
                var r = this;
                void 0 === o && (o = ""), void 0 === a && (a = 1);
                var c = n,
                  u = {
                    gid: this[c(533)],
                    uid: this[c(815)][c(313)][c(344)],
                    data_tp: a,
                    encrypted_obj: {
                      signature: o,
                      encrypted_data: e,
                      iv: t
                    }
                  };
                return new Promise(s(i().mark((function e(t, n) {
                  var o;
                  return i().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        r[(o = c)(341)].request({
                          url: o(821),
                          method: "POST",
                          data: u,
                          success: function(e) {
                            var n = o;
                            r.log(n(801), e), e[n(313)] && e[n(313)].d && e[n(313)].d.raw_data ? t(e.data.d[n(231)]) : t("")
                          },
                          fail: function(e) {
                            r.log("DecryptData 失败", e), t("")
                          }
                        });
                      case 2:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                }))))
              }, re
            }(n(239), n(640), n(414), n(792), n(216), n(735), n(817), n(695), n(690), n(424), n(634), n(823), n(596), n(285), n(726), n(570), n(748), n(829), n(479), n(368), n(512), n(766), n(321), n(644), n(613), n(385), n(622), n(226), n(354), n(534), n(556), n(364), n(796), n(771), n(462), n(290), n(327), n(572), n(483), n(740), n(256), n(432), n(723), n(516), n(648), n(600), n(381), n(623), n(403), n(746), n(361), n(517), n(418), n(716), n(523)));
          null == window[n(249)] && (window[n(249)] = {});
          var u = window[n(249)];
          u[n(239)] = a[n(239)][n(t)](a), u[n(640)] = a[n(640)][n(753)](a), u[n(216)] = a.GetAdById[n(t)](a), u[n(414)] = a[n(414)][n(753)](a), u[n(743)] = a[n(743)][n(753)](a), u[n(376)] = a.GetStorage[n(753)](a), u[n(278)] = a[n(278)][n(t)](a), u[n(723)] = a[n(723)][n(t)](a), u[n(479)] = a.GetRankList[n(753)](a), u[n(368)] = a[n(368)][n(753)](a), u.Exchange = a[n(522)].bind(a), u[n(766)] = a[n(766)][n(t)](a), u[n(583)] = a[n(583)][n(753)](a), u.SetWorldRank = a[n(757)][n(t)](a), u.SetWorldRankNew = a[n(512)][n(753)](a), u[n(799)] = a[n(799)][n(753)](a), u.ShowNationRank = a[n(689)][n(753)](a), u[n(644)] = a[n(644)][n(753)](a), u.SetSubDomain = a[n(421)][n(753)](a), u[n(832)] = a.GetProvinceRank[n(753)](a), u.UpdateProvinceRank = a.UpdateProvinceRank[n(753)](a), u[n(226)] = a[n(226)][n(753)](a), u[n(534)] = a.Event.bind(a), u[n(410)] = a[n(410)][n(753)](a), u[n(432)] = a[n(432)][n(753)](a), u[n(381)] = a.PendingOrders[n(753)](a), u[n(400)] = a[n(400)][n(753)](a), u.UpdateGameArchive = a[n(290)][n(t)](a), u.umsdk = a[n(815)], u.GetShareList = a[n(829)][n(753)](a), u[n(776)] = a.GetOpenID[n(753)](a), u[n(623)] = a[n(623)].bind(a), u[n(418)] = a[n(418)].bind(a), u[n(746)] = a[n(746)].bind(a), u[n(716)] = a[n(716)][n(753)](a), u[n(281)] = a[n(281)][n(753)](a), u[n(523)] = a[n(523)][n(753)](a), u[n(327)] = a.ListCustomGameArchive.bind(a), u[n(572)] = a[n(572)][n(753)](a), u[n(483)] = a[n(483)][n(t)](a), u[n(567)] = a[n(567)][n(753)](a), u.DeleteCustomGameArchive = a[n(740)][n(753)](a)
        }(), t("default", a.exports)
      }), {})
    }
  }
})), System.register("chunks:///_virtual/wxsdk.mjs_cjs=&original=.js", ["./wxsdk.js", "./cjs-loader.mjs"], (function(e, t) {
  var n, i;
  return {
    setters: [function(t) {
      n = t.__cjsMetaURL;
      var i = {};
      i.__cjsMetaURL = t.__cjsMetaURL, i.default = t.default, e(i)
    }, function(e) {
      i = e.default
    }],
    execute: function() {
      n || i.throwInvalidWrapper("./wxsdk.js", t.meta.url), i.require(n)
    }
  }
})), System.register("chunks:///_virtual/xsflPop.ts", ["./rollupPluginModLoBabelHelpers.js", "cc", "./ViewManager.ts", "./gameModel.ts", "./GameConstant.ts", "./UserData.ts", "./TipWarningComponent.ts", "./Utils.ts"], (function(e) {
  var t, n, i, o, a, s, r, c, u, l, d, h, g, f, p;
  return {
    setters: [function(e) {
      t = e.applyDecoratedDescriptor, n = e.inheritsLoose, i = e.initializerDefineProperty, o = e.assertThisInitialized
    }, function(e) {
      a = e.cclegacy, s = e._decorator, r = e.Node, c = e.Label, u = e.Component
    }, function(e) {
      l = e.default
    }, function(e) {
      d = e.default
    }, function(e) {
      h = e.GameAudioDef
    }, function(e) {
      g = e.default
    }, function(e) {
      f = e.default
    }, function(e) {
      p = e.default
    }],
    execute: function() {
      var m, v, y, w;
      a._RF.push({}, "9c27345blVDEK0Y07sicpSJ", "xsflPop", void 0);
      var b = s.ccclass,
        C = s.property;
      e("default", (m = C({
        type: r,
        tooltip: "中间显示的体力"
      }), b((w = t((y = function(e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), s = 0; s < n; s++) a[s] = arguments[s];
          return t = e.call.apply(e, [this].concat(a)) || this, i(t, "Label", w, o(t)), t.time = 180, t.js = 0, t
        }
        n(t, e);
        var a = t.prototype;
        return a.onLoad = function() {}, a.start = function() {
          this.showUI()
        }, a.showUI = function() {
          var e = p.formatSeconds(this.time);
          this.Label.getComponent(c).string = e
        }, a.sureAdd = function() {
          h.btn.play();
          var e = [];
          g.getInstance().setGszVit(5), e.push({
            type: 4,
            num: 1
          });
          var t = "恭喜获得";
          e.forEach((function(n, i) {
            var o = d.getInstance().getDjNameByItem(n.type);
            i == e.length - 1 ? t += o + "x" + n.num : t += o + "x" + n.num + ","
          })), f.instance.showTip(t), l.getInstance().enableView(this.node, !1)
        }, a.update = function(e) {
          if (this.js += e, this.js >= 1) {
            if (this.js = 0, this.time -= 1, 0 == this.time) return this.showUI(), void this.closeView();
            this.showUI()
          }
        }, a.closeView = function() {
          h.btn.play(), l.getInstance().enableView(this.node, !1)
        }, t
      }(u)).prototype, "Label", [m], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), v = y)) || v)), a._RF.pop()
    }
  }
})), t = "virtual:///prerequisite-imports/main", n = "chunks:///_virtual/main", System.register(t, [n], (function(e, t) {
  return {
    setters: [function(t) {
      var n = {};
      for (var i in t) "default" !== i && "__esModule" !== i && (n[i] = t[i]);
      e(n)
    }],
    execute: function() {}
  }
}));
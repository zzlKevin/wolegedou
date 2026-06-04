require("../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../@babel/runtime/helpers/typeof");
System.register([], (function(t, n) {
  return {
    execute: function() {
      System.register("chunks:///_virtual/aes.js", ["./cjs-loader.mjs", "./core.js", "./enc-base64.js", "./md5.js", "./evpkdf.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o, a, s, c;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }, function(e) {
            s = e.__cjsMetaURL
          }, function(e) {
            c = e.__cjsMetaURL
          }],
          execute: function() {
            var u = t("__cjsMetaURL", n.meta.url);
            r.define(u, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib.BlockCipher,
                    r = t.algo,
                    i = [],
                    o = [],
                    a = [],
                    s = [],
                    c = [],
                    u = [],
                    l = [],
                    f = [],
                    d = [],
                    p = [];
                  ! function() {
                    for (var e = [], t = 0; t < 256; t++) e[t] = t < 128 ? t << 1 : t << 1 ^ 283;
                    var n = 0,
                      r = 0;
                    for (t = 0; t < 256; t++) {
                      var h = r ^ r << 1 ^ r << 2 ^ r << 3 ^ r << 4;
                      h = h >>> 8 ^ 255 & h ^ 99, i[n] = h, o[h] = n;
                      var v = e[n],
                        g = e[v],
                        y = e[g],
                        _ = 257 * e[h] ^ 16843008 * h;
                      a[n] = _ << 24 | _ >>> 8, s[n] = _ << 16 | _ >>> 16, c[n] = _ << 8 | _ >>> 24, u[n] = _, _ = 16843009 * y ^ 65537 * g ^ 257 * v ^ 16843008 * n, l[h] = _ << 24 | _ >>> 8, f[h] = _ << 16 | _ >>> 16, d[h] = _ << 8 | _ >>> 24, p[h] = _, n ? (n = v ^ e[e[e[y ^ v]]], r ^= e[e[r]]) : n = r = 1
                    }
                  }();
                  var h = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
                    v = r.AES = n.extend({
                      _doReset: function() {
                        if (!this._nRounds || this._keyPriorReset !== this._key) {
                          for (var e = this._keyPriorReset = this._key, t = e.words, n = e.sigBytes / 4, r = 4 * ((this._nRounds = n + 6) + 1), o = this._keySchedule = [], a = 0; a < r; a++) a < n ? o[a] = t[a] : (u = o[a - 1], a % n ? n > 6 && a % n == 4 && (u = i[u >>> 24] << 24 | i[u >>> 16 & 255] << 16 | i[u >>> 8 & 255] << 8 | i[255 & u]) : (u = i[(u = u << 8 | u >>> 24) >>> 24] << 24 | i[u >>> 16 & 255] << 16 | i[u >>> 8 & 255] << 8 | i[255 & u], u ^= h[a / n | 0] << 24), o[a] = o[a - n] ^ u);
                          for (var s = this._invKeySchedule = [], c = 0; c < r; c++) {
                            if (a = r - c, c % 4) var u = o[a];
                            else u = o[a - 4];
                            s[c] = c < 4 || a <= 4 ? u : l[i[u >>> 24]] ^ f[i[u >>> 16 & 255]] ^ d[i[u >>> 8 & 255]] ^ p[i[255 & u]]
                          }
                        }
                      },
                      encryptBlock: function(e, t) {
                        this._doCryptBlock(e, t, this._keySchedule, a, s, c, u, i)
                      },
                      decryptBlock: function(e, t) {
                        var n = e[t + 1];
                        e[t + 1] = e[t + 3], e[t + 3] = n, this._doCryptBlock(e, t, this._invKeySchedule, l, f, d, p, o), n = e[t + 1], e[t + 1] = e[t + 3], e[t + 3] = n
                      },
                      _doCryptBlock: function(e, t, n, r, i, o, a, s) {
                        for (var c = this._nRounds, u = e[t] ^ n[0], l = e[t + 1] ^ n[1], f = e[t + 2] ^ n[2], d = e[t + 3] ^ n[3], p = 4, h = 1; h < c; h++) {
                          var v = r[u >>> 24] ^ i[l >>> 16 & 255] ^ o[f >>> 8 & 255] ^ a[255 & d] ^ n[p++],
                            g = r[l >>> 24] ^ i[f >>> 16 & 255] ^ o[d >>> 8 & 255] ^ a[255 & u] ^ n[p++],
                            y = r[f >>> 24] ^ i[d >>> 16 & 255] ^ o[u >>> 8 & 255] ^ a[255 & l] ^ n[p++],
                            _ = r[d >>> 24] ^ i[u >>> 16 & 255] ^ o[l >>> 8 & 255] ^ a[255 & f] ^ n[p++];
                          u = v, l = g, f = y, d = _
                        }
                        v = (s[u >>> 24] << 24 | s[l >>> 16 & 255] << 16 | s[f >>> 8 & 255] << 8 | s[255 & d]) ^ n[p++], g = (s[l >>> 24] << 24 | s[f >>> 16 & 255] << 16 | s[d >>> 8 & 255] << 8 | s[255 & u]) ^ n[p++], y = (s[f >>> 24] << 24 | s[d >>> 16 & 255] << 16 | s[u >>> 8 & 255] << 8 | s[255 & l]) ^ n[p++], _ = (s[d >>> 24] << 24 | s[u >>> 16 & 255] << 16 | s[l >>> 8 & 255] << 8 | s[255 & f]) ^ n[p++], e[t] = v, e[t + 1] = g, e[t + 2] = y, e[t + 3] = _
                      },
                      keySize: 8
                    });
                  t.AES = n._createHelper(v)
                }(), e.AES
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./enc-base64"), n("./md5"), n("./evpkdf"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./enc-base64": o,
                "./md5": a,
                "./evpkdf": s,
                "./cipher-core": c
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/blowfish.js", ["./cjs-loader.mjs", "./core.js", "./enc-base64.js", "./md5.js", "./evpkdf.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o, a, s, c;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }, function(e) {
            s = e.__cjsMetaURL
          }, function(e) {
            c = e.__cjsMetaURL
          }],
          execute: function() {
            var u = t("__cjsMetaURL", n.meta.url);
            r.define(u, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib.BlockCipher,
                    r = t.algo,
                    i = [608135816, 2242054355, 320440878, 57701188, 2752067618, 698298832, 137296536, 3964562569, 1160258022, 953160567, 3193202383, 887688300, 3232508343, 3380367581, 1065670069, 3041331479, 2450970073, 2306472731],
                    o = [
                      [3509652390, 2564797868, 805139163, 3491422135, 3101798381, 1780907670, 3128725573, 4046225305, 614570311, 3012652279, 134345442, 2240740374, 1667834072, 1901547113, 2757295779, 4103290238, 227898511, 1921955416, 1904987480, 2182433518, 2069144605, 3260701109, 2620446009, 720527379, 3318853667, 677414384, 3393288472, 3101374703, 2390351024, 1614419982, 1822297739, 2954791486, 3608508353, 3174124327, 2024746970, 1432378464, 3864339955, 2857741204, 1464375394, 1676153920, 1439316330, 715854006, 3033291828, 289532110, 2706671279, 2087905683, 3018724369, 1668267050, 732546397, 1947742710, 3462151702, 2609353502, 2950085171, 1814351708, 2050118529, 680887927, 999245976, 1800124847, 3300911131, 1713906067, 1641548236, 4213287313, 1216130144, 1575780402, 4018429277, 3917837745, 3693486850, 3949271944, 596196993, 3549867205, 258830323, 2213823033, 772490370, 2760122372, 1774776394, 2652871518, 566650946, 4142492826, 1728879713, 2882767088, 1783734482, 3629395816, 2517608232, 2874225571, 1861159788, 326777828, 3124490320, 2130389656, 2716951837, 967770486, 1724537150, 2185432712, 2364442137, 1164943284, 2105845187, 998989502, 3765401048, 2244026483, 1075463327, 1455516326, 1322494562, 910128902, 469688178, 1117454909, 936433444, 3490320968, 3675253459, 1240580251, 122909385, 2157517691, 634681816, 4142456567, 3825094682, 3061402683, 2540495037, 79693498, 3249098678, 1084186820, 1583128258, 426386531, 1761308591, 1047286709, 322548459, 995290223, 1845252383, 2603652396, 3431023940, 2942221577, 3202600964, 3727903485, 1712269319, 422464435, 3234572375, 1170764815, 3523960633, 3117677531, 1434042557, 442511882, 3600875718, 1076654713, 1738483198, 4213154764, 2393238008, 3677496056, 1014306527, 4251020053, 793779912, 2902807211, 842905082, 4246964064, 1395751752, 1040244610, 2656851899, 3396308128, 445077038, 3742853595, 3577915638, 679411651, 2892444358, 2354009459, 1767581616, 3150600392, 3791627101, 3102740896, 284835224, 4246832056, 1258075500, 768725851, 2589189241, 3069724005, 3532540348, 1274779536, 3789419226, 2764799539, 1660621633, 3471099624, 4011903706, 913787905, 3497959166, 737222580, 2514213453, 2928710040, 3937242737, 1804850592, 3499020752, 2949064160, 2386320175, 2390070455, 2415321851, 4061277028, 2290661394, 2416832540, 1336762016, 1754252060, 3520065937, 3014181293, 791618072, 3188594551, 3933548030, 2332172193, 3852520463, 3043980520, 413987798, 3465142937, 3030929376, 4245938359, 2093235073, 3534596313, 375366246, 2157278981, 2479649556, 555357303, 3870105701, 2008414854, 3344188149, 4221384143, 3956125452, 2067696032, 3594591187, 2921233993, 2428461, 544322398, 577241275, 1471733935, 610547355, 4027169054, 1432588573, 1507829418, 2025931657, 3646575487, 545086370, 48609733, 2200306550, 1653985193, 298326376, 1316178497, 3007786442, 2064951626, 458293330, 2589141269, 3591329599, 3164325604, 727753846, 2179363840, 146436021, 1461446943, 4069977195, 705550613, 3059967265, 3887724982, 4281599278, 3313849956, 1404054877, 2845806497, 146425753, 1854211946],
                      [1266315497, 3048417604, 3681880366, 3289982499, 290971e4, 1235738493, 2632868024, 2414719590, 3970600049, 1771706367, 1449415276, 3266420449, 422970021, 1963543593, 2690192192, 3826793022, 1062508698, 1531092325, 1804592342, 2583117782, 2714934279, 4024971509, 1294809318, 4028980673, 1289560198, 2221992742, 1669523910, 35572830, 157838143, 1052438473, 1016535060, 1802137761, 1753167236, 1386275462, 3080475397, 2857371447, 1040679964, 2145300060, 2390574316, 1461121720, 2956646967, 4031777805, 4028374788, 33600511, 2920084762, 1018524850, 629373528, 3691585981, 3515945977, 2091462646, 2486323059, 586499841, 988145025, 935516892, 3367335476, 2599673255, 2839830854, 265290510, 3972581182, 2759138881, 3795373465, 1005194799, 847297441, 406762289, 1314163512, 1332590856, 1866599683, 4127851711, 750260880, 613907577, 1450815602, 3165620655, 3734664991, 3650291728, 3012275730, 3704569646, 1427272223, 778793252, 1343938022, 2676280711, 2052605720, 1946737175, 3164576444, 3914038668, 3967478842, 3682934266, 1661551462, 3294938066, 4011595847, 840292616, 3712170807, 616741398, 312560963, 711312465, 1351876610, 322626781, 1910503582, 271666773, 2175563734, 1594956187, 70604529, 3617834859, 1007753275, 1495573769, 4069517037, 2549218298, 2663038764, 504708206, 2263041392, 3941167025, 2249088522, 1514023603, 1998579484, 1312622330, 694541497, 2582060303, 2151582166, 1382467621, 776784248, 2618340202, 3323268794, 2497899128, 2784771155, 503983604, 4076293799, 907881277, 423175695, 432175456, 1378068232, 4145222326, 3954048622, 3938656102, 3820766613, 2793130115, 2977904593, 26017576, 3274890735, 3194772133, 1700274565, 1756076034, 4006520079, 3677328699, 720338349, 1533947780, 354530856, 688349552, 3973924725, 1637815568, 332179504, 3949051286, 53804574, 2852348879, 3044236432, 1282449977, 3583942155, 3416972820, 4006381244, 1617046695, 2628476075, 3002303598, 1686838959, 431878346, 2686675385, 1700445008, 1080580658, 1009431731, 832498133, 3223435511, 2605976345, 2271191193, 2516031870, 1648197032, 4164389018, 2548247927, 300782431, 375919233, 238389289, 3353747414, 2531188641, 2019080857, 1475708069, 455242339, 2609103871, 448939670, 3451063019, 1395535956, 2413381860, 1841049896, 1491858159, 885456874, 4264095073, 4001119347, 1565136089, 3898914787, 1108368660, 540939232, 1173283510, 2745871338, 3681308437, 4207628240, 3343053890, 4016749493, 1699691293, 1103962373, 3625875870, 2256883143, 3830138730, 1031889488, 3479347698, 1535977030, 4236805024, 3251091107, 2132092099, 1774941330, 1199868427, 1452454533, 157007616, 2904115357, 342012276, 595725824, 1480756522, 206960106, 497939518, 591360097, 863170706, 2375253569, 3596610801, 1814182875, 2094937945, 3421402208, 1082520231, 3463918190, 2785509508, 435703966, 3908032597, 1641649973, 2842273706, 3305899714, 1510255612, 2148256476, 2655287854, 3276092548, 4258621189, 236887753, 3681803219, 274041037, 1734335097, 3815195456, 3317970021, 1899903192, 1026095262, 4050517792, 356393447, 2410691914, 3873677099, 3682840055],
                      [3913112168, 2491498743, 4132185628, 2489919796, 1091903735, 1979897079, 3170134830, 3567386728, 3557303409, 857797738, 1136121015, 1342202287, 507115054, 2535736646, 337727348, 3213592640, 1301675037, 2528481711, 1895095763, 1721773893, 3216771564, 62756741, 2142006736, 835421444, 2531993523, 1442658625, 3659876326, 2882144922, 676362277, 1392781812, 170690266, 3921047035, 1759253602, 3611846912, 1745797284, 664899054, 1329594018, 3901205900, 3045908486, 2062866102, 2865634940, 3543621612, 3464012697, 1080764994, 553557557, 3656615353, 3996768171, 991055499, 499776247, 1265440854, 648242737, 3940784050, 980351604, 3713745714, 1749149687, 3396870395, 4211799374, 3640570775, 1161844396, 3125318951, 1431517754, 545492359, 4268468663, 3499529547, 1437099964, 2702547544, 3433638243, 2581715763, 2787789398, 1060185593, 1593081372, 2418618748, 4260947970, 69676912, 2159744348, 86519011, 2512459080, 3838209314, 1220612927, 3339683548, 133810670, 1090789135, 1078426020, 1569222167, 845107691, 3583754449, 4072456591, 1091646820, 628848692, 1613405280, 3757631651, 526609435, 236106946, 48312990, 2942717905, 3402727701, 1797494240, 859738849, 992217954, 4005476642, 2243076622, 3870952857, 3732016268, 765654824, 3490871365, 2511836413, 1685915746, 3888969200, 1414112111, 2273134842, 3281911079, 4080962846, 172450625, 2569994100, 980381355, 4109958455, 2819808352, 2716589560, 2568741196, 3681446669, 3329971472, 1835478071, 660984891, 3704678404, 4045999559, 3422617507, 3040415634, 1762651403, 1719377915, 3470491036, 2693910283, 3642056355, 3138596744, 1364962596, 2073328063, 1983633131, 926494387, 3423689081, 2150032023, 4096667949, 1749200295, 3328846651, 309677260, 2016342300, 1779581495, 3079819751, 111262694, 1274766160, 443224088, 298511866, 1025883608, 3806446537, 1145181785, 168956806, 3641502830, 3584813610, 1689216846, 3666258015, 3200248200, 1692713982, 2646376535, 4042768518, 1618508792, 1610833997, 3523052358, 4130873264, 2001055236, 3610705100, 2202168115, 4028541809, 2961195399, 1006657119, 2006996926, 3186142756, 1430667929, 3210227297, 1314452623, 4074634658, 4101304120, 2273951170, 1399257539, 3367210612, 3027628629, 1190975929, 2062231137, 2333990788, 2221543033, 2438960610, 1181637006, 548689776, 2362791313, 3372408396, 3104550113, 3145860560, 296247880, 1970579870, 3078560182, 3769228297, 1714227617, 3291629107, 3898220290, 166772364, 1251581989, 493813264, 448347421, 195405023, 2709975567, 677966185, 3703036547, 1463355134, 2715995803, 1338867538, 1343315457, 2802222074, 2684532164, 233230375, 2599980071, 2000651841, 3277868038, 1638401717, 4028070440, 3237316320, 6314154, 819756386, 300326615, 590932579, 1405279636, 3267499572, 3150704214, 2428286686, 3959192993, 3461946742, 1862657033, 1266418056, 963775037, 2089974820, 2263052895, 1917689273, 448879540, 3550394620, 3981727096, 150775221, 3627908307, 1303187396, 508620638, 2975983352, 2726630617, 1817252668, 1876281319, 1457606340, 908771278, 3720792119, 3617206836, 2455994898, 1729034894, 1080033504],
                      [976866871, 3556439503, 2881648439, 1522871579, 1555064734, 1336096578, 3548522304, 2579274686, 3574697629, 3205460757, 3593280638, 3338716283, 3079412587, 564236357, 2993598910, 1781952180, 1464380207, 3163844217, 3332601554, 1699332808, 1393555694, 1183702653, 3581086237, 1288719814, 691649499, 2847557200, 2895455976, 3193889540, 2717570544, 1781354906, 1676643554, 2592534050, 3230253752, 1126444790, 2770207658, 2633158820, 2210423226, 2615765581, 2414155088, 3127139286, 673620729, 2805611233, 1269405062, 4015350505, 3341807571, 4149409754, 1057255273, 2012875353, 2162469141, 2276492801, 2601117357, 993977747, 3918593370, 2654263191, 753973209, 36408145, 2530585658, 25011837, 3520020182, 2088578344, 530523599, 2918365339, 1524020338, 1518925132, 3760827505, 3759777254, 1202760957, 3985898139, 3906192525, 674977740, 4174734889, 2031300136, 2019492241, 3983892565, 4153806404, 3822280332, 352677332, 2297720250, 60907813, 90501309, 3286998549, 1016092578, 2535922412, 2839152426, 457141659, 509813237, 4120667899, 652014361, 1966332200, 2975202805, 55981186, 2327461051, 676427537, 3255491064, 2882294119, 3433927263, 1307055953, 942726286, 933058658, 2468411793, 3933900994, 4215176142, 1361170020, 2001714738, 2830558078, 3274259782, 1222529897, 1679025792, 2729314320, 3714953764, 1770335741, 151462246, 3013232138, 1682292957, 1483529935, 471910574, 1539241949, 458788160, 3436315007, 1807016891, 3718408830, 978976581, 1043663428, 3165965781, 1927990952, 4200891579, 2372276910, 3208408903, 3533431907, 1412390302, 2931980059, 4132332400, 1947078029, 3881505623, 4168226417, 2941484381, 1077988104, 1320477388, 886195818, 18198404, 3786409e3, 2509781533, 112762804, 3463356488, 1866414978, 891333506, 18488651, 661792760, 1628790961, 3885187036, 3141171499, 876946877, 2693282273, 1372485963, 791857591, 2686433993, 3759982718, 3167212022, 3472953795, 2716379847, 445679433, 3561995674, 3504004811, 3574258232, 54117162, 3331405415, 2381918588, 3769707343, 4154350007, 1140177722, 4074052095, 668550556, 3214352940, 367459370, 261225585, 2610173221, 4209349473, 3468074219, 3265815641, 314222801, 3066103646, 3808782860, 282218597, 3406013506, 3773591054, 379116347, 1285071038, 846784868, 2669647154, 3771962079, 3550491691, 2305946142, 453669953, 1268987020, 3317592352, 3279303384, 3744833421, 2610507566, 3859509063, 266596637, 3847019092, 517658769, 3462560207, 3443424879, 370717030, 4247526661, 2224018117, 4143653529, 4112773975, 2788324899, 2477274417, 1456262402, 2901442914, 1517677493, 1846949527, 2295493580, 3734397586, 2176403920, 1280348187, 1908823572, 3871786941, 846861322, 1172426758, 3287448474, 3383383037, 1655181056, 3139813346, 901632758, 1897031941, 2986607138, 3066810236, 3447102507, 1393639104, 373351379, 950779232, 625454576, 3124240540, 4148612726, 2007998917, 544563296, 2244738638, 2330496472, 2058025392, 1291430526, 424198748, 50039436, 29584100, 3605783033, 2429876329, 2791104160, 1057563949, 3255363231, 3075367218, 3463963227, 1469046755, 985887462]
                    ],
                    a = {
                      pbox: [],
                      sbox: []
                    };

                  function s(e, t) {
                    var n = t >> 24 & 255,
                      r = t >> 16 & 255,
                      i = t >> 8 & 255,
                      o = 255 & t,
                      a = e.sbox[0][n] + e.sbox[1][r];
                    return (a ^= e.sbox[2][i]) + e.sbox[3][o]
                  }

                  function c(e, t, n) {
                    for (var r, i = t, o = n, a = 0; a < 16; ++a) r = i ^= e.pbox[a], i = o = s(e, i) ^ o, o = r;
                    return r = i, i = o, o = r, o ^= e.pbox[16], {
                      left: i ^= e.pbox[17],
                      right: o
                    }
                  }
                  var u = r.Blowfish = n.extend({
                    _doReset: function() {
                      if (this._keyPriorReset !== this._key) {
                        var e = this._keyPriorReset = this._key,
                          t = e.words,
                          n = e.sigBytes / 4;
                        ! function(e, t, n) {
                          for (var r = 0; r < 4; r++) {
                            e.sbox[r] = [];
                            for (var a = 0; a < 256; a++) e.sbox[r][a] = o[r][a]
                          }
                          for (var s = 0, u = 0; u < 18; u++) e.pbox[u] = i[u] ^ t[s], ++s >= n && (s = 0);
                          for (var l = 0, f = 0, d = 0, p = 0; p < 18; p += 2) l = (d = c(e, l, f)).left, f = d.right, e.pbox[p] = l, e.pbox[p + 1] = f;
                          for (var h = 0; h < 4; h++)
                            for (var v = 0; v < 256; v += 2) l = (d = c(e, l, f)).left, f = d.right, e.sbox[h][v] = l, e.sbox[h][v + 1] = f
                        }(a, t, n)
                      }
                    },
                    encryptBlock: function(e, t) {
                      var n = c(a, e[t], e[t + 1]);
                      e[t] = n.left, e[t + 1] = n.right
                    },
                    decryptBlock: function(e, t) {
                      var n = function(e, t, n) {
                        for (var r, i = t, o = n, a = 17; a > 1; --a) r = i ^= e.pbox[a], i = o = s(e, i) ^ o, o = r;
                        return r = i, i = o, o = r, o ^= e.pbox[1], {
                          left: i ^= e.pbox[0],
                          right: o
                        }
                      }(a, e[t], e[t + 1]);
                      e[t] = n.left, e[t + 1] = n.right
                    },
                    blockSize: 2,
                    keySize: 4,
                    ivSize: 2
                  });
                  t.Blowfish = n._createHelper(u)
                }(), e.Blowfish
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./enc-base64"), n("./md5"), n("./evpkdf"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./enc-base64": o,
                "./md5": a,
                "./evpkdf": s,
                "./cipher-core": c
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/cipher-core.js", ["./cjs-loader.mjs", "./core.js", "./evpkdf.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r, i, o, a, s, c, u, l, f, d, p, h, v, g, y, _;
                e.lib.Cipher || (r = (n = (t = e).lib).Base, i = n.WordArray, o = n.BufferedBlockAlgorithm, (a = t.enc).Utf8, s = a.Base64, c = t.algo.EvpKDF, u = n.Cipher = o.extend({
                  cfg: r.extend(),
                  createEncryptor: function(e, t) {
                    return this.create(this._ENC_XFORM_MODE, e, t)
                  },
                  createDecryptor: function(e, t) {
                    return this.create(this._DEC_XFORM_MODE, e, t)
                  },
                  init: function(e, t, n) {
                    this.cfg = this.cfg.extend(n), this._xformMode = e, this._key = t, this.reset()
                  },
                  reset: function() {
                    o.reset.call(this), this._doReset()
                  },
                  process: function(e) {
                    return this._append(e), this._process()
                  },
                  finalize: function(e) {
                    return e && this._append(e), this._doFinalize()
                  },
                  keySize: 4,
                  ivSize: 4,
                  _ENC_XFORM_MODE: 1,
                  _DEC_XFORM_MODE: 2,
                  _createHelper: function() {
                    function e(e) {
                      return "string" == typeof e ? _ : g
                    }
                    return function(t) {
                      return {
                        encrypt: function(n, r, i) {
                          return e(r).encrypt(t, n, r, i)
                        },
                        decrypt: function(n, r, i) {
                          return e(r).decrypt(t, n, r, i)
                        }
                      }
                    }
                  }()
                }), n.StreamCipher = u.extend({
                  _doFinalize: function() {
                    return this._process(!0)
                  },
                  blockSize: 1
                }), l = t.mode = {}, f = n.BlockCipherMode = r.extend({
                  createEncryptor: function(e, t) {
                    return this.Encryptor.create(e, t)
                  },
                  createDecryptor: function(e, t) {
                    return this.Decryptor.create(e, t)
                  },
                  init: function(e, t) {
                    this._cipher = e, this._iv = t
                  }
                }), d = l.CBC = function() {
                  var e = f.extend();

                  function t(e, t, n) {
                    var r, i = this._iv;
                    i ? (r = i, this._iv = void 0) : r = this._prevBlock;
                    for (var o = 0; o < n; o++) e[t + o] ^= r[o]
                  }
                  return e.Encryptor = e.extend({
                    processBlock: function(e, n) {
                      var r = this._cipher,
                        i = r.blockSize;
                      t.call(this, e, n, i), r.encryptBlock(e, n), this._prevBlock = e.slice(n, n + i)
                    }
                  }), e.Decryptor = e.extend({
                    processBlock: function(e, n) {
                      var r = this._cipher,
                        i = r.blockSize,
                        o = e.slice(n, n + i);
                      r.decryptBlock(e, n), t.call(this, e, n, i), this._prevBlock = o
                    }
                  }), e
                }(), p = (t.pad = {}).Pkcs7 = {
                  pad: function(e, t) {
                    for (var n = 4 * t, r = n - e.sigBytes % n, o = r << 24 | r << 16 | r << 8 | r, a = [], s = 0; s < r; s += 4) a.push(o);
                    var c = i.create(a, r);
                    e.concat(c)
                  },
                  unpad: function(e) {
                    var t = 255 & e.words[e.sigBytes - 1 >>> 2];
                    e.sigBytes -= t
                  }
                }, n.BlockCipher = u.extend({
                  cfg: u.cfg.extend({
                    mode: d,
                    padding: p
                  }),
                  reset: function() {
                    var e;
                    u.reset.call(this);
                    var t = this.cfg,
                      n = t.iv,
                      r = t.mode;
                    this._xformMode == this._ENC_XFORM_MODE ? e = r.createEncryptor : (e = r.createDecryptor, this._minBufferSize = 1), this._mode && this._mode.__creator == e ? this._mode.init(this, n && n.words) : (this._mode = e.call(r, this, n && n.words), this._mode.__creator = e)
                  },
                  _doProcessBlock: function(e, t) {
                    this._mode.processBlock(e, t)
                  },
                  _doFinalize: function() {
                    var e, t = this.cfg.padding;
                    return this._xformMode == this._ENC_XFORM_MODE ? (t.pad(this._data, this.blockSize), e = this._process(!0)) : (e = this._process(!0), t.unpad(e)), e
                  },
                  blockSize: 4
                }), h = n.CipherParams = r.extend({
                  init: function(e) {
                    this.mixIn(e)
                  },
                  toString: function(e) {
                    return (e || this.formatter).stringify(this)
                  }
                }), v = (t.format = {}).OpenSSL = {
                  stringify: function(e) {
                    var t = e.ciphertext,
                      n = e.salt;
                    return (n ? i.create([1398893684, 1701076831]).concat(n).concat(t) : t).toString(s)
                  },
                  parse: function(e) {
                    var t, n = s.parse(e),
                      r = n.words;
                    return 1398893684 == r[0] && 1701076831 == r[1] && (t = i.create(r.slice(2, 4)), r.splice(0, 4), n.sigBytes -= 16), h.create({
                      ciphertext: n,
                      salt: t
                    })
                  }
                }, g = n.SerializableCipher = r.extend({
                  cfg: r.extend({
                    format: v
                  }),
                  encrypt: function(e, t, n, r) {
                    r = this.cfg.extend(r);
                    var i = e.createEncryptor(n, r),
                      o = i.finalize(t),
                      a = i.cfg;
                    return h.create({
                      ciphertext: o,
                      key: n,
                      iv: a.iv,
                      algorithm: e,
                      mode: a.mode,
                      padding: a.padding,
                      blockSize: e.blockSize,
                      formatter: r.format
                    })
                  },
                  decrypt: function(e, t, n, r) {
                    return r = this.cfg.extend(r), t = this._parse(t, r.format), e.createDecryptor(n, r).finalize(t.ciphertext)
                  },
                  _parse: function(e, t) {
                    return "string" == typeof e ? t.parse(e, this) : e
                  }
                }), y = (t.kdf = {}).OpenSSL = {
                  execute: function(e, t, n, r, o) {
                    if (r || (r = i.random(8)), o) a = c.create({
                      keySize: t + n,
                      hasher: o
                    }).compute(e, r);
                    else var a = c.create({
                      keySize: t + n
                    }).compute(e, r);
                    var s = i.create(a.words.slice(t), 4 * n);
                    return a.sigBytes = 4 * t, h.create({
                      key: a,
                      iv: s,
                      salt: r
                    })
                  }
                }, _ = n.PasswordBasedCipher = g.extend({
                  cfg: g.cfg.extend({
                    kdf: y
                  }),
                  encrypt: function(e, t, n, r) {
                    var i = (r = this.cfg.extend(r)).kdf.execute(n, e.keySize, e.ivSize, r.salt, r.hasher);
                    r.iv = i.iv;
                    var o = g.encrypt.call(this, e, t, i.key, r);
                    return o.mixIn(i), o
                  },
                  decrypt: function(e, t, n, r) {
                    r = this.cfg.extend(r), t = this._parse(t, r.format);
                    var i = r.kdf.execute(n, e.keySize, e.ivSize, t.salt, r.hasher);
                    return r.iv = i.iv, g.decrypt.call(this, e, t, i.key, r)
                  }
                }))
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./evpkdf")) : "function" == typeof define && define.amd ? define(["./core", "./evpkdf"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./evpkdf": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/cjs-loader.mjs", [], (function(e) {
        return {
          execute: function() {
            e("default", new(function() {
              function e() {
                this._registry = {}, this._moduleCache = {}
              }
              var t = e.prototype;
              return t.define = function(e, t, n) {
                this._registry[e] = {
                  factory: t,
                  resolveMap: n
                }
              }, t.require = function(e) {
                return this._require(e)
              }, t.throwInvalidWrapper = function(e, t) {
                throw new Error("Module '" + e + "' imported from '" + t + "' is expected be an ESM-wrapped CommonJS module but it doesn't.")
              }, t._require = function(e, t) {
                var n = this._moduleCache[e];
                if (n) return n.exports;
                var r = {
                  id: e,
                  exports: {}
                };
                return this._moduleCache[e] = r, this._tryModuleLoad(r, e), r.exports
              }, t._resolve = function(e, t) {
                return this._resolveFromInfos(e, t) || this._throwUnresolved(e, t)
              }, t._resolveFromInfos = function(e, t) {
                var n, r;
                return e in cjsInfos ? e : t && null != (n = null == (r = cjsInfos[t]) ? void 0 : r.resolveCache[e]) ? n : void 0
              }, t._tryModuleLoad = function(e, t) {
                var n = !0;
                try {
                  this._load(e, t), n = !1
                } finally {
                  n && delete this._moduleCache[t]
                }
              }, t._load = function(e, t) {
                var n = this._loadWrapper(t),
                  r = n.factory,
                  i = n.resolveMap,
                  o = this._createRequire(e),
                  a = i ? this._createRequireWithResolveMap("function" == typeof i ? i() : i, o) : o;
                r(e.exports, a, e)
              }, t._loadWrapper = function(e) {
                return e in this._registry ? this._registry[e] : this._loadHostProvidedModules(e)
              }, t._loadHostProvidedModules = function(e) {
                return {
                  factory: function(t, n, r) {
                    if ("undefined" == typeof require) throw new Error("Current environment does not provide a require() for requiring '" + e + "'.");
                    try {
                      r.exports = require(e)
                    } catch (t) {
                      throw new Error("Exception thrown when calling host defined require('" + e + "').", {
                        cause: t
                      })
                    }
                  }
                }
              }, t._createRequire = function(e) {
                var t = this;
                return function(n) {
                  return t._require(n, e)
                }
              }, t._createRequireWithResolveMap = function(e, t) {
                return function(n) {
                  var r = e[n];
                  if (r) return t(r);
                  throw new Error("Unresolved specifier " + n)
                }
              }, t._throwUnresolved = function(e, t) {
                throw new Error("Unable to resolve " + e + " from " + parent + ".")
              }, e
            }()))
          }
        }
      })), System.register("chunks:///_virtual/core.js", ["./cjs-loader.mjs", "./javascript,%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20export%20const%20__cjsMetaURL%20%3D%20'crypto'%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function() {
                var e = e || function(e, t) {
                  var r;
                  if ("undefined" != typeof window && window.crypto && (r = window.crypto), "undefined" != typeof self && self.crypto && (r = self.crypto), "undefined" != typeof globalThis && globalThis.crypto && (r = globalThis.crypto), !r && "undefined" != typeof window && window.msCrypto && (r = window.msCrypto), !r && "undefined" != typeof global && global.crypto && (r = global.crypto), !r && "function" == typeof n) try {
                    r = n("crypto")
                  } catch (e) {}
                  var i = function() {
                      if (r) {
                        if ("function" == typeof r.getRandomValues) try {
                          return r.getRandomValues(new Uint32Array(1))[0]
                        } catch (e) {}
                        if ("function" == typeof r.randomBytes) try {
                          return r.randomBytes(4).readInt32LE()
                        } catch (e) {}
                      }
                      throw new Error("Native crypto module could not be used to get secure random number.")
                    },
                    o = Object.create || function() {
                      function e() {}
                      return function(t) {
                        var n;
                        return e.prototype = t, n = new e, e.prototype = null, n
                      }
                    }(),
                    a = {},
                    s = a.lib = {},
                    c = s.Base = {
                      extend: function(e) {
                        var t = o(this);
                        return e && t.mixIn(e), t.hasOwnProperty("init") && this.init !== t.init || (t.init = function() {
                          t.$super.init.apply(this, arguments)
                        }), t.init.prototype = t, t.$super = this, t
                      },
                      create: function() {
                        var e = this.extend();
                        return e.init.apply(e, arguments), e
                      },
                      init: function() {},
                      mixIn: function(e) {
                        for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t]);
                        e.hasOwnProperty("toString") && (this.toString = e.toString)
                      },
                      clone: function() {
                        return this.init.prototype.extend(this)
                      }
                    },
                    u = s.WordArray = c.extend({
                      init: function(e, t) {
                        e = this.words = e || [], this.sigBytes = null != t ? t : 4 * e.length
                      },
                      toString: function(e) {
                        return (e || f).stringify(this)
                      },
                      concat: function(e) {
                        var t = this.words,
                          n = e.words,
                          r = this.sigBytes,
                          i = e.sigBytes;
                        if (this.clamp(), r % 4)
                          for (var o = 0; o < i; o++) {
                            var a = n[o >>> 2] >>> 24 - o % 4 * 8 & 255;
                            t[r + o >>> 2] |= a << 24 - (r + o) % 4 * 8
                          } else
                            for (var s = 0; s < i; s += 4) t[r + s >>> 2] = n[s >>> 2];
                        return this.sigBytes += i, this
                      },
                      clamp: function() {
                        var t = this.words,
                          n = this.sigBytes;
                        t[n >>> 2] &= 4294967295 << 32 - n % 4 * 8, t.length = e.ceil(n / 4)
                      },
                      clone: function() {
                        var e = c.clone.call(this);
                        return e.words = this.words.slice(0), e
                      },
                      random: function(e) {
                        for (var t = [], n = 0; n < e; n += 4) t.push(i());
                        return new u.init(t, e)
                      }
                    }),
                    l = a.enc = {},
                    f = l.Hex = {
                      stringify: function(e) {
                        for (var t = e.words, n = e.sigBytes, r = [], i = 0; i < n; i++) {
                          var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                          r.push((o >>> 4).toString(16)), r.push((15 & o).toString(16))
                        }
                        return r.join("")
                      },
                      parse: function(e) {
                        for (var t = e.length, n = [], r = 0; r < t; r += 2) n[r >>> 3] |= parseInt(e.substr(r, 2), 16) << 24 - r % 8 * 4;
                        return new u.init(n, t / 2)
                      }
                    },
                    d = l.Latin1 = {
                      stringify: function(e) {
                        for (var t = e.words, n = e.sigBytes, r = [], i = 0; i < n; i++) {
                          var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                          r.push(String.fromCharCode(o))
                        }
                        return r.join("")
                      },
                      parse: function(e) {
                        for (var t = e.length, n = [], r = 0; r < t; r++) n[r >>> 2] |= (255 & e.charCodeAt(r)) << 24 - r % 4 * 8;
                        return new u.init(n, t)
                      }
                    },
                    p = l.Utf8 = {
                      stringify: function(e) {
                        try {
                          return decodeURIComponent(escape(d.stringify(e)))
                        } catch (e) {
                          throw new Error("Malformed UTF-8 data")
                        }
                      },
                      parse: function(e) {
                        return d.parse(unescape(encodeURIComponent(e)))
                      }
                    },
                    h = s.BufferedBlockAlgorithm = c.extend({
                      reset: function() {
                        this._data = new u.init, this._nDataBytes = 0
                      },
                      _append: function(e) {
                        "string" == typeof e && (e = p.parse(e)), this._data.concat(e), this._nDataBytes += e.sigBytes
                      },
                      _process: function(t) {
                        var n, r = this._data,
                          i = r.words,
                          o = r.sigBytes,
                          a = this.blockSize,
                          s = o / (4 * a),
                          c = (s = t ? e.ceil(s) : e.max((0 | s) - this._minBufferSize, 0)) * a,
                          l = e.min(4 * c, o);
                        if (c) {
                          for (var f = 0; f < c; f += a) this._doProcessBlock(i, f);
                          n = i.splice(0, c), r.sigBytes -= l
                        }
                        return new u.init(n, l)
                      },
                      clone: function() {
                        var e = c.clone.call(this);
                        return e._data = this._data.clone(), e
                      },
                      _minBufferSize: 0
                    }),
                    v = (s.Hasher = h.extend({
                      cfg: c.extend(),
                      init: function(e) {
                        this.cfg = this.cfg.extend(e), this.reset()
                      },
                      reset: function() {
                        h.reset.call(this), this._doReset()
                      },
                      update: function(e) {
                        return this._append(e), this._process(), this
                      },
                      finalize: function(e) {
                        return e && this._append(e), this._doFinalize()
                      },
                      blockSize: 16,
                      _createHelper: function(e) {
                        return function(t, n) {
                          return new e.init(n).finalize(t)
                        }
                      },
                      _createHmacHelper: function(e) {
                        return function(t, n) {
                          return new v.HMAC.init(e, n).finalize(t)
                        }
                      }
                    }), a.algo = {});
                  return a
                }(Math);
                return e
              }, "object" == e(t) ? r.exports = t = a() : "function" == typeof define && define.amd ? define([], a) : this.CryptoJS = a(), r.exports
            }), (function() {
              return {
                crypto: i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/enc-base64.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n;
                return n = (t = e).lib.WordArray, t.enc.Base64 = {
                  stringify: function(e) {
                    var t = e.words,
                      n = e.sigBytes,
                      r = this._map;
                    e.clamp();
                    for (var i = [], o = 0; o < n; o += 3)
                      for (var a = (t[o >>> 2] >>> 24 - o % 4 * 8 & 255) << 16 | (t[o + 1 >>> 2] >>> 24 - (o + 1) % 4 * 8 & 255) << 8 | t[o + 2 >>> 2] >>> 24 - (o + 2) % 4 * 8 & 255, s = 0; s < 4 && o + .75 * s < n; s++) i.push(r.charAt(a >>> 6 * (3 - s) & 63));
                    var c = r.charAt(64);
                    if (c)
                      for (; i.length % 4;) i.push(c);
                    return i.join("")
                  },
                  parse: function(e) {
                    var t = e.length,
                      r = this._map,
                      i = this._reverseMap;
                    if (!i) {
                      i = this._reverseMap = [];
                      for (var o = 0; o < r.length; o++) i[r.charCodeAt(o)] = o
                    }
                    var a = r.charAt(64);
                    if (a) {
                      var s = e.indexOf(a); - 1 !== s && (t = s)
                    }
                    return function(e, t, r) {
                      for (var i = [], o = 0, a = 0; a < t; a++)
                        if (a % 4) {
                          var s = r[e.charCodeAt(a - 1)] << a % 4 * 2 | r[e.charCodeAt(a)] >>> 6 - a % 4 * 2;
                          i[o >>> 2] |= s << 24 - o % 4 * 8, o++
                        } return n.create(i, o)
                    }(e, t, i)
                  },
                  _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
                }, e.enc.Base64
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/enc-base64url.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n;
                return n = (t = e).lib.WordArray, t.enc.Base64url = {
                  stringify: function(e, t) {
                    void 0 === t && (t = !0);
                    var n = e.words,
                      r = e.sigBytes,
                      i = t ? this._safe_map : this._map;
                    e.clamp();
                    for (var o = [], a = 0; a < r; a += 3)
                      for (var s = (n[a >>> 2] >>> 24 - a % 4 * 8 & 255) << 16 | (n[a + 1 >>> 2] >>> 24 - (a + 1) % 4 * 8 & 255) << 8 | n[a + 2 >>> 2] >>> 24 - (a + 2) % 4 * 8 & 255, c = 0; c < 4 && a + .75 * c < r; c++) o.push(i.charAt(s >>> 6 * (3 - c) & 63));
                    var u = i.charAt(64);
                    if (u)
                      for (; o.length % 4;) o.push(u);
                    return o.join("")
                  },
                  parse: function(e, t) {
                    void 0 === t && (t = !0);
                    var r = e.length,
                      i = t ? this._safe_map : this._map,
                      o = this._reverseMap;
                    if (!o) {
                      o = this._reverseMap = [];
                      for (var a = 0; a < i.length; a++) o[i.charCodeAt(a)] = a
                    }
                    var s = i.charAt(64);
                    if (s) {
                      var c = e.indexOf(s); - 1 !== c && (r = c)
                    }
                    return function(e, t, r) {
                      for (var i = [], o = 0, a = 0; a < t; a++)
                        if (a % 4) {
                          var s = r[e.charCodeAt(a - 1)] << a % 4 * 2 | r[e.charCodeAt(a)] >>> 6 - a % 4 * 2;
                          i[o >>> 2] |= s << 24 - o % 4 * 8, o++
                        } return n.create(i, o)
                    }(e, r, o)
                  },
                  _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
                  _safe_map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
                }, e.enc.Base64url
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/enc-utf16.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib.WordArray,
                    r = t.enc;

                  function i(e) {
                    return e << 8 & 4278255360 | e >>> 8 & 16711935
                  }
                  r.Utf16 = r.Utf16BE = {
                    stringify: function(e) {
                      for (var t = e.words, n = e.sigBytes, r = [], i = 0; i < n; i += 2) {
                        var o = t[i >>> 2] >>> 16 - i % 4 * 8 & 65535;
                        r.push(String.fromCharCode(o))
                      }
                      return r.join("")
                    },
                    parse: function(e) {
                      for (var t = e.length, r = [], i = 0; i < t; i++) r[i >>> 1] |= e.charCodeAt(i) << 16 - i % 2 * 16;
                      return n.create(r, 2 * t)
                    }
                  }, r.Utf16LE = {
                    stringify: function(e) {
                      for (var t = e.words, n = e.sigBytes, r = [], o = 0; o < n; o += 2) {
                        var a = i(t[o >>> 2] >>> 16 - o % 4 * 8 & 65535);
                        r.push(String.fromCharCode(a))
                      }
                      return r.join("")
                    },
                    parse: function(e) {
                      for (var t = e.length, r = [], o = 0; o < t; o++) r[o >>> 1] |= i(e.charCodeAt(o) << 16 - o % 2 * 16);
                      return n.create(r, 2 * t)
                    }
                  }
                }(), e.enc.Utf16
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/env", [], (function(e) {
        return {
          execute: function() {
            e("PREVIEW", !1), e("DEBUG", !1)
          }
        }
      })), System.register("chunks:///_virtual/evpkdf.js", ["./cjs-loader.mjs", "./core.js", "./sha1.js", "./hmac.js"], (function(t, n) {
        var r, i, o, a;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }],
          execute: function() {
            var s = t("__cjsMetaURL", n.meta.url);
            r.define(s, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r, i, o, a, s;
                return r = (n = (t = e).lib).Base, i = n.WordArray, a = (o = t.algo).MD5, s = o.EvpKDF = r.extend({
                  cfg: r.extend({
                    keySize: 4,
                    hasher: a,
                    iterations: 1
                  }),
                  init: function(e) {
                    this.cfg = this.cfg.extend(e)
                  },
                  compute: function(e, t) {
                    for (var n, r = this.cfg, o = r.hasher.create(), a = i.create(), s = a.words, c = r.keySize, u = r.iterations; s.length < c;) {
                      n && o.update(n), n = o.update(e).finalize(t), o.reset();
                      for (var l = 1; l < u; l++) n = o.finalize(n), o.reset();
                      a.concat(n)
                    }
                    return a.sigBytes = 4 * c, a
                  }
                }), t.EvpKDF = function(e, t, n) {
                  return s.create(n).compute(e, t)
                }, e.EvpKDF
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./sha1"), n("./hmac")) : "function" == typeof define && define.amd ? define(["./core", "./sha1", "./hmac"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./sha1": o,
                "./hmac": a
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/format-hex.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r;
                return n = (t = e).lib.CipherParams, r = t.enc.Hex, t.format.Hex = {
                  stringify: function(e) {
                    return e.ciphertext.toString(r)
                  },
                  parse: function(e) {
                    var t = r.parse(e);
                    return n.create({
                      ciphertext: t
                    })
                  }
                }, e.format.Hex
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/gravityengine.mg.cocoscreator.min.js", ["./cjs-loader.mjs"], (function(t, n) {
        var r;
        return {
          setters: [function(e) {
            r = e.default
          }],
          execute: function() {
            t("default", void 0);
            var i = t("__cjsMetaURL", n.meta.url);
            r.define(i, (function(n, r, i, o, a) {
              var s, c;
              s = this, c = function() {
                function t(e, t) {
                  var n, r = Object.keys(e);
                  return Object.getOwnPropertySymbols && (n = Object.getOwnPropertySymbols(e), t && (n = n.filter((function(t) {
                    return Object.getOwnPropertyDescriptor(e, t).enumerable
                  }))), r.push.apply(r, n)), r
                }

                function n(e) {
                  for (var n = 1; n < arguments.length; n++) {
                    var r = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? t(Object(r), !0).forEach((function(t) {
                      l(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach((function(t) {
                      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                  }
                  return e
                }

                function r() {
                  r = function() {
                    return t
                  };
                  var t = {},
                    n = Object.prototype,
                    i = n.hasOwnProperty,
                    o = Object.defineProperty || function(e, t, n) {
                      e[t] = n.value
                    },
                    a = (g = "function" == typeof Symbol ? Symbol : {}).iterator || "@@iterator",
                    s = g.asyncIterator || "@@asyncIterator",
                    c = g.toStringTag || "@@toStringTag";

                  function u(e, t, n) {
                    return Object.defineProperty(e, t, {
                      value: n,
                      enumerable: !0,
                      configurable: !0,
                      writable: !0
                    }), e[t]
                  }
                  try {
                    u({}, "")
                  } catch (n) {
                    u = function(e, t, n) {
                      return e[t] = n
                    }
                  }

                  function l(e, t, n, r) {
                    var i, a, s, c;
                    return t = t && t.prototype instanceof p ? t : p, t = Object.create(t.prototype), r = new w(r || []), o(t, "_invoke", {
                      value: (i = e, a = n, s = r, c = "suspendedStart", function(e, t) {
                        if ("executing" === c) throw new Error("Generator is already running");
                        if ("completed" === c) {
                          if ("throw" === e) throw t;
                          return {
                            value: void 0,
                            done: !0
                          }
                        }
                        for (s.method = e, s.arg = t;;) {
                          var n = s.delegate;
                          if (n && (n = function e(t, n) {
                              var r = n.method,
                                i = t.iterator[r];
                              return void 0 === i ? (n.delegate = null, "throw" === r && t.iterator.return && (n.method = "return", n.arg = void 0, e(t, n), "throw" === n.method) || "return" !== r && (n.method = "throw", n.arg = new TypeError("The iterator does not provide a '" + r + "' method")), d) : "throw" === (r = f(i, t.iterator, n.arg)).type ? (n.method = "throw", n.arg = r.arg, n.delegate = null, d) : (i = r.arg) ? i.done ? (n[t.resultName] = i.value, n.next = t.nextLoc, "return" !== n.method && (n.method = "next", n.arg = void 0), n.delegate = null, d) : i : (n.method = "throw", n.arg = new TypeError("iterator result is not an object"), n.delegate = null, d)
                            }(n, s))) {
                            if (n === d) continue;
                            return n
                          }
                          if ("next" === s.method) s.sent = s._sent = s.arg;
                          else if ("throw" === s.method) {
                            if ("suspendedStart" === c) throw c = "completed", s.arg;
                            s.dispatchException(s.arg)
                          } else "return" === s.method && s.abrupt("return", s.arg);
                          if (c = "executing", "normal" === (n = f(i, a, s)).type) {
                            if (c = s.done ? "completed" : "suspendedYield", n.arg === d) continue;
                            return {
                              value: n.arg,
                              done: s.done
                            }
                          }
                          "throw" === n.type && (c = "completed", s.method = "throw", s.arg = n.arg)
                        }
                      })
                    }), t
                  }

                  function f(e, t, n) {
                    try {
                      return {
                        type: "normal",
                        arg: e.call(t, n)
                      }
                    } catch (e) {
                      return {
                        type: "throw",
                        arg: e
                      }
                    }
                  }
                  t.wrap = l;
                  var d = {};

                  function p() {}

                  function h() {}

                  function v() {}
                  var g, y, _ = (u(g = {}, a, (function() {
                    return this
                  })), (y = (y = Object.getPrototypeOf) && y(y(A([])))) && y !== n && i.call(y, a) && (g = y), v.prototype = p.prototype = Object.create(g));

                  function m(e) {
                    ["next", "throw", "return"].forEach((function(t) {
                      u(e, t, (function(e) {
                        return this._invoke(t, e)
                      }))
                    }))
                  }

                  function k(t, n) {
                    var r;
                    o(this, "_invoke", {
                      value: function(o, a) {
                        function s() {
                          return new n((function(r, s) {
                            ! function r(o, a, s, c) {
                              var u;
                              if ("throw" !== (o = f(t[o], t, a)).type) return (a = (u = o.arg).value) && "object" == e(a) && i.call(a, "__await") ? n.resolve(a.__await).then((function(e) {
                                r("next", e, s, c)
                              }), (function(e) {
                                r("throw", e, s, c)
                              })) : n.resolve(a).then((function(e) {
                                u.value = e, s(u)
                              }), (function(e) {
                                return r("throw", e, s, c)
                              }));
                              c(o.arg)
                            }(o, a, r, s)
                          }))
                        }
                        return r = r ? r.then(s, s) : s()
                      }
                    })
                  }

                  function b(e) {
                    var t = {
                      tryLoc: e[0]
                    };
                    1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t)
                  }

                  function S(e) {
                    var t = e.completion || {};
                    t.type = "normal", delete t.arg, e.completion = t
                  }

                  function w(e) {
                    this.tryEntries = [{
                      tryLoc: "root"
                    }], e.forEach(b, this), this.reset(!0)
                  }

                  function A(e) {
                    if (e) {
                      var t, n = e[a];
                      if (n) return n.call(e);
                      if ("function" == typeof e.next) return e;
                      if (!isNaN(e.length)) return t = -1, (n = function n() {
                        for (; ++t < e.length;)
                          if (i.call(e, t)) return n.value = e[t], n.done = !1, n;
                        return n.value = void 0, n.done = !0, n
                      }).next = n
                    }
                    return {
                      next: j
                    }
                  }

                  function j() {
                    return {
                      value: void 0,
                      done: !0
                    }
                  }
                  return o(_, "constructor", {
                    value: h.prototype = v,
                    configurable: !0
                  }), o(v, "constructor", {
                    value: h,
                    configurable: !0
                  }), h.displayName = u(v, c, "GeneratorFunction"), t.isGeneratorFunction = function(e) {
                    return !!(e = "function" == typeof e && e.constructor) && (e === h || "GeneratorFunction" === (e.displayName || e.name))
                  }, t.mark = function(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, v) : (e.__proto__ = v, u(e, c, "GeneratorFunction")), e.prototype = Object.create(_), e
                  }, t.awrap = function(e) {
                    return {
                      __await: e
                    }
                  }, m(k.prototype), u(k.prototype, s, (function() {
                    return this
                  })), t.AsyncIterator = k, t.async = function(e, n, r, i, o) {
                    void 0 === o && (o = Promise);
                    var a = new k(l(e, n, r, i), o);
                    return t.isGeneratorFunction(n) ? a : a.next().then((function(e) {
                      return e.done ? e.value : a.next()
                    }))
                  }, m(_), u(_, c, "Generator"), u(_, a, (function() {
                    return this
                  })), u(_, "toString", (function() {
                    return "[object Generator]"
                  })), t.keys = function(e) {
                    var t, n = Object(e),
                      r = [];
                    for (t in n) r.push(t);
                    return r.reverse(),
                      function e() {
                        for (; r.length;) {
                          var t = r.pop();
                          if (t in n) return e.value = t, e.done = !1, e
                        }
                        return e.done = !0, e
                      }
                  }, t.values = A, w.prototype = {
                    constructor: w,
                    reset: function(e) {
                      if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = !1, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(S), !e)
                        for (var t in this) "t" === t.charAt(0) && i.call(this, t) && !isNaN(+t.slice(1)) && (this[t] = void 0)
                    },
                    stop: function() {
                      this.done = !0;
                      var e = this.tryEntries[0].completion;
                      if ("throw" === e.type) throw e.arg;
                      return this.rval
                    },
                    dispatchException: function(e) {
                      if (this.done) throw e;
                      var t = this;

                      function n(n, r) {
                        return a.type = "throw", a.arg = e, t.next = n, r && (t.method = "next", t.arg = void 0), !!r
                      }
                      for (var r = this.tryEntries.length - 1; 0 <= r; --r) {
                        var o = this.tryEntries[r],
                          a = o.completion;
                        if ("root" === o.tryLoc) return n("end");
                        if (o.tryLoc <= this.prev) {
                          var s = i.call(o, "catchLoc"),
                            c = i.call(o, "finallyLoc");
                          if (s && c) {
                            if (this.prev < o.catchLoc) return n(o.catchLoc, !0);
                            if (this.prev < o.finallyLoc) return n(o.finallyLoc)
                          } else if (s) {
                            if (this.prev < o.catchLoc) return n(o.catchLoc, !0)
                          } else {
                            if (!c) throw new Error("try statement without catch or finally");
                            if (this.prev < o.finallyLoc) return n(o.finallyLoc)
                          }
                        }
                      }
                    },
                    abrupt: function(e, t) {
                      for (var n = this.tryEntries.length - 1; 0 <= n; --n) {
                        var r = this.tryEntries[n];
                        if (r.tryLoc <= this.prev && i.call(r, "finallyLoc") && this.prev < r.finallyLoc) {
                          var o = r;
                          break
                        }
                      }
                      var a = (o = o && ("break" === e || "continue" === e) && o.tryLoc <= t && t <= o.finallyLoc ? null : o) ? o.completion : {};
                      return a.type = e, a.arg = t, o ? (this.method = "next", this.next = o.finallyLoc, d) : this.complete(a)
                    },
                    complete: function(e, t) {
                      if ("throw" === e.type) throw e.arg;
                      return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg, this.method = "return", this.next = "end") : "normal" === e.type && t && (this.next = t), d
                    },
                    finish: function(e) {
                      for (var t = this.tryEntries.length - 1; 0 <= t; --t) {
                        var n = this.tryEntries[t];
                        if (n.finallyLoc === e) return this.complete(n.completion, n.afterLoc), S(n), d
                      }
                    },
                    catch: function(e) {
                      for (var t = this.tryEntries.length - 1; 0 <= t; --t) {
                        var n, r, i = this.tryEntries[t];
                        if (i.tryLoc === e) return "throw" === (n = i.completion).type && (r = n.arg, S(i)), r
                      }
                      throw new Error("illegal catch attempt")
                    },
                    delegateYield: function(e, t, n) {
                      return this.delegate = {
                        iterator: A(e),
                        resultName: t,
                        nextLoc: n
                      }, "next" === this.method && (this.arg = void 0), d
                    }
                  }, t
                }

                function i(t) {
                  return (i = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
                    return e(t)
                  } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
                  })(t)
                }

                function o(e, t, n, r, i, o, a) {
                  try {
                    var s = e[o](a),
                      c = s.value
                  } catch (e) {
                    return void n(e)
                  }
                  s.done ? t(c) : Promise.resolve(c).then(r, i)
                }

                function a(e) {
                  return function() {
                    var t = this,
                      n = arguments;
                    return new Promise((function(r, i) {
                      var a = e.apply(t, n);

                      function s(e) {
                        o(a, r, i, s, c, "next", e)
                      }

                      function c(e) {
                        o(a, r, i, s, c, "throw", e)
                      }
                      s(void 0)
                    }))
                  }
                }

                function s(e, t) {
                  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                }

                function c(e, t) {
                  for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, v(r.key), r)
                  }
                }

                function u(e, t, n) {
                  return t && c(e.prototype, t), n && c(e, n), Object.defineProperty(e, "prototype", {
                    writable: !1
                  }), e
                }

                function l(e, t, n) {
                  return (t = v(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                  }) : e[t] = n, e
                }

                function f(e, t) {
                  return function(e) {
                    if (Array.isArray(e)) return e
                  }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                      var r, i, o, a, s = [],
                        c = !0,
                        u = !1;
                      try {
                        if (o = (n = n.call(e)).next, 0 === t) {
                          if (Object(n) !== n) return;
                          c = !1
                        } else
                          for (; !(c = (r = o.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
                      } catch (e) {
                        u = !0, i = e
                      } finally {
                        try {
                          if (!c && null != n.return && (a = n.return(), Object(a) !== a)) return
                        } finally {
                          if (u) throw i
                        }
                      }
                      return s
                    }
                  }(e, t) || d(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                  }()
                }

                function d(e, t) {
                  var n;
                  if (e) return "string" == typeof e ? p(e, t) : "Map" === (n = "Object" === (n = Object.prototype.toString.call(e).slice(8, -1)) && e.constructor ? e.constructor.name : n) || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                }

                function p(e, t) {
                  (null == t || t > e.length) && (t = e.length);
                  for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
                  return r
                }

                function h(e, t) {
                  var n, r, i, o, a = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                  if (a) return r = !(n = !0), {
                    s: function() {
                      a = a.call(e)
                    },
                    n: function() {
                      var e = a.next();
                      return n = e.done, e
                    },
                    e: function(e) {
                      r = !0, i = e
                    },
                    f: function() {
                      try {
                        n || null == a.return || a.return()
                      } finally {
                        if (r) throw i
                      }
                    }
                  };
                  if (Array.isArray(e) || (a = d(e)) || t && e && "number" == typeof e.length) return a && (e = a), o = 0, {
                    s: t = function() {},
                    n: function() {
                      return o >= e.length ? {
                        done: !0
                      } : {
                        done: !1,
                        value: e[o++]
                      }
                    },
                    e: function(e) {
                      throw e
                    },
                    f: t
                  };
                  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }

                function v(t) {
                  return "symbol" == e(t = function(t, n) {
                    if ("object" != e(t) || null === t) return t;
                    var r = t[Symbol.toPrimitive];
                    if (void 0 === r) return String(t);
                    if ("object" != e(r = r.call(t, "string"))) return r;
                    throw new TypeError("@@toPrimitive must return a primitive value.")
                  }(t)) ? t : String(t)
                }
                var g = "5.0.3",
                  y = "MG",
                  _ = "https://api.gravity-engine.com/event_center/api/v1",
                  m = function() {
                    function e() {
                      s(this, e), this.config = {
                        persistenceName: "GravityEngine",
                        persistenceNameOld: "GravityEngine_web"
                      }
                    }
                    return u(e, [{
                      key: "getConfig",
                      value: function() {
                        return this.config
                      }
                    }, {
                      key: "getStorage",
                      value: function(e, t, n) {
                        if (e = localStorage.getItem(e), !t) return x.isJSONString(e) ? JSON.parse(e) : {};
                        x.isJSONString(e) ? n(JSON.parse(e)) : n({})
                      }
                    }, {
                      key: "setStorage",
                      value: function(e, t) {
                        localStorage.setItem(e, t)
                      }
                    }, {
                      key: "removeStorage",
                      value: function(e) {
                        localStorage.removeItem(e)
                      }
                    }, {
                      key: "_setSystemProxy",
                      value: function(e) {
                        this._sysCallback = e
                      }
                    }, {
                      key: "getSystemInfo",
                      value: function(e) {
                        var t = {
                          mp_platform: "web",
                          system: t = this._getOs(),
                          platform: t,
                          screenWidth: window.screen.width,
                          screenHeight: window.screen.height,
                          systemLanguage: navigator.language
                        };
                        this._sysCallback && (t = x.extend(t, this._sysCallback(e))), e.success(t), e.complete()
                      }
                    }, {
                      key: "_getOs",
                      value: function() {
                        var e = navigator.userAgent;
                        return /Windows/i.test(e) ? /Phone/.test(e) || /WPDesktop/.test(e) ? "Windows Phone" : "Windows" : /(iPhone|iPad|iPod)/.test(e) ? "iOS" : /Android/.test(e) ? "Android" : /(BlackBerry|PlayBook|BB10)/i.test(e) ? "BlackBerry" : /Mac/i.test(e) ? "MacOS" : /Linux/.test(e) ? "Linux" : /CrOS/.test(e) ? "ChromeOS" : ""
                      }
                    }, {
                      key: "getNetworkType",
                      value: function(e) {
                        e.complete()
                      }
                    }, {
                      key: "onNetworkStatusChange",
                      value: function() {}
                    }, {
                      key: "request",
                      value: function(e) {
                        var t = {},
                          n = new XMLHttpRequest;
                        if (n.open(e.method, e.url), e.header)
                          for (var r in e.header) n.setRequestHeader(r, e.header[r]);
                        return n.onreadystatechange = function() {
                          4 === n.readyState && 200 === n.status ? (t.statusCode = 200, x.isJSONString(n.responseText) && (t.data = JSON.parse(n.responseText)), e.success(t)) : 200 !== n.status && (t.errMsg = "network error", e.fail(t))
                        }, n.ontimeout = function() {
                          t.errMsg = "timeout", e.fail(t)
                        }, n.send(e.data), n
                      }
                    }, {
                      key: "initAutoTrackInstance",
                      value: function(e, t) {
                        this.instance = e, this.autoTrack = t.autoTrack;
                        var n = this;
                        "onpagehide" in window ? window.onpagehide = function() {
                          n.onPageHide(!0)
                        } : window.onbeforeunload = function() {
                          n.onPageHide(!0)
                        }, n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"), "onvisibilitychange" in document && (document.onvisibilitychange = function() {
                          document.hidden ? n.onPageHide(!1) : (n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"))
                        })
                      }
                    }, {
                      key: "setGlobal",
                      value: function(e, t) {
                        window[t] = e
                      }
                    }, {
                      key: "getAppOptions",
                      value: function() {}
                    }, {
                      key: "showToast",
                      value: function() {}
                    }, {
                      key: "onPageShow",
                      value: function() {
                        var e;
                        this.autoTrack.appShow && (x.extend(e = {}, this.autoTrack.properties), x.isFunction(this.autoTrack.callback) && x.extend(e, this.autoTrack.callback("appShow")), this.instance._internalTrack("$WebPageView", e))
                      }
                    }, {
                      key: "onPageHide",
                      value: function(e) {
                        var t;
                        this.autoTrack.appHide && (x.extend(t = {}, this.autoTrack.properties), x.isFunction(this.autoTrack.callback) && x.extend(t, this.autoTrack.callback("appHide")), this.instance._internalTrack("$WebPageHide", t, new Date, null, e))
                      }
                    }], [{
                      key: "createInstance",
                      value: function() {
                        return new e
                      }
                    }]), e
                  }(),
                  k = function() {
                    function e(t, n) {
                      s(this, e), this.taInstance = t, this.config = n || {}, this.referrer = "Directly open", this.config.isPlugin ? (t.App = function() {
                        App.apply(this, arguments)
                      }, inension(t.Page)) : (n = App, App = this._initAppExtention(n), t = Page, Page = this._initPageExtension(t))
                    }
                    return u(e, [{
                      key: "_initPageExtension",
                      value: function(e) {
                        var t = this;
                        return function(n) {
                          var r = n.onLoad,
                            i = n.onShow,
                            o = (n.onShareAppMessage, {});
                          return n.onLoad = function(e) {
                            o = e || {}, "function" == typeof r && r.call(this, e)
                          }, n.onShow = function(e) {
                            t.onPageShow(o), "function" == typeof i && i.call(this, e)
                          }, e(n)
                        }
                      }
                    }, {
                      key: "_initAppExtention",
                      value: function(e) {
                        var t = this;
                        return function(n) {
                          var r = n.onLaunch,
                            i = n.onShow,
                            o = n.onHide;
                          return n.onLaunch = function(e) {
                            t.onAppLaunch(e, this), "function" == typeof r && r.call(this, e)
                          }, n.onShow = function(e) {
                            t.onAppShow(e), "function" == typeof i && i.call(this, e)
                          }, n.onHide = function() {
                            t.onAppHide(), "function" == typeof o && o.call(this)
                          }, e(n)
                        }
                      }
                    }, {
                      key: "onAppLaunch",
                      value: function(e, t) {
                        this._setAutoTrackProperties(e), x.isUndefined(t) || (t[this.taInstance.name] = this.taInstance), this.config.appLaunch && (t = {}, e && e.path && (t.$url_query = x.setQuery(e.query), t.$scene = String(e.scene || e.from)), this.taInstance._internalTrack("$MPLaunch", t))
                      }
                    }, {
                      key: "onAppShow",
                      value: function(e) {
                        var t;
                        this.config.appHide && this.taInstance.timeEvent("$MPHide"), this._setAutoTrackProperties(e), this.config.appShow && (t = {}, e && e.path && (t.$url_path = this._getPath(e.path), t.$url_query = x.setQuery(e.query), t.$scene = String(e.scene || e.from)), x.extend(t, this.config.properties), x.isFunction(this.config.callback) && x.extend(t, this.config.callback("appShow")), this.taInstance._internalTrack("$MPShow", t))
                      }
                    }, {
                      key: "onAppHide",
                      value: function() {
                        var e;
                        this.config.appHide && (x.extend(e = {}, this.config.properties), x.isFunction(this.config.callback) && x.extend(e, this.config.callback("appHide")), this.taInstance._internalTrack("$MPHide", e))
                      }
                    }, {
                      key: "_getCurrentPath",
                      value: function() {
                        var e = "Not to get";
                        try {
                          var t = getCurrentPages();
                          e = t[t.length - 1].route
                        } catch (e) {
                          B.info(e)
                        }
                        return e
                      }
                    }, {
                      key: "_setAutoTrackProperties",
                      value: function(e) {
                        this.taInstance._setAutoTrackProperties({})
                      }
                    }, {
                      key: "_getPath",
                      value: function(e) {
                        return "string" == typeof e ? e.replace(/^\//, "") : "Abnormal values"
                      }
                    }, {
                      key: "onPageShare",
                      value: function(e) {
                        if (this.config.pageShare) {
                          var t = 1;
                          try {
                            t = getCurrentPages().length
                          } catch (e) {
                            t = 1
                          }
                          this.taInstance._internalTrack("$MPShare", {
                            $share_method: "转发消息卡片",
                            $share_depth: t,
                            $url_path: this._getCurrentPath()
                          })
                        }
                        return x.isObject(e) ? e : {}
                      }
                    }, {
                      key: "onPageShow",
                      value: function(e) {
                        var t;
                        this.config.pageShow && (t = this._getCurrentPath(), x.setQuery(e), this.referrer = t)
                      }
                    }]), e
                  }(),
                  b = function() {
                    function e(t, n, r) {
                      var i = this;
                      s(this, e), this.taInstance = t, this.config = n || {}, t = {};
                      try {
                        t = r.getLaunchOptionsSync()
                      } catch (n) {
                        t = {}
                      }
                      this._onShow(t), this.startTracked = !0, r.onShow((function(e) {
                        i._onShow(e)
                      })), r.onHide((function() {
                        var e;
                        i.startTracked = !1, i.config.appHide && (x.extend(e = {}, i.config.properties), x.isFunction(i.config.callback) && x.extend(e, i.config.callback("appHide")), i.taInstance._internalTrack("$MPHide", e))
                      }))
                    }
                    return u(e, [{
                      key: "_onShow",
                      value: function(e) {
                        var t;
                        x.isObject(e) || (e = {}), this.startTracked || (this.config.appHide && this.taInstance.timeEvent("$MPHide"), this.config.appShow && (x.extend(t = {}, this.config.properties), x.isFunction(this.config.callback) && x.extend(t, this.config.callback("appShow")), this.taInstance._internalTrack("$MPShow", n(n({}, t), {}, {
                          $scene: String((null == (t = e) ? void 0 : t.scene) || (null == (t = e) ? void 0 : t.from)),
                          $url_query: x.setQuery((null == (e = O.getAppOptions()) ? void 0 : e.query) || {})
                        }))))
                      }
                    }]), e
                  }(),
                  S = function() {
                    function e(t, n, r) {
                      s(this, e), this.api = t, this.config = n, this._config = r
                    }
                    return u(e, [{
                      key: "getConfig",
                      value: function() {
                        return this.config
                      }
                    }, {
                      key: "getStorage",
                      value: function(e, t, n) {
                        if (t) this.api.getStorage({
                          key: e,
                          success: function(e) {
                            e = x.isJSONString(e.data) ? JSON.parse(e.data) : {}, n(e)
                          },
                          fail: function() {
                            n({})
                          }
                        });
                        else try {
                          var r, i;
                          return ["dd_mp", "ali_mp", "ali_mg"].includes(this._config.platform) ? (r = this.api.getStorageSync({
                            key: e
                          }), x.isJSONString(r.data) ? JSON.parse(r.data) : {}) : (i = this.api.getStorageSync(e), x.isJSONString(i) ? JSON.parse(i) : x.isObject(i) ? i : {})
                        } catch (e) {
                          return {}
                        }
                      }
                    }, {
                      key: "setStorage",
                      value: function(e, t) {
                        try {
                          ["ali_mp", "tb_mp", "dd_mp", "ali_mg"].includes(this._config.platform) ? this.api.setStorageSync({
                            key: e,
                            data: t
                          }) : this.api.setStorageSync(e, t)
                        } catch (e) {}
                      }
                    }, {
                      key: "removeStorage",
                      value: function(e) {
                        try {
                          x.isFunction(this.api.removeStorage) ? this.api.removeStorage({
                            key: e
                          }) : x.isFunction(this.api.deleteStorage) && this.api.deleteStorage({
                            key: e
                          })
                        } catch (e) {}
                      }
                    }, {
                      key: "_getPlatform",
                      value: function() {
                        return ""
                      }
                    }, {
                      key: "getSystemInfo",
                      value: function(e) {
                        var t = this._config.mpPlatform;
                        this.api.getSystemInfo({
                          success: function(n) {
                            x.isFunction(t) ? n.mp_platform = t(n) : n.mp_platform = t, e.success(n), "wechat" === t && e.complete()
                          },
                          complete: function() {
                            e.complete()
                          }
                        })
                      }
                    }, {
                      key: "getNetworkType",
                      value: function(e) {
                        x.isFunction(this.api.getNetworkType) ? this.api.getNetworkType({
                          success: function(t) {
                            e.success(t)
                          },
                          complete: function() {
                            e.complete()
                          }
                        }) : (e.success({}), e.complete())
                      }
                    }, {
                      key: "onNetworkStatusChange",
                      value: function(e) {
                        x.isFunction(this.api.onNetworkStatusChange) ? this.api.onNetworkStatusChange(e) : e({})
                      }
                    }, {
                      key: "request",
                      value: function(e) {
                        var t;
                        if ("ali_mp" === this._config.platform || "dd_mp" === this._config.platform) return (t = x.extend({}, e)).headers = e.header, t.success = function(t) {
                          t.statusCode = t.status, e.success(t)
                        }, t.fail = function(t) {
                          t.errMsg = t.errorMessage, e.fail(t)
                        }, "dd_mp" === this._config.platform ? this.api.httpRequest(t) : this.api.request(t);
                        try {
                          if ("taobao_mg" !== this._config.platform) return this.api.request(e);
                          var n = e,
                            r = {},
                            i = new XMLHttpRequest;
                          if (i.open(n.method, n.url), n.header)
                            for (var o in n.header) i.setRequestHeader(o, n.header[o]);
                          return i.onreadystatechange = function() {
                            4 === i.readyState && 200 === i.status ? (r.statusCode = 200, x.isJSONString(i.responseText) && (r.data = JSON.parse(i.responseText)), n.success(r)) : 200 !== i.status && (r.errMsg = "network error", n.fail(r))
                          }, i.ontimeout = function() {
                            r.errMsg = "timeout", n.fail(r)
                          }, i.send(JSON.parse(n.data)), i
                        } catch (t) {}
                      }
                    }, {
                      key: "initAutoTrackInstance",
                      value: function(e, t) {
                        return x.isObject(t.autoTrack) && (t.autoTrack.isPlugin = t.is_plugin), new(this._config.mp ? k : b)(e, t.autoTrack, this.api)
                      }
                    }, {
                      key: "setGlobal",
                      value: function(e, t) {
                        if (this._config.mp) B.warn("GravityAnalytics: we do not set global name for GE instance when you do not enable auto track.");
                        else if ("ali_mg" !== this._config.platform) try {
                          GameGlobal[t] = e
                        } catch (e) {}
                      }
                    }, {
                      key: "getAppOptions",
                      value: function(e) {
                        var t = {};
                        try {
                          t = this.api.getLaunchOptionsSync()
                        } catch (e) {
                          t = {}
                        }
                        if (x.isFunction(e)) try {
                          this._config.mp ? this.api.onAppShow(e) : this.api.onShow(e)
                        } catch (e) {
                          B.warn("Cannot register onShow callback.")
                        }
                        return t
                      }
                    }, {
                      key: "showToast",
                      value: function(e) {
                        var t;
                        x.isFunction(this.api.showToast) && (t = {
                          title: e
                        }, "dd_mp" !== this._config.platform && "ali_mp" !== this._config.platform || (t.content = e), this.api.showToast(t))
                      }
                    }], [{
                      key: "createInstance",
                      value: function() {
                        return this._createInstance("R_CURRENT_PLATFORM")
                      }
                    }, {
                      key: "_createInstance",
                      value: function(t) {
                        switch (t) {
                          case "wechat_mp":
                            return new e(wx, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_wechat"
                            }, {
                              mpPlatform: "wechat",
                              mp: !0,
                              platform: t
                            });
                          case "wechat_mg":
                            return new e(wx, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_wechat_game"
                            }, {
                              mpPlatform: "wechat",
                              platform: t
                            });
                          case "qq_mp":
                            return new e(qq, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_qq"
                            }, {
                              mpPlatform: "qq",
                              mp: !0,
                              platform: t
                            });
                          case "qq_mg":
                            return new e(qq, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_qq_game"
                            }, {
                              mpPlatform: "qq",
                              platform: t
                            });
                          case "baidu_mp":
                            return new e(swan, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_swan"
                            }, {
                              mpPlatform: function(e) {
                                return e.host
                              },
                              mp: !0,
                              platform: t
                            });
                          case "baidu_mg":
                            return new e(swan, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_swan_game"
                            }, {
                              mpPlatform: function(e) {
                                return e.host
                              },
                              platform: t
                            });
                          case "taobao_mg":
                            return new e(my, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_taobao_game"
                            }, {
                              mpPlatform: "taobao",
                              platform: t
                            });
                          case "tt_mg":
                            return new e(tt, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_tt_game"
                            }, {
                              mpPlatform: function(e) {
                                return e.appName
                              },
                              platform: t
                            });
                          case "tt_mp":
                            return new e(tt, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_tt"
                            }, {
                              mpPlatform: function(e) {
                                return e.appName
                              },
                              mp: !0,
                              platform: t
                            });
                          case "ali_mp":
                            return new e(my, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_ali"
                            }, {
                              mpPlatform: function(e) {
                                return e.app
                              },
                              mp: !0,
                              platform: t
                            });
                          case "ali_mg":
                            return new e(my, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_ali_game"
                            }, {
                              mpPlatform: function(e) {
                                return e.app
                              },
                              platform: t
                            });
                          case "dd_mp":
                            return new e(dd, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_dd"
                            }, {
                              mpPlatform: "dingding",
                              mp: !0,
                              platform: t
                            });
                          case "bl_mg":
                            return new e(bl, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_bl_game"
                            }, {
                              mpPlatform: "bilibili",
                              platform: t
                            });
                          case "kuaishou_mp":
                            return new e(ks, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_kuaishou_program"
                            }, {
                              mpPlatform: "kuaishou",
                              mp: !0,
                              platform: t
                            });
                          case "kuaishou_mg":
                            return new e(ks, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_kuaishou_game"
                            }, {
                              mpPlatform: "kuaishou_game",
                              platform: t
                            });
                          case "qh360_mg":
                            return new e(qh, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_qh360"
                            }, {
                              mpPlatform: "qh360",
                              platform: t
                            });
                          case "tb_mp":
                            return new e(my, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_tb"
                            }, {
                              mpPlatform: "tb",
                              mp: !0,
                              platform: t
                            });
                          case "jd_mp":
                            return new e(jd, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_jd"
                            }, {
                              mpPlatform: "jd",
                              mp: !0,
                              platform: t
                            });
                          case "qh360_mp":
                            return new e(qh, {
                              persistenceName: "GravityEngine",
                              persistenceNameOld: "GravityEngine_qh360"
                            }, {
                              mpPlatform: "qh360",
                              mp: !0,
                              platform: t
                            });
                          case "WEB":
                            return new m.createInstance
                        }
                      }
                    }]), e
                  }(),
                  w = u((function e(t, n) {
                    var r = this;
                    s(this, e), this.taInstance = t, this.config = n || {}, this.config.appShow && this.taInstance._internalTrack("$MPShow"), this.config.appHide && this.taInstance.timeEvent("$MPHide"), qg.onShow((function() {
                      var e;
                      r.config.appHide && r.taInstance.timeEvent("$MPHide"), r.config.appShow && (x.extend(e = {}, r.config.properties), x.isFunction(r.config.callback) && x.extend(e, r.config.callback("appShow")), r.taInstance._internalTrack("$MPShow"))
                    })), qg.onHide((function() {
                      var e;
                      r.config.appHide && (x.extend(e = {}, r.config.properties), x.isFunction(r.config.callback) && x.extend(e, r.config.callback("appHide")), r.taInstance._internalTrack("$MPHide"))
                    }))
                  })),
                  A = function() {
                    function e() {
                      s(this, e), this.config = {
                        persistenceName: "gravityengine",
                        persistenceNameOld: "gravityengine_qg_vivo_game",
                        asyncPersistence: !0
                      }
                    }
                    return u(e, [{
                      key: "getConfig",
                      value: function() {
                        return this.config || {}
                      }
                    }, {
                      key: "getStorage",
                      value: function(e, t, n) {
                        if (!t) return t = qg.getStorageSync({
                          key: e
                        }), x.isJSONString(t) ? JSON.parse(t) : {};
                        qg.getStorage({
                          key: e,
                          success: function(e) {
                            e = x.isJSONString(e) ? JSON.parse(e) : {}, n(e)
                          },
                          fail: function() {
                            n({})
                          }
                        })
                      }
                    }, {
                      key: "setStorage",
                      value: function(e, t) {
                        qg.setStorage({
                          key: e,
                          value: t
                        })
                      }
                    }, {
                      key: "removeStorage",
                      value: function(e) {
                        qg.deleteStorage({
                          key: e
                        })
                      }
                    }, {
                      key: "getSystemInfo",
                      value: function(e) {
                        qg.getSystemInfo({
                          success: function(t) {
                            var n = t,
                              r = [t.osType, t.osVersionName].join(" ");
                            n.brand = t.manufacturer, n.system = r, n.mp_platform = "vivo_qg", e.success(n)
                          },
                          complete: function() {
                            e.complete()
                          }
                        })
                      }
                    }, {
                      key: "getQuickDevice",
                      value: function(e) {
                        var t = {
                          os_name: "android",
                          android_id: "",
                          imei: "",
                          oaid: "",
                          mac: "",
                          android_version: "",
                          api_version: 0,
                          rom: {
                            gravityengine_qg_huawei_game: "EMUI",
                            gravityengine_qg: "MIUI",
                            gravityengine_qg_oppo_game: "ColorOS",
                            gravityengine_qg_vivo_game: "FuntouchOS",
                            gravityengine_qg_mz_game: "Flyme"
                          } [e.platform],
                          rom_version: "",
                          phone_brand: "",
                          phone_model: ""
                        };
                        qg.getSystemInfo({
                          success: function(n) {
                            var r;
                            t.android_version = n.system, t.api_version = n.platformVersionCode, t.rom_version = n.COREVersion, t.phone_brand = n.brand, t.phone_model = n.model, qg.getOAID && (n = null != (r = null == (r = (n = qg).getOAID) ? void 0 : r.call(n).oaid) ? r : "", t.android_id = n, t.imei = n, t.oaid = n), e.success(t)
                          }
                        })
                      }
                    }, {
                      key: "getNetworkType",
                      value: function(e) {
                        qg.getNetworkType({
                          success: function(t) {
                            var n = t;
                            n.networkType = t.type, e.success(n)
                          },
                          complete: function() {
                            e.complete()
                          }
                        })
                      }
                    }, {
                      key: "onNetworkStatusChange",
                      value: function(e) {
                        qg.subscribeNetworkStatus({
                          callback: function(t) {
                            var n = t;
                            n.networkType = t.type, e(n)
                          }
                        })
                      }
                    }, {
                      key: "request",
                      value: function(e) {
                        return qg.request({
                          url: e.url,
                          data: e.data,
                          method: e.method,
                          header: e.header,
                          success: function(t) {
                            e.success(t)
                          },
                          fail: function(t) {
                            e.fail(t)
                          }
                        })
                      }
                    }, {
                      key: "initAutoTrackInstance",
                      value: function(e, t) {
                        return new w(e, t.autoTrack)
                      }
                    }, {
                      key: "setGlobal",
                      value: function(e, t) {
                        globalThis[t] = e
                      }
                    }, {
                      key: "getAppOptions",
                      value: function() {
                        try {
                          if (!qg.getLaunchOptionsSync) return {};
                          var e = qg.getLaunchOptionsSync(),
                            t = e.referrerInfo.extraData,
                            n = e.query.internal,
                            r = n && n.channel ? n.channel : "";
                          if (t) return {
                            query: t,
                            scene: ""
                          };
                          if ("deeplink" !== r) return {};
                          var i, o = n.custom_params,
                            a = JSON.parse(o).cus_origin_uri,
                            s = new URLSearchParams(a.split("?")[1]),
                            c = {},
                            u = h(s);
                          try {
                            for (u.s(); !(i = u.n()).done;) {
                              var l = f(i.value, 2),
                                d = l[0],
                                p = l[1];
                              c[d] = p
                            }
                          } catch (e) {
                            u.e(e)
                          } finally {
                            u.f()
                          }
                          return {
                            query: c,
                            scene: ""
                          }
                        } catch (e) {
                          return {}
                        }
                      }
                    }, {
                      key: "showToast",
                      value: function(e) {
                        qg.showToast({
                          message: e,
                          duration: 0
                        })
                      }
                    }], [{
                      key: "createInstance",
                      value: function() {
                        return new e
                      }
                    }]), e
                  }(),
                  j = u((function e(t, n, r) {
                    var i = this;
                    s(this, e), this.taInstance = t, this.config = n || {}, this.config.appShow && (x.extend(t = {}, this.config.properties), x.isFunction(this.config.callback) && x.extend(t, this.config.callback("appShow")), this.taInstance._internalTrack("$MPShow", t)), this.config.appHide && this.taInstance.timeEvent("$MPHide"), r.onShow((function() {
                      var e;
                      i.config.appHide && i.taInstance.timeEvent("$MPHide"), i.config.appShow && (x.extend(e = {}, i.config.properties), x.isFunction(i.config.callback) && x.extend(e, i.config.callback("appShow")), i.taInstance._internalTrack("$MPShow", e))
                    })), r.onHide((function() {
                      var e;
                      i.config.appHide && (x.extend(e = {}, i.config.properties), x.isFunction(i.config.callback) && x.extend(e, i.config.callback("appHide")), i.taInstance._internalTrack("$MPHide", e))
                    }))
                  })),
                  I = function() {
                    function e(t, n, r) {
                      s(this, e), this.api = t, this.config = n, this._config = r
                    }
                    return u(e, [{
                      key: "getConfig",
                      value: function() {
                        return this.config || {}
                      }
                    }, {
                      key: "getStorage",
                      value: function(e, t, n) {
                        if (e = localStorage.getItem(e), !t) return x.isJSONString(e) ? JSON.parse(e) : {};
                        x.isJSONString(e) ? n(JSON.parse(e)) : n({})
                      }
                    }, {
                      key: "setStorage",
                      value: function(e, t) {
                        localStorage.setItem(e, t)
                      }
                    }, {
                      key: "removeStorage",
                      value: function(e) {
                        localStorage.removeItem(e)
                      }
                    }, {
                      key: "getSystemInfo",
                      value: function(e) {
                        var t = this._config.mpPlatform;
                        this.api.getSystemInfo({
                          success: function(n) {
                            n.mp_platform = t, e.success(n)
                          },
                          complete: function() {
                            e.complete()
                          }
                        })
                      }
                    }, {
                      key: "getQuickDevice",
                      value: function(e) {
                        var t = {
                            os_name: "android",
                            android_id: "",
                            imei: "",
                            oaid: "",
                            mac: "",
                            android_version: "",
                            api_version: 0,
                            rom: {
                              gravityengine_qg_huawei_game: "EMUI",
                              gravityengine_qg: "MIUI",
                              gravityengine_qg_oppo_game: "ColorOS",
                              gravityengine_qg_vivo_game: "FuntouchOS",
                              gravityengine_qg_mz_game: "Flyme"
                            } [e.platform],
                            rom_version: "",
                            phone_brand: "",
                            phone_model: ""
                          },
                          n = this;
                        this.api.getSystemInfo({
                          success: function(r) {
                            function i() {
                              e.success(t)
                            }
                            t.android_version = r.system, t.api_version = r.platformVersionCode, t.rom_version = r.COREVersion, t.phone_brand = r.brand, t.phone_model = r.model, n.api.getDeviceId ? n.api.getDeviceId({
                              success: function(e) {
                                t.android_id = e.deviceId, t.imei = e.deviceId, t.oaid = e.deviceId, i()
                              }
                            }) : n.api.getOAID ? n.api.getOAID({
                              success: function(e) {
                                t.android_id = e.oaid, t.imei = e.oaid, t.oaid = e.oaid, i()
                              }
                            }) : i()
                          }
                        })
                      }
                    }, {
                      key: "getNetworkType",
                      value: function(e) {
                        this.api.getNetworkType({
                          success: function(t) {
                            e.success(t)
                          },
                          complete: function() {
                            e.complete()
                          }
                        })
                      }
                    }, {
                      key: "onNetworkStatusChange",
                      value: function(e) {
                        this.api.onNetworkStatusChange({
                          callback: function(t) {
                            e(t)
                          }
                        })
                      }
                    }, {
                      key: "request",
                      value: function(e) {
                        var t = {},
                          n = new XMLHttpRequest;
                        if (n.open(e.method, e.url), e.header)
                          for (var r in e.header) n.setRequestHeader(r, e.header[r]);
                        return n.onreadystatechange = function() {
                          4 === n.readyState && 200 === n.status ? (t.statusCode = 200, x.isJSONString(n.responseText) && (t.data = JSON.parse(n.responseText)), e.success(t)) : 200 !== n.status && (t.errMsg = "network error", e.fail(t))
                        }, n.ontimeout = function() {
                          t.errMsg = "timeout", e.fail(t)
                        }, n.send(e.data), n
                      }
                    }, {
                      key: "initAutoTrackInstance",
                      value: function(e, t) {
                        return new j(e, t.autoTrack, this.api)
                      }
                    }, {
                      key: "setGlobal",
                      value: function(e, t) {
                        globalThis[t] = e
                      }
                    }, {
                      key: "getAppOptions",
                      value: function() {
                        var e = this._config.mpPlatform;
                        if ("oppo_qg" === e) return this.api.getEnterOptionsSync();
                        var t = this.api.getLaunchOptionsSync();
                        if ("huawei_qg" !== e) return t;
                        if (x.isObject(t)) return t;
                        if (x.isString(t)) try {
                          return JSON.parse(t)
                        } catch (e) {}
                        return {}
                      }
                    }, {
                      key: "showToast",
                      value: function(e) {
                        this.api.showToast({
                          title: e,
                          icon: "none",
                          duration: 2e3
                        })
                      }
                    }], [{
                      key: "createInstance",
                      value: function() {
                        return this._createInstance("R_CURRENT_PLATFORM")
                      }
                    }, {
                      key: "_createInstance",
                      value: function(t) {
                        switch (t) {
                          case "oppo":
                            return new e(qg, {
                              persistenceName: "gravityengine",
                              persistenceNameOld: "gravityengine_qg_oppo_game"
                            }, {
                              mpPlatform: "oppo_qg"
                            });
                          case "honor":
                            return new e(qg, {
                              persistenceName: "gravityengine",
                              persistenceNameOld: "gravityengine_qg_honor_game"
                            }, {
                              mpPlatform: "honor_qg"
                            });
                          case "huawei":
                            return new e(hbs, {
                              persistenceName: "gravityengine",
                              persistenceNameOld: "gravityengine_qg_huawei_game"
                            }, {
                              mpPlatform: "huawei_qg"
                            });
                          case "mz":
                            return new e(qg, {
                              persistenceName: "gravityengine",
                              persistenceNameOld: "gravityengine_qg_mz_game"
                            }, {
                              mpPlatform: "mz"
                            });
                          case "xiaomi":
                            return new e(qg, {
                              persistenceName: "gravityengine",
                              persistenceNameOld: "gravityengine_qg_xiaomi_game"
                            }, {
                              mpPlatform: "xiaomi"
                            })
                        }
                      }
                    }]), e
                  }(),
                  E = function() {
                    function e() {
                      s(this, e)
                    }
                    return u(e, null, [{
                      key: "createInstance",
                      value: function() {
                        var e, t = Object.freeze({
                          WECHAT_GAME: 104,
                          QQ_PLAY: 105,
                          BAIDU_GAME: 107,
                          VIVO_GAME: 108,
                          OPPO_GAME: 109,
                          HUAWEI_GAME: 110,
                          XIAOMI_GAME: 111,
                          BYTEDANCE_GAME: 117,
                          QTT_GAME: 116,
                          LINKSURE: 119,
                          ALIPAY_GAME: 113,
                          HONOR_MINIGAME: 123,
                          TAOBAO_MINIGAME: 121,
                          TAOBAO_MINI_GAME: "TAOBAO_MINI_GAME",
                          WECHAT_MINI_GAME: "WECHAT_GAME",
                          HONOR_MINI_GAME: "HONOR_MINI_GAME",
                          BAIDU_MINI_GAME: "BAIDU_MINI_GAME",
                          XIAOMI_QUICK_GAME: "XIAOMI_QUICK_GAME",
                          OPPO_MINI_GAME: "OPPO_MINI_GAME",
                          VIVO_MINI_GAME: "VIVO_MINI_GAME",
                          HUAWEI_QUICK_GAME: "HUAWEI_QUICK_GAME",
                          BYTEDANCE_MINI_GAME: "BYTEDANCE_MINI_GAME",
                          QTT_MINI_GAME: "QTT_MINI_GAME",
                          LINKSURE_MINI_GAME: "LINKSURE_MINI_GAME",
                          ALIPAY_MINI_GAME: "ALIPAY_MINI_GAME"
                        });
                        return cc.sys.platform === t.WECHAT_GAME || cc.sys.platform === t.WECHAT_MINI_GAME ? S._createInstance("wechat_mg") : cc.sys.platform === t.BAIDU_GAME || cc.sys.platform === t.BAIDU_MIN_GAME ? S._createInstance("baidu_mg") : cc.sys.platform === t.TAOBAO_MINI_GAME || cc.sys.platform === t.TAOBAO_MINIGAME ? S._createInstance("taobao_mg") : cc.sys.platform === t.VIVO_GAME || cc.sys.platform === t.VIVO_MINI_GAME ? A.createInstance() : cc.sys.platform === t.QQ_PLAY ? S._createInstance("qq_mg") : cc.sys.platform === t.OPPO_GAME || cc.sys.platform === t.OPPO_MINI_GAME ? I._createInstance("oppo") : cc.sys.platform === t.HUAWEI_GAME || cc.sys.platform === t.HUAWEI_QUICK_GAME ? I._createInstance("huawei") : cc.sys.platform === t.HONOR_MINIGAME || cc.sys.platform === t.HONOR_MINI_GAME ? I._createInstance("honor") : cc.sys.platform === t.XIAOMI_GAME || cc.sys.platform === t.XIAOMI_QUICK_GAME ? I._createInstance("xiaomi") : cc.sys.platform === t.ALIPAY_GAME || cc.sys.platform === t.ALIPAY_MINI_GAME ? S._createInstance("ali_mg") : cc.sys.platform === t.BYTEDANCE_GAME || cc.sys.platform === t.BYTEDANCE_MINI_GAME ? S._createInstance("tt_mg") : ((e = m.createInstance())._sysCallback = function() {
                          return {
                            system: cc.sys.os.replace(" ", "") + " " + cc.sys.osVersion
                          }
                        }, e.getNetworkType = function(e) {
                          var t = {};
                          switch (cc.sys.getNetworkType()) {
                            case cc.sys.NetworkType.LAN:
                              t.networkType = "WIFI";
                              break;
                            case cc.sys.NetworkType.WWAN:
                              t.networkType = "WWAN";
                              break;
                            default:
                              t.networkType = "NONE"
                          }
                          e.success(t), e.complete()
                        }, e.getSystemInfo = function(t) {
                          var n = {
                            mp_platform: cc.sys.platform.toString(),
                            system: e._getOs(),
                            screenWidth: window.screen.width,
                            screenHeight: window.screen.height
                          };
                          e._sysCallback && (n = x.extend(n, e._sysCallback(t))), t.success(n), t.complete()
                        }, e)
                      }
                    }]), e
                  }(),
                  O = function() {
                    function e() {
                      s(this, e)
                    }
                    return u(e, null, [{
                      key: "_getCurrentPlatform",
                      value: function() {
                        return this.currentPlatform || (this.currentPlatform = E.createInstance())
                      }
                    }, {
                      key: "getConfig",
                      value: function() {
                        return this._getCurrentPlatform().getConfig()
                      }
                    }, {
                      key: "getStorage",
                      value: function(e, t, n) {
                        return this._getCurrentPlatform().getStorage(e, t, n)
                      }
                    }, {
                      key: "setStorage",
                      value: function(e, t) {
                        return this._getCurrentPlatform().setStorage(e, t)
                      }
                    }, {
                      key: "removeStorage",
                      value: function(e) {
                        return this._getCurrentPlatform().removeStorage(e)
                      }
                    }, {
                      key: "getSystemInfo",
                      value: function(e) {
                        return this._getCurrentPlatform().getSystemInfo(e)
                      }
                    }, {
                      key: "getNetworkType",
                      value: function(e) {
                        return this._getCurrentPlatform().getNetworkType(e)
                      }
                    }, {
                      key: "getQuickDevice",
                      value: function(e) {
                        return this._getCurrentPlatform().getQuickDevice(e)
                      }
                    }, {
                      key: "onNetworkStatusChange",
                      value: function(e) {
                        this._getCurrentPlatform().onNetworkStatusChange(e)
                      }
                    }, {
                      key: "request",
                      value: function(e) {
                        return this._getCurrentPlatform().request(e)
                      }
                    }, {
                      key: "initAutoTrackInstance",
                      value: function(e, t) {
                        return this._getCurrentPlatform().initAutoTrackInstance(e, t)
                      }
                    }, {
                      key: "setGlobal",
                      value: function(e, t) {
                        e && t && this._getCurrentPlatform().setGlobal(e, t)
                      }
                    }, {
                      key: "getAppOptions",
                      value: function(e) {
                        return this._getCurrentPlatform().getAppOptions(e)
                      }
                    }, {
                      key: "showDebugToast",
                      value: function(e) {
                        this._getCurrentPlatform().showToast(e)
                      }
                    }]), e
                  }(),
                  x = {},
                  P = Array.prototype,
                  R = Object.prototype,
                  C = P.slice,
                  N = R.toString,
                  M = Object.prototype.hasOwnProperty,
                  T = P.forEach,
                  L = (R = Array.isArray, {});

                function D() {
                  return new RegExp(/(.*?)\.?([^.]*?)\.(com|net|org|biz|ws|in|me|co\.uk|co|org\.uk|ltd\.uk|plc\.uk|me\.uk|edu|mil|br\.com|cn\.com|eu\.com|hu\.com|no\.com|qc\.com|sa\.com|se\.com|se\.net|us\.com|uy\.com|ac|co\.ac|gv\.ac|or\.ac|ac\.ac|af|am|as|at|ac\.at|co\.at|gv\.at|or\.at|asn\.au|com\.au|edu\.au|org\.au|net\.au|id\.au|be|ac\.be|adm\.br|adv\.br|am\.br|arq\.br|art\.br|bio\.br|cng\.br|cnt\.br|com\.br|ecn\.br|eng\.br|esp\.br|etc\.br|eti\.br|fm\.br|fot\.br|fst\.br|g12\.br|gov\.br|ind\.br|inf\.br|jor\.br|lel\.br|med\.br|mil\.br|net\.br|nom\.br|ntr\.br|odo\.br|org\.br|ppg\.br|pro\.br|psc\.br|psi\.br|rec\.br|slg\.br|tmp\.br|tur\.br|tv\.br|vet\.br|zlg\.br|br|ab\.ca|bc\.ca|mb\.ca|nb\.ca|nf\.ca|ns\.ca|nt\.ca|on\.ca|pe\.ca|qc\.ca|sk\.ca|yk\.ca|ca|cc|ac\.cn|net\.cn|com\.cn|edu\.cn|gov\.cn|org\.cn|bj\.cn|sh\.cn|tj\.cn|cq\.cn|he\.cn|nm\.cn|ln\.cn|jl\.cn|hl\.cn|js\.cn|zj\.cn|ah\.cn|gd\.cn|gx\.cn|hi\.cn|sc\.cn|gz\.cn|yn\.cn|xz\.cn|sn\.cn|gs\.cn|qh\.cn|nx\.cn|xj\.cn|tw\.cn|hk\.cn|mo\.cn|cn|cx|cz|de|dk|fo|com\.ec|tm\.fr|com\.fr|asso\.fr|presse\.fr|fr|gf|gs|co\.il|net\.il|ac\.il|k12\.il|gov\.il|muni\.il|ac\.in|co\.in|org\.in|ernet\.in|gov\.in|net\.in|res\.in|is|it|ac\.jp|co\.jp|go\.jp|or\.jp|ne\.jp|ac\.kr|co\.kr|go\.kr|ne\.kr|nm\.kr|or\.kr|li|lt|lu|asso\.mc|tm\.mc|com\.mm|org\.mm|net\.mm|edu\.mm|gov\.mm|ms|nl|no|nu|pl|ro|org\.ro|store\.ro|tm\.ro|firm\.ro|www\.ro|arts\.ro|rec\.ro|info\.ro|nom\.ro|nt\.ro|se|si|com\.sg|org\.sg|net\.sg|gov\.sg|sk|st|tf|ac\.th|co\.th|go\.th|mi\.th|net\.th|or\.th|tm|to|com\.tr|edu\.tr|gov\.tr|k12\.tr|net\.tr|org\.tr|com\.tw|org\.tw|net\.tw|ac\.uk|uk\.com|uk\.net|gb\.com|gb\.net|vg|sh|kz|ch|info|ua|gov|name|pro|ie|hk|com\.hk|org\.hk|net\.hk|edu\.hk|us|tk|cd|by|ad|lv|eu\.lv|bz|es|jp|cl|ag|mobi|eu|co\.nz|org\.nz|net\.nz|maori\.nz|iwi\.nz|io|la|md|sc|sg|vc|tw|travel|my|se|tv|pt|com\.pt|edu\.pt|asia|fi|com\.ve|net\.ve|fi|org\.ve|web\.ve|info\.ve|co\.ve|tel|im|gr|ru|net\.ru|org\.ru|hr|com\.hr|ly|xyz)$/)
                }

                function U(e, t) {
                  var n = e.charAt(0);
                  return t = t.split(n), n === e ? t : t[(e = parseInt(e.substring(1), 10)) < 0 ? t.length + e : e - 1]
                }

                function q(e, t) {
                  for (var n, r = e.charAt(0), i = t.split("&"), o = [], a = {}, s = e.substring(1), c = 0, u = i.length; c < u; c++)
                    if ("" !== (o = (o = i[c].match(/(.*?)=(.*)/)) || [i[c], i[c], ""])[1].replace(/\s/g, "")) {
                      if (o[2] = (n = o[2] || "", x.decodeURIComponent(n.replace(/\+/g, " "))), s === o[1]) return o[2];
                      (n = o[1].match(/(.*)\[([0-9]+)\]/)) ? (a[n[1]] = a[n[1]] || [], a[n[1]][n[2]] = o[2]) : a[o[1]] = o[2]
                    } return r === e ? a : a[s]
                }
                x.isNumber = function(e) {
                  return "number" == typeof e ? 0 == e - e : "string" == typeof e && "" !== e.trim() && (Number.isFinite ? Number.isFinite(+e) : isFinite(+e))
                }, x.each = function(e, t, n) {
                  if (null == e) return !1;
                  if (T && e.forEach === T) e.forEach(t, n);
                  else if (e.length === +e.length) {
                    for (var r = 0, i = e.length; r < i; r++)
                      if (r in e && t.call(n, e[r], r, e) === L) return !1
                  } else
                    for (var o in e)
                      if (M.call(e, o) && t.call(n, e[o], o, e) === L) return !1
                }, x.sleep = function(e) {
                  return new Promise((function(t) {
                    return setTimeout(t, e)
                  }))
                }, x.extend = function(e) {
                  return x.each(C.call(arguments, 1), (function(t) {
                    for (var n in t) void 0 !== t[n] && (e[n] = t[n])
                  })), e
                }, x.extend2Layers = function(e) {
                  return x.each(C.call(arguments, 1), (function(t) {
                    for (var n in t) void 0 !== t[n] && (x.isObject(t[n]) && x.isObject(e[n]) ? x.extend(e[n], t[n]) : e[n] = t[n])
                  })), e
                }, x.isArray = R || function(e) {
                  return "[object Array]" === N.call(e)
                }, x.isFunction = function(e) {
                  try {
                    return "function" == typeof e
                  } catch (e) {
                    return !1
                  }
                }, x.isPromise = function(e) {
                  return "[object Promise]" === N.call(e) && null != e
                }, x.isObject = function(e) {
                  return "[object Object]" === N.call(e) && null != e
                }, x.isEmptyObject = function(e) {
                  if (x.isObject(e)) {
                    for (var t in e)
                      if (M.call(e, t)) return !1;
                    return !0
                  }
                  return !1
                }, x.isUndefined = function(e) {
                  return void 0 === e
                }, x.isString = function(e) {
                  return "[object String]" === N.call(e)
                }, x.isDate = function(e) {
                  return "[object Date]" === N.call(e)
                }, x.isBoolean = function(e) {
                  return "[object Boolean]" === N.call(e)
                }, x.isNumber = function(e) {
                  return "[object Number]" === N.call(e) && /[\d\.]+/.test(String(e))
                }, x.isJSONString = function(e) {
                  try {
                    JSON.parse(e)
                  } catch (e) {
                    return !1
                  }
                  return !0
                }, x.decodeURIComponent = function(e) {
                  var t = "";
                  try {
                    t = decodeURIComponent(e)
                  } catch (n) {
                    t = e
                  }
                  return t
                }, x.encodeURIComponent = function(e) {
                  var t = "";
                  try {
                    t = encodeURIComponent(e)
                  } catch (n) {
                    t = e
                  }
                  return t
                }, x.utf8Encode = function(e) {
                  for (var t, n = "", r = t = 0, i = (e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, o = 0; o < i; o++) {
                    var a = e.charCodeAt(o),
                      s = null;
                    a < 128 ? t++ : s = 127 < a && a < 2048 ? String.fromCharCode(a >> 6 | 192, 63 & a | 128) : String.fromCharCode(a >> 12 | 224, a >> 6 & 63 | 128, 63 & a | 128), null !== s && (r < t && (n += e.substring(r, t)), n += s, r = t = o + 1)
                  }
                  return r < t && (n += e.substring(r, e.length)), n
                }, x.base64Encode = function(e) {
                  var t, n, r, i, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
                    a = 0,
                    s = 0,
                    c = "",
                    u = [];
                  if (!e) return e;
                  for (e = x.utf8Encode(e); t = (i = e.charCodeAt(a++) << 16 | e.charCodeAt(a++) << 8 | e.charCodeAt(a++)) >> 12 & 63, n = i >> 6 & 63, r = 63 & i, u[s++] = o.charAt(i >> 18 & 63) + o.charAt(t) + o.charAt(n) + o.charAt(r), a < e.length;);
                  switch (c = u.join(""), e.length % 3) {
                    case 1:
                      c = c.slice(0, -2) + "==";
                      break;
                    case 2:
                      c = c.slice(0, -1) + "="
                  }
                  return c
                }, x.encodeDates = function(e) {
                  return x.each(e, (function(t, n) {
                    if (x.isDate(t)) e[n] = x.formatDate(t);
                    else if (x.isObject(t)) e[n] = x.encodeDates(t);
                    else if (x.isArray(t))
                      for (var r = 0; r < t.length; r++) x.isDate(t[r]) && (e[n][r] = x.formatDate(t[r]))
                  })), e
                }, x.formatDate = function(e) {
                  function t(e) {
                    return e < 10 ? "0" + e : e
                  }
                  return e.getFullYear() + "-" + t(e.getMonth() + 1) + "-" + t(e.getDate()) + " " + t(e.getHours()) + ":" + t(e.getMinutes()) + ":" + t(e.getSeconds()) + "." + ((e = e.getMilliseconds()) < 100 && 9 < e ? "0" + e : e < 10 ? "00" + e : e)
                }, x.searchObjDate = function(e) {
                  try {
                    (x.isObject(e) || x.isArray(e)) && x.each(e, (function(t, n) {
                      x.isObject(t) || x.isArray(t) ? x.searchObjDate(e[n]) : x.isDate(t) && (e[n] = x.formatDate(t))
                    }))
                  } catch (e) {
                    B.warn(e)
                  }
                }, x.UUID = function() {
                  var e = (new Date).getTime();
                  return String(Math.random()).replace(".", "").slice(1, 11) + "-" + e
                }, x.UUIDv4 = function() {
                  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(e) {
                    var t = 16 * Math.random() | 0;
                    return ("x" === e ? t : 3 & t | 8).toString(16)
                  }))
                }, x.setMpPlatform = function(e) {
                  x.mpPlatform = e
                }, x.getMpPlatform = function() {
                  return x.mpPlatform
                }, x.createExtraHeaders = function() {
                  return {
                    "GE-Integration-Type": y,
                    "GE-Integration-Version": g,
                    "GE-Integration-Count": "1",
                    "GE-Integration-Extra": x.getMpPlatform()
                  }
                }, x.checkAppId = function(e) {
                  if ("number" == typeof e) e = String(e);
                  else if ("string" != typeof e) return "";
                  return e.replace(/\s*/g, "")
                }, x.checkUrl = function(e) {
                  return e = e.replace(/\s*/g, ""), x.url("basic", e)
                }, x.url = function(e, t) {
                  var n, r = {};
                  if ("tld?" === e) return D();
                  if (t = t || window.location.toString(), !e) return t;
                  if (e = e.toString(), t.match(/^mailto:([^/].+)/)) n = t.match(/^mailto:([^/].+)/), r.protocol = "mailto", r.email = n[1];
                  else {
                    if ((t = t.match(/(.*?)\/#!(.*)/) ? (n = t.match(/(.*?)\/#!(.*)/))[1] + n[2] : t).match(/(.*?)#(.*)/) && (n = t.match(/(.*?)#(.*)/), r.hash = n[2], t = n[1]), r.hash && e.match(/^#/)) return q(e, r.hash);
                    if (t.match(/(.*?)\?(.*)/) && (n = t.match(/(.*?)\?(.*)/), r.query = n[2], t = n[1]), r.query && e.match(/^\?/)) return q(e, r.query);
                    if (t.match(/(.*?):?\/\/(.*)/) && (n = t.match(/(.*?):?\/\/(.*)/), r.protocol = n[1].toLowerCase(), t = n[2]), t.match(/(.*?)(\/.*)/) && (n = t.match(/(.*?)(\/.*)/), r.path = n[2], t = n[1]), r.path = (r.path || "").replace(/^([^/])/, "/$1").replace(/\/$/, ""), (e = e.match(/^[-0-9]+$/) ? e.replace(/^([^/])/, "/$1") : e).match(/^\//)) return U(e, r.path.substring(1));
                    if ((n = (n = U("/-1", r.path.substring(1))) && n.match(/(.*?)\.(.*)/)) && (r.file = n[0], r.filename = n[1], r.fileext = n[2]), t.match(/(.*):([0-9]+)$/) && (n = t.match(/(.*):([0-9]+)$/), r.port = n[2], t = n[1]), t.match(/(.*?)@(.*)/) && (n = t.match(/(.*?)@(.*)/), r.auth = n[1], t = n[2]), r.auth && (n = r.auth.match(/(.*):(.*)/), r.user = n ? n[1] : r.auth, r.pass = n ? n[2] : void 0), r.hostname = t.toLowerCase(), "." === e.charAt(0)) return U(e, r.hostname);
                    D() && (n = r.hostname.match(D())) && (r.tld = n[3], r.domain = n[2] ? n[2] + "." + n[3] : void 0, r.sub = n[1] || void 0), t = r.port ? ":" + r.port : "", r.protocol = r.protocol || window.location.protocol.replace(":", ""), r.port = r.port || ("https" === r.protocol ? "443" : "80"), r.protocol = r.protocol || ("443" === r.port ? "https" : "http"), r.basic = r.protocol + "://" + r.hostname + t
                  }
                  return e in r ? r[e] : "{}" === e ? r : ""
                }, x.createString = function(e) {
                  for (var t = e, n = Math.random().toString(36).substr(2); n.length < t;) n += Math.random().toString(36).substr(2);
                  return n.substr(0, e)
                }, x.createAesKey = function() {
                  return x.createString(16)
                }, x.setQuery = function(e) {
                  try {
                    if (!x.isObject(e)) return "";
                    var t, n = O.getConfig().persistenceNameOld.includes("GravityEngine_ali"),
                      r = [];
                    for (t in e)(n || e.hasOwnProperty(t)) && r.push(encodeURIComponent(t) + "=" + encodeURIComponent(e[t]));
                    return r.join("&")
                  } catch (e) {
                    return ""
                  }
                }, x.generateEncryptyData = function(e, t) {
                  if (void 0 !== t) {
                    var n = t.publicKey;
                    if (t = t.version, void 0 !== n && void 0 !== t && "undefined" != typeof CryptoJS && "undefined" != typeof JSEncrypt) {
                      var r = x.createAesKey();
                      try {
                        var i = CryptoJS.enc.Utf8.parse(r),
                          o = CryptoJS.enc.Utf8.parse(JSON.stringify(e)),
                          a = x.isUndefined(CryptoJS.pad.Pkcs7) ? CryptoJS.pad.PKCS7 : CryptoJS.pad.Pkcs7,
                          s = CryptoJS.AES.encrypt(o, i, {
                            mode: CryptoJS.mode.ECB,
                            padding: a
                          }).toString(),
                          c = new JSEncrypt,
                          u = (c.setPublicKey(n), c.encrypt(r));
                        return !1 === u ? (B.warn("私钥加密失败，返回原数据"), e) : {
                          pkv: t,
                          ekey: u,
                          payload: s
                        }
                      } catch (e) {
                        B.warn("数据加密失败，返回原数据: " + e)
                      }
                    }
                  }
                  return e
                };
                var B = "object" === i(B) ? B : {},
                  G = (B.info = function() {
                    if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && B.enabled) try {
                      return console.log.apply(console, arguments)
                    } catch (e) {
                      console.log(arguments[0])
                    }
                  }, B.warn = function() {
                    if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && B.enabled) try {
                      return console.warn.apply(console, arguments)
                    } catch (e) {
                      console.warn(arguments[0])
                    }
                  }, B.tencentSdkLog = function(e) {
                    console.log("触发tencentSDK：", e)
                  }, /^\$?[a-zA-Z][a-zA-Z0-9_]{0,49}$/),
                  F = function() {
                    function e() {
                      s(this, e)
                    }
                    return u(e, null, [{
                      key: "stripProperties",
                      value: function(e) {
                        return x.isObject(e) && x.each(e, (function(e, t) {
                          x.isString(e) || x.isNumber(e) || x.isDate(e) || x.isBoolean(e) || x.isArray(e) || x.isObject(e) || B.warn("Your data -", t, e, "- format does not meet requirements and may not be stored correctly. Attribute values only support String, Number, Date, Boolean, Array, Object")
                        })), e
                      }
                    }, {
                      key: "_checkPropertiesKey",
                      value: function(e) {
                        var t = !0;
                        return x.each(e, (function(e, n) {
                          G.test(n) || (B.warn("Invalid KEY: " + n), t = !1)
                        })), t
                      }
                    }, {
                      key: "event",
                      value: function(e) {
                        return !(!x.isString(e) || !G.test(e)) || (B.warn("Check the parameter format. The eventName must start with an English letter and contain no more than 50 characters including letters, digits, and underscores: " + e), !1)
                      }
                    }, {
                      key: "propertyName",
                      value: function(e) {
                        return !(!x.isString(e) || !G.test(e)) || (B.warn("Check the parameter format. PropertyName must start with a letter and contain letters, digits, and underscores (_). The value is a string of no more than 50 characters: " + e), !1)
                      }
                    }, {
                      key: "properties",
                      value: function(e) {
                        return this.stripProperties(e), !(e && (x.isObject(e) ? !this._checkPropertiesKey(e) && (B.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 1) : (B.warn("properties can be none, but it must be an object"), 1)))
                      }
                    }, {
                      key: "propertiesMust",
                      value: function(e) {
                        return this.stripProperties(e), void 0 === e || !x.isObject(e) || x.isEmptyObject(e) ? (B.warn("properties must be an object with a value"), !1) : !!this._checkPropertiesKey(e) || (B.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), !1)
                      }
                    }, {
                      key: "userId",
                      value: function(e) {
                        return !(!x.isString(e) || !/^.{1,64}$/.test(e)) || (B.warn("The user ID must be a string of less than 64 characters and cannot be null"), !1)
                      }
                    }, {
                      key: "userAddProperties",
                      value: function(e) {
                        if (!this.propertiesMust(e)) return !1;
                        for (var t in e)
                          if (!x.isNumber(e[t])) return B.warn("The attributes of userAdd need to be Number"), !1;
                        return !0
                      }
                    }, {
                      key: "userAppendProperties",
                      value: function(e) {
                        if (!this.propertiesMust(e)) return !1;
                        for (var t in e)
                          if (!x.isArray(e[t])) return B.warn("The attribute of userAppend must be Array"), !1;
                        return !0
                      }
                    }]), e
                  }();

                function J(e, t, n) {
                  return (t = ne(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                  }) : e[t] = n, e
                }

                function H(e) {
                  return function(e) {
                    if (Array.isArray(e)) return z(e)
                  }(e) || function() {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                  }() || $(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                  }()
                }

                function $(e, t) {
                  var n;
                  if (e) return "string" == typeof e ? z(e, t) : "Map" === (n = "Object" === (n = Object.prototype.toString.call(e).slice(8, -1)) && e.constructor ? e.constructor.name : n) || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? z(e, t) : void 0
                }

                function z(e, t) {
                  (null == t || t > e.length) && (t = e.length);
                  for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
                  return r
                }

                function W(e, t) {
                  if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                  e.prototype = Object.create(t && t.prototype, {
                    constructor: {
                      value: e,
                      writable: !0,
                      configurable: !0
                    }
                  }), Object.defineProperty(e, "prototype", {
                    writable: !1
                  }), t && function(e, t) {
                    (Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                      return e.__proto__ = t, e
                    })(e, t)
                  }(e, t)
                }

                function V(e) {
                  var t = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
                    if (Reflect.construct.sham) return !1;
                    if ("function" == typeof Proxy) return !0;
                    try {
                      return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
                    } catch (e) {
                      return !1
                    }
                  }();
                  return function() {
                    var n, r = Y(e);
                    return K(this, t ? (n = Y(this).constructor, Reflect.construct(r, arguments, n)) : r.apply(this, arguments))
                  }
                }

                function K(e, t) {
                  if (t && ("object" === X(t) || "function" == typeof t)) return t;
                  if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                  return Q(e)
                }

                function Q(e) {
                  if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                  return e
                }

                function Y(e) {
                  return (Y = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                  })(e)
                }

                function X(e) {
                  return (X = "function" == typeof Symbol && "symbol" == i(Symbol.iterator) ? function(e) {
                    return i(e)
                  } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : i(e)
                  })(e)
                }

                function Z(e, t) {
                  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                }

                function ee(e, t) {
                  for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, ne(r.key), r)
                  }
                }

                function te(e, t, n) {
                  t && ee(e.prototype, t), n && ee(e, n), Object.defineProperty(e, "prototype", {
                    writable: !1
                  })
                }

                function ne(e) {
                  return e = function(e) {
                    if ("object" !== X(e) || null === e) return e;
                    var t = e[Symbol.toPrimitive];
                    if (void 0 === t) return String(e);
                    if ("object" !== X(t = t.call(e, "string"))) return t;
                    throw new TypeError("@@toPrimitive must return a primitive value.")
                  }(e), "symbol" === X(e) ? e : String(e)
                }
                var re, ie, oe, ae, se, ce, ue, le, fe = "LOCAL_ID",
                  de = "CLICK_ID",
                  pe = "QUEUE_LOST_MAP",
                  he = "REMOTE_CONFIG",
                  ve = "REMOTE_COMMON_CONFIG",
                  ge = "OPENID",
                  ye = {
                    init: "init",
                    reporting: "reporting",
                    fail: "fail"
                  },
                  _e = {
                    maxSdkInstance: 4,
                    maxQueueLength: 500,
                    actionParamMaxLength: 1e4,
                    autoTrack: !0,
                    reportThreshold: 5,
                    reportDelay: 1,
                    inspectDelay: 30,
                    cgiBatchSize: 50,
                    requestConcurrency: 4,
                    requestTimeout: 1e4,
                    signVersion: "1.0",
                    realTimeActionList: ["START_APP", "REGISTER", "PURCHASE"]
                  },
                  me = "JS_RUN_ERROR",
                  ke = "REQUEST_ERROR",
                  be = "REQUEST_CONFIG_ERROR",
                  Se = "UNKNOWN",
                  we = "TRUE",
                  Ae = "FALSE",
                  je = "TICKET_INTERVAL_CHANGE",
                  Ie = (ie = function(e) {
                    return "".concat("@dn-sdk/minigame", "_").concat("production", "_").concat(e)
                  }, {
                    getSync: function(e) {
                      var t;
                      try {
                        t = wx.getStorageSync(ie(e))
                      } catch (e) {
                        console.error("storage get error", e)
                      }
                      return t
                    },
                    setSync: function(e, t) {
                      try {
                        wx.setStorageSync(ie(e), t)
                      } catch (e) {
                        return console.error("storage set error", e), !1
                      }
                      return !0
                    }
                  }),
                  Ee = function() {
                    var e, t, n;
                    return ae || (n = (n = (t = (null == (t = void 0 === (t = (e = function() {
                      if (re) return re;
                      try {
                        return re = wx.getSystemInfoSync()
                      } catch (e) {
                        return {}
                      }
                    }()).system) ? "" : t) ? void 0 : t.split(" ")) || [])[0]) ? -1 < (n = (null == n ? void 0 : n.toUpperCase()) || "").indexOf("ANDROID") ? "ANDROID" : -1 < n.indexOf("IOS") ? "IOS" : -1 < n.indexOf("MAC") ? "OSX" : -1 < n.indexOf("WINDOWS") ? "WINDOWS" : Se : Se, t = !(t = t) || t.length <= 0 ? "" : 2 === t.length ? t[1] : 3 === t.length && "Windows" === t[0] ? "".concat(t[1], " ").concat(t[2]) : t[t.length - 1], ae = {
                      benchmark_level: e.benchmarkLevel,
                      device_brand: e.brand,
                      screen_height: Math.floor(e.screenHeight),
                      screen_width: Math.floor(e.screenWidth),
                      wx_lib_version: e.SDKVersion,
                      wx_version: e.version,
                      wx_platform: e.platform,
                      device_model: e.model,
                      os: n,
                      os_version: t
                    }), ae
                  },
                  Oe = function() {
                    try {
                      if (oe) return oe;
                      (oe = oe || Ie.getSync(fe) || "") || (oe = He(), Ie.setSync(fe, oe))
                    } catch (e) {}
                    return oe
                  },
                  xe = (ce = !(se = "unknown"), function() {
                    if (!ce) try {
                      wx.getNetworkType({
                        success: function(e) {
                          se = e.networkType
                        },
                        fail: function() {
                          se = "unknown"
                        }
                      }), wx.onNetworkStatusChange((function(e) {
                        se = e.networkType
                      })), ce = !0
                    } catch (e) {}
                    return se
                  }),
                  Pe = (xe(), le = "", function() {
                    return le = le || Ie.getSync(ge) || ""
                  }),
                  Re = function() {
                    if (ue) return ue;
                    try {
                      var e = wx.getAccountInfoSync();
                      return Fe(e.miniProgram) ? ue = e.miniProgram : {}
                    } catch (e) {
                      return {}
                    }
                  };

                function Ce(e, t) {
                  try {
                    var n = Ee(),
                      r = {
                        sdk_version: "1.5.4",
                        sdk_name: "@dn-sdk/minigame",
                        device_brand: null == n ? void 0 : n.device_brand,
                        device_model: null == n ? void 0 : n.device_model,
                        wx_version: null == n ? void 0 : n.wx_version,
                        wx_lib_version: null == n ? void 0 : n.wx_lib_version,
                        wx_platform: null == n ? void 0 : n.wx_platform,
                        os: null == n ? void 0 : n.os,
                        os_version: null == n ? void 0 : n.os_version,
                        local_id: Oe()
                      },
                      i = Object.assign(r, e);
                    wx.request({
                      url: "https://api.datanexus.qq.com/data-nexus-trace/log",
                      data: i,
                      method: "POST",
                      timeout: _e.requestTimeout,
                      success: function(e) {
                        "function" == typeof t && 200 === (null == e ? void 0 : e.statusCode) && t()
                      }
                    })
                  } catch (n) {
                    Ye.error(n)
                  }
                }
                te(Me, null, [{
                  key: "revise",
                  value: function(e) {
                    0 < e && !this.isRevised && (this.offsetTime = e - Date.now(), this.isRevised = !0)
                  }
                }, {
                  key: "getRevisedcurrentTimeMillis",
                  value: function() {
                    return this.isRevised ? Date.now() + this.offsetTime : -1
                  }
                }]);
                var Ne = Me;

                function Me() {
                  Z(this, Me)
                }

                function Te(e) {
                  return new Promise((function(t, n) {
                    wx.request({
                      method: "POST",
                      url: "https://api.datanexus.qq.com/data-nexus-config/v1/sdk/config/get",
                      data: e,
                      timeout: _e.requestTimeout,
                      success: function(e) {
                        Le(e, t, "config/get", n), Ue(e)
                      },
                      fail: function(e) {
                        De(e, "config/get", n)
                      }
                    })
                  }))
                }

                function Le(e, t, n, r) {
                  var i, o = null == e ? void 0 : e.statusCode,
                    a = null == (a = null == e ? void 0 : e.data) ? void 0 : a.code;
                  200 !== o || 0 !== a ? (i = 200 !== o ? "number" == typeof o ? -1 * o : -888 : a, Ce({
                    log_type: be,
                    message: "cgiName: ".concat(n, ", statusCode: ").concat(o, ", code: ").concat(a, ", traceid: ").concat(null == (n = null == e ? void 0 : e.data) ? void 0 : n.trace_id),
                    code: i
                  }), null != r && r(null == (o = null == e ? void 0 : e.data) ? void 0 : o.data)) : t(null == (a = e.data) ? void 0 : a.data)
                }

                function De(e, t, n) {
                  Ce({
                    log_type: be,
                    message: "cgiName: ".concat(t, " , message: ").concat(null == e ? void 0 : e.errMsg, " "),
                    code: "number" == typeof(null == e ? void 0 : e.errno) ? -1 * e.errno : -999
                  }), null != n && n(e)
                }

                function Ue(e) {
                  17266752e5 < (e = +(null == (e = null == e ? void 0 : e.header) ? void 0 : e["Server-Time"])) && Ne.revise(e)
                }

                function qe(e) {
                  return "[object Array]" === Ge.call(e)
                }

                function Be(e) {
                  return "[object Function]" === Ge.call(e)
                }
                Ne.offsetTime = 0, Ne.isRevised = !1;
                var Ge = Object.prototype.toString,
                  Fe = function(e) {
                    return "[object Object]" === Ge.call(e)
                  },
                  Je = (new Date).getTime();

                function He() {
                  var e = (new Date).getTime(),
                    t = Math.abs(1e3 * (e - Je));
                  return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, (function(n) {
                    var r = 16 * Math.random();
                    return 0 < e ? (r = (e + r) % 16 | 0, e = Math.floor(e / 16)) : (r = (t + r) % 16 | 0, t = Math.floor(t / 16)), ("x" === n ? r : 3 & r | 8).toString(16).replace(/-/g, "")
                  }))
                }

                function $e(e, t) {
                  [e, t].forEach(We);
                  for (var n = Ke(e), r = Ke(t), i = 0; i < Math.max(n.length - 1, r.length - 1); i++) {
                    var o = parseInt(n[i] || "0", 10),
                      a = parseInt(r[i] || "0", 10);
                    if (a < o) return 1;
                    if (o < a) return -1
                  }
                  if (e = n[n.length - 1], t = r[r.length - 1], e && t)
                    for (var s = e.split(".").map(Ve), c = t.split(".").map(Ve), u = 0; u < Math.max(s.length, c.length); u++) {
                      if (void 0 === s[u] || "string" == typeof c[u] && "number" == typeof s[u]) return -1;
                      if (void 0 === c[u] || "string" == typeof s[u] && "number" == typeof c[u] || s[u] > c[u]) return 1;
                      if (c[u] > s[u]) return -1
                    } else if (e || t) return e ? -1 : 1;
                  return 0
                }
                var ze = /^v?(?:\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+))?(?:-[\da-z\-]+(?:\.[\da-z\-]+)*)?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i,
                  We = function(e) {
                    if ("string" != typeof e) throw new TypeError("Invalid argument expected string");
                    if (!ze.test(e)) throw new Error("Invalid argument not valid semver ('".concat(e, "' received)"))
                  },
                  Ve = function(e) {
                    return isNaN(Number(e)) ? e : Number(e)
                  },
                  Ke = function(e) {
                    var t = -1 === (t = e = e.replace(/^v/, "").replace(/\+.*$/, "")).indexOf("-") ? t.length : t.indexOf("-"),
                      n = e.substring(0, t).split(".");
                    return n.push(e.substring(t + 1)), n
                  };

                function Qe(e, t) {
                  return Object.prototype.hasOwnProperty.call(e, t)
                }
                te(Xe, null, [{
                  key: "error",
                  value: function(e) {
                    for (var t, n = arguments.length, r = new Array(1 < n ? n - 1 : 0), i = 1; i < n; i++) r[i - 1] = arguments[i];
                    (t = console).error.apply(t, ["".concat("[@dn-sdk/minigame v1.5.4]", ": ").concat(e)].concat(r))
                  }
                }, {
                  key: "info",
                  value: function(e) {
                    for (var t, n = arguments.length, r = new Array(1 < n ? n - 1 : 0), i = 1; i < n; i++) r[i - 1] = arguments[i];
                    Xe.debug && (t = console).info.apply(t, ["".concat("[@dn-sdk/minigame v1.5.4]", ": ").concat(e)].concat(r))
                  }
                }, {
                  key: "log",
                  value: function(e) {
                    for (var t, n = arguments.length, r = new Array(1 < n ? n - 1 : 0), i = 1; i < n; i++) r[i - 1] = arguments[i];
                    Xe.debug && (t = console).log.apply(t, ["".concat("[@dn-sdk/minigame v1.5.4]", ": ").concat(e)].concat(r))
                  }
                }, {
                  key: "warn",
                  value: function(e) {
                    for (var t, n = arguments.length, r = new Array(1 < n ? n - 1 : 0), i = 1; i < n; i++) r[i - 1] = arguments[i];
                    (t = console).warn.apply(t, ["".concat("[@dn-sdk/minigame v1.5.4]", ": ").concat(e)].concat(r))
                  }
                }, {
                  key: "devLog",
                  value: function(e) {
                    for (var t, n = arguments.length, r = new Array(1 < n ? n - 1 : 0), i = 1; i < n; i++) r[i - 1] = arguments[i];
                    Xe.isDev && (t = console).log.apply(t, ["".concat("[@dn-sdk/minigame v1.5.4]", ": ").concat(e)].concat(r))
                  }
                }]);
                var Ye = Xe;

                function Xe() {
                  Z(this, Xe)
                }
                Ye.debug = !1, Ye.isDev = !1;
                var Ze;

                function et(e, t, n) {
                  var r = n.value;
                  return n.value = function() {
                    for (var n = arguments.length, i = new Array(n), o = 0; o < n; o++) i[o] = arguments[o];
                    try {
                      return r.apply(this, i)
                    } catch (n) {
                      try {
                        Ye.error.apply(Ye, ["calling ".concat(e.constructor.name, ".").concat(t, " error with arguments")].concat(i)), Ye.error(n);
                        var a = {
                          log_type: me,
                          message: "[safeExcutable] ".concat(e.constructor.name, ".").concat(t, ": ").concat(null == n ? void 0 : n.message),
                          err_stack: null == n ? void 0 : n.stack
                        };
                        Be(this.reportLog) ? this.reportLog(a) : Ce(a)
                      } catch (a) {}
                    }
                  }, n
                }

                function nt(e, t, n) {
                  var r = n.value;
                  return n.value = function() {
                    if (this.inited) {
                      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                      return r.apply(this, t)
                    }
                    Ye.error("上报失败，请先完成初始化")
                  }, n
                }

                function rt(e, t, n, r) {
                  for (var i, o = 1 < r ? void 0 : r ? ot(t, n) : t, a = e.length - 1; 0 <= a; a--)(i = e[a]) && (o = (r ? i(t, n, o) : i(o)) || o);
                  r && o && it(t, n, o)
                }
                var it = Object.defineProperty,
                  ot = Object.getOwnPropertyDescriptor;

                function at(e) {
                  var t = e.userActionSetId;
                  e = void 0 === (e = e.maxLength) ? 500 : e, Z(this, at), this.lostActionMaps = {}, this.stack = [], this.localStorageKey = "", this.localStorageKey = "".concat("QUEUE_ACTIONS", "_").concat(null == t ? void 0 : t.toString()), this.maxLength = e, this.userActionSetId = t, this.setTimeStamp(), this.init()
                }

                function st(e, t, n, r) {
                  for (var i, o = 1 < r ? void 0 : r ? lt(t, n) : t, a = e.length - 1; 0 <= a; a--)(i = e[a]) && (o = (r ? i(t, n, o) : i(o)) || o);
                  r && o && ut(t, n, o)
                }
                rt([et], (te(at, [{
                  key: "getItems",
                  value: function() {
                    return this.stack
                  }
                }, {
                  key: "getStorage",
                  value: function() {
                    var e = (null == Ie ? void 0 : Ie.getSync(this.localStorageKey)) || "[]";
                    return JSON.parse(e)
                  }
                }, {
                  key: "reportLostNum",
                  value: function() {
                    var e, t = this,
                      n = Object.assign({}, this.lostActionMaps),
                      r = [];
                    for (e in n) {
                      var i = null == e ? void 0 : e.split("_");
                      r.push({
                        queue_lost_session_id: i[0],
                        queue_lost_timestamp: i[1],
                        queue_lost_num: n[e]
                      })
                    }
                    r.length && (this.setTimeStamp(), r.forEach((function(e) {
                      var n = Object.assign({}, {
                          user_action_set_id: t.userActionSetId,
                          log_type: "QUEUE_LOST_NUM"
                        }, e),
                        r = null == e ? void 0 : e.queue_lost_session_id,
                        i = (e = null == e ? void 0 : e.queue_lost_timestamp, "".concat(r, "_").concat(e));
                      Ce(n, (function() {
                        Qe(t.lostActionMaps, i) && (delete t.lostActionMaps[i], Ie.setSync(pe, JSON.stringify(t.lostActionMaps)))
                      }))
                    })))
                  }
                }, {
                  key: "getLostMaps",
                  value: function() {
                    return this.lostActionMaps
                  }
                }, {
                  key: "init",
                  value: function() {
                    var e = this,
                      t = null == (t = this.getStorage()) ? void 0 : t.map((function(e) {
                        return e.inner_status === (null == ye ? void 0 : ye.reporting) ? Object.assign({}, e, {
                          inner_status: null == ye ? void 0 : ye.fail,
                          is_retry: !0,
                          retry_count: e.retry_count + 1
                        }) : e
                      }));
                    this.stack = t, this.lostActionMaps = JSON.parse(Ie.getSync(pe) || "{}"), setTimeout((function() {
                      e.reportLostNum()
                    }), 1e3)
                  }
                }, {
                  key: "addItem",
                  value: function(e) {
                    var t;
                    null != (t = null == this ? void 0 : this.stack) && t.push(e)
                  }
                }, {
                  key: "removeItems",
                  value: function(e) {
                    var t = null == (t = null == this ? void 0 : this.stack) ? void 0 : t.filter((function(t) {
                      return !(null != e && e.includes(null == t ? void 0 : t.action_id))
                    }));
                    this.stack = t
                  }
                }, {
                  key: "updateForReportFail",
                  value: function(e) {
                    var t;
                    this.stack = null == (t = this.stack) ? void 0 : t.map((function(t) {
                      return null != e && e.includes(null == t ? void 0 : t.action_id) ? Object.assign({}, t, {
                        inner_status: null == ye ? void 0 : ye.fail,
                        retry_count: t.retry_count + 1,
                        is_retry: !0
                      }) : t
                    }))
                  }
                }, {
                  key: "updateForReporting",
                  value: function(e) {
                    var t;
                    this.stack = null == (t = this.stack) ? void 0 : t.map((function(t) {
                      return null != e && e.includes(null == t ? void 0 : t.action_id) ? Object.assign({}, t, {
                        inner_status: null == ye ? void 0 : ye.reporting
                      }) : t
                    }))
                  }
                }, {
                  key: "updateAllStack",
                  value: function(e) {
                    this.stack = e
                  }
                }, {
                  key: "updateToStorage",
                  value: function() {
                    Ie.setSync(this.localStorageKey, JSON.stringify(this.stack))
                  }
                }, {
                  key: "updateLostAction",
                  value: function(e) {
                    var t;
                    e && (e = "".concat(e, "_").concat(this.timeStamp), t = this.lostActionMaps[e] || 0, this.lostActionMaps[e] = t + 1, Ie.setSync(pe, JSON.stringify(this.lostActionMaps)))
                  }
                }, {
                  key: "setTimeStamp",
                  value: function() {
                    this.timeStamp = Date.now().toString()
                  }
                }]), P = at).prototype, "getItems", 1), rt([et], P.prototype, "getStorage", 1), rt([et], P.prototype, "reportLostNum", 1), rt([et], P.prototype, "getLostMaps", 1), rt([et], P.prototype, "init", 1), rt([et], P.prototype, "addItem", 1), rt([et], P.prototype, "removeItems", 1), rt([et], P.prototype, "updateForReportFail", 1), rt([et], P.prototype, "updateForReporting", 1), rt([et], P.prototype, "updateAllStack", 1), rt([et], P.prototype, "updateToStorage", 1), rt([et], P.prototype, "updateLostAction", 1);
                var ct, ut = Object.defineProperty,
                  lt = Object.getOwnPropertyDescriptor,
                  ft = (W(dt, P), ct = V(dt), te(dt, [{
                    key: "getReportableActions",
                    value: function() {
                      var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 100,
                        t = this.getItems(),
                        n = [];
                      return null != t && t.forEach((function(t) {
                        (null == n ? void 0 : n.length) < e && (null == t ? void 0 : t.inner_status) !== (null == ye ? void 0 : ye.reporting) && null != n && n.push(t)
                      })), n
                    }
                  }, {
                    key: "addAction",
                    value: function(e) {
                      var t, n = this.getItems();
                      (null == n ? void 0 : n.length) >= this.maxLength ? (t = "队列长度超过最大限制".concat(this.maxLength, "条，SDK将按照行为优先级排序，丢弃优先级最低的行为事件"), Ye.warn(t), Ce({
                        user_action_set_id: this.userActionSetId,
                        log_type: "JS_QUEUE_LOG",
                        message: t
                      }), t = this.sortQueue(e, n), Ye.debug && Ye.info("超过".concat(this.maxLength, "条按优先级排序的队列："), t.concat([])), n = t.pop(), this.updateAllStack(t), this.updateLostAction((null == n ? void 0 : n.session_id) || "")) : this.addItem(e), this.updateToStorage()
                    }
                  }, {
                    key: "removeActions",
                    value: function(e) {
                      this.removeItems(e), this.updateToStorage()
                    }
                  }, {
                    key: "updateActionsForReportFail",
                    value: function(e) {
                      this.updateForReportFail(e), this.updateToStorage()
                    }
                  }, {
                    key: "updateActionsForReporting",
                    value: function(e) {
                      this.updateForReporting(e), this.updateToStorage()
                    }
                  }, {
                    key: "getReportableActionsLength",
                    value: function() {
                      var e = this.getItems().filter((function(e) {
                        return (null == e ? void 0 : e.inner_status) !== (null == ye ? void 0 : ye.reporting)
                      }));
                      return null == e ? void 0 : e.length
                    }
                  }, {
                    key: "sortQueue",
                    value: function(e, t) {
                      function n(e) {
                        return i[e.action_id] || (i[e.action_id] = r.caculateWeight(o, e)), i[e.action_id]
                      }
                      var r = this,
                        i = {},
                        o = null == e ? void 0 : e.action_time;
                      return (t = t.concat([e])).sort((function(e, t) {
                        return n(t) - n(e)
                      }))
                    }
                  }, {
                    key: "caculateWeight",
                    value: function(e, t) {
                      var n = 0,
                        r = (o = this.formatWeight(e, null == t ? void 0 : t.action_time)).ogWeight,
                        i = o.sdkWeight,
                        o = o.userWeight,
                        a = (null != (a = this.ogEvents) && a.includes(null == t ? void 0 : t.action_type) && (n += r), null != t && t.is_sdk_auto_track ? n += i : n += o, e - (null == t ? void 0 : t.action_time) + 1);
                      return 0 < a ? n + 1 / a : n
                    }
                  }, {
                    key: "formatWeight",
                    value: function(e, t) {
                      var n = 1e3,
                        r = 10,
                        i = 100;
                      return 2592e6 < e - t && (n /= 100, r /= 100, i /= 100), {
                        ogWeight: n,
                        sdkWeight: r,
                        userWeight: i
                      }
                    }
                  }]), dt);

                function dt(e) {
                  var t = e.userActionSetId,
                    n = void 0 === (n = e.maxLength) ? 500 : n;
                  return e = void 0 === (e = e.ogEvents) ? [] : e, Z(this, dt), (t = ct.call(this, {
                    userActionSetId: t,
                    maxLength: n
                  })).ogEvents = e, t
                }

                function pt() {
                  Z(this, pt), this.events = {}
                }
                st([et], ft.prototype, "getReportableActions", 1), st([et], ft.prototype, "addAction", 1), st([et], ft.prototype, "removeActions", 1), st([et], ft.prototype, "updateActionsForReportFail", 1), st([et], ft.prototype, "updateActionsForReporting", 1), st([et], ft.prototype, "getReportableActionsLength", 1), st([et], ft.prototype, "sortQueue", 1), st([et], ft.prototype, "caculateWeight", 1), st([et], ft.prototype, "formatWeight", 1), te(pt, [{
                  key: "subscribe",
                  value: function(e, t) {
                    pt.checkCallback(t), qe(this.events[e]) ? this.events[e].push(t) : this.events[e] = [t]
                  }
                }, {
                  key: "once",
                  value: function(e, t) {
                    pt.checkCallback(t), this.subscribe(this.onceEventName(e), t)
                  }
                }, {
                  key: "unsubscribe",
                  value: function(e, t) {
                    pt.checkCallback(t), qe(this.events[e]) && (this.events[e] = this.events[e].filter((function(e) {
                      return e !== t
                    }))), qe(this.events[this.onceEventName(e)]) && (this.events[this.onceEventName(e)] = this.events[this.onceEventName(e)].filter((function(e) {
                      return e !== t
                    })))
                  }
                }, {
                  key: "publish",
                  value: function(e) {
                    for (var t = arguments.length, n = new Array(1 < t ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                    var i = Date.now();
                    qe(this.events[e]) && this.events[e].forEach((function(e) {
                      return e.apply(void 0, [i].concat(n))
                    })), qe(this.events[this.onceEventName(e)]) && (this.events[this.onceEventName(e)].forEach((function(e) {
                      return e.apply(void 0, [i].concat(n))
                    })), this.events[this.onceEventName(e)] = [])
                  }
                }, {
                  key: "onceEventName",
                  value: function(e) {
                    return "once_event_prefix_".concat(e)
                  }
                }], [{
                  key: "checkCallback",
                  value: function(e) {
                    Be(e) || Ye.error(pt.ERROR_CALLBACK_IS_NOT_A_FUNCTION)
                  }
                }]), (R = pt).ERROR_CALLBACK_IS_NOT_A_FUNCTION = "callback 不是函数";
                var ht = new R,
                  vt = ["REGISTER", "VIEW_CONTENT", "ADD_TO_CART", "PURCHASE", "COMPLETE_ORDER", "ADD_TO_WISHLIST", "START_APP", "CREATE_ROLE", "AUTHORIZE", "TUTORIAL_FINISH", "START_PAY", "FINISH_PAY"],
                  gt = (P = "FINISH_PAY", R = "START_PAY", ["REGISTER", "START_APP", "RE_ACTIVE"]),
                  yt = ["TICKET", "ENTER_FOREGROUND", "ENTER_BACKGROUND"];
                te(Et, [{
                  key: "getChannelClaimActionList",
                  value: function() {
                    return this.channelClaimActionList
                  }
                }, {
                  key: "getNoClaimActionList",
                  value: function() {
                    return this.noClaimActionList
                  }
                }, {
                  key: "getRealTimeActionList",
                  value: function() {
                    return this.realTimeActionList
                  }
                }, {
                  key: "getTicketInterval",
                  value: function() {
                    return this.ticketInterval
                  }
                }, {
                  key: "getRequestTimeout",
                  value: function() {
                    return this.requestTimeout
                  }
                }, {
                  key: "loadConfig",
                  value: function() {
                    var e, t = this;
                    try {
                      "undefined" != typeof wx && ((e = Ie.getSync(ve)) && this.updateConfig(e), Te({
                        conf_name: "mini_game_sdk_common",
                        conf_key: "config"
                      }).then((function(e) {
                        e && Fe(e) && (t.updateConfig(e), Ie.setSync(ve, e))
                      })))
                    } catch (e) {
                      console.error(e)
                    }
                  }
                }, {
                  key: "updateConfig",
                  value: function(e) {
                    e.channelClaimActionList && qe(e.channelClaimActionList) && (this.channelClaimActionList = e.channelClaimActionList), e.noClaimActionList && qe(e.noClaimActionList) && (this.noClaimActionList = e.noClaimActionList), e.realTimeActionList && qe(e.realTimeActionList) && (this.realTimeActionList = e.realTimeActionList), e.ticketInterval && "number" == typeof e.ticketInterval && 1 < e.ticketInterval && e.ticketInterval !== this.ticketInterval && (this.ticketInterval = e.ticketInterval, ht.publish(je)), e.requestTimeout && "number" == typeof e.requestTimeout && 5e3 < e.requestTimeout && (this.requestTimeout = e.requestTimeout)
                  }
                }]);
                var _t, mt, kt, bt, St, wt, At = new Et,
                  jt = (wt = !(St = bt = kt = !(mt = _t = !1)), function() {
                    var e, t, n;
                    wt || (wt = !0, (null == (e = Ie.getSync(he)) ? void 0 : e.bg) === we ? _t = !0 : (null == e ? void 0 : e.bg) === Ae && (_t = !1), (null == e ? void 0 : e.fg) === we ? mt = !0 : (null == e ? void 0 : e.fg) === Ae && (mt = !1), (null == e ? void 0 : e.st) === we ? kt = !0 : (null == e ? void 0 : e.st) === Ae && (kt = !1), (null == e ? void 0 : e.ti) === we ? bt = !0 : (null == e ? void 0 : e.ti) === Ae && (bt = !1), Ye.devLog("当前缓存开关 bgOn，fgOn，stOn，tiOn：", _t, mt, kt, bt), kt && ht.publish("START_APP"), bt && (t = function() {
                      St && ht.publish("TICKET")
                    }, n = setInterval(t, 1e3 * At.getTicketInterval()), ht.subscribe(je, (function() {
                      n && clearInterval(n), n = setInterval(t, 1e3 * At.getTicketInterval())
                    }))), wx.onShow((function(e) {
                      if (St = !0, mt) {
                        var t = "";
                        try {
                          1e4 < (t = JSON.stringify(e)).length && (t = JSON.stringify({
                            cut: 1,
                            scene: e.scene
                          }))
                        } catch (e) {}
                        ht.publish("ENTER_FOREGROUND", {
                          enter_options: t
                        })
                      }
                    })), wx.onHide((function() {
                      St = !1, _t && ht.publish("ENTER_BACKGROUND")
                    })))
                  }),
                  It = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};

                function Et() {
                  Z(this, Et), this.channelClaimActionList = gt, this.noClaimActionList = yt, this.realTimeActionList = _e.realTimeActionList, this.ticketInterval = 60, this.requestTimeout = _e.requestTimeout, this.loadConfig()
                }

                function Ot(e) {
                  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
                }
                var xt, Pt = Ot((function() {
                    var e = null;

                    function t(e) {
                      return e && ("object" == X(e) || "function" == typeof e)
                    }

                    function n(e) {
                      if (null !== e && !t(e)) throw new TypeError("Object prototype may only be an Object or null: " + e)
                    }

                    function r() {
                      return null
                    }
                    var i, o = Object,
                      a = !(!o.create && {
                          __proto__: null
                        }
                        instanceof o),
                      s = o.create || (a ? function(e) {
                        return n(e), {
                          __proto__: e
                        }
                      } : function(e) {
                        if (n(e), null === e) throw new SyntaxError("Native Object.create is required to create objects with null prototype");

                        function t() {}
                        return t.prototype = e, new t
                      }),
                      c = o.getPrototypeOf || ([].__proto__ === Array.prototype ? function(e) {
                        return t(e = e.__proto__) ? e : null
                      } : r);
                    return (i = function(u, l) {
                      if (void 0 === (this && this instanceof i ? this.constructor : void 0)) throw new TypeError("Constructor Proxy requires 'new'");
                      if (!t(u) || !t(l)) throw new TypeError("Cannot create proxy with a non-object as target or handler");
                      var f, d = function() {},
                        p = (e = function() {
                          u = null, d = function(e) {
                            throw new TypeError("Cannot perform '".concat(e, "' on a proxy that has been revoked"))
                          }
                        }, setTimeout((function() {
                          e = null
                        }), 0), l);
                      for (f in l = {
                          get: null,
                          set: null,
                          apply: null,
                          construct: null
                        }, p) {
                        if (!(f in l)) throw new TypeError("Proxy polyfill does not support trap '".concat(f, "'"));
                        l[f] = p[f]
                      }
                      "function" == typeof p && (l.apply = p.apply.bind(p));
                      var h, v, g = c(u),
                        y = !1,
                        _ = !1,
                        m = ("function" == typeof u ? (h = function() {
                          var e = this && this.constructor === h,
                            t = Array.prototype.slice.call(arguments);
                          return d(e ? "construct" : "apply"), e && l.construct ? l.construct.call(this, u, t) : !e && l.apply ? l.apply(u, this, t) : e ? (t.unshift(u), new(u.bind.apply(u, t))) : u.apply(this, t)
                        }, y = !0) : u instanceof Array ? (h = [], _ = !0) : h = a || null !== g ? s(g) : {}, l.get ? function(e) {
                          return d("get"), l.get(this, e, h)
                        } : function(e) {
                          return d("get"), this[e]
                        }),
                        k = l.set ? function(e, t) {
                          d("set"), l.set(this, e, t, h)
                        } : function(e, t) {
                          d("set"), this[e] = t
                        },
                        b = o.getOwnPropertyNames(u),
                        S = {};
                      if (b.forEach((function(e) {
                          var t;
                          (y || _) && e in h || (t = {
                            enumerable: !!o.getOwnPropertyDescriptor(u, e).enumerable,
                            get: m.bind(u, e),
                            set: k.bind(u, e)
                          }, o.defineProperty(h, e, t), S[e] = !0)
                        })), b = !0, (y || _) && (v = o.setPrototypeOf || ([].__proto__ === Array.prototype ? function(e, t) {
                          return n(t), e.__proto__ = t, e
                        } : r), g && v(h, g) || (b = !1)), l.get || !b)
                        for (var w in u) S[w] || o.defineProperty(h, w, {
                          get: m.bind(u, w)
                        });
                      return o.seal(u), o.seal(h), h
                    }).revocable = function(t, n) {
                      return {
                        proxy: new i(t, n),
                        revoke: e
                      }
                    }, i
                  })),
                  Rt = {};
                try {
                  xt = xt || Pt()
                } catch (re) {
                  re = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(re);
                  Lt(re)
                }

                function Ct(e, t, n, r) {
                  try {
                    xt && null != e && e[t] && (e[t] = new xt(e[t], {
                      apply: function(e, t, i) {
                        r && Tt((function() {
                          r.apply(void 0, H(i))
                        }));
                        var o = !!(null != (o = i[0]) && o.success || null != (o = i[0]) && o.fail);
                        return o && ["success", "fail"].forEach((function(e) {
                          if (i[0][e]) try {
                            i[0][e] = new xt(i[0][e], {
                              apply: function(t, r, o) {
                                return Tt((function() {
                                  n.apply(void 0, [e, i[0]].concat(H(o)))
                                })), t.apply(r, o)
                              }
                            })
                          } catch (e) {
                            Lt(e)
                          }
                        })), e = e.apply(t, i), !o && e && "[object Promise]" === Object.prototype.toString.call(e) ? e.then((function(e) {
                          return Tt((function() {
                            n("success", i[0], e)
                          })), e
                        })).catch((function(e) {
                          throw Tt((function() {
                            n("fail", i[0], e)
                          })), e
                        })) : e
                      }
                    }))
                  } catch (e) {
                    Lt(e)
                  }
                }

                function Nt(e, t, n) {
                  try {
                    xt && null != e && e[t] && (e[t] = new xt(e[t], {
                      apply: function(e, t, r) {
                        var i = "function" == typeof r[0];
                        if (i) try {
                          r[0] = new xt(r[0], {
                            apply: function(e, t, r) {
                              var i = e.call.apply(e, [t].concat(H(r)));
                              return Tt((function() {
                                n(i)
                              })), i
                            }
                          })
                        } catch (e) {
                          Lt(e)
                        }
                        var o = e.call.apply(e, [t].concat(H(r)));
                        return i || Tt((function() {
                          n(o)
                        })), o
                      }
                    }))
                  } catch (e) {
                    Lt(e)
                  }
                }

                function Mt(e, t, n, r, i) {
                  var o = 1 < arguments.length && void 0 !== t ? t : "",
                    a = 2 < arguments.length ? n : void 0,
                    s = 3 < arguments.length && void 0 !== r ? r : [],
                    c = 4 < arguments.length ? i : void 0;
                  try {
                    xt && null != e && e[o] && (e[o] = new xt(e[o], {
                      apply: function(e, t, n) {
                        var r = e.call.apply(e, [t].concat(H(n)));
                        return a && Rt[o] || (Tt((function() {
                          null != c && c(r)
                        })), s.forEach((function(e) {
                          var t = e.eventName,
                            n = e.isAsync;
                          e = e.proxyEvent, (n ? Ct : Nt)(r, t, e)
                        }))), a && (Rt[o] = !0), r
                      }
                    }))
                  } catch (e) {
                    Lt(e)
                  }
                }

                function Tt(e) {
                  try {
                    e()
                  } catch (e) {
                    Lt(e)
                  }
                }

                function Lt(e) {
                  Ce({
                    log_type: "PROXY_ERROR",
                    message: null == e ? void 0 : e.message,
                    err_stack: null == e ? void 0 : e.stack
                  })
                }
                var Dt = "SHARE",
                  Ut = R,
                  qt = P,
                  Bt = (Ht = !1, function() {
                    Ht || (Ht = !0, Ct(wx, "login", (function(e) {
                      "success" === e && ht.publish("LOGIN")
                    })), Nt(wx, "onAddToFavorites", (function() {
                      ht.publish("ADD_TO_WISHLIST")
                    })), Nt(wx, "onShareTimeline", (function() {
                      ht.publish(Dt, {
                        target: "TIME_LINE",
                        trigger: "MENU"
                      })
                    })), Nt(wx, "onShareAppMessage", (function() {
                      ht.publish(Dt, {
                        target: "APP_MESSAGE",
                        trigger: "MENU"
                      })
                    })), Nt(wx, "shareAppMessage", (function() {
                      ht.publish(Dt, {
                        target: "APP_MESSAGE",
                        trigger: "BUTTON"
                      })
                    })), Mt(wx, "createGameClubButton", !1, [{
                      isAsync: !1,
                      eventName: "onTap",
                      proxyEvent: function() {
                        ht.publish("TAP_GAME_CLUB")
                      }
                    }], (function() {
                      ht.publish("CREATE_GAME_CLUB")
                    })), Mt(wx, "getGameServerManager", !0, [{
                      isAsync: !0,
                      eventName: "createRoom",
                      proxyEvent: function(e) {
                        "success" === e && ht.publish("CREATE_GAME_ROOM")
                      }
                    }, {
                      isAsync: !0,
                      eventName: "joinRoom",
                      proxyEvent: function(e) {
                        "success" === e && ht.publish("JOIN_GAME_ROOM")
                      }
                    }]), Ct(wx, "requestMidasPayment", (function(e, t) {
                      ht.publish(qt, {
                        status: "success" === e ? "SUCCESS" : "FAIL",
                        quantity: (null == t ? void 0 : t.buyQuantity) || 0,
                        mode: (null == t ? void 0 : t.mode) || "",
                        platform: (null == t ? void 0 : t.platform) || "",
                        no: (null == t ? void 0 : t.outTradeNo) || "",
                        payType: "Midas"
                      })
                    }), (function(e) {
                      ht.publish(Ut, {
                        quantity: (null == e ? void 0 : e.buyQuantity) || 0,
                        mode: (null == e ? void 0 : e.mode) || "",
                        platform: (null == e ? void 0 : e.platform) || "",
                        no: (null == e ? void 0 : e.outTradeNo) || "",
                        payType: "Midas"
                      })
                    })), Ct(wx, "requestMidasPaymentGameItem", (function(e, t) {
                      t = (t || {}).signData, ht.publish(qt, {
                        status: "success" === e ? "SUCCESS" : "FAIL",
                        quantity: (null == t ? void 0 : t.buyQuantity) || 0,
                        mode: (null == t ? void 0 : t.mode) || "",
                        platform: (null == t ? void 0 : t.platform) || "",
                        no: (null == t ? void 0 : t.outTradeNo) || "",
                        p: (null == t ? void 0 : t.goodsPrice) || 0,
                        productId: (null == t ? void 0 : t.productId) || "",
                        payType: "MidasGameItem"
                      })
                    }), (function(e) {
                      e = (e || {}).signData, ht.publish(Ut, {
                        quantity: (null == e ? void 0 : e.buyQuantity) || 0,
                        mode: (null == e ? void 0 : e.mode) || "",
                        platform: (null == e ? void 0 : e.platform) || "",
                        no: (null == e ? void 0 : e.outTradeNo) || "",
                        p: (null == e ? void 0 : e.goodsPrice) || 0,
                        productId: (null == e ? void 0 : e.productId) || "",
                        payType: "MidasGameItem"
                      })
                    })))
                  }),
                  Gt = (te(Wt, null, [{
                    key: "isEmpty",
                    value: function(e) {
                      return !e || "" === e.trim()
                    }
                  }, {
                    key: "format",
                    value: function(e) {
                      for (var t = arguments.length, n = new Array(1 < t ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                      return e.replace(/\${(\d+)}/g, (function(e, t) {
                        return n[t]
                      }))
                    }
                  }, {
                    key: "customStringify",
                    value: function(e) {
                      var t = [];
                      try {
                        return JSON.stringify(e, (function(e, n) {
                          if (void 0 === n) return "undefined";
                          if ("object" == X(n) && null !== n) {
                            if (-1 !== t.indexOf(n)) return "[Circular]";
                            t.push(n)
                          }
                          return "bigint" == typeof n ? n.toString() : n
                        }))
                      } catch (e) {
                        return "[Param Error]"
                      }
                    }
                  }]), Wt),
                  Ft = /^([a-zA-Z][a-zA-Z\d_]{0,63})$/i,
                  Jt = /^ams_reserved_(.*)/i;
                te(zt, null, [{
                  key: "validateActionType",
                  value: function(e) {
                    return Gt.isEmpty(e) ? (Ye.error(zt.ERROR_ACTION_TYPE_NULL), !1) : !!Ft.test(e) || (Ye.error(zt.ERROR_ACTION_TYPE_INVALID), !1)
                  }
                }, {
                  key: "validateActionParam",
                  value: function(e) {
                    if (e) {
                      if (!Fe(e)) return Ye.error(zt.ERROR_ACTION_PARAM_IS_NOT_OBJECT), !1;
                      for (var t in e) {
                        if (Gt.isEmpty(t)) return Ye.error(zt.ERROR_ACTION_PARAM_KEY_NULL), !1;
                        if (!Ft.test(t)) return Ye.error(zt.ERROR_ACTION_PARAM_KEY_INVALID), !1;
                        Jt.test(t) && Ye.warn(zt.WARN_ACTION_PARAM_KEY_RESERVED);
                        var n = e[t];
                        if (!zt.isValidValue(n)) return Ye.error(Gt.format(zt.ERROR_ACTION_PARAM_VALUE_INVALID, t, n)), !1;
                        if (qe(n)) {
                          if (!zt.isValidArrayValue(n)) {
                            for (var r = 0; r < n.length; r++) Ye.error(Gt.format(zt.ERROR_ACTION_PARAM_VALUE_ARRAY_INVALID, t, Gt.customStringify(n), r, n[r]));
                            return !1
                          }
                          if (!zt.checkArrayElementTypes(n)) return Ye.error(zt.ERROR_ACTION_PARAM_VALUE_ARRAY_TYPE_UNUNIQUE), !1
                        }
                      }
                    }
                    return !0
                  }
                }, {
                  key: "isValidValue",
                  value: function(e) {
                    return null == e || "string" == typeof e || "number" == typeof e || "boolean" == typeof e || qe(e)
                  }
                }, {
                  key: "isValidArrayValue",
                  value: function(e) {
                    for (var t = 0; t < e.length; t++) {
                      var n = e[t];
                      if ("string" != typeof n && "number" != typeof n && "boolean" != typeof n) return !1
                    }
                    return !0
                  }
                }, {
                  key: "checkArrayElementTypes",
                  value: function(e) {
                    if (e && !(e.length <= 1))
                      for (var t = X(e[0]), n = 1; n < e.length; n++)
                        if (X(e[n]) !== t) return !1;
                    return !0
                  }
                }]);
                var Ht, $t = zt;

                function zt() {
                  Z(this, zt)
                }

                function Wt() {
                  Z(this, Wt)
                }

                function Vt(e, t) {
                  var n = (65535 & e) + (65535 & t);
                  return (e >> 16) + (t >> 16) + (n >> 16) << 16 | 65535 & n
                }

                function Kt(e, t, n, r, i, o) {
                  return Vt((t = Vt(Vt(t, e), Vt(r, o))) << i | t >>> 32 - i, n)
                }

                function Qt(e, t, n, r, i, o, a) {
                  return Kt(t & n | ~t & r, e, t, i, o, a)
                }

                function Yt(e, t, n, r, i, o, a) {
                  return Kt(t & r | n & ~r, e, t, i, o, a)
                }

                function Xt(e, t, n, r, i, o, a) {
                  return Kt(t ^ n ^ r, e, t, i, o, a)
                }

                function Zt(e, t, n, r, i, o, a) {
                  return Kt(n ^ (t | ~r), e, t, i, o, a)
                }

                function en(e, t) {
                  e[t >> 5] |= 128 << t % 32, e[14 + (t + 64 >>> 9 << 4)] = t;
                  for (var n, r, i, o, a = 1732584193, s = -271733879, c = -1732584194, u = 271733878, l = 0; l < e.length; l += 16) a = Qt(n = a, r = s, i = c, o = u, e[l], 7, -680876936), u = Qt(u, a, s, c, e[l + 1], 12, -389564586), c = Qt(c, u, a, s, e[l + 2], 17, 606105819), s = Qt(s, c, u, a, e[l + 3], 22, -1044525330), a = Qt(a, s, c, u, e[l + 4], 7, -176418897), u = Qt(u, a, s, c, e[l + 5], 12, 1200080426), c = Qt(c, u, a, s, e[l + 6], 17, -1473231341), s = Qt(s, c, u, a, e[l + 7], 22, -45705983), a = Qt(a, s, c, u, e[l + 8], 7, 1770035416), u = Qt(u, a, s, c, e[l + 9], 12, -1958414417), c = Qt(c, u, a, s, e[l + 10], 17, -42063), s = Qt(s, c, u, a, e[l + 11], 22, -1990404162), a = Qt(a, s, c, u, e[l + 12], 7, 1804603682), u = Qt(u, a, s, c, e[l + 13], 12, -40341101), c = Qt(c, u, a, s, e[l + 14], 17, -1502002290), a = Yt(a, s = Qt(s, c, u, a, e[l + 15], 22, 1236535329), c, u, e[l + 1], 5, -165796510), u = Yt(u, a, s, c, e[l + 6], 9, -1069501632), c = Yt(c, u, a, s, e[l + 11], 14, 643717713), s = Yt(s, c, u, a, e[l], 20, -373897302), a = Yt(a, s, c, u, e[l + 5], 5, -701558691), u = Yt(u, a, s, c, e[l + 10], 9, 38016083), c = Yt(c, u, a, s, e[l + 15], 14, -660478335), s = Yt(s, c, u, a, e[l + 4], 20, -405537848), a = Yt(a, s, c, u, e[l + 9], 5, 568446438), u = Yt(u, a, s, c, e[l + 14], 9, -1019803690), c = Yt(c, u, a, s, e[l + 3], 14, -187363961), s = Yt(s, c, u, a, e[l + 8], 20, 1163531501), a = Yt(a, s, c, u, e[l + 13], 5, -1444681467), u = Yt(u, a, s, c, e[l + 2], 9, -51403784), c = Yt(c, u, a, s, e[l + 7], 14, 1735328473), a = Xt(a, s = Yt(s, c, u, a, e[l + 12], 20, -1926607734), c, u, e[l + 5], 4, -378558), u = Xt(u, a, s, c, e[l + 8], 11, -2022574463), c = Xt(c, u, a, s, e[l + 11], 16, 1839030562), s = Xt(s, c, u, a, e[l + 14], 23, -35309556), a = Xt(a, s, c, u, e[l + 1], 4, -1530992060), u = Xt(u, a, s, c, e[l + 4], 11, 1272893353), c = Xt(c, u, a, s, e[l + 7], 16, -155497632), s = Xt(s, c, u, a, e[l + 10], 23, -1094730640), a = Xt(a, s, c, u, e[l + 13], 4, 681279174), u = Xt(u, a, s, c, e[l], 11, -358537222), c = Xt(c, u, a, s, e[l + 3], 16, -722521979), s = Xt(s, c, u, a, e[l + 6], 23, 76029189), a = Xt(a, s, c, u, e[l + 9], 4, -640364487), u = Xt(u, a, s, c, e[l + 12], 11, -421815835), c = Xt(c, u, a, s, e[l + 15], 16, 530742520), a = Zt(a, s = Xt(s, c, u, a, e[l + 2], 23, -995338651), c, u, e[l], 6, -198630844), u = Zt(u, a, s, c, e[l + 7], 10, 1126891415), c = Zt(c, u, a, s, e[l + 14], 15, -1416354905), s = Zt(s, c, u, a, e[l + 5], 21, -57434055), a = Zt(a, s, c, u, e[l + 12], 6, 1700485571), u = Zt(u, a, s, c, e[l + 3], 10, -1894986606), c = Zt(c, u, a, s, e[l + 10], 15, -1051523), s = Zt(s, c, u, a, e[l + 1], 21, -2054922799), a = Zt(a, s, c, u, e[l + 8], 6, 1873313359), u = Zt(u, a, s, c, e[l + 15], 10, -30611744), c = Zt(c, u, a, s, e[l + 6], 15, -1560198380), s = Zt(s, c, u, a, e[l + 13], 21, 1309151649), a = Zt(a, s, c, u, e[l + 4], 6, -145523070), u = Zt(u, a, s, c, e[l + 11], 10, -1120210379), c = Zt(c, u, a, s, e[l + 2], 15, 718787259), s = Zt(s, c, u, a, e[l + 9], 21, -343485551), a = Vt(a, n), s = Vt(s, r), c = Vt(c, i), u = Vt(u, o);
                  return [a, s, c, u]
                }

                function tn(e) {
                  for (var t = "", n = 32 * e.length, r = 0; r < n; r += 8) t += String.fromCharCode(e[r >> 5] >>> r % 32 & 255);
                  return t
                }

                function nn(e) {
                  var t = [];
                  for (t[(e.length >> 2) - 1] = void 0, r = 0; r < t.length; r += 1) t[r] = 0;
                  for (var n = 8 * e.length, r = 0; r < n; r += 8) t[r >> 5] |= (255 & e.charCodeAt(r / 8)) << r % 32;
                  return t
                }

                function rn(e) {
                  for (var t, n = "0123456789abcdef", r = "", i = 0; i < e.length; i += 1) t = e.charCodeAt(i), r += n.charAt(t >>> 4 & 15) + n.charAt(15 & t);
                  return r
                }

                function on(e) {
                  return unescape(encodeURIComponent(e))
                }

                function an(e) {
                  return tn(en(nn(e = on(e)), 8 * e.length))
                }

                function sn(e, t) {
                  e = on(e), t = on(t);
                  var n, r = nn(e),
                    i = [],
                    o = [];
                  for (i[15] = o[15] = void 0, 16 < r.length && (r = en(r, 8 * e.length)), n = 0; n < 16; n += 1) i[n] = 909522486 ^ r[n], o[n] = 1549556828 ^ r[n];
                  return e = en(i.concat(nn(t)), 512 + 8 * t.length), tn(en(o.concat(e), 640))
                }

                function cn(e, t, n) {
                  return t ? n ? sn(t, e) : rn(sn(t, e)) : n ? an(e) : rn(an(e))
                }
                $t.ERROR_ACTION_TYPE_NULL = "在track方法中，action_type参数不能为空！", $t.ERROR_ACTION_TYPE_INVALID = "在track方法中，action_type参数只能包含字母、数字和下划线，且只能以字母开头，长度不能超过64个字符！", $t.ERROR_ACTION_PARAM_KEY_NULL = "在track方法中，action_param参数的key不能为空！", $t.ERROR_ACTION_PARAM_KEY_INVALID = "在track方法中，action_param参数的key只能包含字母、数字和下划线，且不能以数字开头，长度不能超过64个字符！", $t.WARN_ACTION_PARAM_KEY_RESERVED = "SDK内部预留参数的key均以'ams_reserved_'开头，该参数的值会被SDK内部覆盖，请不要使用！", $t.ERROR_ACTION_PARAM_VALUE_INVALID = "在track方法中，action_param参数的value必须是String/Number/Boolean/Array中的一种！[key=${0}, value=${1}]", $t.ERROR_ACTION_PARAM_VALUE_ARRAY_INVALID = "在track方法中，如果action_param参数中的某个元素的value是Array，那么这个Array中的每个元素必须是String/Number/Boolean中的一种！[key=${0}, value=${1}, 数组的第${2}个元素为${3}]", $t.ERROR_ACTION_PARAM_VALUE_ARRAY_TYPE_UNUNIQUE = "在track方法中，如果action_param参数中的某个元素的value是Array，那么这个Array中所有元素的类型必须是同一种！", $t.ERROR_ACTION_PARAM_IS_NOT_OBJECT = "action_param 参数不是Object", R = It, (P = Pt = {
                  exports: {}
                }).exports ? P.exports = cn : R.md5 = cn;
                var un = Ot(Pt.exports);

                function ln(e) {
                  var t;
                  return e.length < 2 ? (t = e.charCodeAt(0)) < 128 ? e : t < 2048 ? hn(192 | t >>> 6) + hn(128 | 63 & t) : hn(224 | t >>> 12 & 15) + hn(128 | t >>> 6 & 63) + hn(128 | 63 & t) : (t = 65536 + 1024 * (e.charCodeAt(0) - 55296) + (e.charCodeAt(1) - 56320), hn(240 | t >>> 18 & 7) + hn(128 | t >>> 12 & 63) + hn(128 | t >>> 6 & 63) + hn(128 | 63 & t))
                }

                function fn(e, t, n, r) {
                  for (var i, o = 1 < r ? void 0 : r ? kn(t, n) : t, a = e.length - 1; 0 <= a; a--)(i = e[a]) && (o = (r ? i(t, n, o) : i(o)) || o);
                  r && o && mn(t, n, o)
                }
                It = "function" == typeof btoa, P = "function" == typeof Buffer, "function" == typeof TextDecoder && new TextDecoder;
                var dn = "function" == typeof TextEncoder ? new TextEncoder : void 0,
                  pn = Array.prototype.slice.call("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="),
                  hn = (pn.forEach((function(e, t) {
                    return t
                  })), String.fromCharCode.bind(String)),
                  vn = ("function" == typeof Uint8Array.from && Uint8Array.from.bind(Uint8Array), It ? function(e) {
                    return btoa(e)
                  } : P ? function(e) {
                    return Buffer.from(e, "binary").toString("base64")
                  } : function(e) {
                    for (var t, n, r, i = "", o = e.length % 3, a = 0; a < e.length;) {
                      if (255 < (t = e.charCodeAt(a++)) || 255 < (n = e.charCodeAt(a++)) || 255 < (r = e.charCodeAt(a++))) throw new TypeError("invalid character found");
                      i += pn[(t = t << 16 | n << 8 | r) >> 18 & 63] + pn[t >> 12 & 63] + pn[t >> 6 & 63] + pn[63 & t]
                    }
                    return o ? i.slice(0, o - 3) + "===".substring(o) : i
                  }),
                  gn = P ? function(e) {
                    return Buffer.from(e).toString("base64")
                  } : function(e) {
                    for (var t = [], n = 0, r = e.length; n < r; n += 4096) t.push(hn.apply(null, e.subarray(n, n + 4096)));
                    return vn(t.join(""))
                  },
                  yn = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
                  _n = P ? function(e) {
                    return Buffer.from(e, "utf8").toString("base64")
                  } : dn ? function(e) {
                    return gn(dn.encode(e))
                  } : function(e) {
                    return vn(e.replace(yn, ln))
                  },
                  mn = Object.defineProperty,
                  kn = Object.getOwnPropertyDescriptor;
                te(Sn, [{
                  key: "batchSend",
                  value: function() {
                    var e, t, n = this.queueManager.getReportableActions(this.reportThreshold);
                    n.length >= this.reportThreshold || (t = (null == (e = this.configManager) ? void 0 : e.getRealTimeActionList()) || _e.realTimeActionList, n.some((function(e) {
                      return -1 < t.indexOf(e.action_type) && !e.is_retry
                    }))) ? this.executeSend() : this.triggerExecuteSend(), this.startInspectTimer()
                  }
                }, {
                  key: "flushSend",
                  value: function() {
                    this.executeSend()
                  }
                }, {
                  key: "executeSend",
                  value: function() {
                    var e = this;
                    if (Sn.requestConcurrency <= Sn.currentRequestCount) this.isNeedContinueSend = !0;
                    else {
                      this.isNeedContinueSend = !1;
                      var t = (Sn.requestConcurrency - Sn.currentRequestCount) * this.cgiBatchSize,
                        n = this.queueManager.getReportableActions(t),
                        r = this.getBaseInfo();
                      if (r.openid || r.unionid || (Ye.warn("请尽快调用 setOpenId 或 setUnionId 方法设置用户ID！"), n = n.filter((function(e) {
                          return null == e ? void 0 : e.ad_trace_id
                        }))), !(n.length <= 0)) {
                        t < this.queueManager.getReportableActionsLength() && (this.isNeedContinueSend = !0), Sn.currentRequestCount += Math.ceil(n.length / this.cgiBatchSize);
                        for (var i = [], o = 0; o < n.length; o += this.cgiBatchSize) {
                          var a = this.generateActionReportParams(n.slice(o, o + this.cgiBatchSize));
                          i.push(this.report(a))
                        }
                        Promise.all(i).then((function(t) {
                          t = t.some((function(e) {
                            return 0 <= e
                          })), e.isNeedContinueSend && t && e.executeSend()
                        })).catch((function(t) {
                          Ye.error(t), e.reportLog({
                            message: "executeSend catch: ".concat(t.message),
                            log_type: me,
                            err_stack: t.stack
                          })
                        }))
                      }
                    }
                  }
                }, {
                  key: "generateActionReportParams",
                  value: function(e) {
                    var t = [],
                      n = [],
                      r = this.getBaseInfo();
                    return e.forEach((function(e) {
                      n.push(e.action_id), delete(e = Object.assign({}, e)).inner_status, t.push(e)
                    })), {
                      data: {
                        info: r,
                        actions: t
                      },
                      actionIdList: n
                    }
                  }
                }, {
                  key: "dealSuccessData",
                  value: function(e, t) {
                    -1 < [51001, 51003].indexOf(null == e ? void 0 : e.code) ? this.queueManager.updateActionsForReportFail(t) : this.queueManager.removeActions(t), 0 !== (null == e ? void 0 : e.code) && (this.reportLog({
                      log_type: ke,
                      code: null == e ? void 0 : e.code,
                      message: "trace_id: ".concat(null == e ? void 0 : e.trace_id, "，msg: ").concat(null == e ? void 0 : e.message)
                    }), Ye.error("上报失败：", e))
                  }
                }, {
                  key: "dealFailData",
                  value: function(e, t) {
                    this.queueManager.updateActionsForReportFail(t), this.reportLog({
                      log_type: ke,
                      code: e.code,
                      message: e.message
                    }), Ye.error("上报失败：", e)
                  }
                }, {
                  key: "report",
                  value: function(e) {
                    var t = this,
                      n = e.data,
                      r = e.actionIdList;
                    return this.queueManager.updateActionsForReporting(r), Ye.debug && (Ye.info("上报行为类型: ", "【".concat(n.actions.map((function(e) {
                      return e.action_type
                    })).join("、"), "】")), Ye.info("上报请求参数: ", n)), new Promise((function(e) {
                      var i, o, a, s, c, u = Date.now();
                      try {
                        var l = function(e) {
                            var t = "",
                              n = null == e ? void 0 : e.appid,
                              r = null == e ? void 0 : e.secret_key,
                              i = null == e ? void 0 : e.sdk_version;
                            if (e = null == e ? void 0 : e.timestamp, n && r && i && e && 32 === r.length)
                              for (var o = un(i + n + e), a = 0; a < 32; a++) t += (a % 2 == 0 ? r : o)[a];
                            return t
                          }({
                            appid: null == (c = null == n ? void 0 : n.info) ? void 0 : c.appid,
                            secret_key: null == (i = null == n ? void 0 : n.info) ? void 0 : i.secret_key,
                            sdk_version: null == (o = null == n ? void 0 : n.info) ? void 0 : o.sdk_version,
                            timestamp: u
                          }),
                          f = function(e, t) {
                            return 1 < arguments.length && void 0 !== t && t ? _n(e).replace(/=/g, "").replace(/[+\/]/g, (function(e) {
                              return "+" == e ? "-" : "_"
                            })) : _n(e)
                          }(JSON.stringify(n)),
                          d = {
                            "Client-Time": u,
                            "Sign-Value": un(f + (null == (a = null == n ? void 0 : n.info) ? void 0 : a.user_action_set_id) + (null == (s = null == n ? void 0 : n.info) ? void 0 : s.secret_key) + l),
                            "Sign-Version": _e.signVersion,
                            "content-type": "text/plain;charset=UTF-8"
                          },
                          p = f
                      } catch (l) {
                        d = {
                          "Client-Time": u
                        }, p = n, t.reportLog({
                          log_type: "SIGN_ERROR",
                          message: "sign error msg: ".concat(null == l ? void 0 : l.message),
                          err_stack: null == l ? void 0 : l.stack
                        }), Ye.error(l)
                      }
                      wx.request({
                        url: "https://api.datanexus.qq.com/data-nexus-cgi/miniprogram",
                        method: "POST",
                        timeout: (null == (c = t.configManager) ? void 0 : c.getRequestTimeout()) || _e.requestTimeout,
                        header: d,
                        data: p,
                        success: function(n) {
                          Ye.devLog("上报接口返回码:", null == (i = null == n ? void 0 : n.data) ? void 0 : i.code);
                          var i = (null == (i = null == n ? void 0 : n.header) ? void 0 : i["Server-Time"]) || -1;
                          if (Ne.revise(i), --Sn.currentRequestCount, 200 === (null == n ? void 0 : n.statusCode)) t.dealSuccessData(null == n ? void 0 : n.data, r), e((null == n ? void 0 : n.data).code);
                          else {
                            i = "";
                            try {
                              i = "object" == X(null == n ? void 0 : n.data) ? JSON.stringify(null == n ? void 0 : n.data) : null == n ? void 0 : n.data
                            } catch (n) {
                              Ye.error(n)
                            }
                            n = {
                              code: "number" == typeof(null == n ? void 0 : n.statusCode) ? -1 * n.statusCode : -888,
                              message: "statusCode: ".concat(null == n ? void 0 : n.statusCode, ", data: ").concat(i)
                            }, t.dealFailData(n, r), e(n.code)
                          }
                        },
                        fail: function(n) {
                          Ye.devLog("上报失败:", n), --Sn.currentRequestCount, n = {
                            code: "number" == typeof(null == n ? void 0 : n.errno) ? -1 * n.errno : -999,
                            message: null == n ? void 0 : n.errMsg
                          }, t.dealFailData(n, r), e(n.code)
                        }
                      })
                    }))
                  }
                }, {
                  key: "startInspectTimer",
                  value: function() {
                    var e = this;
                    clearTimeout(this.inspectTimer), this.inspectTimer = setTimeout((function() {
                      Sn.requestConcurrency <= Sn.currentRequestCount && (Sn.currentRequestCount = Sn.requestConcurrency - 1), e.executeSend(), e.startInspectTimer()
                    }), 1e3 * this.inspectDelay)
                  }
                }], [{
                  key: "setRequestConcurrency",
                  value: function(e) {
                    "number" == typeof e ? e < 1 ? Ye.error("网络请求最大并发量不能小于1") : 10 < e ? Ye.error("网络请求最大并发量不能大于10") : Sn.requestConcurrency = e : Ye.error("网络请求最大并发量需设置为数字")
                  }
                }]);
                var bn = Sn;

                function Sn(e) {
                  var t = this;
                  Z(this, Sn), this.cgiBatchSize = _e.cgiBatchSize, this.reportThreshold = _e.reportThreshold, this.reportDelay = _e.reportDelay, this.triggerExecuteSend = function(e, t) {
                    var n, r = 1 < arguments.length && void 0 !== t ? t : 0,
                      i = [];
                    return function() {
                      for (var t = arguments.length, o = new Array(t), a = 0; a < t; a++) o[a] = arguments[a];
                      return clearTimeout(n), n = setTimeout((function() {
                        var t = e.apply(void 0, o);
                        i.forEach((function(e) {
                          return e(t)
                        })), i = []
                      }), r), new Promise((function(e) {
                        return i.push(e)
                      }))
                    }
                  }((function() {
                    t.executeSend()
                  }), 1e3 * this.reportDelay), this.inspectDelay = _e.inspectDelay, this.inspectTimer = void 0, this.isNeedContinueSend = !1, this.getBaseInfo = e.getBaseInfo, this.reportLog = e.reportLog, this.queueManager = e.queueManager, this.configManager = e.configManager, this.flushSend(), this.startInspectTimer()
                }
                bn.currentRequestCount = 0, bn.requestConcurrency = _e.requestConcurrency, fn([et], bn.prototype, "batchSend", 1), fn([et], bn.prototype, "flushSend", 1), fn([et], bn.prototype, "executeSend", 1), te(Pn, [{
                  key: "install",
                  value: function(e, t) {
                    function n(t) {
                      ht.subscribe(t, function(t, n) {
                        var r = 1 < arguments.length && void 0 !== n ? n : {};
                        return function(n) {
                          e.track(t, Object.assign(r || {}, 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : {}, J(J({}, Ln, !0), Dn, n)))
                        }
                      }(t))
                    }
                    n("TICKET"), n("START_APP"), n("ENTER_FOREGROUND"), n("ENTER_BACKGROUND"), "all" === t && (n("LOGIN"), n("ADD_TO_WISHLIST"), n("SHARE"), n("CREATE_GAME_CLUB"), n("TAP_GAME_CLUB"), n("CREATE_GAME_ROOM"), n("JOIN_GAME_ROOM"), n("START_PAY"), n("FINISH_PAY"))
                  }
                }]);
                var wn = Pn;
                te(xn, [{
                  key: "onPurchase",
                  value: function(e) {
                    "number" != typeof e && Ye.warn("付费金额需要为数字"), e <= 0 && Ye.warn("付费金额需要大于0"), this.wrapTrack("PURCHASE", {
                      value: e
                    })
                  }
                }, {
                  key: "onEnterForeground",
                  value: function() {
                    this.wrapTrack("ENTER_FOREGROUND")
                  }
                }, {
                  key: "onEnterBackground",
                  value: function() {
                    this.wrapTrack("ENTER_BACKGROUND")
                  }
                }, {
                  key: "onAppStart",
                  value: function() {
                    this.wrapTrack("START_APP")
                  }
                }, {
                  key: "onAppQuit",
                  value: function() {
                    this.wrapTrack("APP_QUIT")
                  }
                }, {
                  key: "onAddToWishlist",
                  value: function() {
                    this.wrapTrack("ADD_TO_WISHLIST")
                  }
                }, {
                  key: "wrapTrack",
                  value: function(e, t) {
                    this.track(e, Object.assign(t || {}, J({}, this.special_method_symbol, 1)))
                  }
                }]), W(On, xn), jn = V(On), te(On, [{
                  key: "onRegister",
                  value: function() {
                    this.wrapTrack("REGISTER")
                  }
                }, {
                  key: "onCreateRole",
                  value: function(e) {
                    e && "string" != typeof e && Ye.warn("角色名称需要为字符串"), this.wrapTrack("CREATE_ROLE", e ? {
                      name: e
                    } : {})
                  }
                }, {
                  key: "onTutorialFinish",
                  value: function() {
                    this.wrapTrack("TUTORIAL_FINISH")
                  }
                }]), R = On;
                var An, jn, In = "（如果确认无误，请忽略该提示）",
                  En = (An = [], {
                    requestActionList: function() {
                      try {
                        Te({
                          conf_name: "data_nexus_common",
                          conf_key: "action_types"
                        }).then((function(e) {
                          qe(e) && (An = e)
                        }))
                      } catch (e) {
                        Ye.error(e)
                      }
                    },
                    getActionList: function() {
                      return An
                    }
                  });

                function On() {
                  return Z(this, On), jn.apply(this, arguments)
                }

                function xn() {
                  Z(this, xn), this.special_method_symbol = Symbol("special_method_symbol")
                }

                function Pn() {
                  Z(this, Pn)
                }

                function Rn(e) {
                  try {
                    e && !/^[a-zA-Z0-9_\-]+$/.test(e) && Ye.warn("通过SDK上报的openid：".concat(e, "可能有误，请检查openid是否正确！").concat(In))
                  } catch (e) {
                    Ye.error(e)
                  }
                }

                function Cn(e, t, n, r) {
                  for (var i, o = 1 < r ? void 0 : r ? Mn(t, n) : t, a = e.length - 1; 0 <= a; a--)(i = e[a]) && (o = (r ? i(t, n, o) : i(o)) || o);
                  r && o && Nn(t, n, o)
                }
                var Nn = Object.defineProperty,
                  Mn = Object.getOwnPropertyDescriptor,
                  Tn = Symbol("initializedInstance"),
                  Ln = Symbol("autoTrack"),
                  Dn = Symbol("actionTime");
                W(Bn, R), Un = V(Bn), te(Bn, [{
                  key: "track",
                  value: function(e, t) {
                    var n = $t.validateActionType(e),
                      r = $t.validateActionParam(t);
                    n && r && (this.openid || this.unionid || Ye.warn("缺少 openid 或 unionid"), n = _e.actionParamMaxLength, JSON.stringify(t || {}).length > n ? Ye.error("监测到超过".concat(n, "的上报日志：").concat(e, " ").concat(t)) : (r = !(null == t || !t[Ln]), n = this.createAction(e, t || {}, r), "release" !== (null == (e = Re()) ? void 0 : e.envVersion) && function(e, t) {
                      try {
                        if (!e.is_sdk_auto_track) {
                          var n = e.action_type;
                          try {
                            var r = En.getActionList();
                            if (!r.includes(n)) {
                              var i, o = function(e) {
                                var t, n, r, i, o, a = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                if (a) return r = !(n = !0), {
                                  s: function() {
                                    a = a.call(e)
                                  },
                                  n: function() {
                                    var e = a.next();
                                    return n = e.done, e
                                  },
                                  e: function(e) {
                                    r = !0, t = e
                                  },
                                  f: function() {
                                    try {
                                      n || null == a.return || a.return()
                                    } finally {
                                      if (r) throw t
                                    }
                                  }
                                };
                                if (Array.isArray(e) || (a = $(e))) return a && (e = a), i = 0, {
                                  s: o = function() {},
                                  n: function() {
                                    return i >= e.length ? {
                                      done: !0
                                    } : {
                                      done: !1,
                                      value: e[i++]
                                    }
                                  },
                                  e: function(e) {
                                    throw e
                                  },
                                  f: o
                                };
                                throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                              }(r);
                              try {
                                for (o.s(); !(i = o.n()).done;) {
                                  var a = i.value;
                                  if (function(e, t) {
                                      try {
                                        if (0 === e.length) return t.length;
                                        if (0 === t.length) return e.length;
                                        for (var n = [], r = 0; r <= t.length; r++) n[r] = [r];
                                        for (var i = 0; i <= e.length; i++) n[0][i] = i;
                                        for (var o = 1; o <= t.length; o++)
                                          for (var a = 1; a <= e.length; a++) t.charAt(o - 1) === e.charAt(a - 1) ? n[o][a] = n[o - 1][a - 1] : n[o][a] = Math.min(n[o - 1][a - 1] + 1, n[o][a - 1] + 1, n[o - 1][a] + 1);
                                        return n[t.length][e.length]
                                      } catch (n) {
                                        Ye.error(n)
                                      }
                                    }(a, n) <= parseInt((.3 * a.length).toString())) {
                                    Ye.warn("通过SDK上报的".concat(n, "行为名称可能有误，请检查该行为类型是否为腾讯广告提供的标准行为！").concat(In));
                                    break
                                  }
                                }
                              } catch (n) {
                                o.e(n)
                              } finally {
                                o.f()
                              }
                            }
                          } catch (r) {
                            Ye.error(r)
                          }
                          var s, c, u, l = e;
                          try {
                            ["PURCHASE", "ADD_TO_CART"].includes(l.action_type) && l.action_param && Qe(l.action_param, "value") && ("number" != typeof(null == (s = l.action_param) ? void 0 : s.value) ? Ye.warn("通过SDK上报的".concat(l.action_type, "行为携带的金额参数需要为数字！")) : (null == (c = l.action_param) ? void 0 : c.value) <= 0 ? Ye.warn("通过SDK上报的".concat(l.action_type, "行为携带的金额参数需要大于0！")) : (null == (u = l.action_param) ? void 0 : u.value) < 100 && Ye.warn("通过SDK上报的".concat(l.action_type, "行为携带的金额参数可能有误，金额的单位为‘分’，请检查金额是否正确！").concat(In)))
                          } catch (l) {
                            Ye.error(l)
                          }
                        }
                      } catch (e) {
                        Ye.error(e)
                      }
                    }(n), null != (t = this.queueManage) && t.addAction(n), null != (r = this.actionReporter) && r.batchSend()))
                  }
                }, {
                  key: "flush",
                  value: function() {
                    var e;
                    null != (e = this.actionReporter) && e.flushSend()
                  }
                }, {
                  key: "setOpenId",
                  value: function(e) {
                    var t;
                    e && "string" == typeof e ? (this.openid = e, this.gameInfo.ad_trace_id && !Ie.getSync(ge) && ht.publish("START_APP"), this.flush(), this.saveValidOpenidToStorage(), "release" !== (null == (t = Re()) ? void 0 : t.envVersion) && Rn(e)) : Ye.error("openid 格式错误")
                  }
                }, {
                  key: "setUnionId",
                  value: function(e) {
                    e && "string" == typeof e ? (this.unionid = e, this.flush()) : Ye.error("unionid 格式错误")
                  }
                }, {
                  key: "setUserUniqueId",
                  value: function(e) {
                    e && "string" == typeof e ? this.user_unique_id = e : Ye.error("user_unique_id 格式错误")
                  }
                }, {
                  key: "doReportOnEnterBackground",
                  value: function() {
                    var e = this;
                    wx.onHide((function() {
                      var t;
                      null != (t = e.actionReporter) && t.flushSend(), null != (t = e.queueManage) && t.reportLostNum()
                    }))
                  }
                }, {
                  key: "getTrackBaseInfo",
                  value: function() {
                    var e, t, n = Re();
                    return Object.assign({}, this.deviceInfo, (e = this.config, t = {}, ["user_action_set_id", "appid", "openid", "secret_key", "user_unique_id", "unionid"].forEach((function(n) {
                      Qe(e, n) && (t[n] = e[n])
                    })), t), {
                      local_id: Oe(),
                      sdk_name: this.sdk_name,
                      sdk_version: this.sdk_version,
                      openid: this.openid || Pe(),
                      unionid: this.unionid,
                      user_unique_id: this.user_unique_id,
                      inner_param: {
                        app_env_version: n.envVersion,
                        app_version: n.version
                      }
                    })
                  }
                }, {
                  key: "createAction",
                  value: function(e, t) {
                    var n = 2 < arguments.length && void 0 !== arguments[2] && arguments[2],
                      r = (null != t && t[Ln] && delete t[Ln], Date.now());
                    return null != t && t[Dn] && (r = null == t ? void 0 : t[Dn], delete t[Dn]), r = {
                      action_id: He(),
                      action_param: t,
                      action_time: r,
                      action_type: e,
                      is_retry: !1,
                      is_sdk_auto_track: n,
                      retry_count: 0,
                      revised_action_time: Ne.getRevisedcurrentTimeMillis(),
                      log_id: ++this.log_id,
                      session_id: this.session_id,
                      pkg_channel_id: this.gameInfo.pkg_channel_id,
                      source_scene: this.gameInfo.source_scene,
                      network_type: xe(),
                      ad_trace_id: this.gameInfo.ad_trace_id,
                      channel: this.getChannelByActionType(e)
                    }, null != t && t[this.special_method_symbol] && (this.addActionInnerParam(r, "is_special_method", !0), delete t[this.special_method_symbol]), -1 < At.getChannelClaimActionList().indexOf(e) && this.gameInfo.launch_options && this.addActionInnerParam(r, "launch_options", this.gameInfo.launch_options), r
                  }
                }, {
                  key: "addActionInnerParam",
                  value: function(e, t, n) {
                    e.inner_param && Fe(e.inner_param) ? e.inner_param[t] = n : e.inner_param = J({}, t, n)
                  }
                }, {
                  key: "getChannelByActionType",
                  value: function(e) {
                    var t = "";
                    return -1 < At.getChannelClaimActionList().indexOf(e) ? t = this.gameInfo.channel || "" : -1 < At.getNoClaimActionList().indexOf(e) && (t = "UNKNOWN"), t
                  }
                }, {
                  key: "reportLog",
                  value: function(e) {
                    var t = {
                      user_action_set_id: null == (t = this.config) ? void 0 : t.user_action_set_id,
                      appid: null == (t = this.config) ? void 0 : t.appid,
                      session_id: this.session_id
                    };
                    Ce(Object.assign(t, e))
                  }
                }, {
                  key: "useAutoTrack",
                  value: function() {
                    var e, t;
                    null != (e = this.config) && e.auto_track && (e = !0, (null == (t = Ie.getSync(he)) ? void 0 : t.ap) === we ? e = !0 : (null == t ? void 0 : t.ap) === Ae && (e = !1), "devtools" === Ee().wx_platform && (e = !0), (new wn).install(this, e ? "all" : "lifecycle"), jt(), e && Bt(), this.getAutoProxyRemoteConfig())
                  }
                }, {
                  key: "getAutoProxyRemoteConfig",
                  value: function() {
                    var e, t, n = Ee();
                    n.os && n.os_version && null != (e = this.config) && e.user_action_set_id && (t = {
                      conf_name: "MG",
                      conf_param: {
                        user_action_set_id: null == (e = this.config) ? void 0 : e.user_action_set_id,
                        sdk_version: this.sdk_version,
                        os_type: (null == n ? void 0 : n.os) || "",
                        os_version: function(e) {
                          try {
                            return e && "string" == typeof e ? -1 === (e = e.replace(/\s/g, "")).indexOf(".") ? e : e.split(".").slice(0, 2).join(".") : ""
                          } catch (t) {
                            return e
                          }
                        }(n.os_version),
                        device_brand: (null == n ? void 0 : n.device_brand) || "",
                        weixin_lib_version: (null == n ? void 0 : n.wx_lib_version) || "",
                        weixin_version: (null == n ? void 0 : n.wx_version) || ""
                      }
                    }, new Promise((function(e) {
                      wx.request({
                        method: "POST",
                        url: "https://api.datanexus.qq.com/data-nexus-config/v1/sdk/minigame/get",
                        data: t,
                        timeout: _e.requestTimeout,
                        success: function(t) {
                          Le(t, e, "minigame/get"), Ue(t)
                        },
                        fail: function(e) {
                          De(e, "minigame/get")
                        }
                      })
                    })).then((function(e) {
                      Fe(e) && Ie.setSync(he, e)
                    })))
                  }
                }, {
                  key: "saveValidOpenidToStorage",
                  value: function() {
                    this.openid && /^[a-zA-Z0-9_-]{28,30}$/.test(this.openid) && Ie.setSync(ge, this.openid)
                  }
                }], [{
                  key: "setRequestConcurrency",
                  value: function(e) {
                    bn.setRequestConcurrency(e)
                  }
                }, {
                  key: "setDebug",
                  value: function(e) {
                    Ye.debug = e
                  }
                }]);
                var Un, qn = Bn;

                function Bn(e) {
                  var t, n, r, i, o, a, s;
                  return Z(this, Bn), (t = Un.call(this)).env = "production", t.sdk_version = "1.5.4", t.sdk_name = "@dn-sdk/minigame", t.deviceInfo = {}, t.gameInfo = {}, t.session_id = "", t.log_id = 0, t.inited = !1, null != wx && wx.createCanvas ? (i = _e, Bn[Tn].length >= i.maxSdkInstance ? Ye.error("初始化超过上限") : (r = function(e) {
                    if (Fe(e)) {
                      var t, n = ["user_action_set_id", "secret_key", "appid", "openid", "unionid", "user_unique_id", "auto_track", "auto_attr"];
                      for (t in e) n.includes(t) || Ye.warn("Invalid property '".concat(t, "' found in config"));
                      return "number" != typeof e.user_action_set_id ? "user_action_set_id 参数需为 number 类型" : e.user_action_set_id <= 0 ? "user_action_set_id 参数需大于 0" : "string" != typeof e.secret_key ? "secret_key 参数需为 string 类型" : "" === e.secret_key.trim() ? "缺少 secret_key 参数" : 32 !== e.secret_key.length ? "secret_key 参数需为 32 位字符串" : "string" != typeof e.appid ? "appid 参数需为 string 类型" : "" !== e.appid.trim() || "缺少 appid"
                    }
                    return "初始化参数需为 object 类型"
                  }(e), n = Re(), !0 !== r ? Ye.error(r) : (r = null == n ? void 0 : n.appId) && r !== e.appid ? Ye.error("初始化失败，传入的appid与当前小游戏appid不一致") : (Qe(t.config = e, "auto_track") || (t.config.auto_track = _e.autoTrack), t.openid = e.openid, t.unionid = e.unionid, t.user_unique_id = e.user_unique_id, t.saveValidOpenidToStorage(), r = e.user_action_set_id, Bn[Tn].includes(r) ? Ye.error("请勿重复初始化SDK") : (t.reportLog = t.reportLog.bind(Q(t)), t.getTrackBaseInfo = t.getTrackBaseInfo.bind(Q(t)), t.deviceInfo = Ee(), t.gameInfo = function() {
                    if (!Ze) try {
                      var e = wx.getLaunchOptionsSync(),
                        t = e.query.gdt_vid || "",
                        n = (t ? Ie.setSync(de, t) : t = Ie.getSync(de) || "", JSON.stringify(e));
                      1e4 < n.length && (n = JSON.stringify({
                        cut: 1,
                        scene: e.scene
                      })), Ze = {
                        source_scene: e.scene,
                        pkg_channel_id: e.query.wxgamepro || "",
                        ad_trace_id: t,
                        launch_options: n,
                        channel: (o = null == (r = e) ? void 0 : r.query, Fe(o) ? (i = "", o.gdt_vid || -1 < [1045, 1046, 1084].indexOf(null == r ? void 0 : r.scene) ? i = "TENCENT" : o.clue_token || o.clickid && o.item_id ? i = "BYTEDANCE" : o.callback && "kuaishou" === o.ksChannel ? i = "KUAISHOU" : o.bd_vid || o.ai && o.d && o.q && o.c ? i = "BAIDU" : o.uctrackid ? i = "ALIBABA" : (o.trackid || o.imp || -1 < [1065, 1069, 1194].indexOf(null == r ? void 0 : r.scene) && (o.callback || o.u)) && (i = "OTHERS"), i) : "")
                      }
                    } catch (e) {
                      Ze = {}, Ye.log("获取场景值和渠道号失败", e)
                    }
                    var r, i, o;
                    return Ze
                  }(), t.session_id = He(), t.queueManage = new ft({
                    userActionSetId: r,
                    maxLength: i.maxQueueLength,
                    ogEvents: vt
                  }), t.actionReporter = new bn({
                    getBaseInfo: t.getTrackBaseInfo,
                    reportLog: t.reportLog,
                    queueManager: t.queueManage,
                    configManager: At
                  }), t.inited = !0, Bn[Tn].push(r), t.useAutoTrack(), t.doReportOnEnterBackground(), "release" === (null == n ? void 0 : n.envVersion) ? Ye.info("初始化成功") : (i = {
                    conf_name: "mini_game_sdk_common",
                    conf_key: "version",
                    sdk_version: t.sdk_version,
                    default_download_url: "https://sr-home-1257214331.cos.ap-guangzhou.myqcloud.com/sdk/dn-sdk-minigame/dn-sdk-minigame.zip",
                    fail_handler: function() {
                      t.inited = !1
                    }
                  }, o = i.sdk_version, a = i.default_download_url, s = i.fail_handler, Te({
                    conf_name: i.conf_name,
                    conf_key: i.conf_key
                  }).then((function(e) {
                    var t, n, r, i;
                    if (Fe(e)) return t = null == e ? void 0 : e.blackVersions, n = null == e ? void 0 : e.minVersion, r = null == e ? void 0 : e.bestVersion, e = null == e ? void 0 : e.downloadUrl, i = a, e && /^https/.test(e) && (i = e), qe(t) && -1 < (null == t ? void 0 : t.indexOf(o)) ? (null != s && s(), void Ye.error("初始化失败！当前SDK版本存在兼容问题，请尽快升级至最新版！下载地址：".concat(i))) : n && $e(o, n) < 0 ? (null != s && s(), void Ye.error("初始化失败！当前SDK版本过低，请尽快升级至最新版！下载地址：".concat(i))) : (r && $e(o, r) < 0 && Ye.warn("新版本SDK已上线，强烈建议您升级至最新版，尽早享受新特性！下载地址：".concat(i)), void Ye.info("初始化成功"));
                    Ye.info("初始化成功")
                  })).catch((function() {
                    Ye.info("初始化成功")
                  })), En.requestActionList(), Rn(e.openid)))))) : Ye.error("SDK只可以用在微信小游戏中使用"), K(t)
                }
                qn[Tn] = [], Cn([et, nt], qn.prototype, "track", 1), Cn([et, nt], qn.prototype, "flush", 1), Cn([et], qn.prototype, "setOpenId", 1), Cn([et], qn.prototype, "setUnionId", 1), Cn([et], qn.prototype, "setUserUniqueId", 1), Cn([et], qn.prototype, "doReportOnEnterBackground", 1), Cn([et], qn.prototype, "getTrackBaseInfo", 1), Cn([et], qn.prototype, "useAutoTrack", 1);
                var Gn = function() {
                    function e(t, n, r, i, o, a, c) {
                      s(this, e), this.data = t, this.serverUrl = n, this.callback = c, this.debugMode = o, this.platFormName = a, this.tryCount = x.isNumber(r) ? r : 1, this.permissionTryCount = 6, this.timeout = x.isNumber(i) ? i : 3e3, this.taClassName = "HttpTask"
                    }
                    return u(e, [{
                      key: "run",
                      value: function() {
                        var e, t = this,
                          n = x.createExtraHeaders(),
                          r = (n["content-type"] = "application/json", "debug" === this.debugMode && (n["Turbo-Debug-Mode"] = 1), "GravityEngine_ali_game" === this.platFormName ? "headers" : "header"),
                          i = O.request((l(e = {
                            url: this.serverUrl,
                            method: "POST",
                            data: this.data
                          }, r, n), l(e, "success", (function(e) {
                            var n;
                            0 === (null == e || null == (n = e.data) ? void 0 : n.code) ? t.onSuccess(e) : t.onFailed(e)
                          })), l(e, "fail", (function(e) {
                            t.onFailed(e)
                          })), e));
                        setTimeout((function() {
                          if ((x.isObject(i) || x.isPromise(i)) && x.isFunction(i.abort)) try {
                            i.abort()
                          } catch (e) {}
                        }), this.timeout)
                      }
                    }, {
                      key: "onSuccess",
                      value: function(e) {
                        var t, n;
                        200 === e.statusCode ? (n = "Data Verified", null != e && null != (t = e.data) && null != (t = t.extra) && null != (t = t.errors) && t.length && (n = e.data.extra.errors), this.callback({
                          code: null == e || null == (t = e.data) ? void 0 : t.code,
                          msg: n
                        })) : this.callback({
                          code: (null == e ? void 0 : e.statusCode) || -3,
                          msg: e.statusCode
                        })
                      }
                    }, {
                      key: "onFailed",
                      value: function(e) {
                        var t, n = this;
                        0 < --this.tryCount ? setTimeout((function() {
                          n.run()
                        }), 1e3) : this.callback({
                          code: -3,
                          msg: "".concat(null == e || null == (t = e.data) ? void 0 : t.msg, "：").concat(null == e || null == (t = e.data) || null == (e = t.extra) ? void 0 : e.error)
                        })
                      }
                    }]), e
                  }(),
                  Fn = new(function() {
                    function e() {
                      s(this, e), this.items = [], this.isRunning = !1, this.showDebug = !1
                    }
                    return u(e, [{
                      key: "enqueue",
                      value: function(e, t, n) {
                        var r = !(3 < arguments.length && void 0 !== arguments[3]) || arguments[3],
                          i = "debug" === n.debugMode,
                          o = this;
                        e = new Gn(JSON.stringify(e), t, n.maxRetries, n.sendTimeout, n.debugMode, n.platFormName, (function(e) {
                          o.isRunning = !1, x.isFunction(n.callback) && n.callback(e), o._runNext(i), i && B.info("code ".concat(e.code, " and msg is,"), e.msg)
                        })), !0 === r ? (this.items.push(e), this._runNext(i)) : e.run()
                      }
                    }, {
                      key: "_dequeue",
                      value: function() {
                        return this.items.shift()
                      }
                    }, {
                      key: "_runNext",
                      value: function(e) {
                        if (0 < this.items.length && !this.isRunning)
                          if (this.isRunning = !0, e) this._dequeue().run();
                          else {
                            for (var t = this.items.splice(0, this.items.length), n = (e = t[0], JSON.parse(e.data)), r = 1; r < t.length; r++) {
                              var i = t[r];
                              i = JSON.parse(i.data), n.event_list = n.event_list.concat(i.event_list)
                            }
                            var o = (new Date).getTime();
                            n.$flush_time = o, new Gn(JSON.stringify(n), e.serverUrl, e.tryCount, e.timeout, null == e ? void 0 : e.debugMode, e.platFormName, e.callback).run()
                          }
                      }
                    }]), e
                  }()),
                  Jn = {
                    name: "GravityEngine",
                    is_plugin: !1,
                    maxRetries: 3,
                    sendTimeout: 5e3,
                    enablePersistence: !0,
                    asyncPersistence: !1,
                    strict: !1,
                    debugMode: "none"
                  },
                  Hn = {
                    name: "",
                    properties: {
                      $lib_version: g,
                      $lib: "cocoscreator",
                      $scene: "",
                      $today_first_scene: ""
                    },
                    tryToRefreshTodayFirstSceneAndResetToStorage: function() {
                      var e = O.getStorage(Hn.name, !1) || {},
                        t = null == e ? void 0 : e.current_first_scene_date,
                        n = null == e ? void 0 : e.current_first_scene,
                        r = (new Date).toLocaleDateString();
                      n && t && t === r ? Hn.properties.$today_first_scene = String(n) : (t = String((null == (t = O.getAppOptions()) ? void 0 : t.scene) || (null == (n = O.getAppOptions()) ? void 0 : n.from)), Hn.properties.$today_first_scene = t, e.current_first_scene = t, e.current_first_scene_date = r, O.setStorage(Hn.name, e))
                    },
                    getProperties: function() {
                      return Hn.tryToRefreshTodayFirstSceneAndResetToStorage(), this.properties
                    },
                    getSystemInfo: function(e) {
                      var t = this;
                      O.onNetworkStatusChange((function(e) {
                        t.properties.$network_type = e.networkType
                      })), O.getNetworkType({
                        success: function(e) {
                          t.properties.$network_type = e.networkType
                        },
                        complete: function() {
                          O.getSystemInfo({
                            success: function(e) {
                              B.info(JSON.stringify(e, null, 4));
                              var n = {
                                $manufacturer: e.brand,
                                $brand: e.brand,
                                $model: e.model,
                                $screen_width: Number(e.screenWidth),
                                $screen_height: Number(e.screenHeight),
                                $system_language: e.language,
                                $os: e.platform,
                                $os_version: e.system
                              };
                              x.extend(t.properties, n), x.setMpPlatform(e.mp_platform)
                            },
                            complete: function() {
                              e()
                            }
                          })
                        }
                      })
                    }
                  },
                  $n = function() {
                    function e(t, n) {
                      var r = this;
                      s(this, e), this.enabled = t.enablePersistence, this.enabled ? (t.isChildInstance ? (this.name = t.persistenceName + "_" + t.name, this.nameOld = t.persistenceNameOld + "_" + t.name) : (this.name = t.persistenceName, this.nameOld = t.persistenceNameOld), Hn.name = this.name, t.asyncPersistence ? (this._state = {}, O.getStorage(this.name, !0, (function(e) {
                        x.isEmptyObject(e) ? O.getStorage(r.nameOld, !0, (function(e) {
                          r._state = x.extend2Layers({}, e, r._state), r._init(t, n), r._save()
                        })) : (r._state = x.extend2Layers({}, e, r._state), r._init(t, n), r._save())
                      }))) : (this._state = O.getStorage(this.name) || {}, x.isEmptyObject(this._state) && (this._state = O.getStorage(this.nameOld) || {}), this._init(t, n))) : (this._state = {}, this._init(t, n))
                    }
                    return u(e, [{
                      key: "_init",
                      value: function(e, t) {
                        this.getDistinctId() || this.setDistinctId(x.UUID()), e.isChildInstance || this.getDeviceId() || this._setDeviceId(x.UUID()), this.initComplete = !0, "function" == typeof t && t(), this._save()
                      }
                    }, {
                      key: "_save",
                      value: function() {
                        this.enabled && this.initComplete && O.setStorage(this.name, JSON.stringify(this._state))
                      }
                    }, {
                      key: "_set",
                      value: function(e, t) {
                        var n, r = this;
                        "string" == typeof e ? (n = {})[e] = t : "object" === i(e) && (n = e), x.each(n, (function(e, t) {
                          r._state[t] = e
                        })), this._save()
                      }
                    }, {
                      key: "_get",
                      value: function(e) {
                        return this._state[e]
                      }
                    }, {
                      key: "setEventTimer",
                      value: function(e, t) {
                        var n = this._state.event_timers || {};
                        n[e] = t, this._set("event_timers", n)
                      }
                    }, {
                      key: "removeEventTimer",
                      value: function(e) {
                        var t = (this._state.event_timers || {})[e];
                        return x.isUndefined(t) || (delete this._state.event_timers[e], this._save()), t
                      }
                    }, {
                      key: "getDeviceId",
                      value: function() {
                        return this._state.device_id
                      }
                    }, {
                      key: "_setDeviceId",
                      value: function(e) {
                        this.getDeviceId() ? B.warn("cannot modify the device id.") : this._set("device_id", e)
                      }
                    }, {
                      key: "getDistinctId",
                      value: function() {
                        return this._state.distinct_id
                      }
                    }, {
                      key: "setDistinctId",
                      value: function(e) {
                        this._set("distinct_id", e)
                      }
                    }, {
                      key: "getAccountId",
                      value: function() {
                        return this._state.account_id
                      }
                    }, {
                      key: "setAccountId",
                      value: function(e) {
                        this._set("account_id", e)
                      }
                    }, {
                      key: "getSuperProperties",
                      value: function() {
                        return this._state.props || {}
                      }
                    }, {
                      key: "setSuperProperties",
                      value: function(e, t) {
                        t = t ? e : x.extend(this.getSuperProperties(), e), this._set("props", t)
                      }
                    }]), e
                  }();

                function zn() {
                  return O.getConfig().persistenceNameOld
                }
                var Wn = function() {
                    function e(t) {
                      s(this, e), t.appId = x.checkAppId((null == t ? void 0 : t.clientId) || ""), t.accessToken = t.accessToken, t.accessToken || console.warn("GravityAnalytics: accessToken must be required"), t.autoTrack = {
                        appLaunch: !0,
                        appShow: !0,
                        appHide: !0,
                        pageShare: !0
                      }, t.serverUrl = "".concat(_, "/event/collect/?access_token=").concat(t.accessToken);
                      var n = x.extend({}, Jn, O.getConfig());
                      x.isObject(t) ? this.config = x.extend(n, t) : this.config = n, this._init(this.config)
                    }
                    var t, i, o, c, f, d, p, v, g, y;
                    return u(e, [{
                      key: "_init",
                      value: function(e) {
                        var t = this,
                          n = (this.name = e.name, this.appId = e.clientId, this.accessToken = e.accessToken, this.platFormName = zn(), x.isObject(e.tencentSdkData) && "GravityEngine_wechat_game" === this.platFormName && (null != (n = e.tencentSdkData) && n.enableDebug && (qn.setDebug(!0), B.tencentSdkLog("setDebug")), this.sdk = new qn({
                            user_action_set_id: e.tencentSdkData.user_action_set_id,
                            secret_key: e.tencentSdkData.secret_key,
                            appid: e.tencentSdkData.appid
                          })), e.serverUrl || e.server_url),
                          r = "GravityEngine_quick_mp" === (this.serverUrl = n, this.serverDebugUrl = n, this.configUrl = n + "/config", this.autoTrackProperties = {}, this._queue = [], this.config.syncBatchSize = 100, this.config.syncInterval = 60, e.isChildInstance ? this._state = {} : (B.enabled = "debug" === e.debugMode, this.instances = [], this._state = {
                            getSystemInfo: !1,
                            initComplete: !1
                          }, Hn.getSystemInfo((function() {
                            t._updateState({
                              getSystemInfo: !0
                            })
                          })), O.setGlobal(this, this.name)), Hn.properties.$scene = String((null == (n = O.getAppOptions()) ? void 0 : n.scene) || (null == (n = O.getAppOptions()) ? void 0 : n.from)), this.store = new $n(e, (function() {
                            t.config.asyncPersistence && x.isFunction(t.config.persistenceComplete) && t.config.persistenceComplete(t), t._updateState()
                          })), this.enabled = !x.isBoolean(this.store._get("ge_enabled")) || this.store._get("ge_enabled"), this.isOptOut = !!x.isBoolean(this.store._get("ge_isOptOut")) && this.store._get("ge_isOptOut"), n = zn());
                        (r || "GravityEngine_wechat_game" === n || "GravityEngine_taobao_game" === n || "GravityEngine_tt_game" === n || "GravityEngine_ali_game" === n || n.includes("gravityengine_qg")) && this.track(r ? "$AppStart" : "$MPLaunch", {
                          $url_query: x.setQuery(this.getQuery())
                        }), e.isChildInstance || (this.autoTrack = O.initAutoTrackInstance(this, e))
                      }
                    }, {
                      key: "updateConfig",
                      value: function(e, t) {}
                    }, {
                      key: "initInstance",
                      value: function(t, n) {
                        if (!this.config.isChildInstance) return x.isString(t) && t !== this.name && x.isUndefined(this[t]) ? (n = new e(x.extend({}, this.config, {
                          enablePersistence: !1,
                          isChildInstance: !0,
                          name: t
                        }, n)), this[t] = n, this.instances.push(t), this[t]._state = this._state, n) : void B.warn("initInstance() failed due to the name is invalid: " + t);
                        B.warn("initInstance() cannot be called on child instance")
                      }
                    }, {
                      key: "lightInstance",
                      value: function(e) {
                        return this[e]
                      }
                    }, {
                      key: "_setAutoTrackProperties",
                      value: function(e) {
                        x.extend(this.autoTrackProperties, e)
                      }
                    }, {
                      key: "setupAndStart",
                      value: function(e) {
                        var t = this;
                        if (null != e && e.clientId && (this.config.appId = e.clientId, this.appId = e.clientId), this.openId = (null == e ? void 0 : e.openId) || this.appId, this.sdk && (this.sdk.setOpenId(this.openId), B.tencentSdkLog("setOpenId"), O.getStorage("is_ge_registered", !0, (function(e) {
                            "Y" === e && t._setDryRunValue(0).then((function() {
                              t.config.tencentSdkData.enableDryRun ? t.tryDryRun({
                                actionList: ["pay", "tutorial_finish", "create_role", "re_active", "register"]
                              }) : t.tencentSDKRegisterTrack()
                            }))
                          }))), this._state.initComplete) return !1;
                        this._updateState({
                          initComplete: !0
                        })
                      }
                    }, {
                      key: "preInit",
                      value: (y = a(r().mark((function e() {
                        var t, n;
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if ((t = null !== (t = O.getStorage("gravity_pre_cache", !1) || {}) && t.latest_cache_time ? Number(null === t ? void 0 : t.latest_cache_time) : 0) && Date.now() - t < 864e5) return e.abrupt("return");
                              e.next = 4;
                              break;
                            case 4:
                              t = O.getAppOptions(), n = x.isObject(null == t ? void 0 : t.query) ? t.query : {}, n = {
                                latest_cache_time: Date.now(),
                                gravity_query_cache: n,
                                gravity_scene_cache: (null == t ? void 0 : t.scene) || ""
                              }, O.setStorage("gravity_pre_cache", JSON.stringify(n));
                            case 8:
                            case "end":
                              return e.stop()
                          }
                        }), e)
                      }))), function() {
                        return y.apply(this, arguments)
                      })
                    }, {
                      key: "_getPreCache",
                      value: function() {
                        var e, t = {
                          cache_query: {},
                          cache_scene: ""
                        };
                        try {
                          var n, r = O.getStorage("gravity_pre_cache", !1) || {};
                          return !x.isObject(r) || x.isEmptyObject(r) || (n = null !== r && r.latest_cache_time ? Number(null === r ? void 0 : r.latest_cache_time) : 0) && 864e5 < Date.now() - n ? t : (e = (null === r ? void 0 : r.gravity_query_cache) || {}, {
                            cache_query: x.isObject(e) && !x.isEmptyObject(e) ? e : {},
                            cache_scene: (null === r ? void 0 : r.gravity_scene_cache) || ""
                          })
                        } catch (e) {
                          return t
                        }
                      }
                    }, {
                      key: "_isReady",
                      value: function() {
                        return this._state.getSystemInfo && this._state.initComplete && this.store.initComplete && this.config.appId && this.config.accessToken
                      }
                    }, {
                      key: "_updateState",
                      value: function(e) {
                        var t = this;
                        x.isObject(e) && x.extend(this._state, e), this._onStateChange(), x.each(this.instances, (function(e) {
                          t[e]._onStateChange()
                        }))
                      }
                    }, {
                      key: "_onStateChange",
                      value: function() {
                        var e = this;
                        this._isReady() && this._queue && 0 < this._queue.length && (x.each(this._queue, (function(t) {
                          e[t[0]].apply(e, C.call(t[1]))
                        })), this._queue = [])
                      }
                    }, {
                      key: "_hasDisabled",
                      value: function() {
                        var e = !this.enabled || this.isOptOut;
                        return e && B.info("GravityEngine is Pause or Stop!"), e
                      }
                    }, {
                      key: "_sendRequest",
                      value: function(e, t, n) {
                        if (!this._hasDisabled())
                          if (!x.isUndefined(this.config.disableEventList) && this.config.disableEventList.includes(e.eventName)) B.info("disabled Event : " + e.eventName);
                          else {
                            t = x.isDate(t) ? t : new Date;
                            var r = ((t = {
                              event_list: [{
                                type: e.type,
                                time: new Date(t).getTime()
                              }]
                            }).event_list[0].event = e.eventName, "track" === e.type ? (t.event_list[0].properties = this.getSendProperties(), r = this.store.removeEventTimer(e.eventName), x.isUndefined(r) || (r = (new Date).getTime() - r, 86400 < (r = parseFloat((r / 1e3).toFixed(3))) ? r = 86400 : r < 0 && (r = 0), t.event_list[0].properties.$event_duration = r)) : t.event_list[0].properties = {}, x.isObject(e.properties) && !x.isEmptyObject(e.properties) && x.extend(t.event_list[0].properties, e.properties), x.searchObjDate(t.event_list[0]), t.client_id = this.appId, B.info(JSON.stringify(t, null, 4)), this.serverUrl);
                            if (x.isBoolean(this.config.enableEncrypt) && 1 == this.config.enableEncrypt && (t.event_list[0] = x.generateEncryptyData(t.event_list[0], void 0)), n) {
                              var i;
                              n = new FormData, "debug" === this.config.debugMode ? (n.append("source", "client"), n.append("appid", this.appId), n.append("deviceId", this.getDeviceId()), n.append("data", JSON.stringify(t.event_list[0]))) : (i = x.base64Encode(JSON.stringify(t)), n.append("data", i));
                              try {
                                navigator.sendBeacon(r, n)
                              } catch (e) {}
                              x.isFunction(e.onComplete) && e.onComplete({
                                statusCode: 200
                              })
                            } else Fn.enqueue(t, r, {
                              maxRetries: this.config.maxRetries,
                              sendTimeout: this.config.sendTimeout,
                              callback: e.onComplete,
                              debugMode: this.config.debugMode,
                              platFormName: this.platFormName
                            })
                          }
                      }
                    }, {
                      key: "_isObjectParams",
                      value: function(e) {
                        return x.isObject(e) && x.isFunction(e.onComplete)
                      }
                    }, {
                      key: "track",
                      value: function(e, t, n, r) {
                        var i;
                        this._hasDisabled() || (this._isObjectParams(e) && (e = (i = e).eventName, t = i.properties, n = i.time, r = i.onComplete), null != (i = t = x.isObject(t) ? t : {}) && i.$trace_id || (t.$trace_id = x.UUID()), F.event(e) && F.properties(t) || !this.config.strict ? this._internalTrack(e, t, n, r) : x.isFunction(r) && r({
                          code: -1,
                          msg: "invalid parameters"
                        }))
                      }
                    }, {
                      key: "_internalTrack",
                      value: function(e, t, n, r, i) {
                        this._hasDisabled() || (n = x.isDate(n) ? n : new Date, this._isReady() ? this._sendRequest({
                          type: "track",
                          eventName: e,
                          properties: t,
                          onComplete: r
                        }, n, i) : this._queue.push(["_internalTrack", [e, t, n, r]]))
                      }
                    }, {
                      key: "userSet",
                      value: function(e, t, n) {
                        var r;
                        this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), F.propertiesMust(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                          type: "profile",
                          eventName: "profile_set",
                          properties: e,
                          onComplete: n
                        }, t) : this._queue.push(["userSet", [e, t, n]])) : (B.warn("calling userSet failed due to invalid arguments"), x.isFunction(n) && n({
                          code: -1,
                          msg: "invalid parameters"
                        })))
                      }
                    }, {
                      key: "userSetOnce",
                      value: function(e, t, n) {
                        var r;
                        this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), F.propertiesMust(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                          type: "profile",
                          eventName: "profile_set_once",
                          properties: e,
                          onComplete: n
                        }, t) : this._queue.push(["userSetOnce", [e, t, n]])) : (B.warn("calling userSetOnce failed due to invalid arguments"), x.isFunction(n) && n({
                          code: -1,
                          msg: "invalid parameters"
                        })))
                      }
                    }, {
                      key: "userAdd",
                      value: function(e, t, n) {
                        var r;
                        this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), F.propertiesMust(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                          type: "profile",
                          eventName: "profile_increment",
                          properties: e,
                          onComplete: n
                        }, t) : this._queue.push(["userAdd", [e, t, n]])) : (B.warn("calling userAdd failed due to invalid arguments"), x.isFunction(n) && n({
                          code: -1,
                          msg: "invalid parameters"
                        })))
                      }
                    }, {
                      key: "userNumberMax",
                      value: function(e, t, n) {
                        if (!this._hasDisabled()) {
                          var r, i, o;
                          for (i in this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), e)
                            if ("number" != typeof e[i]) return o = "The key ".concat(i, " must be type of number"), console.warn(o), void(x.isFunction(n) && n({
                              code: -1,
                              msg: o
                            }));
                          F.propertiesMust(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                            type: "profile",
                            eventName: "profile_number_max",
                            properties: e,
                            onComplete: n
                          }, t) : this._queue.push(["userNumberMax", [e, t, n]])) : (B.warn("calling userNumberMax failed due to invalid arguments"), x.isFunction(n) && n({
                            code: -1,
                            msg: "invalid parameters"
                          }))
                        }
                      }
                    }, {
                      key: "userNumberMin",
                      value: function(e, t, n) {
                        if (!this._hasDisabled()) {
                          var r, i, o;
                          for (i in this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), e)
                            if ("number" != typeof e[i]) return o = "The key ".concat(i, " must be type of number"), console.warn(o), void(x.isFunction(n) && n({
                              code: -1,
                              msg: o
                            }));
                          F.propertiesMust(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                            type: "profile",
                            eventName: "profile_number_min",
                            properties: e,
                            onComplete: n
                          }, t) : this._queue.push(["userNumberMin", [e, t, n]])) : (B.warn("calling userNumberMin failed due to invalid arguments"), x.isFunction(n) && n({
                            code: -1,
                            msg: "invalid parameters"
                          }))
                        }
                      }
                    }, {
                      key: "userDel",
                      value: function(e, t) {
                        var n, r = {};
                        this._hasDisabled() || (this._isObjectParams(r) && (r = (n = r).properties, e = n.time, t = n.onComplete), F.propertiesMust(r) || !this.config.strict ? (e = x.isDate(e) ? e : new Date, this._isReady() ? this._sendRequest({
                          type: "profile",
                          eventName: "profile_delete",
                          properties: r,
                          onComplete: t
                        }, e) : this._queue.push(["userDel", [r, e, t]])) : (B.warn("calling userDel failed due to invalid arguments"), x.isFunction(t) && t({
                          code: -1,
                          msg: "invalid parameters"
                        })))
                      }
                    }, {
                      key: "userAppend",
                      value: function(e, t, n) {
                        var r;
                        this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), F.propertiesMust(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                          type: "profile",
                          eventName: "profile_append",
                          properties: e,
                          onComplete: n
                        }, t) : this._queue.push(["userAppend", [e, t, n]])) : (B.warn("calling userAppend failed due to invalid arguments"), x.isFunction(n) && n({
                          code: -1,
                          msg: "invalid parameters"
                        })))
                      }
                    }, {
                      key: "userUniqAppend",
                      value: function(e, t, n) {
                        var r;
                        this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), F.userAppendProperties(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                          type: "profile",
                          eventName: "profile_uniq_append",
                          properties: e,
                          onComplete: n
                        }, t) : this._queue.push(["userUniqAppend", [e, t, n]])) : (B.warn("calling userAppend failed due to invalid arguments"), x.isFunction(n) && n({
                          code: -1,
                          msg: "invalid parameters"
                        })))
                      }
                    }, {
                      key: "userUnset",
                      value: function(e, t, n) {
                        var r;
                        e = l({}, e, null), this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, n = r.onComplete), F.propertiesMust(e) || !this.config.strict ? (t = x.isDate(t) ? t : new Date, this._isReady() ? this._sendRequest({
                          type: "profile",
                          eventName: "profile_unset",
                          properties: e,
                          onComplete: n
                        }, t) : this._queue.push(["userUnset", [e, t, n]])) : (B.warn("calling userUnset failed due to invalid arguments"), x.isFunction(n) && n({
                          code: -1,
                          msg: "invalid parameters"
                        })))
                      }
                    }, {
                      key: "getQuickAppInfo",
                      value: function() {
                        return new Promise((function(e, t) {
                          var n;
                          O.getQuickDevice({
                            success: (n = a(r().mark((function t(n) {
                              var i;
                              return r().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return i = {
                                      os_name: "android",
                                      android_id: n.user,
                                      imei: n.device,
                                      oaid: n.oaid,
                                      mac: n.mac,
                                      android_version: n.system,
                                      api_version: n.osVersionCode,
                                      rom: n.vendorOsName,
                                      rom_version: n.vendorOsVersion,
                                      phone_brand: n.manufacturer,
                                      phone_model: n.model
                                    }, t.abrupt("return", e(i));
                                  case 2:
                                  case "end":
                                    return t.stop()
                                }
                              }), t)
                            }))), function(e) {
                              return n.apply(this, arguments)
                            })
                          })
                        }))
                      }
                    }, {
                      key: "getQuickGameInfo",
                      value: function() {
                        return new Promise((function(e) {
                          var t = zn();
                          O.getQuickDevice({
                            platform: t,
                            success: function(t) {
                              return e(t)
                            }
                          })
                        }))
                      }
                    }, {
                      key: "uploadQuickAppDeviceInfo",
                      value: function() {
                        var e = this;
                        return new Promise((function(t, n) {
                          var i;
                          O.getQuickDevice({
                            success: (i = a(r().mark((function i(o) {
                              var a, s;
                              return r().wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return a = {
                                      os_name: "android",
                                      android_id: o.user,
                                      imei: o.device,
                                      oaid: o.oaid,
                                      mac: o.mac,
                                      android_version: o.system,
                                      api_version: o.osVersionCode,
                                      rom: o.vendorOsName,
                                      rom_version: o.vendorOsVersion,
                                      phone_brand: o.manufacturer,
                                      phone_model: o.model
                                    }, s = "".concat(_, "/user/device_info/?access_token=").concat(e.accessToken, "&client_id=").concat(e.appId), r.next = 4, e.sendNetWork(s, {
                                      data: a
                                    });
                                  case 4:
                                    return s = r.sent, r.abrupt("return", (0 === s.code ? t : n)(s));
                                  case 6:
                                  case "end":
                                    return r.stop()
                                }
                              }), i)
                            }))), function(e) {
                              return i.apply(this, arguments)
                            })
                          })
                        }))
                      }
                    }, {
                      key: "uploadQuickGameDeviceInfo",
                      value: function() {
                        var e = this;
                        return new Promise((function(t, n) {
                          var i, o = zn();
                          O.getQuickDevice({
                            platform: o,
                            success: (i = a(r().mark((function i(o) {
                              var a, s;
                              return r().wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return a = o, s = "".concat(_, "/user/device_info/?access_token=").concat(e.accessToken, "&client_id=").concat(e.appId), r.next = 4, e.sendNetWork(s, {
                                      data: a
                                    });
                                  case 4:
                                    return s = r.sent, r.abrupt("return", (0 === s.code ? t : n)(s));
                                  case 6:
                                  case "end":
                                    return r.stop()
                                }
                              }), i)
                            }))), function(e) {
                              return i.apply(this, arguments)
                            })
                          })
                        }))
                      }
                    }, {
                      key: "logoutEvent",
                      value: function() {
                        this.track("$MPLogout", {})
                      }
                    }, {
                      key: "loginEvent",
                      value: function() {
                        this.track("$MPLogin", {})
                      }
                    }, {
                      key: "registerEvent",
                      value: function() {
                        "GravityEngine_quick_mp" === zn() ? this.track("$AppRegister", {}) : this.track("$MPRegister", {})
                      }
                    }, {
                      key: "payEvent",
                      value: function(e, t, n, r, i) {
                        var o = this;
                        if ("number" != typeof e) throw new Error("pay_amount must be a number");
                        if ("string" != typeof t) throw new Error("pay_type must be a string");
                        if ("string" != typeof n) throw new Error("order_id must be a string");
                        if ("string" != typeof r) throw new Error("pay_reason must be a string");
                        if ("string" != typeof i) throw new Error("pay_method must be a string");
                        return new Promise((function(a, s) {
                          o.track("$PayEvent", {
                            $pay_amount: e,
                            $pay_type: t,
                            $order_id: n,
                            $pay_reason: r,
                            $pay_method: i
                          }, null, (function() {
                            a()
                          }))
                        }))
                      }
                    }, {
                      key: "bindTAThirdPlatform",
                      value: function(e, t) {
                        if (!e && !t) throw new Error("taAccountId or taDistinctId must be required");
                        if (e && "string" != typeof e) throw new Error("taAccountId must be a string");
                        if (t && "string" != typeof t) throw new Error("taDistinctId must be a string");
                        this.track("$BindThirdPlatform", {
                          $third_platform_type: "ta",
                          $ta_account_id: e,
                          $ta_distinct_id: t
                        })
                      }
                    }, {
                      key: "adShowEvent",
                      value: function(e, t, n) {
                        var r = "GravityEngine_wechat" === (i = zn()) || "GravityEngine_wechat_game" === i || "GravityEngine_ali_game" === i || i.startsWith("gravityengine_qg") || i.startsWith("GravityEngine_quick"),
                          i = "GravityEngine_wechat" === i || "GravityEngine_wechat_game" === i;
                        if (r) {
                          if ("string" != typeof e) throw new Error("ad_type must be a string");
                          if ("string" != typeof t) throw new Error("ad_unit_id must be a string");
                          if (i && !t.startsWith("adunit-")) throw new Error("您传入的ad_unit_id格式不正确，请检查");
                          r = {
                            $ad_type: e,
                            $ad_unit_id: t,
                            $adn_type: i ? "wechat" : "media"
                          }, "[object Object]" === Object.prototype.toString.call(n) && Object.assign(r, n), this.track("$AdShow", r)
                        }
                      }
                    }, {
                      key: "getQuery",
                      value: function() {
                        try {
                          var e, t;
                          return null != O && O.getAppOptions && null != (e = O.getAppOptions()) && e.query ? (t = O.getAppOptions().query, x.isObject(t) ? t : x.isString(t) ? JSON.parse(t) : {}) : {}
                        } catch (e) {
                          return {}
                        }
                      }
                    }, {
                      key: "sendNetWork",
                      value: function(e, t) {
                        var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : "POST",
                          r = "GravityEngine_ali_game" === this.platFormName ? "headers" : "header";
                        return new Promise((function(i, o) {
                          var a;
                          O.request((l(a = {
                            url: e,
                            method: n,
                            data: "string" == typeof t ? t : JSON.stringify(t)
                          }, r, {
                            "content-type": "application/json"
                          }), l(a, "success", (function(e) {
                            200 === e.statusCode || 200 === e.status ? i(e.data) : o(e)
                          })), l(a, "fail", (function(e) {
                            o(e)
                          })), a))
                        }))
                      }
                    }, {
                      key: "_errorPromise",
                      value: function(e) {
                        return Promise.reject(new Error(e))
                      }
                    }, {
                      key: "initializeWithHistoryUserInfo",
                      value: (g = a(r().mark((function e() {
                        var t, n, i = arguments;
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              return t = 0 < i.length && void 0 !== i[0] ? i[0] : {}, n = 1 < i.length ? i[1] : void 0, e.abrupt("return", this.initialize(t, n));
                            case 3:
                            case "end":
                              return e.stop()
                          }
                        }), e, this)
                      }))), function() {
                        return g.apply(this, arguments)
                      })
                    }, {
                      key: "initialize",
                      value: (v = a(r().mark((function e() {
                        var t, i, o = this,
                          s = arguments;
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              return t = 0 < s.length && void 0 !== s[0] ? s[0] : {}, i = 1 < s.length ? s[1] : void 0, e.abrupt("return", new Promise(function() {
                                var e = a(r().mark((function e(s, c) {
                                  return r().wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                      case 0:
                                        try {
                                          O.getStorage("is_ge_registered", !0, function() {
                                            var e = a(r().mark((function e(a) {
                                              var u, l, f, d, p, h, v, g, y, m, k, b, S;
                                              return r().wrap((function(e) {
                                                for (;;) switch (e.prev = e.next) {
                                                  case 0:
                                                    if (l = "", o._state.initComplete ? null != t && t.name ? null != t && t.version || 0 === (null == t ? void 0 : t.version) ? x.isNumber(null == t ? void 0 : t.version) && "number" == typeof(null == t ? void 0 : t.version) ? void 0 !== i && ("[object Object]" !== Object.prototype.toString.call(i) ? l = "history_info must be type: Object" : null != i && i.company ? "string" != typeof i.company ? l = "history_info.company must be type: String" : null != i && i.create_time || 0 === i.create_time ? x.isNumber(i.create_time) && "number" == typeof i.create_time || (l = "history_info.create_time must be type: Number") : l = "history_info.create_time must be required" : l = "history_info.company must be required") : l = "version must be type: Number" : l = "version must be required" : l = "name must be required" : l = "initialize must be called after setupAndStart", l) return e.abrupt("return", c(l));
                                                    e.next = 4;
                                                    break;
                                                  case 4:
                                                    if (r = void 0, r = o.getQuery(), u = x.isObject(r) && !x.isEmptyObject(r) ? r : (r = o._getPreCache().cache_query, x.isObject(r) && !x.isEmptyObject(r) ? n(n({}, r), {}, {
                                                        gravity_launch_cache: 1
                                                      }) : {}), l = zn(), d = l.includes("GravityEngine_ali"), f = (null == t ? void 0 : t.channel) || "base_channel", p = (null == t ? void 0 : t.enable_sync_attribution) || !1, d = {
                                                        client_id: o.appId,
                                                        name: t.name,
                                                        channel: d && null != u && u.channel ? u.channel : f,
                                                        version: t.version,
                                                        wx_openid: (null == t ? void 0 : t.openid) || (null == t ? void 0 : t.wx_openid) || o.openId || "",
                                                        wx_unionid: (null == t ? void 0 : t.wx_unionid) || "",
                                                        promoted_object_id: (null == t ? void 0 : t.promoted_object_id) || "",
                                                        need_return_attribution: p,
                                                        ad_data: u
                                                      }, i && (d.history_info = i), "GravityEngine_quick_mp" === (p = zn())) return e.next = 15, o.getQuickAppInfo();
                                                    e.next = 16;
                                                    break;
                                                  case 15:
                                                    d.device_info = e.sent;
                                                  case 16:
                                                    if (p.includes("gravityengine_qg")) return e.next = 19, o.getQuickGameInfo();
                                                    e.next = 20;
                                                    break;
                                                  case 19:
                                                    d.device_info = e.sent;
                                                  case 20:
                                                    return v = "".concat(_, "/user/initialize/?access_token=").concat(o.accessToken, "&client_id=").concat(o.appId), e.next = 23, o.sendNetWork(v, d);
                                                  case 23:
                                                    if (0 !== (h = e.sent).code) return e.abrupt("return", c(h));
                                                    e.next = 26;
                                                    break;
                                                  case 26:
                                                    v = Hn.getProperties(), S = new Date, g = S.getFullYear(), y = ("0" + (S.getMonth() + 1)).slice(-2), m = ("0" + S.getDate()).slice(-2), k = ("0" + S.getHours()).slice(-2), b = ("0" + S.getMinutes()).slice(-2), S = ("0" + S.getSeconds()).slice(-2), g = "".concat(g, "-").concat(y, "-").concat(m, " ").concat(k, ":").concat(b, ":").concat(S), "Y" !== a && (y = {
                                                      $channel: f,
                                                      $manufacturer: v.$manufacturer,
                                                      $model: v.$model,
                                                      $brand: v.$brand,
                                                      $os: v.$os,
                                                      $first_visit_time: g
                                                    }, r = void 0, r = null == (r = O.getAppOptions()) ? void 0 : r.scene, m = r ? String(r) : o._getPreCache().cache_scene || "", y.$first_scene = m, null != u && u.gravity_referee_openid && (y.$gravity_referee_openid = u.gravity_referee_openid), o.userSetOnce(y), k = x.setQuery(o.getQuery()), b = "GravityEngine_quick_mp" === p ? "$AppStart" : "$MPLaunch", S = {
                                                      $url_query: k
                                                    }, o.track(b, S), o.track("$MPShow", S), o.tryRegisterEventDryRun());
                                                    try {
                                                      O.removeStorage("gravity_pre_cache")
                                                    } catch (e) {}
                                                    return O.setStorage("is_ge_registered", JSON.stringify("Y")), e.abrupt("return", s(h));
                                                  case 39:
                                                  case "end":
                                                    return e.stop()
                                                }
                                                var r
                                              }), e)
                                            })));
                                            return function(t) {
                                              return e.apply(this, arguments)
                                            }
                                          }())
                                        } catch (e) {
                                          c(e)
                                        }
                                      case 1:
                                      case "end":
                                        return e.stop()
                                    }
                                  }), e)
                                })));
                                return function(t, n) {
                                  return e.apply(this, arguments)
                                }
                              }()));
                            case 3:
                            case "end":
                              return e.stop()
                          }
                        }), e)
                      }))), function() {
                        return v.apply(this, arguments)
                      })
                    }, {
                      key: "authorizeOpenID",
                      value: function(e) {
                        this.identify(e)
                      }
                    }, {
                      key: "identify",
                      value: function(e) {
                        if (!this._hasDisabled()) {
                          if ("number" == typeof e) e = String(e);
                          else if ("string" != typeof e) return !1;
                          this.store.setDistinctId(e)
                        }
                      }
                    }, {
                      key: "getDistinctId",
                      value: function() {
                        return this.store.getDistinctId()
                      }
                    }, {
                      key: "login",
                      value: function(e) {
                        if (!this._hasDisabled()) {
                          if ("number" == typeof e) e = String(e);
                          else if ("string" != typeof e) return !1;
                          this.store.setAccountId(e)
                        }
                      }
                    }, {
                      key: "getAccountId",
                      value: function() {
                        return this.store.getAccountId()
                      }
                    }, {
                      key: "logout",
                      value: function() {
                        this._hasDisabled() || this.store.setAccountId(null)
                      }
                    }, {
                      key: "setSuperProperties",
                      value: function(e) {
                        this._hasDisabled() || (F.propertiesMust(e) || !this.config.strict ? this.store.setSuperProperties(e) : B.warn("setSuperProperties parameter must be a valid property value"))
                      }
                    }, {
                      key: "clearSuperProperties",
                      value: function() {
                        this._hasDisabled() || this.store.setSuperProperties({}, !0)
                      }
                    }, {
                      key: "unsetSuperProperty",
                      value: function(e) {
                        var t;
                        this._hasDisabled() || x.isString(e) && (delete(t = this.getSuperProperties())[e], this.store.setSuperProperties(t, !0))
                      }
                    }, {
                      key: "getSuperProperties",
                      value: function() {
                        return this.store.getSuperProperties()
                      }
                    }, {
                      key: "getSendProperties",
                      value: function() {
                        try {
                          var e, t = x.extend({}, Hn.getProperties(), this.autoTrackProperties, this.store.getSuperProperties(), this.dynamicProperties ? this.dynamicProperties() : {});
                          for (e in t) "string" == typeof t[e] && (t[e] = t[e].substring(0, 8192));
                          return t
                        } catch (e) {
                          return {}
                        }
                      }
                    }, {
                      key: "getPresetProperties",
                      value: function() {
                        var e = Hn.getProperties(),
                          t = {},
                          n = e.$system_language;
                        return t.system_language = x.isUndefined(n) ? "" : n, n = e.$os, t.os = x.isUndefined(n) ? "" : n, n = e.$screen_width, t.screenWidth = x.isUndefined(n) ? 0 : n, n = e.$screen_height, t.screenHeight = x.isUndefined(n) ? 0 : n, n = e.$network_type, t.networkType = x.isUndefined(n) ? "" : n, n = e.$model, t.deviceModel = x.isUndefined(n) ? "" : n, n = e.$os_version, t.osVersion = x.isUndefined(n) ? "" : n, t.deviceId = this.getDeviceId(), n = 0 - (new Date).getTimezoneOffset() / 60, t.zoneOffset = n, n = e.$manufacturer, t.manufacturer = x.isUndefined(n) ? "" : n, n = e.$manufacturer, t.brand = x.isUndefined(n) ? "" : n, t.toEventPresetProperties = function() {
                          var e;
                          return {
                            $app_id: this.appId,
                            $model: t.deviceModel,
                            $screen_width: t.screenWidth,
                            $screen_height: t.screenHeight,
                            $system_language: t.system_language,
                            $os: t.os,
                            $os_version: t.osVersion,
                            $network_type: t.networkType,
                            $manufacturer: t.manufacturer,
                            $brand: t.manufacturer,
                            $scene: String((null == (e = O.getAppOptions()) ? void 0 : e.scene) || (null == (e = O.getAppOptions()) ? void 0 : e.from))
                          }
                        }, t
                      }
                    }, {
                      key: "setDynamicSuperProperties",
                      value: function(e) {
                        this._hasDisabled() || ("function" == typeof e ? F.properties(e()) || !this.config.strict ? this.dynamicProperties = e : B.warn("A dynamic public property must return a valid property value") : B.warn("setDynamicSuperProperties parameter must be a function type"))
                      }
                    }, {
                      key: "timeEvent",
                      value: function(e, t) {
                        this._hasDisabled() || (t = x.isDate(t) ? t : new Date, this._isReady() ? F.event(e) || !this.config.strict ? this.store.setEventTimer(e, t.getTime()) : B.warn("calling timeEvent failed due to invalid eventName: " + e) : this._queue.push(["timeEvent", [e, t]]))
                      }
                    }, {
                      key: "getDeviceId",
                      value: function() {
                        return Hn.properties.$device_id
                      }
                    }, {
                      key: "enableTracking",
                      value: function(e) {
                        this.enabled = e, this.store._set("ta_enabled", e)
                      }
                    }, {
                      key: "optOutTracking",
                      value: function() {
                        this.store.setSuperProperties({}, !0), this.store.setDistinctId(x.UUID()), this.store.setAccountId(null), this._queue.splice(0, this._queue.length), this.isOptOut = !0, this.store._set("ge_isOptOut", !0)
                      }
                    }, {
                      key: "optOutTrackingAndDeleteUser",
                      value: function() {
                        var e = new Date;
                        this._sendRequest({
                          type: "user_del"
                        }, e), this.optOutTracking()
                      }
                    }, {
                      key: "optInTracking",
                      value: function() {
                        this.isOptOut = !1, this.store._set("ge_isOptOut", !1)
                      }
                    }, {
                      key: "setTrackStatus",
                      value: function(e) {
                        switch (e) {
                          case "PAUSE":
                            this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!1);
                            break;
                          case "STOP":
                            this.eventSaveOnly = !1, this.optOutTracking(!0);
                            break;
                          default:
                            this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!0)
                        }
                      }
                    }, {
                      key: "getCommonOpenId",
                      value: function(e, t) {
                        var n = this;
                        return new Promise(function() {
                          var i = a(r().mark((function i(o, a) {
                            var s, c;
                            return r().wrap((function(r) {
                              for (;;) switch (r.prev = r.next) {
                                case 0:
                                  if (r.prev = 0, e) {
                                    r.next = 3;
                                    break
                                  }
                                  return r.abrupt("return", a("code is required"));
                                case 3:
                                  return c = "https://api.gravity-engine.com/event_center/api/v1/base/".concat(t, "/code2Session/?access_token=").concat(n.accessToken), r.next = 6, n.sendNetWork(c, {
                                    code: e
                                  });
                                case 6:
                                  return c = r.sent, r.abrupt("return", 0 === c.code && null != c && null != (s = c.data) && s.resp ? o(c.data.resp) : a(c));
                                case 10:
                                  return r.prev = 10, r.t0 = r.catch(0), r.abrupt("return", a(r.t0));
                                case 13:
                                case "end":
                                  return r.stop()
                              }
                            }), i, null, [
                              [0, 10]
                            ])
                          })));
                          return function(e, t) {
                            return i.apply(this, arguments)
                          }
                        }())
                      }
                    }, {
                      key: "getWechatOpenId",
                      value: function(e) {
                        return this.getCommonOpenId(e, "wx")
                      }
                    }, {
                      key: "getKuaishouOpenId",
                      value: function(e) {
                        return this.getCommonOpenId(e, "ks")
                      }
                    }, {
                      key: "getDouyinOpenId",
                      value: function(e) {
                        return this.getCommonOpenId(e, "dy")
                      }
                    }, {
                      key: "getBilibiliOpenId",
                      value: function(e) {
                        return this.getCommonOpenId(e, "bili")
                      }
                    }, {
                      key: "tencentSDKRegisterTrack",
                      value: function() {
                        var e = this;
                        this.sdk && this.appId && this.checkUserInfo().then((function(t) {
                          "register" === (t = (null == t || null == (t = t.data) ? void 0 : t.action) || "") ? (e.sdk.onRegister(), B.tencentSdkLog("onRegister"), e.setupUserInfo("register")) : "re_active" === t && "number" == typeof(null == (t = e.config) || null == (t = t.tencentSdkData) ? void 0 : t.silentPeriod) && (e.sdk.track("RE_ACTIVE", {
                            backFlowDay: e.config.tencentSdkData.silentPeriod
                          }), B.tencentSdkLog("track RE_ACTIVE"), e.setupUserInfo("re_active"))
                        }))
                      }
                    }, {
                      key: "checkUserInfo",
                      value: function() {
                        var e, t = this,
                          n = (null == (e = this.config) || null == (e = e.tencentSdkData) ? void 0 : e.silentPeriod) || 7,
                          i = (null == (e = this.config) || null == (e = e.tencentSdkData) ? void 0 : e.registerDelayDay) || -1;
                        return new Promise(function() {
                          var e = a(r().mark((function e(o, a) {
                            var s;
                            return r().wrap((function(e) {
                              for (;;) switch (e.prev = e.next) {
                                case 0:
                                  return s = "https://api.gravity-engine.com/event_center/api/v1/event/tencent_sdk/?access_token=".concat(t.accessToken, "&client_id=").concat(t.appId, "&backFlowDay=").concat(n, "&registerDelayDay=").concat(i), e.next = 3, t.sendNetWork(s, {}, "get");
                                case 3:
                                  return s = e.sent, e.abrupt("return", (0 === s.code ? o : a)(s));
                                case 5:
                                case "end":
                                  return e.stop()
                              }
                            }), e)
                          })));
                          return function(t, n) {
                            return e.apply(this, arguments)
                          }
                        }())
                      }
                    }, {
                      key: "setupUserInfo",
                      value: function(e) {
                        var t = this;
                        return new Promise(function() {
                          var n = a(r().mark((function n(i, o) {
                            var a;
                            return r().wrap((function(n) {
                              for (;;) switch (n.prev = n.next) {
                                case 0:
                                  if (e) {
                                    n.next = 2;
                                    break
                                  }
                                  return n.abrupt("return", o("action is required"));
                                case 2:
                                  return a = "https://api.gravity-engine.com/event_center/api/v1/event/tencent_sdk/?access_token=".concat(t.accessToken, "&client_id=").concat(t.appId), n.next = 5, t.sendNetWork(a, {
                                    postback_list: [{
                                      action: e
                                    }]
                                  }, "post");
                                case 5:
                                  return a = n.sent, n.abrupt("return", (0 === a.code ? i : o)(a));
                                case 7:
                                case "end":
                                  return n.stop()
                              }
                            }), n)
                          })));
                          return function(e, t) {
                            return n.apply(this, arguments)
                          }
                        }())
                      }
                    }, {
                      key: "queryDryRunInfo",
                      value: function(e) {
                        var t = this;
                        return new Promise(function() {
                          var n = a(r().mark((function n(i, o) {
                            var a;
                            return r().wrap((function(n) {
                              for (;;) switch (n.prev = n.next) {
                                case 0:
                                  return a = "".concat(e ? "&trace_id=".concat(e) : ""), a = "https://api.gravity-engine.com/event_center/api/v1/event/postback_info/?access_token=".concat(t.accessToken, "&client_id=").concat(t.appId).concat(a), n.next = 4, t.sendNetWork(a, {}, "get");
                                case 4:
                                  return a = n.sent, n.abrupt("return", (0 === a.code ? i : o)(a));
                                case 6:
                                case "end":
                                  return n.stop()
                              }
                            }), n)
                          })));
                          return function(e, t) {
                            return n.apply(this, arguments)
                          }
                        }())
                      }
                    }, {
                      key: "sendDryRunResult",
                      value: function(e, t) {
                        var n = this;
                        return new Promise(function() {
                          var i = a(r().mark((function i(o, a) {
                            var s;
                            return r().wrap((function(r) {
                              for (;;) switch (r.prev = r.next) {
                                case 0:
                                  if (e) {
                                    r.next = 2;
                                    break
                                  }
                                  return r.abrupt("return", a("traceId is required"));
                                case 2:
                                  if (t) {
                                    r.next = 4;
                                    break
                                  }
                                  return r.abrupt("return", a("action is required"));
                                case 4:
                                  return s = "https://api.gravity-engine.com/event_center/api/v1/event/postback_info/?access_token=".concat(n.accessToken, "&client_id=").concat(n.appId), r.next = 7, n.sendNetWork(s, {
                                    postback_list: [{
                                      trace_id: e,
                                      action: t
                                    }]
                                  }, "post");
                                case 7:
                                  return s = r.sent, r.abrupt("return", (0 === s.code ? o : a)(s));
                                case 9:
                                case "end":
                                  return r.stop()
                              }
                            }), i)
                          })));
                          return function(e, t) {
                            return i.apply(this, arguments)
                          }
                        }())
                      }
                    }, {
                      key: "payEventToTencent",
                      value: function(e) {
                        this.sdk && (this.sdk.onPurchase(e), B.tencentSdkLog("onPurchase"))
                      }
                    }, {
                      key: "getDryRunPostBackInfo",
                      value: (p = a(r().mark((function e(t) {
                        var n, i, o;
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              return n = {
                                click_company: "",
                                postback_list: [],
                                retry: 0
                              }, e.prev = 1, e.next = 4, this.queryDryRunInfo(t);
                            case 4:
                              if (null !== (i = (null == (i = e.sent) ? void 0 : i.data) || {}) && null != (o = i.postback_list) && o.length) return o = Number(null === i ? void 0 : i.retry) || n.retry, e.abrupt("return", {
                                postback_list: i.postback_list,
                                click_company: (null === i ? void 0 : i.click_company) || n.click_company,
                                retry: 0 <= o ? o : n.retry
                              });
                              e.next = 9;
                              break;
                            case 9:
                              return e.abrupt("return", n);
                            case 12:
                              return e.prev = 12, e.t0 = e.catch(1), e.abrupt("return", n);
                            case 15:
                            case "end":
                              return e.stop()
                          }
                        }), e, this, [
                          [1, 12]
                        ])
                      }))), function(e) {
                        return p.apply(this, arguments)
                      })
                    }, {
                      key: "_getIsDryRun",
                      value: function() {
                        var e = this;
                        return new Promise(function() {
                          var t = a(r().mark((function t(n) {
                            var i, o;
                            return r().wrap((function(t) {
                              for (;;) switch (t.prev = t.next) {
                                case 0:
                                  return i = "https://api.gravity-engine.com/event_center/api/v1/base/appconf/?access_token=".concat(e.accessToken, "&conf_type=dryrun_mode"), t.prev = 1, t.next = 4, e.sendNetWork(i, {}, "get");
                                case 4:
                                  i = t.sent, o = 0 < (null == i || null == (o = i.data) || null == (o = o.dryrun_mode) ? void 0 : o.tencent), n(0 === i.code && o), t.next = 12;
                                  break;
                                case 9:
                                  t.prev = 9, t.t0 = t.catch(1), n(!1);
                                case 12:
                                case "end":
                                  return t.stop()
                              }
                            }), t, null, [
                              [1, 9]
                            ])
                          })));
                          return function(e) {
                            return t.apply(this, arguments)
                          }
                        }())
                      }
                    }, {
                      key: "_setDryRunValue",
                      value: (d = a(r().mark((function e(t) {
                        var n;
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if (!this.sdk || Reflect.has(this.config.tencentSdkData, "enableDryRun")) return e.abrupt("return");
                              e.next = 2;
                              break;
                            case 2:
                              return e.next = 4, x.sleep(t);
                            case 4:
                              if (Reflect.has(this.config.tencentSdkData, "enableDryRun")) return e.abrupt("return");
                              e.next = 6;
                              break;
                            case 6:
                              return e.next = 8, this._getIsDryRun();
                            case 8:
                              n = e.sent, this.config.tencentSdkData.enableDryRun = n;
                            case 10:
                            case "end":
                              return e.stop()
                          }
                        }), e, this)
                      }))), function(e) {
                        return d.apply(this, arguments)
                      })
                    }, {
                      key: "tryDryRun",
                      value: (f = a(r().mark((function e(t) {
                        var n, i, o, a, s, c, u, l, f, d, p;
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if (0 === (n = t.actionList).length) return e.abrupt("return");
                              e.next = 3;
                              break;
                            case 3:
                              return e.next = 5, x.sleep(1e3);
                            case 5:
                              return e.next = 7, this.getDryRunPostBackInfo("");
                            case 7:
                              a = e.sent, i = a.postback_list, o = a.retry, a = a.click_company, s = 0;
                            case 12:
                              if (0 === i.length && s < o) return c = 1e3 * s + 2e3, e.next = 16, x.sleep(c);
                              e.next = 24;
                              break;
                            case 16:
                              return e.next = 18, this.getDryRunPostBackInfo("");
                            case 18:
                              c = e.sent, i = c.postback_list, a = c.click_company, s++, e.next = 12;
                              break;
                            case 24:
                              if ("tencent" === a && i.length) {
                                e.next = 26;
                                break
                              }
                              return e.abrupt("return");
                            case 26:
                              u = h(i);
                              try {
                                for (u.s(); !(l = u.n()).done;) "pay" === (f = l.value).action && n.includes("pay") ? (this.sdk.onPurchase(f.postback_value), B.tencentSdkLog("onPurchase")) : "tutorial_finish" === f.action && n.includes("tutorial_finish") ? this.onTutorialFinishEvent() : "create_role" === f.action && n.includes("create_role") ? this.onCreateRoleEvent(f.role_name) : "re_active" === f.action && n.includes("re_active") ? (this.sdk.track("RE_ACTIVE", {
                                  backFlowDay: f.re_active_day
                                }), B.tencentSdkLog("track RE_ACTIVE")) : "register" === f.action && n.includes("register") && (this.sdk.onRegister(), B.tencentSdkLog("onRegister"))
                              } catch (e) {
                                u.e(e)
                              } finally {
                                u.f()
                              }
                              d = i.filter((function(e) {
                                return n.includes(e.action)
                              })), p = "https://api.gravity-engine.com/event_center/api/v1/event/postback_info/?access_token=".concat(this.accessToken, "&client_id=").concat(this.appId), this.sendNetWork(p, {
                                postback_list: d.map((function(e) {
                                  return {
                                    trace_id: e.trace_id,
                                    action: e.action
                                  }
                                }))
                              }, "post");
                            case 31:
                            case "end":
                              return e.stop()
                          }
                        }), e, this)
                      }))), function(e) {
                        return f.apply(this, arguments)
                      })
                    }, {
                      key: "tryPayEventDryRun",
                      value: (c = a(r().mark((function e(t) {
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if (this.sdk) {
                                e.next = 2;
                                break
                              }
                              return e.abrupt("return");
                            case 2:
                              return e.next = 4, this._setDryRunValue(200);
                            case 4:
                              this.config.tencentSdkData.enableDryRun ? this.tryDryRun({
                                actionList: ["pay"]
                              }) : (this.sdk.onPurchase(t), B.tencentSdkLog("onPurchase"));
                            case 5:
                            case "end":
                              return e.stop()
                          }
                        }), e, this)
                      }))), function(e) {
                        return c.apply(this, arguments)
                      })
                    }, {
                      key: "tryTutorialFinishEventDryRun",
                      value: (o = a(r().mark((function e() {
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if (this.sdk) {
                                e.next = 2;
                                break
                              }
                              return e.abrupt("return");
                            case 2:
                              return e.next = 4, this._setDryRunValue(200);
                            case 4:
                              this.config.tencentSdkData.enableDryRun ? this.tryDryRun({
                                actionList: ["tutorial_finish"]
                              }) : this.onTutorialFinishEvent();
                            case 5:
                            case "end":
                              return e.stop()
                          }
                        }), e, this)
                      }))), function() {
                        return o.apply(this, arguments)
                      })
                    }, {
                      key: "tryCreateRoleEventDryRun",
                      value: (i = a(r().mark((function e(t) {
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if (this.sdk) {
                                e.next = 2;
                                break
                              }
                              return e.abrupt("return");
                            case 2:
                              return e.next = 4, this._setDryRunValue(200);
                            case 4:
                              this.config.tencentSdkData.enableDryRun ? this.tryDryRun({
                                actionList: ["create_role"]
                              }) : this.onCreateRoleEvent(t);
                            case 5:
                            case "end":
                              return e.stop()
                          }
                        }), e, this)
                      }))), function(e) {
                        return i.apply(this, arguments)
                      })
                    }, {
                      key: "tryRegisterEventDryRun",
                      value: (t = a(r().mark((function e() {
                        return r().wrap((function(e) {
                          for (;;) switch (e.prev = e.next) {
                            case 0:
                              if (this.sdk) {
                                e.next = 2;
                                break
                              }
                              return e.abrupt("return");
                            case 2:
                              return e.next = 4, this._setDryRunValue(200);
                            case 4:
                              this.config.tencentSdkData.enableDryRun ? this.tryDryRun({
                                actionList: ["register"]
                              }) : this.tencentSDKRegisterTrack();
                            case 5:
                            case "end":
                              return e.stop()
                          }
                        }), e, this)
                      }))), function() {
                        return t.apply(this, arguments)
                      })
                    }, {
                      key: "onUpdateLevelEvent",
                      value: function(e, t) {
                        this.sdk && (this.sdk.track("UPDATE_LEVEL", {
                          level: e,
                          power: t
                        }), B.tencentSdkLog("track UPDATE_LEVEL")), this.track("$UpdateLevel", {
                          $user_level: e,
                          $user_power: t
                        })
                      }
                    }, {
                      key: "onUpdateLevelEventWithParams",
                      value: function(e, t, n) {
                        this.sdk && (this.sdk.track("UPDATE_LEVEL", {
                          level: e,
                          power: t
                        }), B.tencentSdkLog("track UPDATE_LEVEL")), e = {
                          $user_level: e,
                          $user_power: t
                        }, x.isObject(n) && !x.isEmptyObject(n) && Object.assign(e, n), this.track("$UpdateLevel", e)
                      }
                    }, {
                      key: "onRegisterEvent",
                      value: function() {
                        this.sdk && (this.sdk.onRegister(), B.tencentSdkLog("onRegister")), this.registerEvent()
                      }
                    }, {
                      key: "onCreateRoleEvent",
                      value: function(e) {
                        this.sdk && (this.sdk.onCreateRole(e), B.tencentSdkLog("onCreateRole")), this.track("$CreateRole", {
                          $role_name: e
                        })
                      }
                    }, {
                      key: "onCreateRoleEventWithParams",
                      value: function(e, t) {
                        this.sdk && (this.sdk.onCreateRole(e), B.tencentSdkLog("onCreateRole")), e = {
                          $role_name: e
                        }, x.isObject(t) && !x.isEmptyObject(t) && Object.assign(e, t), this.track("$CreateRole", e)
                      }
                    }, {
                      key: "onTutorialFinishEvent",
                      value: function() {
                        this.sdk && (this.sdk.onTutorialFinish(), B.tencentSdkLog("onTutorialFinish")), this.track("$TutorialFinish", {})
                      }
                    }, {
                      key: "onTutorialFinishEventWithParams",
                      value: function(e) {
                        this.sdk && (this.sdk.onTutorialFinish(), B.tencentSdkLog("onTutorialFinish"));
                        var t = {};
                        x.isObject(e) && !x.isEmptyObject(e) && Object.assign(t, e), this.track("$TutorialFinish", t)
                      }
                    }, {
                      key: "onViewMallContentEvent",
                      value: function() {
                        this.sdk && (this.sdk.track("VIEW_CONTENT", {
                          item: "Mall"
                        }), B.tencentSdkLog("track VIEW_CONTENT Mall")), this.track("$ViewMallContent", {})
                      }
                    }, {
                      key: "onViewMallContentEventWithParams",
                      value: function(e) {
                        this.sdk && (this.sdk.track("VIEW_CONTENT", {
                          item: "Mall"
                        }), B.tencentSdkLog("track VIEW_CONTENT Mall"));
                        var t = {};
                        x.isObject(e) && !x.isEmptyObject(e) && Object.assign(t, e), this.track("$ViewMallContent", t)
                      }
                    }, {
                      key: "onViewActivityContentEvent",
                      value: function() {
                        this.sdk && (this.sdk.track("VIEW_CONTENT", {
                          item: "Activity"
                        }), B.tencentSdkLog("track VIEW_CONTENT Activity")), this.track("$ViewActivityContent", {})
                      }
                    }, {
                      key: "onViewActivityContentEventWithParams",
                      value: function(e) {
                        this.sdk && (this.sdk.track("VIEW_CONTENT", {
                          item: "Activity"
                        }), B.tencentSdkLog("track VIEW_CONTENT Activity"));
                        var t = {};
                        x.isObject(e) && !x.isEmptyObject(e) && Object.assign(t, e), this.track("$ViewActivityContent", t)
                      }
                    }, {
                      key: "onAddToWishListEvent",
                      value: function() {
                        this.sdk && (this.sdk.track("ADD_TO_WISHLIST", {
                          type: 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "default"
                        }), B.tencentSdkLog("track ADD_TO_WISHLIST")), this.track("$MPAddFavorites", {
                          $url_path: ""
                        })
                      }
                    }, {
                      key: "onAddToWishListEventWithParams",
                      value: function(e, t) {
                        this.sdk && (this.sdk.track("ADD_TO_WISHLIST", {
                          type: e || "default"
                        }), B.tencentSdkLog("track ADD_TO_WISHLIST")), e = {
                          $url_path: ""
                        }, x.isObject(t) && !x.isEmptyObject(t) && Object.assign(e, t), this.track("$MPAddFavorites", e)
                      }
                    }, {
                      key: "onShareEvent",
                      value: function(e) {
                        this.sdk && (this.sdk.track("SHARE", {
                          target: e
                        }), B.tencentSdkLog("track SHARE")), this.track("$MPShare", {
                          $share_depth: 1,
                          $share_method: "转发消息卡片",
                          $share_target: e
                        })
                      }
                    }, {
                      key: "onShareEventWithParams",
                      value: function(e, t) {
                        this.sdk && (this.sdk.track("SHARE", {
                          target: e
                        }), B.tencentSdkLog("track SHARE")), e = {
                          $share_depth: 1,
                          $share_method: "转发消息卡片",
                          $share_target: e
                        }, x.isObject(t) && !x.isEmptyObject(t) && Object.assign(e, t), this.track("$MPShare", e)
                      }
                    }]), e
                  }(),
                  Vn = {
                    name: "GravityEngine",
                    enableLog: !0,
                    enableNative: !1
                  };
                return Pt = function() {
                  function e(t) {
                    s(this, e), t.appId = x.checkAppId(t.clientId), t.accessToken = t.accessToken, t.accessToken || console.warn("GravityAnalytics: accessToken must be required"), t.serverUrl = "".concat(_, "/event/collect/?access_token=").concat(t.accessToken);
                    var n = x.extend({}, Vn, O.getConfig());
                    x.isObject(t) ? this.config = x.extend(n, t) : this.config = n, this._init(this.config)
                  }
                  var t;
                  return u(e, [{
                    key: "_isNativePlatform",
                    value: function() {
                      return !(!this._isIOS() && !this._isAndroid() || !this.config.enableNative)
                    }
                  }, {
                    key: "_isIOS",
                    value: function() {
                      return !(!cc.sys.isNative || "iOS" !== cc.sys.os)
                    }
                  }, {
                    key: "_isAndroid",
                    value: function() {
                      return !(!cc.sys.isNative || "Android" !== cc.sys.os)
                    }
                  }, {
                    key: "_init",
                    value: function(e) {
                      this.name = e.name, this.appId = e.clientId, this.accessToken = e.accessToken;
                      var t = e.serverUrl || e.server_url;
                      if (this.serverUrl = t, this._isNativePlatform()) this.initInstanceForNative();
                      else try {
                        this.geJs = new GravityAnalyticsAPIForJS(e)
                      } catch (t) {
                        this.geJs = new Wn(e)
                      }
                    }
                  }, {
                    key: "setupAndStart",
                    value: function(e) {
                      var t, n;
                      this._isNativePlatform() ? (t = window, n = this, t.__autoTrackCallback = function(e) {
                        return x.isFunction(n.config.autoTrack.callback) ? (e = n.config.autoTrack.callback(e), JSON.stringify(e)) : "{}"
                      }, this.setupAndStartForNative()) : this.geJs.setupAndStart(e)
                    }
                  }, {
                    key: "track",
                    value: function(e, t, n, r) {
                      this._isNativePlatform() ? this.trackForNative(e, t, n) : this.geJs.track(e, t, n, r)
                    }
                  }, {
                    key: "initializeWithHistoryUserInfo",
                    value: (t = a(r().mark((function e() {
                      var t, n, i = arguments;
                      return r().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            if (t = 0 < i.length && void 0 !== i[0] ? i[0] : {}, n = 1 < i.length ? i[1] : void 0, this._isNativePlatform()) return e.abrupt("return", new Promise((function(e, t) {
                              t("方法暂时不支持原生")
                            })));
                            e.next = 4;
                            break;
                          case 4:
                            return e.abrupt("return", this.geJs.initializeWithHistoryUserInfo(t, n));
                          case 5:
                          case "end":
                            return e.stop()
                        }
                      }), e, this)
                    }))), function() {
                      return t.apply(this, arguments)
                    })
                  }, {
                    key: "initialize",
                    value: function() {
                      var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : {},
                        t = 1 < arguments.length ? arguments[1] : void 0;
                      if (!this._isNativePlatform()) return this.geJs.initialize(e, t);
                      this.initializeForNative(e)
                    }
                  }, {
                    key: "registerEvent",
                    value: function() {
                      if (!this._isNativePlatform()) return this.geJs.registerEvent();
                      this.trackForNative("$AppRegister", {})
                    }
                  }, {
                    key: "loginEvent",
                    value: function() {
                      if (!this._isNativePlatform()) return this.geJs.loginEvent()
                    }
                  }, {
                    key: "logoutEvent",
                    value: function() {
                      if (!this._isNativePlatform()) return this.geJs.logoutEvent()
                    }
                  }, {
                    key: "payEvent",
                    value: function(e, t, n, r, i) {
                      if (!this._isNativePlatform()) return this.geJs.payEvent(e, t, n, r, i);
                      if ("number" != typeof e) throw new Error("pay_amount must be a number");
                      if ("string" != typeof t) throw new Error("pay_type must be a string");
                      if ("string" != typeof n) throw new Error("order_id must be a string");
                      if ("string" != typeof r) throw new Error("pay_reason must be a string");
                      if ("string" != typeof i) throw new Error("pay_method must be a string");
                      this.trackForNative("$PayEvent", {
                        $pay_amount: e,
                        $pay_type: t,
                        $order_id: n,
                        $pay_reason: r,
                        $pay_method: i
                      })
                    }
                  }, {
                    key: "bindTAThirdPlatform",
                    value: function(e, t) {
                      if (!this._isNativePlatform()) return this.geJs.bindTAThirdPlatform(e, t);
                      if (!e && !t) throw new Error("taAccountId or taDistinctId must be required");
                      if (e && "string" != typeof e) throw new Error("taAccountId must be a string");
                      if (t && "string" != typeof t) throw new Error("taDistinctId must be a string");
                      this.trackForNative("$BindThirdPlatform", {
                        $third_platform_type: "ta",
                        $ta_account_id: e,
                        $ta_distinct_id: t
                      })
                    }
                  }, {
                    key: "adShowEvent",
                    value: function(e, t, n) {
                      if (!this._isNativePlatform()) return this.geJs.adShowEvent(e, t, n);
                      if ("string" != typeof e) throw new Error("ad_type must be a string");
                      if ("string" != typeof t) throw new Error("ad_unit_id must be a string");
                      e = {
                        $ad_type: e,
                        $ad_unit_id: t
                      }, "[object Object]" === Object.prototype.toString.call(n) && Object.assign(e, n), this.trackForNative("$AdShow", e)
                    }
                  }, {
                    key: "userSet",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userSetForNative(e, t) : this.geJs.userSet(e, t, n)
                    }
                  }, {
                    key: "userSetOnce",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userSetOnceForNative(e, t) : this.geJs.userSetOnce(e, t, n)
                    }
                  }, {
                    key: "userUnset",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userUnsetForNative(e, t) : this.geJs.userUnset(e, t, n)
                    }
                  }, {
                    key: "userDel",
                    value: function(e, t) {
                      this._isNativePlatform() ? this.userDelForNative(e) : this.geJs.userDel(e, t)
                    }
                  }, {
                    key: "userAdd",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userAddForNative(e, t) : this.geJs.userAdd(e, t, n)
                    }
                  }, {
                    key: "userNumberMax",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userNumberMaxForNative(e, t) : this.geJs.userNumberMax(e, t, n)
                    }
                  }, {
                    key: "userNumberMin",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userNumberMinForNative(e, t) : this.geJs.userNumberMin(e, t, n)
                    }
                  }, {
                    key: "userAppend",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userAppendForNative(e, t) : this.geJs.userAppend(e, t, n)
                    }
                  }, {
                    key: "userUniqAppend",
                    value: function(e, t, n) {
                      this._isNativePlatform() ? this.userUniqAppendForNative(e, t) : this.geJs.userUniqAppend(e, t, n)
                    }
                  }, {
                    key: "authorizeOpenID",
                    value: function(e) {
                      this.identify(e)
                    }
                  }, {
                    key: "identify",
                    value: function(e) {
                      this._isNativePlatform() ? this.identifyForNative(e) : this.geJs.identify(e)
                    }
                  }, {
                    key: "getDistinctId",
                    value: function() {
                      if (this._isNativePlatform()) throw new Error("not support this method");
                      return this.geJs.getDistinctId()
                    }
                  }, {
                    key: "login",
                    value: function(e) {
                      this._isNativePlatform() || this.geJs.login(e)
                    }
                  }, {
                    key: "getAccountId",
                    value: function() {
                      if (this._isNativePlatform()) throw new Error("not support this method");
                      return this.geJs.getAccountId()
                    }
                  }, {
                    key: "logout",
                    value: function() {
                      if (this._isNativePlatform()) throw new Error("not support this method");
                      this.geJs.logout()
                    }
                  }, {
                    key: "setSuperProperties",
                    value: function(e) {
                      this._isNativePlatform() ? this.setSuperPropertiesForNative(e) : this.geJs.setSuperProperties(e)
                    }
                  }, {
                    key: "clearSuperProperties",
                    value: function() {
                      this._isNativePlatform() ? this.clearSuperPropertiesForNative() : this.geJs.clearSuperProperties()
                    }
                  }, {
                    key: "unsetSuperProperty",
                    value: function(e) {
                      this._isNativePlatform() ? this.unsetSuperPropertyForNative(e) : this.geJs.unsetSuperProperty(e)
                    }
                  }, {
                    key: "getSuperProperties",
                    value: function() {
                      return this._isNativePlatform() ? this.getSuperPropertiesForNative() : this.geJs.getSuperProperties()
                    }
                  }, {
                    key: "getPresetProperties",
                    value: function() {
                      var e, t, n, r;
                      return this._isNativePlatform() ? (e = this.getPresetPropertiesForNative(), t = {}, r = e.$system_language, t.system_language = x.isUndefined(r) ? "" : r, r = e.$os, t.os = x.isUndefined(r) ? "" : r, r = e.$screen_width, t.screenWidth = x.isUndefined(r) ? 0 : r, r = e.$screen_height, t.screenHeight = x.isUndefined(r) ? 0 : r, r = e.$network_type, t.networkType = x.isUndefined(r) ? "" : r, r = e.$device_model, t.deviceModel = x.isUndefined(r) ? "" : r, r = e.$os_version, t.osVersion = x.isUndefined(r) ? "" : r, t.deviceId = this.getDeviceId(), n = 0 - (new Date).getTimezoneOffset() / 60, t.zoneOffset = n, r = e.$manufacturer, t.manufacturer = x.isUndefined(r) ? "" : r, r = e.$manufacturer, t.brand = x.isUndefined(r) ? "" : r, t.toEventPresetProperties = function() {
                        return {
                          $device_model: t.deviceModel,
                          $device_id: t.deviceId,
                          $screen_width: t.screenWidth,
                          $screen_height: t.screenHeight,
                          $system_language: t.system_language,
                          $os: t.os,
                          $os_version: t.osVersion,
                          $network_type: t.networkType,
                          $zone_offset: n,
                          $manufacturer: t.manufacturer,
                          $brand: t.manufacturer
                        }
                      }, t) : this.geJs.getPresetProperties()
                    }
                  }, {
                    key: "setDynamicSuperProperties",
                    value: function(e) {
                      this._isNativePlatform() ? "function" == typeof e ? (this.dynamicProperties = e, window.__dynamicPropertiesForNative = function(t) {
                        return console.log("__dynamicPropertiesForNative: native msg: ", t), t = e(), t = x.encodeDates(t), JSON.stringify(t)
                      }, this.setDynamicSuperPropertiesForNative("__dynamicPropertiesForNative")) : logger.warn("setDynamicSuperProperties parameter must be a function type") : this.geJs.setDynamicSuperProperties(e)
                    }
                  }, {
                    key: "timeEvent",
                    value: function(e, t) {
                      return this._isNativePlatform() ? this.timeEventForNative(e) : this.geJs.timeEvent(e, t)
                    }
                  }, {
                    key: "getDeviceId",
                    value: function() {
                      return this._isNativePlatform() ? this.getDeviceIdForNative() : this.geJs.getDeviceId()
                    }
                  }, {
                    key: "setTrackStatus",
                    value: function(e) {
                      this._isNativePlatform() ? this.setTrackStatusForNative(e) : this.geJs.setTrackStatus(e)
                    }
                  }, {
                    key: "trackForNative",
                    value: function(e, t, n) {
                      n = x.isDate(n) ? n.getTime() : "", x.isUndefined(t) && (t = {}), t = x.extend(t, this.dynamicProperties ? this.dynamicProperties() : {}), n = {
                        eventName: e,
                        properties: t = x.encodeDates(t),
                        time: n
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "track", "(Ljava/lang/String;)V", JSON.stringify(n)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "track:properties:time:appId:", e, JSON.stringify(t), formatTime, appId)
                    }
                  }, {
                    key: "timeEventForNative",
                    value: function(e) {
                      var t = {
                        eventName: e
                      };
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "timeEvent", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "timeEvent:appId:", e, appId)
                    }
                  }, {
                    key: "loginForNative",
                    value: function(e, t) {
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "login", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "login:appId:", e, t)
                    }
                  }, {
                    key: "logoutForNative",
                    value: function(e) {
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "logout", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "logout:", e)
                    }
                  }, {
                    key: "setSuperPropertiesForNative",
                    value: function(e) {
                      var t = {
                        properties: e = x.encodeDates(e)
                      };
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "setSuperProperties", "(Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "setSuperProperties:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "getSuperPropertiesForNative",
                    value: function() {
                      var e = "{}";
                      return this._isAndroid() ? e = jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "getSuperProperties", "(Ljava/lang/String;)V", "") : this._isIOS() && (e = jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "getSuperProperties:", appId)), JSON.parse(e)
                    }
                  }, {
                    key: "unsetSuperPropertyForNative",
                    value: function(e) {
                      var t = {
                        property: e
                      };
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "unsetSuperProperty", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "unsetSuperProperty:appId:", e, appId)
                    }
                  }, {
                    key: "clearSuperPropertiesForNative",
                    value: function() {
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "clearSuperProperties", "(Ljava/lang/String;)V", "appId") : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "clearSuperProperties:", appId)
                    }
                  }, {
                    key: "userSetForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", t = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userSet", "(Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userSet:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "userSetOnceForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", t = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userSetOnce", "(Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userSetOnce:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "userAppendForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", t = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userAppend", "(Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userAppend:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "userUniqAppendForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", t = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userUniqAppend", "(Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userUniqAppend:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "userAddForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", t = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userAdd", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userAdd:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "userNumberMaxForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", t = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userNumberMax", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userNumberMax:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "userNumberMinForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", t = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userNumberMin", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userNumberMin:appId:", JSON.stringify(e), appId)
                    }
                  }, {
                    key: "userUnsetForNative",
                    value: function(e, t) {
                      t = x.isDate(t) ? t.getTime() : "", e = {
                        properties: e = x.encodeDates(e),
                        time: t
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userUnset", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userUnset:appId:", property, appId)
                    }
                  }, {
                    key: "userDelForNative",
                    value: function(e) {
                      e = {
                        time: x.isDate(e) ? e.getTime() : ""
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "userDel", "(Ljava/lang/String;)V", JSON.stringify(e)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "userDel:", appId)
                    }
                  }, {
                    key: "authorizeOpenIDForNative",
                    value: function(e, t) {
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "authorizeOpenID", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "authorizeOpenID:appId:", e, t)
                    }
                  }, {
                    key: "identifyForNative",
                    value: function(e) {
                      var t = {
                        distinctId: e
                      };
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "identify", "(Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "identify:appId:", e, appId)
                    }
                  }, {
                    key: "initInstanceForNative",
                    value: function() {
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "setCustomerLibInfo", "(Ljava/lang/String;Ljava/lang/String;)V", y, g) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "setCustomerLibInfoWithLibName:libVersion:", y, g)
                    }
                  }, {
                    key: "setupAndStartForNative",
                    value: function() {
                      var e = 0,
                        t = ("debug" === this.config.debugMode && (e = 1), {});
                      x.isObject(this.config.secretKey) && (t.publicKey = this.config.secretKey.publicKey, t.version = this.config.secretKey.version, t.symmetricEncryption = "AES", t.asymmetricEncryption = "RSA"), e = {
                        accessToken: this.config.accessToken,
                        mode: e,
                        enableEncrypt: this.config.enableEncrypt,
                        secretKey: t,
                        timeZone: this.config.timeZone
                      }, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "setupAndStart", "(Ljava/lang/String;)V", JSON.stringify(e)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "startGravityAnalytics:", JSON.stringify(e))
                    }
                  }, {
                    key: "initializeForNative",
                    value: function(e) {
                      var t = this.config.accessToken,
                        n = (null == e ? void 0 : e.channel) || "";
                      e = (null == e ? void 0 : e.enable_sync_attribution) || !1, this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "initialize", "(Ljava/lang/String;Ljava/lang/String;Z)V", t, n, e) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "setCustomerLibInfoWithLibName:libVersion:", y, g)
                    }
                  }, {
                    key: "setDynamicSuperPropertiesForNative",
                    value: function(e, t) {
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "setDynamicSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "setDynamicSuperProperties:appId:", e, t)
                    }
                  }, {
                    key: "getDeviceIdForNative",
                    value: function() {
                      return this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "getDeviceId", "(Ljava/lang/String;)Ljava/lang/String;", "") : this._isIOS() ? jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "getDeviceId:", appId) : void 0
                    }
                  }, {
                    key: "getDistinctIdForNative",
                    value: function(e) {
                      return this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "getDistinctId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "getDistinctId:", e) : void 0
                    }
                  }, {
                    key: "getAccountIdForNative",
                    value: function(e) {
                      return this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "getAccountId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "getAccountId:", e) : void 0
                    }
                  }, {
                    key: "getPresetPropertiesForNative",
                    value: function() {
                      var e = "{}";
                      return this._isAndroid() ? e = jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "getPresetProperties", "(Ljava/lang/String;)Ljava/lang/String;", "") : this._isIOS() && (e = jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "getPresetProperties:", appId)), JSON.parse(e)
                    }
                  }, {
                    key: "setTrackStatusForNative",
                    value: function(e) {
                      var t = {
                        status: e
                      };
                      this._isAndroid() ? jsb.reflection.callStaticMethod("cn/gravity/engine/GravityEngineCocosCreatorAPI", "setTrackStatus", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t)) : this._isIOS() && jsb.reflection.callStaticMethod("GravityEngineCocosCreatorAPI", "setTrackStatus:appId:", e, appId)
                    }
                  }, {
                    key: "getWechatOpenId",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.getWechatOpenId(e)
                    }
                  }, {
                    key: "getKuaishouOpenId",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.getKuaishouOpenId(e)
                    }
                  }, {
                    key: "getDouyinOpenId",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.getDouyinOpenId(e)
                    }
                  }, {
                    key: "getBilibiliOpenId",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.getBilibiliOpenId(e)
                    }
                  }, {
                    key: "tencentSDKRegisterTrack",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.tencentSDKRegisterTrack()
                    }
                  }, {
                    key: "checkUserInfo",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.checkUserInfo()
                    }
                  }, {
                    key: "setupUserInfo",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.setupUserInfo(e)
                    }
                  }, {
                    key: "queryDryRunInfo",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.queryDryRunInfo(e)
                    }
                  }, {
                    key: "sendDryRunResult",
                    value: function(e, t) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.sendDryRunResult(e, t)
                    }
                  }, {
                    key: "payEventToTencent",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.payEventToTencent(e)
                    }
                  }, {
                    key: "tryPayEventDryRun",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.tryPayEventDryRun(e)
                    }
                  }, {
                    key: "tryTutorialFinishEventDryRun",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.tryTutorialFinishEventDryRun()
                    }
                  }, {
                    key: "tryRegisterEventDryRun",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.tryRegisterEventDryRun()
                    }
                  }, {
                    key: "tryCreateRoleEventDryRun",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.tryCreateRoleEventDryRun(e)
                    }
                  }, {
                    key: "onUpdateLevelEvent",
                    value: function(e, t) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onUpdateLevelEvent(e, t)
                    }
                  }, {
                    key: "onRegisterEvent",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onRegisterEvent()
                    }
                  }, {
                    key: "onCreateRoleEvent",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onCreateRoleEvent(e)
                    }
                  }, {
                    key: "onTutorialFinishEvent",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onTutorialFinishEvent()
                    }
                  }, {
                    key: "onViewMallContentEvent",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onViewMallContentEvent()
                    }
                  }, {
                    key: "onViewActivityContentEvent",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onViewActivityContentEvent()
                    }
                  }, {
                    key: "onAddToWishListEvent",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onAddToWishListEvent(e)
                    }
                  }, {
                    key: "onShareEvent",
                    value: function(e) {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.onShareEvent(e)
                    }
                  }, {
                    key: "preInit",
                    value: function() {
                      return this._isNativePlatform() ? new Promise((function(e, t) {
                        t("方法暂时不支持原生")
                      })) : this.geJs.preInit()
                    }
                  }]), e
                }(), window.GravityAnalyticsAPI = Pt, window.GravityAnalyticsAPIForJS = Wn, Pt
              }, "object" == e(n) && void 0 !== i ? i.exports = c() : "function" == typeof define && define.amd ? define(c) : (s = s || self).gravityengine = c(), t("default", i.exports)
            }), {})
          }
        }
      })), System.register("chunks:///_virtual/gravityengine.mg.cocoscreator.min.mjs_cjs=&original=.js", ["./gravityengine.mg.cocoscreator.min.js", "./cjs-loader.mjs"], (function(e, t) {
        var n, r;
        return {
          setters: [function(t) {
            n = t.__cjsMetaURL;
            var r = {};
            r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r)
          }, function(e) {
            r = e.default
          }],
          execute: function() {
            n || r.throwInvalidWrapper("./gravityengine.mg.cocoscreator.min.js", t.meta.url), r.require(n)
          }
        }
      })), System.register("chunks:///_virtual/hmac.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r;
                n = (t = e).lib.Base, r = t.enc.Utf8, t.algo.HMAC = n.extend({
                  init: function(e, t) {
                    e = this._hasher = new e.init, "string" == typeof t && (t = r.parse(t));
                    var n = e.blockSize,
                      i = 4 * n;
                    t.sigBytes > i && (t = e.finalize(t)), t.clamp();
                    for (var o = this._oKey = t.clone(), a = this._iKey = t.clone(), s = o.words, c = a.words, u = 0; u < n; u++) s[u] ^= 1549556828, c[u] ^= 909522486;
                    o.sigBytes = a.sigBytes = i, this.reset()
                  },
                  reset: function() {
                    var e = this._hasher;
                    e.reset(), e.update(this._iKey)
                  },
                  update: function(e) {
                    return this._hasher.update(e), this
                  },
                  finalize: function(e) {
                    var t = this._hasher,
                      n = t.finalize(e);
                    return t.reset(), t.finalize(this._oKey.clone().concat(n))
                  }
                })
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/index.js", ["./cjs-loader.mjs", "./core.js", "./x64-core.js", "./lib-typedarrays.js", "./enc-utf16.js", "./enc-base64.js", "./enc-base64url.js", "./md5.js", "./sha1.js", "./sha256.js", "./sha224.js", "./sha512.js", "./sha384.js", "./sha3.js", "./ripemd160.js", "./hmac.js", "./pbkdf2.js", "./evpkdf.js", "./cipher-core.js", "./mode-cfb.js", "./mode-ctr.js", "./mode-ctr-gladman.js", "./mode-ofb.js", "./mode-ecb.js", "./pad-ansix923.js", "./pad-iso10126.js", "./pad-iso97971.js", "./pad-zeropadding.js", "./pad-nopadding.js", "./format-hex.js", "./aes.js", "./tripledes.js", "./rc4.js", "./rabbit.js", "./rabbit-legacy.js", "./blowfish.js"], (function(t, n) {
        var r, i, o, a, s, c, u, l, f, d, p, h, v, g, y, _, m, k, b, S, w, A, j, I, E, O, x, P, R, C, N, M, T, L, D, U;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }, function(e) {
            s = e.__cjsMetaURL
          }, function(e) {
            c = e.__cjsMetaURL
          }, function(e) {
            u = e.__cjsMetaURL
          }, function(e) {
            l = e.__cjsMetaURL
          }, function(e) {
            f = e.__cjsMetaURL
          }, function(e) {
            d = e.__cjsMetaURL
          }, function(e) {
            p = e.__cjsMetaURL
          }, function(e) {
            h = e.__cjsMetaURL
          }, function(e) {
            v = e.__cjsMetaURL
          }, function(e) {
            g = e.__cjsMetaURL
          }, function(e) {
            y = e.__cjsMetaURL
          }, function(e) {
            _ = e.__cjsMetaURL
          }, function(e) {
            m = e.__cjsMetaURL
          }, function(e) {
            k = e.__cjsMetaURL
          }, function(e) {
            b = e.__cjsMetaURL
          }, function(e) {
            S = e.__cjsMetaURL
          }, function(e) {
            w = e.__cjsMetaURL
          }, function(e) {
            A = e.__cjsMetaURL
          }, function(e) {
            j = e.__cjsMetaURL
          }, function(e) {
            I = e.__cjsMetaURL
          }, function(e) {
            E = e.__cjsMetaURL
          }, function(e) {
            O = e.__cjsMetaURL
          }, function(e) {
            x = e.__cjsMetaURL
          }, function(e) {
            P = e.__cjsMetaURL
          }, function(e) {
            R = e.__cjsMetaURL
          }, function(e) {
            C = e.__cjsMetaURL
          }, function(e) {
            N = e.__cjsMetaURL
          }, function(e) {
            M = e.__cjsMetaURL
          }, function(e) {
            T = e.__cjsMetaURL
          }, function(e) {
            L = e.__cjsMetaURL
          }, function(e) {
            D = e.__cjsMetaURL
          }, function(e) {
            U = e.__cjsMetaURL
          }],
          execute: function() {
            t("default", void 0);
            var q = t("__cjsMetaURL", n.meta.url);
            r.define(q, (function(n, r, i, o, a) {
              var s;
              s = function(e) {
                return e
              }, "object" == e(n) ? i.exports = n = s(r("./core"), r("./x64-core"), r("./lib-typedarrays"), r("./enc-utf16"), r("./enc-base64"), r("./enc-base64url"), r("./md5"), r("./sha1"), r("./sha256"), r("./sha224"), r("./sha512"), r("./sha384"), r("./sha3"), r("./ripemd160"), r("./hmac"), r("./pbkdf2"), r("./evpkdf"), r("./cipher-core"), r("./mode-cfb"), r("./mode-ctr"), r("./mode-ctr-gladman"), r("./mode-ofb"), r("./mode-ecb"), r("./pad-ansix923"), r("./pad-iso10126"), r("./pad-iso97971"), r("./pad-zeropadding"), r("./pad-nopadding"), r("./format-hex"), r("./aes"), r("./tripledes"), r("./rc4"), r("./rabbit"), r("./rabbit-legacy"), r("./blowfish")) : "function" == typeof define && define.amd ? define(["./core", "./x64-core", "./lib-typedarrays", "./enc-utf16", "./enc-base64", "./enc-base64url", "./md5", "./sha1", "./sha256", "./sha224", "./sha512", "./sha384", "./sha3", "./ripemd160", "./hmac", "./pbkdf2", "./evpkdf", "./cipher-core", "./mode-cfb", "./mode-ctr", "./mode-ctr-gladman", "./mode-ofb", "./mode-ecb", "./pad-ansix923", "./pad-iso10126", "./pad-iso97971", "./pad-zeropadding", "./pad-nopadding", "./format-hex", "./aes", "./tripledes", "./rc4", "./rabbit", "./rabbit-legacy", "./blowfish"], s) : this.CryptoJS = this.CryptoJS, t("default", i.exports)
            }), (function() {
              return {
                "./core": i,
                "./x64-core": o,
                "./lib-typedarrays": a,
                "./enc-utf16": s,
                "./enc-base64": c,
                "./enc-base64url": u,
                "./md5": l,
                "./sha1": f,
                "./sha256": d,
                "./sha224": p,
                "./sha512": h,
                "./sha384": v,
                "./sha3": g,
                "./ripemd160": y,
                "./hmac": _,
                "./pbkdf2": m,
                "./evpkdf": k,
                "./cipher-core": b,
                "./mode-cfb": S,
                "./mode-ctr": w,
                "./mode-ctr-gladman": A,
                "./mode-ofb": j,
                "./mode-ecb": I,
                "./pad-ansix923": E,
                "./pad-iso10126": O,
                "./pad-iso97971": x,
                "./pad-zeropadding": P,
                "./pad-nopadding": R,
                "./format-hex": C,
                "./aes": N,
                "./tripledes": M,
                "./rc4": T,
                "./rabbit": L,
                "./rabbit-legacy": D,
                "./blowfish": U
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/index.mjs_cjs=&original=.js", ["./index.js", "./cjs-loader.mjs"], (function(e, t) {
        var n, r;
        return {
          setters: [function(t) {
            n = t.__cjsMetaURL;
            var r = {};
            r.__cjsMetaURL = t.__cjsMetaURL, r.default = t.default, e(r)
          }, function(e) {
            r = e.default
          }],
          execute: function() {
            n || r.throwInvalidWrapper("./index.js", t.meta.url), r.require(n)
          }
        }
      })), System.register("chunks:///_virtual/javascript,%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20export%20const%20__cjsMetaURL%20%3D%20'crypto'%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20", [], (function(e) {
        return {
          execute: function() {
            e("__cjsMetaURL", "crypto")
          }
        }
      })), System.register("chunks:///_virtual/lib-typedarrays.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  if ("function" == typeof ArrayBuffer) {
                    var t = e.lib.WordArray,
                      n = t.init;
                    (t.init = function(e) {
                      if (e instanceof ArrayBuffer && (e = new Uint8Array(e)), (e instanceof Int8Array || "undefined" != typeof Uint8ClampedArray && e instanceof Uint8ClampedArray || e instanceof Int16Array || e instanceof Uint16Array || e instanceof Int32Array || e instanceof Uint32Array || e instanceof Float32Array || e instanceof Float64Array) && (e = new Uint8Array(e.buffer, e.byteOffset, e.byteLength)), e instanceof Uint8Array) {
                        for (var t = e.byteLength, r = [], i = 0; i < t; i++) r[i >>> 2] |= e[i] << 24 - i % 4 * 8;
                        n.call(this, r, t)
                      } else n.apply(this, arguments)
                    }).prototype = t
                  }
                }(), e.lib.WordArray
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/md5.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function(t) {
                  var n = e,
                    r = n.lib,
                    i = r.WordArray,
                    o = r.Hasher,
                    a = n.algo,
                    s = [];
                  ! function() {
                    for (var e = 0; e < 64; e++) s[e] = 4294967296 * t.abs(t.sin(e + 1)) | 0
                  }();
                  var c = a.MD5 = o.extend({
                    _doReset: function() {
                      this._hash = new i.init([1732584193, 4023233417, 2562383102, 271733878])
                    },
                    _doProcessBlock: function(e, t) {
                      for (var n = 0; n < 16; n++) {
                        var r = t + n,
                          i = e[r];
                        e[r] = 16711935 & (i << 8 | i >>> 24) | 4278255360 & (i << 24 | i >>> 8)
                      }
                      var o = this._hash.words,
                        a = e[t + 0],
                        c = e[t + 1],
                        p = e[t + 2],
                        h = e[t + 3],
                        v = e[t + 4],
                        g = e[t + 5],
                        y = e[t + 6],
                        _ = e[t + 7],
                        m = e[t + 8],
                        k = e[t + 9],
                        b = e[t + 10],
                        S = e[t + 11],
                        w = e[t + 12],
                        A = e[t + 13],
                        j = e[t + 14],
                        I = e[t + 15],
                        E = o[0],
                        O = o[1],
                        x = o[2],
                        P = o[3];
                      E = u(E, O, x, P, a, 7, s[0]), P = u(P, E, O, x, c, 12, s[1]), x = u(x, P, E, O, p, 17, s[2]), O = u(O, x, P, E, h, 22, s[3]), E = u(E, O, x, P, v, 7, s[4]), P = u(P, E, O, x, g, 12, s[5]), x = u(x, P, E, O, y, 17, s[6]), O = u(O, x, P, E, _, 22, s[7]), E = u(E, O, x, P, m, 7, s[8]), P = u(P, E, O, x, k, 12, s[9]), x = u(x, P, E, O, b, 17, s[10]), O = u(O, x, P, E, S, 22, s[11]), E = u(E, O, x, P, w, 7, s[12]), P = u(P, E, O, x, A, 12, s[13]), x = u(x, P, E, O, j, 17, s[14]), E = l(E, O = u(O, x, P, E, I, 22, s[15]), x, P, c, 5, s[16]), P = l(P, E, O, x, y, 9, s[17]), x = l(x, P, E, O, S, 14, s[18]), O = l(O, x, P, E, a, 20, s[19]), E = l(E, O, x, P, g, 5, s[20]), P = l(P, E, O, x, b, 9, s[21]), x = l(x, P, E, O, I, 14, s[22]), O = l(O, x, P, E, v, 20, s[23]), E = l(E, O, x, P, k, 5, s[24]), P = l(P, E, O, x, j, 9, s[25]), x = l(x, P, E, O, h, 14, s[26]), O = l(O, x, P, E, m, 20, s[27]), E = l(E, O, x, P, A, 5, s[28]), P = l(P, E, O, x, p, 9, s[29]), x = l(x, P, E, O, _, 14, s[30]), E = f(E, O = l(O, x, P, E, w, 20, s[31]), x, P, g, 4, s[32]), P = f(P, E, O, x, m, 11, s[33]), x = f(x, P, E, O, S, 16, s[34]), O = f(O, x, P, E, j, 23, s[35]), E = f(E, O, x, P, c, 4, s[36]), P = f(P, E, O, x, v, 11, s[37]), x = f(x, P, E, O, _, 16, s[38]), O = f(O, x, P, E, b, 23, s[39]), E = f(E, O, x, P, A, 4, s[40]), P = f(P, E, O, x, a, 11, s[41]), x = f(x, P, E, O, h, 16, s[42]), O = f(O, x, P, E, y, 23, s[43]), E = f(E, O, x, P, k, 4, s[44]), P = f(P, E, O, x, w, 11, s[45]), x = f(x, P, E, O, I, 16, s[46]), E = d(E, O = f(O, x, P, E, p, 23, s[47]), x, P, a, 6, s[48]), P = d(P, E, O, x, _, 10, s[49]), x = d(x, P, E, O, j, 15, s[50]), O = d(O, x, P, E, g, 21, s[51]), E = d(E, O, x, P, w, 6, s[52]), P = d(P, E, O, x, h, 10, s[53]), x = d(x, P, E, O, b, 15, s[54]), O = d(O, x, P, E, c, 21, s[55]), E = d(E, O, x, P, m, 6, s[56]), P = d(P, E, O, x, I, 10, s[57]), x = d(x, P, E, O, y, 15, s[58]), O = d(O, x, P, E, A, 21, s[59]), E = d(E, O, x, P, v, 6, s[60]), P = d(P, E, O, x, S, 10, s[61]), x = d(x, P, E, O, p, 15, s[62]), O = d(O, x, P, E, k, 21, s[63]), o[0] = o[0] + E | 0, o[1] = o[1] + O | 0, o[2] = o[2] + x | 0, o[3] = o[3] + P | 0
                    },
                    _doFinalize: function() {
                      var e = this._data,
                        n = e.words,
                        r = 8 * this._nDataBytes,
                        i = 8 * e.sigBytes;
                      n[i >>> 5] |= 128 << 24 - i % 32;
                      var o = t.floor(r / 4294967296),
                        a = r;
                      n[15 + (i + 64 >>> 9 << 4)] = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), n[14 + (i + 64 >>> 9 << 4)] = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8), e.sigBytes = 4 * (n.length + 1), this._process();
                      for (var s = this._hash, c = s.words, u = 0; u < 4; u++) {
                        var l = c[u];
                        c[u] = 16711935 & (l << 8 | l >>> 24) | 4278255360 & (l << 24 | l >>> 8)
                      }
                      return s
                    },
                    clone: function() {
                      var e = o.clone.call(this);
                      return e._hash = this._hash.clone(), e
                    }
                  });

                  function u(e, t, n, r, i, o, a) {
                    var s = e + (t & n | ~t & r) + i + a;
                    return (s << o | s >>> 32 - o) + t
                  }

                  function l(e, t, n, r, i, o, a) {
                    var s = e + (t & r | n & ~r) + i + a;
                    return (s << o | s >>> 32 - o) + t
                  }

                  function f(e, t, n, r, i, o, a) {
                    var s = e + (t ^ n ^ r) + i + a;
                    return (s << o | s >>> 32 - o) + t
                  }

                  function d(e, t, n, r, i, o, a) {
                    var s = e + (n ^ (t | ~r)) + i + a;
                    return (s << o | s >>> 32 - o) + t
                  }
                  n.MD5 = o._createHelper(c), n.HmacMD5 = o._createHmacHelper(c)
                }(Math), e.MD5
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/mode-cfb.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return e.mode.CFB = function() {
                  var t = e.lib.BlockCipherMode.extend();

                  function n(e, t, n, r) {
                    var i, o = this._iv;
                    o ? (i = o.slice(0), this._iv = void 0) : i = this._prevBlock, r.encryptBlock(i, 0);
                    for (var a = 0; a < n; a++) e[t + a] ^= i[a]
                  }
                  return t.Encryptor = t.extend({
                    processBlock: function(e, t) {
                      var r = this._cipher,
                        i = r.blockSize;
                      n.call(this, e, t, i, r), this._prevBlock = e.slice(t, t + i)
                    }
                  }), t.Decryptor = t.extend({
                    processBlock: function(e, t) {
                      var r = this._cipher,
                        i = r.blockSize,
                        o = e.slice(t, t + i);
                      n.call(this, e, t, i, r), this._prevBlock = o
                    }
                  }), t
                }(), e.mode.CFB
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/mode-ctr-gladman.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                /** @preserve
                 * Counter block mode compatible with  Dr Brian Gladman fileenc.c
                 * derived from CryptoJS.mode.CTR
                 * Jan Hruby jhruby.web@gmail.com
                 */
                return e.mode.CTRGladman = function() {
                  var t = e.lib.BlockCipherMode.extend();

                  function n(e) {
                    if (255 == (e >> 24 & 255)) {
                      var t = e >> 16 & 255,
                        n = e >> 8 & 255,
                        r = 255 & e;
                      255 === t ? (t = 0, 255 === n ? (n = 0, 255 === r ? r = 0 : ++r) : ++n) : ++t, e = 0, e += t << 16, e += n << 8, e += r
                    } else e += 1 << 24;
                    return e
                  }
                  var r = t.Encryptor = t.extend({
                    processBlock: function(e, t) {
                      var r = this._cipher,
                        i = r.blockSize,
                        o = this._iv,
                        a = this._counter;
                      o && (a = this._counter = o.slice(0), this._iv = void 0),
                        function(e) {
                          0 === (e[0] = n(e[0])) && (e[1] = n(e[1]))
                        }(a);
                      var s = a.slice(0);
                      r.encryptBlock(s, 0);
                      for (var c = 0; c < i; c++) e[t + c] ^= s[c]
                    }
                  });
                  return t.Decryptor = r, t
                }(), e.mode.CTRGladman
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/mode-ctr.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n;
                return e.mode.CTR = (n = (t = e.lib.BlockCipherMode.extend()).Encryptor = t.extend({
                  processBlock: function(e, t) {
                    var n = this._cipher,
                      r = n.blockSize,
                      i = this._iv,
                      o = this._counter;
                    i && (o = this._counter = i.slice(0), this._iv = void 0);
                    var a = o.slice(0);
                    n.encryptBlock(a, 0), o[r - 1] = o[r - 1] + 1 | 0;
                    for (var s = 0; s < r; s++) e[t + s] ^= a[s]
                  }
                }), t.Decryptor = n, t), e.mode.CTR
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/mode-ecb.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t;
                return e.mode.ECB = ((t = e.lib.BlockCipherMode.extend()).Encryptor = t.extend({
                  processBlock: function(e, t) {
                    this._cipher.encryptBlock(e, t)
                  }
                }), t.Decryptor = t.extend({
                  processBlock: function(e, t) {
                    this._cipher.decryptBlock(e, t)
                  }
                }), t), e.mode.ECB
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/mode-ofb.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n;
                return e.mode.OFB = (n = (t = e.lib.BlockCipherMode.extend()).Encryptor = t.extend({
                  processBlock: function(e, t) {
                    var n = this._cipher,
                      r = n.blockSize,
                      i = this._iv,
                      o = this._keystream;
                    i && (o = this._keystream = i.slice(0), this._iv = void 0), n.encryptBlock(o, 0);
                    for (var a = 0; a < r; a++) e[t + a] ^= o[a]
                  }
                }), t.Decryptor = n, t), e.mode.OFB
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/pad-ansix923.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return e.pad.AnsiX923 = {
                  pad: function(e, t) {
                    var n = e.sigBytes,
                      r = 4 * t,
                      i = r - n % r,
                      o = n + i - 1;
                    e.clamp(), e.words[o >>> 2] |= i << 24 - o % 4 * 8, e.sigBytes += i
                  },
                  unpad: function(e) {
                    var t = 255 & e.words[e.sigBytes - 1 >>> 2];
                    e.sigBytes -= t
                  }
                }, e.pad.Ansix923
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/pad-iso10126.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return e.pad.Iso10126 = {
                  pad: function(t, n) {
                    var r = 4 * n,
                      i = r - t.sigBytes % r;
                    t.concat(e.lib.WordArray.random(i - 1)).concat(e.lib.WordArray.create([i << 24], 1))
                  },
                  unpad: function(e) {
                    var t = 255 & e.words[e.sigBytes - 1 >>> 2];
                    e.sigBytes -= t
                  }
                }, e.pad.Iso10126
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/pad-iso97971.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return e.pad.Iso97971 = {
                  pad: function(t, n) {
                    t.concat(e.lib.WordArray.create([2147483648], 1)), e.pad.ZeroPadding.pad(t, n)
                  },
                  unpad: function(t) {
                    e.pad.ZeroPadding.unpad(t), t.sigBytes--
                  }
                }, e.pad.Iso97971
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/pad-nopadding.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return e.pad.NoPadding = {
                  pad: function() {},
                  unpad: function() {}
                }, e.pad.NoPadding
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/pad-zeropadding.js", ["./cjs-loader.mjs", "./core.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return e.pad.ZeroPadding = {
                  pad: function(e, t) {
                    var n = 4 * t;
                    e.clamp(), e.sigBytes += n - (e.sigBytes % n || n)
                  },
                  unpad: function(e) {
                    var t = e.words,
                      n = e.sigBytes - 1;
                    for (n = e.sigBytes - 1; n >= 0; n--)
                      if (t[n >>> 2] >>> 24 - n % 4 * 8 & 255) {
                        e.sigBytes = n + 1;
                        break
                      }
                  }
                }, e.pad.ZeroPadding
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./cipher-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/pbkdf2.js", ["./cjs-loader.mjs", "./core.js", "./sha256.js", "./hmac.js"], (function(t, n) {
        var r, i, o, a;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }],
          execute: function() {
            var s = t("__cjsMetaURL", n.meta.url);
            r.define(s, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r, i, o, a, s, c;
                return r = (n = (t = e).lib).Base, i = n.WordArray, a = (o = t.algo).SHA256, s = o.HMAC, c = o.PBKDF2 = r.extend({
                  cfg: r.extend({
                    keySize: 4,
                    hasher: a,
                    iterations: 25e4
                  }),
                  init: function(e) {
                    this.cfg = this.cfg.extend(e)
                  },
                  compute: function(e, t) {
                    for (var n = this.cfg, r = s.create(n.hasher, e), o = i.create(), a = i.create([1]), c = o.words, u = a.words, l = n.keySize, f = n.iterations; c.length < l;) {
                      var d = r.update(t).finalize(a);
                      r.reset();
                      for (var p = d.words, h = p.length, v = d, g = 1; g < f; g++) {
                        v = r.finalize(v), r.reset();
                        for (var y = v.words, _ = 0; _ < h; _++) p[_] ^= y[_]
                      }
                      o.concat(d), u[0]++
                    }
                    return o.sigBytes = 4 * l, o
                  }
                }), t.PBKDF2 = function(e, t, n) {
                  return c.create(n).compute(e, t)
                }, e.PBKDF2
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./sha256"), n("./hmac")) : "function" == typeof define && define.amd ? define(["./core", "./sha256", "./hmac"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./sha256": o,
                "./hmac": a
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/rabbit-legacy.js", ["./cjs-loader.mjs", "./core.js", "./enc-base64.js", "./md5.js", "./evpkdf.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o, a, s, c;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }, function(e) {
            s = e.__cjsMetaURL
          }, function(e) {
            c = e.__cjsMetaURL
          }],
          execute: function() {
            var u = t("__cjsMetaURL", n.meta.url);
            r.define(u, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib.StreamCipher,
                    r = t.algo,
                    i = [],
                    o = [],
                    a = [],
                    s = r.RabbitLegacy = n.extend({
                      _doReset: function() {
                        var e = this._key.words,
                          t = this.cfg.iv,
                          n = this._X = [e[0], e[3] << 16 | e[2] >>> 16, e[1], e[0] << 16 | e[3] >>> 16, e[2], e[1] << 16 | e[0] >>> 16, e[3], e[2] << 16 | e[1] >>> 16],
                          r = this._C = [e[2] << 16 | e[2] >>> 16, 4294901760 & e[0] | 65535 & e[1], e[3] << 16 | e[3] >>> 16, 4294901760 & e[1] | 65535 & e[2], e[0] << 16 | e[0] >>> 16, 4294901760 & e[2] | 65535 & e[3], e[1] << 16 | e[1] >>> 16, 4294901760 & e[3] | 65535 & e[0]];
                        this._b = 0;
                        for (var i = 0; i < 4; i++) c.call(this);
                        for (i = 0; i < 8; i++) r[i] ^= n[i + 4 & 7];
                        if (t) {
                          var o = t.words,
                            a = o[0],
                            s = o[1],
                            u = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8),
                            l = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8),
                            f = u >>> 16 | 4294901760 & l,
                            d = l << 16 | 65535 & u;
                          for (r[0] ^= u, r[1] ^= f, r[2] ^= l, r[3] ^= d, r[4] ^= u, r[5] ^= f, r[6] ^= l, r[7] ^= d, i = 0; i < 4; i++) c.call(this)
                        }
                      },
                      _doProcessBlock: function(e, t) {
                        var n = this._X;
                        c.call(this), i[0] = n[0] ^ n[5] >>> 16 ^ n[3] << 16, i[1] = n[2] ^ n[7] >>> 16 ^ n[5] << 16, i[2] = n[4] ^ n[1] >>> 16 ^ n[7] << 16, i[3] = n[6] ^ n[3] >>> 16 ^ n[1] << 16;
                        for (var r = 0; r < 4; r++) i[r] = 16711935 & (i[r] << 8 | i[r] >>> 24) | 4278255360 & (i[r] << 24 | i[r] >>> 8), e[t + r] ^= i[r]
                      },
                      blockSize: 4,
                      ivSize: 2
                    });

                  function c() {
                    for (var e = this._X, t = this._C, n = 0; n < 8; n++) o[n] = t[n];
                    for (t[0] = t[0] + 1295307597 + this._b | 0, t[1] = t[1] + 3545052371 + (t[0] >>> 0 < o[0] >>> 0 ? 1 : 0) | 0, t[2] = t[2] + 886263092 + (t[1] >>> 0 < o[1] >>> 0 ? 1 : 0) | 0, t[3] = t[3] + 1295307597 + (t[2] >>> 0 < o[2] >>> 0 ? 1 : 0) | 0, t[4] = t[4] + 3545052371 + (t[3] >>> 0 < o[3] >>> 0 ? 1 : 0) | 0, t[5] = t[5] + 886263092 + (t[4] >>> 0 < o[4] >>> 0 ? 1 : 0) | 0, t[6] = t[6] + 1295307597 + (t[5] >>> 0 < o[5] >>> 0 ? 1 : 0) | 0, t[7] = t[7] + 3545052371 + (t[6] >>> 0 < o[6] >>> 0 ? 1 : 0) | 0, this._b = t[7] >>> 0 < o[7] >>> 0 ? 1 : 0, n = 0; n < 8; n++) {
                      var r = e[n] + t[n],
                        i = 65535 & r,
                        s = r >>> 16,
                        c = ((i * i >>> 17) + i * s >>> 15) + s * s,
                        u = ((4294901760 & r) * r | 0) + ((65535 & r) * r | 0);
                      a[n] = c ^ u
                    }
                    e[0] = a[0] + (a[7] << 16 | a[7] >>> 16) + (a[6] << 16 | a[6] >>> 16) | 0, e[1] = a[1] + (a[0] << 8 | a[0] >>> 24) + a[7] | 0, e[2] = a[2] + (a[1] << 16 | a[1] >>> 16) + (a[0] << 16 | a[0] >>> 16) | 0, e[3] = a[3] + (a[2] << 8 | a[2] >>> 24) + a[1] | 0, e[4] = a[4] + (a[3] << 16 | a[3] >>> 16) + (a[2] << 16 | a[2] >>> 16) | 0, e[5] = a[5] + (a[4] << 8 | a[4] >>> 24) + a[3] | 0, e[6] = a[6] + (a[5] << 16 | a[5] >>> 16) + (a[4] << 16 | a[4] >>> 16) | 0, e[7] = a[7] + (a[6] << 8 | a[6] >>> 24) + a[5] | 0
                  }
                  t.RabbitLegacy = n._createHelper(s)
                }(), e.RabbitLegacy
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./enc-base64"), n("./md5"), n("./evpkdf"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./enc-base64": o,
                "./md5": a,
                "./evpkdf": s,
                "./cipher-core": c
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/rabbit.js", ["./cjs-loader.mjs", "./core.js", "./enc-base64.js", "./md5.js", "./evpkdf.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o, a, s, c;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }, function(e) {
            s = e.__cjsMetaURL
          }, function(e) {
            c = e.__cjsMetaURL
          }],
          execute: function() {
            var u = t("__cjsMetaURL", n.meta.url);
            r.define(u, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib.StreamCipher,
                    r = t.algo,
                    i = [],
                    o = [],
                    a = [],
                    s = r.Rabbit = n.extend({
                      _doReset: function() {
                        for (var e = this._key.words, t = this.cfg.iv, n = 0; n < 4; n++) e[n] = 16711935 & (e[n] << 8 | e[n] >>> 24) | 4278255360 & (e[n] << 24 | e[n] >>> 8);
                        var r = this._X = [e[0], e[3] << 16 | e[2] >>> 16, e[1], e[0] << 16 | e[3] >>> 16, e[2], e[1] << 16 | e[0] >>> 16, e[3], e[2] << 16 | e[1] >>> 16],
                          i = this._C = [e[2] << 16 | e[2] >>> 16, 4294901760 & e[0] | 65535 & e[1], e[3] << 16 | e[3] >>> 16, 4294901760 & e[1] | 65535 & e[2], e[0] << 16 | e[0] >>> 16, 4294901760 & e[2] | 65535 & e[3], e[1] << 16 | e[1] >>> 16, 4294901760 & e[3] | 65535 & e[0]];
                        for (this._b = 0, n = 0; n < 4; n++) c.call(this);
                        for (n = 0; n < 8; n++) i[n] ^= r[n + 4 & 7];
                        if (t) {
                          var o = t.words,
                            a = o[0],
                            s = o[1],
                            u = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8),
                            l = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8),
                            f = u >>> 16 | 4294901760 & l,
                            d = l << 16 | 65535 & u;
                          for (i[0] ^= u, i[1] ^= f, i[2] ^= l, i[3] ^= d, i[4] ^= u, i[5] ^= f, i[6] ^= l, i[7] ^= d, n = 0; n < 4; n++) c.call(this)
                        }
                      },
                      _doProcessBlock: function(e, t) {
                        var n = this._X;
                        c.call(this), i[0] = n[0] ^ n[5] >>> 16 ^ n[3] << 16, i[1] = n[2] ^ n[7] >>> 16 ^ n[5] << 16, i[2] = n[4] ^ n[1] >>> 16 ^ n[7] << 16, i[3] = n[6] ^ n[3] >>> 16 ^ n[1] << 16;
                        for (var r = 0; r < 4; r++) i[r] = 16711935 & (i[r] << 8 | i[r] >>> 24) | 4278255360 & (i[r] << 24 | i[r] >>> 8), e[t + r] ^= i[r]
                      },
                      blockSize: 4,
                      ivSize: 2
                    });

                  function c() {
                    for (var e = this._X, t = this._C, n = 0; n < 8; n++) o[n] = t[n];
                    for (t[0] = t[0] + 1295307597 + this._b | 0, t[1] = t[1] + 3545052371 + (t[0] >>> 0 < o[0] >>> 0 ? 1 : 0) | 0, t[2] = t[2] + 886263092 + (t[1] >>> 0 < o[1] >>> 0 ? 1 : 0) | 0, t[3] = t[3] + 1295307597 + (t[2] >>> 0 < o[2] >>> 0 ? 1 : 0) | 0, t[4] = t[4] + 3545052371 + (t[3] >>> 0 < o[3] >>> 0 ? 1 : 0) | 0, t[5] = t[5] + 886263092 + (t[4] >>> 0 < o[4] >>> 0 ? 1 : 0) | 0, t[6] = t[6] + 1295307597 + (t[5] >>> 0 < o[5] >>> 0 ? 1 : 0) | 0, t[7] = t[7] + 3545052371 + (t[6] >>> 0 < o[6] >>> 0 ? 1 : 0) | 0, this._b = t[7] >>> 0 < o[7] >>> 0 ? 1 : 0, n = 0; n < 8; n++) {
                      var r = e[n] + t[n],
                        i = 65535 & r,
                        s = r >>> 16,
                        c = ((i * i >>> 17) + i * s >>> 15) + s * s,
                        u = ((4294901760 & r) * r | 0) + ((65535 & r) * r | 0);
                      a[n] = c ^ u
                    }
                    e[0] = a[0] + (a[7] << 16 | a[7] >>> 16) + (a[6] << 16 | a[6] >>> 16) | 0, e[1] = a[1] + (a[0] << 8 | a[0] >>> 24) + a[7] | 0, e[2] = a[2] + (a[1] << 16 | a[1] >>> 16) + (a[0] << 16 | a[0] >>> 16) | 0, e[3] = a[3] + (a[2] << 8 | a[2] >>> 24) + a[1] | 0, e[4] = a[4] + (a[3] << 16 | a[3] >>> 16) + (a[2] << 16 | a[2] >>> 16) | 0, e[5] = a[5] + (a[4] << 8 | a[4] >>> 24) + a[3] | 0, e[6] = a[6] + (a[5] << 16 | a[5] >>> 16) + (a[4] << 16 | a[4] >>> 16) | 0, e[7] = a[7] + (a[6] << 8 | a[6] >>> 24) + a[5] | 0
                  }
                  t.Rabbit = n._createHelper(s)
                }(), e.Rabbit
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./enc-base64"), n("./md5"), n("./evpkdf"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./enc-base64": o,
                "./md5": a,
                "./evpkdf": s,
                "./cipher-core": c
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/rc4.js", ["./cjs-loader.mjs", "./core.js", "./enc-base64.js", "./md5.js", "./evpkdf.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o, a, s, c;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }, function(e) {
            s = e.__cjsMetaURL
          }, function(e) {
            c = e.__cjsMetaURL
          }],
          execute: function() {
            var u = t("__cjsMetaURL", n.meta.url);
            r.define(u, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib.StreamCipher,
                    r = t.algo,
                    i = r.RC4 = n.extend({
                      _doReset: function() {
                        for (var e = this._key, t = e.words, n = e.sigBytes, r = this._S = [], i = 0; i < 256; i++) r[i] = i;
                        i = 0;
                        for (var o = 0; i < 256; i++) {
                          var a = i % n,
                            s = t[a >>> 2] >>> 24 - a % 4 * 8 & 255;
                          o = (o + r[i] + s) % 256;
                          var c = r[i];
                          r[i] = r[o], r[o] = c
                        }
                        this._i = this._j = 0
                      },
                      _doProcessBlock: function(e, t) {
                        e[t] ^= o.call(this)
                      },
                      keySize: 8,
                      ivSize: 0
                    });

                  function o() {
                    for (var e = this._S, t = this._i, n = this._j, r = 0, i = 0; i < 4; i++) {
                      n = (n + e[t = (t + 1) % 256]) % 256;
                      var o = e[t];
                      e[t] = e[n], e[n] = o, r |= e[(e[t] + e[n]) % 256] << 24 - 8 * i
                    }
                    return this._i = t, this._j = n, r
                  }
                  t.RC4 = n._createHelper(i);
                  var a = r.RC4Drop = i.extend({
                    cfg: i.cfg.extend({
                      drop: 192
                    }),
                    _doReset: function() {
                      i._doReset.call(this);
                      for (var e = this.cfg.drop; e > 0; e--) o.call(this)
                    }
                  });
                  t.RC4Drop = n._createHelper(a)
                }(), e.RC4
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./enc-base64"), n("./md5"), n("./evpkdf"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./enc-base64": o,
                "./md5": a,
                "./evpkdf": s,
                "./cipher-core": c
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/ripemd160.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                /** @preserve
                                          (c) 2012 by Cédric Mesnil. All rights reserved.
                                          	Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
                                          	    - Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
                                              - Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
                                          	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
                                          */
                return function(t) {
                  var n = e,
                    r = n.lib,
                    i = r.WordArray,
                    o = r.Hasher,
                    a = n.algo,
                    s = i.create([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13]),
                    c = i.create([5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11]),
                    u = i.create([11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6]),
                    l = i.create([8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11]),
                    f = i.create([0, 1518500249, 1859775393, 2400959708, 2840853838]),
                    d = i.create([1352829926, 1548603684, 1836072691, 2053994217, 0]),
                    p = a.RIPEMD160 = o.extend({
                      _doReset: function() {
                        this._hash = i.create([1732584193, 4023233417, 2562383102, 271733878, 3285377520])
                      },
                      _doProcessBlock: function(e, t) {
                        for (var n = 0; n < 16; n++) {
                          var r = t + n,
                            i = e[r];
                          e[r] = 16711935 & (i << 8 | i >>> 24) | 4278255360 & (i << 24 | i >>> 8)
                        }
                        var o, a, p, k, b, S, w, A, j, I, E, O = this._hash.words,
                          x = f.words,
                          P = d.words,
                          R = s.words,
                          C = c.words,
                          N = u.words,
                          M = l.words;
                        for (S = o = O[0], w = a = O[1], A = p = O[2], j = k = O[3], I = b = O[4], n = 0; n < 80; n += 1) E = o + e[t + R[n]] | 0, E += n < 16 ? h(a, p, k) + x[0] : n < 32 ? v(a, p, k) + x[1] : n < 48 ? g(a, p, k) + x[2] : n < 64 ? y(a, p, k) + x[3] : _(a, p, k) + x[4], E = (E = m(E |= 0, N[n])) + b | 0, o = b, b = k, k = m(p, 10), p = a, a = E, E = S + e[t + C[n]] | 0, E += n < 16 ? _(w, A, j) + P[0] : n < 32 ? y(w, A, j) + P[1] : n < 48 ? g(w, A, j) + P[2] : n < 64 ? v(w, A, j) + P[3] : h(w, A, j) + P[4], E = (E = m(E |= 0, M[n])) + I | 0, S = I, I = j, j = m(A, 10), A = w, w = E;
                        E = O[1] + p + j | 0, O[1] = O[2] + k + I | 0, O[2] = O[3] + b + S | 0, O[3] = O[4] + o + w | 0, O[4] = O[0] + a + A | 0, O[0] = E
                      },
                      _doFinalize: function() {
                        var e = this._data,
                          t = e.words,
                          n = 8 * this._nDataBytes,
                          r = 8 * e.sigBytes;
                        t[r >>> 5] |= 128 << 24 - r % 32, t[14 + (r + 64 >>> 9 << 4)] = 16711935 & (n << 8 | n >>> 24) | 4278255360 & (n << 24 | n >>> 8), e.sigBytes = 4 * (t.length + 1), this._process();
                        for (var i = this._hash, o = i.words, a = 0; a < 5; a++) {
                          var s = o[a];
                          o[a] = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8)
                        }
                        return i
                      },
                      clone: function() {
                        var e = o.clone.call(this);
                        return e._hash = this._hash.clone(), e
                      }
                    });

                  function h(e, t, n) {
                    return e ^ t ^ n
                  }

                  function v(e, t, n) {
                    return e & t | ~e & n
                  }

                  function g(e, t, n) {
                    return (e | ~t) ^ n
                  }

                  function y(e, t, n) {
                    return e & n | t & ~n
                  }

                  function _(e, t, n) {
                    return e ^ (t | ~n)
                  }

                  function m(e, t) {
                    return e << t | e >>> 32 - t
                  }
                  n.RIPEMD160 = o._createHelper(p), n.HmacRIPEMD160 = o._createHmacHelper(p)
                }(), e.RIPEMD160
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/rollupPluginModLoBabelHelpers.js", [], (function(t) {
        return {
          execute: function() {
            function n(e, t, n, r, i, o, a) {
              try {
                var s = e[o](a),
                  c = s.value
              } catch (e) {
                return void n(e)
              }
              s.done ? t(c) : Promise.resolve(c).then(r, i)
            }

            function r(e, t) {
              for (var n = 0; n < t.length; n++) {
                var r = t[n];
                r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, f(r.key), r)
              }
            }

            function i() {
              return (i = t("extends", Object.assign ? Object.assign.bind() : function(e) {
                for (var t = 1; t < arguments.length; t++) {
                  var n = arguments[t];
                  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
                }
                return e
              })).apply(this, arguments)
            }

            function o(e, n) {
              return (o = t("setPrototypeOf", Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                return e.__proto__ = t, e
              }))(e, n)
            }

            function a() {
              if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
              if (Reflect.construct.sham) return !1;
              if ("function" == typeof Proxy) return !0;
              try {
                return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
              } catch (e) {
                return !1
              }
            }

            function s(e, n, r) {
              return (s = a() ? t("construct", Reflect.construct.bind()) : t("construct", (function(e, t, n) {
                var r = [null];
                r.push.apply(r, t);
                var i = new(Function.bind.apply(e, r));
                return n && o(i, n.prototype), i
              }))).apply(null, arguments)
            }

            function c(e, t) {
              if (e) {
                if ("string" == typeof e) return u(e, t);
                var n = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
              }
            }

            function u(e, t) {
              (null == t || t > e.length) && (t = e.length);
              for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
              return r
            }

            function l(t, n) {
              if ("object" != e(t) || null === t) return t;
              var r = t[Symbol.toPrimitive];
              if (void 0 !== r) {
                var i = r.call(t, n || "default");
                if ("object" != e(i)) return i;
                throw new TypeError("@@toPrimitive must return a primitive value.")
              }
              return ("string" === n ? String : Number)(t)
            }

            function f(t) {
              var n = l(t, "string");
              return "symbol" == e(n) ? n : String(n)
            }
            t({
              applyDecoratedDescriptor: function(e, t, n, r, i) {
                var o = {};
                return Object.keys(r).forEach((function(e) {
                  o[e] = r[e]
                })), o.enumerable = !!o.enumerable, o.configurable = !!o.configurable, ("value" in o || o.initializer) && (o.writable = !0), o = n.slice().reverse().reduce((function(n, r) {
                  return r(e, t, n) || n
                }), o), i && void 0 !== o.initializer && (o.value = o.initializer ? o.initializer.call(i) : void 0, o.initializer = void 0), void 0 === o.initializer && (Object.defineProperty(e, t, o), o = null), o
              },
              arrayLikeToArray: u,
              assertThisInitialized: function(e) {
                if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return e
              },
              asyncToGenerator: function(e) {
                return function() {
                  var t = this,
                    r = arguments;
                  return new Promise((function(i, o) {
                    var a = e.apply(t, r);

                    function s(e) {
                      n(a, i, o, s, c, "next", e)
                    }

                    function c(e) {
                      n(a, i, o, s, c, "throw", e)
                    }
                    s(void 0)
                  }))
                }
              },
              construct: s,
              createClass: function(e, t, n) {
                return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
                  writable: !1
                }), e
              },
              createForOfIteratorHelperLoose: function(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (n) return (n = n.call(e)).next.bind(n);
                if (Array.isArray(e) || (n = c(e)) || t && e && "number" == typeof e.length) {
                  n && (e = n);
                  var r = 0;
                  return function() {
                    return r >= e.length ? {
                      done: !0
                    } : {
                      done: !1,
                      value: e[r++]
                    }
                  }
                }
                throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
              },
              extends: i,
              inheritsLoose: function(e, t) {
                e.prototype = Object.create(t.prototype), e.prototype.constructor = e, o(e, t)
              },
              initializerDefineProperty: function(e, t, n, r) {
                n && Object.defineProperty(e, t, {
                  enumerable: n.enumerable,
                  configurable: n.configurable,
                  writable: n.writable,
                  value: n.initializer ? n.initializer.call(r) : void 0
                })
              },
              isNativeReflectConstruct: a,
              setPrototypeOf: o,
              toPrimitive: l,
              toPropertyKey: f,
              unsupportedIterableToArray: c
            })
          }
        }
      })), System.register("chunks:///_virtual/sha1.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r, i, o, a, s;
                return n = (t = e).lib, r = n.WordArray, i = n.Hasher, o = t.algo, a = [], s = o.SHA1 = i.extend({
                  _doReset: function() {
                    this._hash = new r.init([1732584193, 4023233417, 2562383102, 271733878, 3285377520])
                  },
                  _doProcessBlock: function(e, t) {
                    for (var n = this._hash.words, r = n[0], i = n[1], o = n[2], s = n[3], c = n[4], u = 0; u < 80; u++) {
                      if (u < 16) a[u] = 0 | e[t + u];
                      else {
                        var l = a[u - 3] ^ a[u - 8] ^ a[u - 14] ^ a[u - 16];
                        a[u] = l << 1 | l >>> 31
                      }
                      var f = (r << 5 | r >>> 27) + c + a[u];
                      f += u < 20 ? 1518500249 + (i & o | ~i & s) : u < 40 ? 1859775393 + (i ^ o ^ s) : u < 60 ? (i & o | i & s | o & s) - 1894007588 : (i ^ o ^ s) - 899497514, c = s, s = o, o = i << 30 | i >>> 2, i = r, r = f
                    }
                    n[0] = n[0] + r | 0, n[1] = n[1] + i | 0, n[2] = n[2] + o | 0, n[3] = n[3] + s | 0, n[4] = n[4] + c | 0
                  },
                  _doFinalize: function() {
                    var e = this._data,
                      t = e.words,
                      n = 8 * this._nDataBytes,
                      r = 8 * e.sigBytes;
                    return t[r >>> 5] |= 128 << 24 - r % 32, t[14 + (r + 64 >>> 9 << 4)] = Math.floor(n / 4294967296), t[15 + (r + 64 >>> 9 << 4)] = n, e.sigBytes = 4 * t.length, this._process(), this._hash
                  },
                  clone: function() {
                    var e = i.clone.call(this);
                    return e._hash = this._hash.clone(), e
                  }
                }), t.SHA1 = i._createHelper(s), t.HmacSHA1 = i._createHmacHelper(s), e.SHA1
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/sha224.js", ["./cjs-loader.mjs", "./core.js", "./sha256.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r, i, o;
                return n = (t = e).lib.WordArray, r = t.algo, i = r.SHA256, o = r.SHA224 = i.extend({
                  _doReset: function() {
                    this._hash = new n.init([3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428])
                  },
                  _doFinalize: function() {
                    var e = i._doFinalize.call(this);
                    return e.sigBytes -= 4, e
                  }
                }), t.SHA224 = i._createHelper(o), t.HmacSHA224 = i._createHmacHelper(o), e.SHA224
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./sha256")) : "function" == typeof define && define.amd ? define(["./core", "./sha256"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./sha256": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/sha256.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function(t) {
                  var n = e,
                    r = n.lib,
                    i = r.WordArray,
                    o = r.Hasher,
                    a = n.algo,
                    s = [],
                    c = [];
                  ! function() {
                    function e(e) {
                      for (var n = t.sqrt(e), r = 2; r <= n; r++)
                        if (!(e % r)) return !1;
                      return !0
                    }

                    function n(e) {
                      return 4294967296 * (e - (0 | e)) | 0
                    }
                    for (var r = 2, i = 0; i < 64;) e(r) && (i < 8 && (s[i] = n(t.pow(r, .5))), c[i] = n(t.pow(r, 1 / 3)), i++), r++
                  }();
                  var u = [],
                    l = a.SHA256 = o.extend({
                      _doReset: function() {
                        this._hash = new i.init(s.slice(0))
                      },
                      _doProcessBlock: function(e, t) {
                        for (var n = this._hash.words, r = n[0], i = n[1], o = n[2], a = n[3], s = n[4], l = n[5], f = n[6], d = n[7], p = 0; p < 64; p++) {
                          if (p < 16) u[p] = 0 | e[t + p];
                          else {
                            var h = u[p - 15],
                              v = (h << 25 | h >>> 7) ^ (h << 14 | h >>> 18) ^ h >>> 3,
                              g = u[p - 2],
                              y = (g << 15 | g >>> 17) ^ (g << 13 | g >>> 19) ^ g >>> 10;
                            u[p] = v + u[p - 7] + y + u[p - 16]
                          }
                          var _ = r & i ^ r & o ^ i & o,
                            m = (r << 30 | r >>> 2) ^ (r << 19 | r >>> 13) ^ (r << 10 | r >>> 22),
                            k = d + ((s << 26 | s >>> 6) ^ (s << 21 | s >>> 11) ^ (s << 7 | s >>> 25)) + (s & l ^ ~s & f) + c[p] + u[p];
                          d = f, f = l, l = s, s = a + k | 0, a = o, o = i, i = r, r = k + (m + _) | 0
                        }
                        n[0] = n[0] + r | 0, n[1] = n[1] + i | 0, n[2] = n[2] + o | 0, n[3] = n[3] + a | 0, n[4] = n[4] + s | 0, n[5] = n[5] + l | 0, n[6] = n[6] + f | 0, n[7] = n[7] + d | 0
                      },
                      _doFinalize: function() {
                        var e = this._data,
                          n = e.words,
                          r = 8 * this._nDataBytes,
                          i = 8 * e.sigBytes;
                        return n[i >>> 5] |= 128 << 24 - i % 32, n[14 + (i + 64 >>> 9 << 4)] = t.floor(r / 4294967296), n[15 + (i + 64 >>> 9 << 4)] = r, e.sigBytes = 4 * n.length, this._process(), this._hash
                      },
                      clone: function() {
                        var e = o.clone.call(this);
                        return e._hash = this._hash.clone(), e
                      }
                    });
                  n.SHA256 = o._createHelper(l), n.HmacSHA256 = o._createHmacHelper(l)
                }(Math), e.SHA256
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/sha3.js", ["./cjs-loader.mjs", "./core.js", "./x64-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function(t) {
                  var n = e,
                    r = n.lib,
                    i = r.WordArray,
                    o = r.Hasher,
                    a = n.x64.Word,
                    s = n.algo,
                    c = [],
                    u = [],
                    l = [];
                  ! function() {
                    for (var e = 1, t = 0, n = 0; n < 24; n++) {
                      c[e + 5 * t] = (n + 1) * (n + 2) / 2 % 64;
                      var r = (2 * e + 3 * t) % 5;
                      e = t % 5, t = r
                    }
                    for (e = 0; e < 5; e++)
                      for (t = 0; t < 5; t++) u[e + 5 * t] = t + (2 * e + 3 * t) % 5 * 5;
                    for (var i = 1, o = 0; o < 24; o++) {
                      for (var s = 0, f = 0, d = 0; d < 7; d++) {
                        if (1 & i) {
                          var p = (1 << d) - 1;
                          p < 32 ? f ^= 1 << p : s ^= 1 << p - 32
                        }
                        128 & i ? i = i << 1 ^ 113 : i <<= 1
                      }
                      l[o] = a.create(s, f)
                    }
                  }();
                  var f = [];
                  ! function() {
                    for (var e = 0; e < 25; e++) f[e] = a.create()
                  }();
                  var d = s.SHA3 = o.extend({
                    cfg: o.cfg.extend({
                      outputLength: 512
                    }),
                    _doReset: function() {
                      for (var e = this._state = [], t = 0; t < 25; t++) e[t] = new a.init;
                      this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32
                    },
                    _doProcessBlock: function(e, t) {
                      for (var n = this._state, r = this.blockSize / 2, i = 0; i < r; i++) {
                        var o = e[t + 2 * i],
                          a = e[t + 2 * i + 1];
                        o = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), a = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8), (O = n[i]).high ^= a, O.low ^= o
                      }
                      for (var s = 0; s < 24; s++) {
                        for (var d = 0; d < 5; d++) {
                          for (var p = 0, h = 0, v = 0; v < 5; v++) p ^= (O = n[d + 5 * v]).high, h ^= O.low;
                          var g = f[d];
                          g.high = p, g.low = h
                        }
                        for (d = 0; d < 5; d++) {
                          var y = f[(d + 4) % 5],
                            _ = f[(d + 1) % 5],
                            m = _.high,
                            k = _.low;
                          for (p = y.high ^ (m << 1 | k >>> 31), h = y.low ^ (k << 1 | m >>> 31), v = 0; v < 5; v++)(O = n[d + 5 * v]).high ^= p, O.low ^= h
                        }
                        for (var b = 1; b < 25; b++) {
                          var S = (O = n[b]).high,
                            w = O.low,
                            A = c[b];
                          A < 32 ? (p = S << A | w >>> 32 - A, h = w << A | S >>> 32 - A) : (p = w << A - 32 | S >>> 64 - A, h = S << A - 32 | w >>> 64 - A);
                          var j = f[u[b]];
                          j.high = p, j.low = h
                        }
                        var I = f[0],
                          E = n[0];
                        for (I.high = E.high, I.low = E.low, d = 0; d < 5; d++)
                          for (v = 0; v < 5; v++) {
                            var O = n[b = d + 5 * v],
                              x = f[b],
                              P = f[(d + 1) % 5 + 5 * v],
                              R = f[(d + 2) % 5 + 5 * v];
                            O.high = x.high ^ ~P.high & R.high, O.low = x.low ^ ~P.low & R.low
                          }
                        O = n[0];
                        var C = l[s];
                        O.high ^= C.high, O.low ^= C.low
                      }
                    },
                    _doFinalize: function() {
                      var e = this._data,
                        n = e.words,
                        r = (this._nDataBytes, 8 * e.sigBytes),
                        o = 32 * this.blockSize;
                      n[r >>> 5] |= 1 << 24 - r % 32, n[(t.ceil((r + 1) / o) * o >>> 5) - 1] |= 128, e.sigBytes = 4 * n.length, this._process();
                      for (var a = this._state, s = this.cfg.outputLength / 8, c = s / 8, u = [], l = 0; l < c; l++) {
                        var f = a[l],
                          d = f.high,
                          p = f.low;
                        d = 16711935 & (d << 8 | d >>> 24) | 4278255360 & (d << 24 | d >>> 8), p = 16711935 & (p << 8 | p >>> 24) | 4278255360 & (p << 24 | p >>> 8), u.push(p), u.push(d)
                      }
                      return new i.init(u, s)
                    },
                    clone: function() {
                      for (var e = o.clone.call(this), t = e._state = this._state.slice(0), n = 0; n < 25; n++) t[n] = t[n].clone();
                      return e
                    }
                  });
                  n.SHA3 = o._createHelper(d), n.HmacSHA3 = o._createHmacHelper(d)
                }(Math), e.SHA3
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./x64-core")) : "function" == typeof define && define.amd ? define(["./core", "./x64-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./x64-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/sha384.js", ["./cjs-loader.mjs", "./core.js", "./x64-core.js", "./sha512.js"], (function(t, n) {
        var r, i, o, a;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }],
          execute: function() {
            var s = t("__cjsMetaURL", n.meta.url);
            r.define(s, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r, i, o, a, s;
                return n = (t = e).x64, r = n.Word, i = n.WordArray, o = t.algo, a = o.SHA512, s = o.SHA384 = a.extend({
                  _doReset: function() {
                    this._hash = new i.init([new r.init(3418070365, 3238371032), new r.init(1654270250, 914150663), new r.init(2438529370, 812702999), new r.init(355462360, 4144912697), new r.init(1731405415, 4290775857), new r.init(2394180231, 1750603025), new r.init(3675008525, 1694076839), new r.init(1203062813, 3204075428)])
                  },
                  _doFinalize: function() {
                    var e = a._doFinalize.call(this);
                    return e.sigBytes -= 16, e
                  }
                }), t.SHA384 = a._createHelper(s), t.HmacSHA384 = a._createHmacHelper(s), e.SHA384
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./x64-core"), n("./sha512")) : "function" == typeof define && define.amd ? define(["./core", "./x64-core", "./sha512"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./x64-core": o,
                "./sha512": a
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/sha512.js", ["./cjs-loader.mjs", "./core.js", "./x64-core.js"], (function(t, n) {
        var r, i, o;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }],
          execute: function() {
            var a = t("__cjsMetaURL", n.meta.url);
            r.define(a, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib.Hasher,
                    r = t.x64,
                    i = r.Word,
                    o = r.WordArray,
                    a = t.algo;

                  function s() {
                    return i.create.apply(i, arguments)
                  }
                  var c = [s(1116352408, 3609767458), s(1899447441, 602891725), s(3049323471, 3964484399), s(3921009573, 2173295548), s(961987163, 4081628472), s(1508970993, 3053834265), s(2453635748, 2937671579), s(2870763221, 3664609560), s(3624381080, 2734883394), s(310598401, 1164996542), s(607225278, 1323610764), s(1426881987, 3590304994), s(1925078388, 4068182383), s(2162078206, 991336113), s(2614888103, 633803317), s(3248222580, 3479774868), s(3835390401, 2666613458), s(4022224774, 944711139), s(264347078, 2341262773), s(604807628, 2007800933), s(770255983, 1495990901), s(1249150122, 1856431235), s(1555081692, 3175218132), s(1996064986, 2198950837), s(2554220882, 3999719339), s(2821834349, 766784016), s(2952996808, 2566594879), s(3210313671, 3203337956), s(3336571891, 1034457026), s(3584528711, 2466948901), s(113926993, 3758326383), s(338241895, 168717936), s(666307205, 1188179964), s(773529912, 1546045734), s(1294757372, 1522805485), s(1396182291, 2643833823), s(1695183700, 2343527390), s(1986661051, 1014477480), s(2177026350, 1206759142), s(2456956037, 344077627), s(2730485921, 1290863460), s(2820302411, 3158454273), s(3259730800, 3505952657), s(3345764771, 106217008), s(3516065817, 3606008344), s(3600352804, 1432725776), s(4094571909, 1467031594), s(275423344, 851169720), s(430227734, 3100823752), s(506948616, 1363258195), s(659060556, 3750685593), s(883997877, 3785050280), s(958139571, 3318307427), s(1322822218, 3812723403), s(1537002063, 2003034995), s(1747873779, 3602036899), s(1955562222, 1575990012), s(2024104815, 1125592928), s(2227730452, 2716904306), s(2361852424, 442776044), s(2428436474, 593698344), s(2756734187, 3733110249), s(3204031479, 2999351573), s(3329325298, 3815920427), s(3391569614, 3928383900), s(3515267271, 566280711), s(3940187606, 3454069534), s(4118630271, 4000239992), s(116418474, 1914138554), s(174292421, 2731055270), s(289380356, 3203993006), s(460393269, 320620315), s(685471733, 587496836), s(852142971, 1086792851), s(1017036298, 365543100), s(1126000580, 2618297676), s(1288033470, 3409855158), s(1501505948, 4234509866), s(1607167915, 987167468), s(1816402316, 1246189591)],
                    u = [];
                  ! function() {
                    for (var e = 0; e < 80; e++) u[e] = s()
                  }();
                  var l = a.SHA512 = n.extend({
                    _doReset: function() {
                      this._hash = new o.init([new i.init(1779033703, 4089235720), new i.init(3144134277, 2227873595), new i.init(1013904242, 4271175723), new i.init(2773480762, 1595750129), new i.init(1359893119, 2917565137), new i.init(2600822924, 725511199), new i.init(528734635, 4215389547), new i.init(1541459225, 327033209)])
                    },
                    _doProcessBlock: function(e, t) {
                      for (var n = this._hash.words, r = n[0], i = n[1], o = n[2], a = n[3], s = n[4], l = n[5], f = n[6], d = n[7], p = r.high, h = r.low, v = i.high, g = i.low, y = o.high, _ = o.low, m = a.high, k = a.low, b = s.high, S = s.low, w = l.high, A = l.low, j = f.high, I = f.low, E = d.high, O = d.low, x = p, P = h, R = v, C = g, N = y, M = _, T = m, L = k, D = b, U = S, q = w, B = A, G = j, F = I, J = E, H = O, $ = 0; $ < 80; $++) {
                        var z, W, V = u[$];
                        if ($ < 16) W = V.high = 0 | e[t + 2 * $], z = V.low = 0 | e[t + 2 * $ + 1];
                        else {
                          var K = u[$ - 15],
                            Q = K.high,
                            Y = K.low,
                            X = (Q >>> 1 | Y << 31) ^ (Q >>> 8 | Y << 24) ^ Q >>> 7,
                            Z = (Y >>> 1 | Q << 31) ^ (Y >>> 8 | Q << 24) ^ (Y >>> 7 | Q << 25),
                            ee = u[$ - 2],
                            te = ee.high,
                            ne = ee.low,
                            re = (te >>> 19 | ne << 13) ^ (te << 3 | ne >>> 29) ^ te >>> 6,
                            ie = (ne >>> 19 | te << 13) ^ (ne << 3 | te >>> 29) ^ (ne >>> 6 | te << 26),
                            oe = u[$ - 7],
                            ae = oe.high,
                            se = oe.low,
                            ce = u[$ - 16],
                            ue = ce.high,
                            le = ce.low;
                          W = (W = (W = X + ae + ((z = Z + se) >>> 0 < Z >>> 0 ? 1 : 0)) + re + ((z += ie) >>> 0 < ie >>> 0 ? 1 : 0)) + ue + ((z += le) >>> 0 < le >>> 0 ? 1 : 0), V.high = W, V.low = z
                        }
                        var fe, de = D & q ^ ~D & G,
                          pe = U & B ^ ~U & F,
                          he = x & R ^ x & N ^ R & N,
                          ve = P & C ^ P & M ^ C & M,
                          ge = (x >>> 28 | P << 4) ^ (x << 30 | P >>> 2) ^ (x << 25 | P >>> 7),
                          ye = (P >>> 28 | x << 4) ^ (P << 30 | x >>> 2) ^ (P << 25 | x >>> 7),
                          _e = (D >>> 14 | U << 18) ^ (D >>> 18 | U << 14) ^ (D << 23 | U >>> 9),
                          me = (U >>> 14 | D << 18) ^ (U >>> 18 | D << 14) ^ (U << 23 | D >>> 9),
                          ke = c[$],
                          be = ke.high,
                          Se = ke.low,
                          we = J + _e + ((fe = H + me) >>> 0 < H >>> 0 ? 1 : 0),
                          Ae = ye + ve;
                        J = G, H = F, G = q, F = B, q = D, B = U, D = T + (we = (we = (we = we + de + ((fe += pe) >>> 0 < pe >>> 0 ? 1 : 0)) + be + ((fe += Se) >>> 0 < Se >>> 0 ? 1 : 0)) + W + ((fe += z) >>> 0 < z >>> 0 ? 1 : 0)) + ((U = L + fe | 0) >>> 0 < L >>> 0 ? 1 : 0) | 0, T = N, L = M, N = R, M = C, R = x, C = P, x = we + (ge + he + (Ae >>> 0 < ye >>> 0 ? 1 : 0)) + ((P = fe + Ae | 0) >>> 0 < fe >>> 0 ? 1 : 0) | 0
                      }
                      h = r.low = h + P, r.high = p + x + (h >>> 0 < P >>> 0 ? 1 : 0), g = i.low = g + C, i.high = v + R + (g >>> 0 < C >>> 0 ? 1 : 0), _ = o.low = _ + M, o.high = y + N + (_ >>> 0 < M >>> 0 ? 1 : 0), k = a.low = k + L, a.high = m + T + (k >>> 0 < L >>> 0 ? 1 : 0), S = s.low = S + U, s.high = b + D + (S >>> 0 < U >>> 0 ? 1 : 0), A = l.low = A + B, l.high = w + q + (A >>> 0 < B >>> 0 ? 1 : 0), I = f.low = I + F, f.high = j + G + (I >>> 0 < F >>> 0 ? 1 : 0), O = d.low = O + H, d.high = E + J + (O >>> 0 < H >>> 0 ? 1 : 0)
                    },
                    _doFinalize: function() {
                      var e = this._data,
                        t = e.words,
                        n = 8 * this._nDataBytes,
                        r = 8 * e.sigBytes;
                      return t[r >>> 5] |= 128 << 24 - r % 32, t[30 + (r + 128 >>> 10 << 5)] = Math.floor(n / 4294967296), t[31 + (r + 128 >>> 10 << 5)] = n, e.sigBytes = 4 * t.length, this._process(), this._hash.toX32()
                    },
                    clone: function() {
                      var e = n.clone.call(this);
                      return e._hash = this._hash.clone(), e
                    },
                    blockSize: 32
                  });
                  t.SHA512 = n._createHelper(l), t.HmacSHA512 = n._createHmacHelper(l)
                }(), e.SHA512
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./x64-core")) : "function" == typeof define && define.amd ? define(["./core", "./x64-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./x64-core": o
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/tripledes.js", ["./cjs-loader.mjs", "./core.js", "./enc-base64.js", "./md5.js", "./evpkdf.js", "./cipher-core.js"], (function(t, n) {
        var r, i, o, a, s, c;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }, function(e) {
            o = e.__cjsMetaURL
          }, function(e) {
            a = e.__cjsMetaURL
          }, function(e) {
            s = e.__cjsMetaURL
          }, function(e) {
            c = e.__cjsMetaURL
          }],
          execute: function() {
            var u = t("__cjsMetaURL", n.meta.url);
            r.define(u, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                return function() {
                  var t = e,
                    n = t.lib,
                    r = n.WordArray,
                    i = n.BlockCipher,
                    o = t.algo,
                    a = [57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36, 63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4],
                    s = [14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40, 51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32],
                    c = [1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28],
                    u = [{
                      0: 8421888,
                      268435456: 32768,
                      536870912: 8421378,
                      805306368: 2,
                      1073741824: 512,
                      1342177280: 8421890,
                      1610612736: 8389122,
                      1879048192: 8388608,
                      2147483648: 514,
                      2415919104: 8389120,
                      2684354560: 33280,
                      2952790016: 8421376,
                      3221225472: 32770,
                      3489660928: 8388610,
                      3758096384: 0,
                      4026531840: 33282,
                      134217728: 0,
                      402653184: 8421890,
                      671088640: 33282,
                      939524096: 32768,
                      1207959552: 8421888,
                      1476395008: 512,
                      1744830464: 8421378,
                      2013265920: 2,
                      2281701376: 8389120,
                      2550136832: 33280,
                      2818572288: 8421376,
                      3087007744: 8389122,
                      3355443200: 8388610,
                      3623878656: 32770,
                      3892314112: 514,
                      4160749568: 8388608,
                      1: 32768,
                      268435457: 2,
                      536870913: 8421888,
                      805306369: 8388608,
                      1073741825: 8421378,
                      1342177281: 33280,
                      1610612737: 512,
                      1879048193: 8389122,
                      2147483649: 8421890,
                      2415919105: 8421376,
                      2684354561: 8388610,
                      2952790017: 33282,
                      3221225473: 514,
                      3489660929: 8389120,
                      3758096385: 32770,
                      4026531841: 0,
                      134217729: 8421890,
                      402653185: 8421376,
                      671088641: 8388608,
                      939524097: 512,
                      1207959553: 32768,
                      1476395009: 8388610,
                      1744830465: 2,
                      2013265921: 33282,
                      2281701377: 32770,
                      2550136833: 8389122,
                      2818572289: 514,
                      3087007745: 8421888,
                      3355443201: 8389120,
                      3623878657: 0,
                      3892314113: 33280,
                      4160749569: 8421378
                    }, {
                      0: 1074282512,
                      16777216: 16384,
                      33554432: 524288,
                      50331648: 1074266128,
                      67108864: 1073741840,
                      83886080: 1074282496,
                      100663296: 1073758208,
                      117440512: 16,
                      134217728: 540672,
                      150994944: 1073758224,
                      167772160: 1073741824,
                      184549376: 540688,
                      201326592: 524304,
                      218103808: 0,
                      234881024: 16400,
                      251658240: 1074266112,
                      8388608: 1073758208,
                      25165824: 540688,
                      41943040: 16,
                      58720256: 1073758224,
                      75497472: 1074282512,
                      92274688: 1073741824,
                      109051904: 524288,
                      125829120: 1074266128,
                      142606336: 524304,
                      159383552: 0,
                      176160768: 16384,
                      192937984: 1074266112,
                      209715200: 1073741840,
                      226492416: 540672,
                      243269632: 1074282496,
                      260046848: 16400,
                      268435456: 0,
                      285212672: 1074266128,
                      301989888: 1073758224,
                      318767104: 1074282496,
                      335544320: 1074266112,
                      352321536: 16,
                      369098752: 540688,
                      385875968: 16384,
                      402653184: 16400,
                      419430400: 524288,
                      436207616: 524304,
                      452984832: 1073741840,
                      469762048: 540672,
                      486539264: 1073758208,
                      503316480: 1073741824,
                      520093696: 1074282512,
                      276824064: 540688,
                      293601280: 524288,
                      310378496: 1074266112,
                      327155712: 16384,
                      343932928: 1073758208,
                      360710144: 1074282512,
                      377487360: 16,
                      394264576: 1073741824,
                      411041792: 1074282496,
                      427819008: 1073741840,
                      444596224: 1073758224,
                      461373440: 524304,
                      478150656: 0,
                      494927872: 16400,
                      511705088: 1074266128,
                      528482304: 540672
                    }, {
                      0: 260,
                      1048576: 0,
                      2097152: 67109120,
                      3145728: 65796,
                      4194304: 65540,
                      5242880: 67108868,
                      6291456: 67174660,
                      7340032: 67174400,
                      8388608: 67108864,
                      9437184: 67174656,
                      10485760: 65792,
                      11534336: 67174404,
                      12582912: 67109124,
                      13631488: 65536,
                      14680064: 4,
                      15728640: 256,
                      524288: 67174656,
                      1572864: 67174404,
                      2621440: 0,
                      3670016: 67109120,
                      4718592: 67108868,
                      5767168: 65536,
                      6815744: 65540,
                      7864320: 260,
                      8912896: 4,
                      9961472: 256,
                      11010048: 67174400,
                      12058624: 65796,
                      13107200: 65792,
                      14155776: 67109124,
                      15204352: 67174660,
                      16252928: 67108864,
                      16777216: 67174656,
                      17825792: 65540,
                      18874368: 65536,
                      19922944: 67109120,
                      20971520: 256,
                      22020096: 67174660,
                      23068672: 67108868,
                      24117248: 0,
                      25165824: 67109124,
                      26214400: 67108864,
                      27262976: 4,
                      28311552: 65792,
                      29360128: 67174400,
                      30408704: 260,
                      31457280: 65796,
                      32505856: 67174404,
                      17301504: 67108864,
                      18350080: 260,
                      19398656: 67174656,
                      20447232: 0,
                      21495808: 65540,
                      22544384: 67109120,
                      23592960: 256,
                      24641536: 67174404,
                      25690112: 65536,
                      26738688: 67174660,
                      27787264: 65796,
                      28835840: 67108868,
                      29884416: 67109124,
                      30932992: 67174400,
                      31981568: 4,
                      33030144: 65792
                    }, {
                      0: 2151682048,
                      65536: 2147487808,
                      131072: 4198464,
                      196608: 2151677952,
                      262144: 0,
                      327680: 4198400,
                      393216: 2147483712,
                      458752: 4194368,
                      524288: 2147483648,
                      589824: 4194304,
                      655360: 64,
                      720896: 2147487744,
                      786432: 2151678016,
                      851968: 4160,
                      917504: 4096,
                      983040: 2151682112,
                      32768: 2147487808,
                      98304: 64,
                      163840: 2151678016,
                      229376: 2147487744,
                      294912: 4198400,
                      360448: 2151682112,
                      425984: 0,
                      491520: 2151677952,
                      557056: 4096,
                      622592: 2151682048,
                      688128: 4194304,
                      753664: 4160,
                      819200: 2147483648,
                      884736: 4194368,
                      950272: 4198464,
                      1015808: 2147483712,
                      1048576: 4194368,
                      1114112: 4198400,
                      1179648: 2147483712,
                      1245184: 0,
                      1310720: 4160,
                      1376256: 2151678016,
                      1441792: 2151682048,
                      1507328: 2147487808,
                      1572864: 2151682112,
                      1638400: 2147483648,
                      1703936: 2151677952,
                      1769472: 4198464,
                      1835008: 2147487744,
                      1900544: 4194304,
                      1966080: 64,
                      2031616: 4096,
                      1081344: 2151677952,
                      1146880: 2151682112,
                      1212416: 0,
                      1277952: 4198400,
                      1343488: 4194368,
                      1409024: 2147483648,
                      1474560: 2147487808,
                      1540096: 64,
                      1605632: 2147483712,
                      1671168: 4096,
                      1736704: 2147487744,
                      1802240: 2151678016,
                      1867776: 4160,
                      1933312: 2151682048,
                      1998848: 4194304,
                      2064384: 4198464
                    }, {
                      0: 128,
                      4096: 17039360,
                      8192: 262144,
                      12288: 536870912,
                      16384: 537133184,
                      20480: 16777344,
                      24576: 553648256,
                      28672: 262272,
                      32768: 16777216,
                      36864: 537133056,
                      40960: 536871040,
                      45056: 553910400,
                      49152: 553910272,
                      53248: 0,
                      57344: 17039488,
                      61440: 553648128,
                      2048: 17039488,
                      6144: 553648256,
                      10240: 128,
                      14336: 17039360,
                      18432: 262144,
                      22528: 537133184,
                      26624: 553910272,
                      30720: 536870912,
                      34816: 537133056,
                      38912: 0,
                      43008: 553910400,
                      47104: 16777344,
                      51200: 536871040,
                      55296: 553648128,
                      59392: 16777216,
                      63488: 262272,
                      65536: 262144,
                      69632: 128,
                      73728: 536870912,
                      77824: 553648256,
                      81920: 16777344,
                      86016: 553910272,
                      90112: 537133184,
                      94208: 16777216,
                      98304: 553910400,
                      102400: 553648128,
                      106496: 17039360,
                      110592: 537133056,
                      114688: 262272,
                      118784: 536871040,
                      122880: 0,
                      126976: 17039488,
                      67584: 553648256,
                      71680: 16777216,
                      75776: 17039360,
                      79872: 537133184,
                      83968: 536870912,
                      88064: 17039488,
                      92160: 128,
                      96256: 553910272,
                      100352: 262272,
                      104448: 553910400,
                      108544: 0,
                      112640: 553648128,
                      116736: 16777344,
                      120832: 262144,
                      124928: 537133056,
                      129024: 536871040
                    }, {
                      0: 268435464,
                      256: 8192,
                      512: 270532608,
                      768: 270540808,
                      1024: 268443648,
                      1280: 2097152,
                      1536: 2097160,
                      1792: 268435456,
                      2048: 0,
                      2304: 268443656,
                      2560: 2105344,
                      2816: 8,
                      3072: 270532616,
                      3328: 2105352,
                      3584: 8200,
                      3840: 270540800,
                      128: 270532608,
                      384: 270540808,
                      640: 8,
                      896: 2097152,
                      1152: 2105352,
                      1408: 268435464,
                      1664: 268443648,
                      1920: 8200,
                      2176: 2097160,
                      2432: 8192,
                      2688: 268443656,
                      2944: 270532616,
                      3200: 0,
                      3456: 270540800,
                      3712: 2105344,
                      3968: 268435456,
                      4096: 268443648,
                      4352: 270532616,
                      4608: 270540808,
                      4864: 8200,
                      5120: 2097152,
                      5376: 268435456,
                      5632: 268435464,
                      5888: 2105344,
                      6144: 2105352,
                      6400: 0,
                      6656: 8,
                      6912: 270532608,
                      7168: 8192,
                      7424: 268443656,
                      7680: 270540800,
                      7936: 2097160,
                      4224: 8,
                      4480: 2105344,
                      4736: 2097152,
                      4992: 268435464,
                      5248: 268443648,
                      5504: 8200,
                      5760: 270540808,
                      6016: 270532608,
                      6272: 270540800,
                      6528: 270532616,
                      6784: 8192,
                      7040: 2105352,
                      7296: 2097160,
                      7552: 0,
                      7808: 268435456,
                      8064: 268443656
                    }, {
                      0: 1048576,
                      16: 33555457,
                      32: 1024,
                      48: 1049601,
                      64: 34604033,
                      80: 0,
                      96: 1,
                      112: 34603009,
                      128: 33555456,
                      144: 1048577,
                      160: 33554433,
                      176: 34604032,
                      192: 34603008,
                      208: 1025,
                      224: 1049600,
                      240: 33554432,
                      8: 34603009,
                      24: 0,
                      40: 33555457,
                      56: 34604032,
                      72: 1048576,
                      88: 33554433,
                      104: 33554432,
                      120: 1025,
                      136: 1049601,
                      152: 33555456,
                      168: 34603008,
                      184: 1048577,
                      200: 1024,
                      216: 34604033,
                      232: 1,
                      248: 1049600,
                      256: 33554432,
                      272: 1048576,
                      288: 33555457,
                      304: 34603009,
                      320: 1048577,
                      336: 33555456,
                      352: 34604032,
                      368: 1049601,
                      384: 1025,
                      400: 34604033,
                      416: 1049600,
                      432: 1,
                      448: 0,
                      464: 34603008,
                      480: 33554433,
                      496: 1024,
                      264: 1049600,
                      280: 33555457,
                      296: 34603009,
                      312: 1,
                      328: 33554432,
                      344: 1048576,
                      360: 1025,
                      376: 34604032,
                      392: 33554433,
                      408: 34603008,
                      424: 0,
                      440: 34604033,
                      456: 1049601,
                      472: 1024,
                      488: 33555456,
                      504: 1048577
                    }, {
                      0: 134219808,
                      1: 131072,
                      2: 134217728,
                      3: 32,
                      4: 131104,
                      5: 134350880,
                      6: 134350848,
                      7: 2048,
                      8: 134348800,
                      9: 134219776,
                      10: 133120,
                      11: 134348832,
                      12: 2080,
                      13: 0,
                      14: 134217760,
                      15: 133152,
                      2147483648: 2048,
                      2147483649: 134350880,
                      2147483650: 134219808,
                      2147483651: 134217728,
                      2147483652: 134348800,
                      2147483653: 133120,
                      2147483654: 133152,
                      2147483655: 32,
                      2147483656: 134217760,
                      2147483657: 2080,
                      2147483658: 131104,
                      2147483659: 134350848,
                      2147483660: 0,
                      2147483661: 134348832,
                      2147483662: 134219776,
                      2147483663: 131072,
                      16: 133152,
                      17: 134350848,
                      18: 32,
                      19: 2048,
                      20: 134219776,
                      21: 134217760,
                      22: 134348832,
                      23: 131072,
                      24: 0,
                      25: 131104,
                      26: 134348800,
                      27: 134219808,
                      28: 134350880,
                      29: 133120,
                      30: 2080,
                      31: 134217728,
                      2147483664: 131072,
                      2147483665: 2048,
                      2147483666: 134348832,
                      2147483667: 133152,
                      2147483668: 32,
                      2147483669: 134348800,
                      2147483670: 134217728,
                      2147483671: 134219808,
                      2147483672: 134350880,
                      2147483673: 134217760,
                      2147483674: 134219776,
                      2147483675: 0,
                      2147483676: 133120,
                      2147483677: 2080,
                      2147483678: 131104,
                      2147483679: 134350848
                    }],
                    l = [4160749569, 528482304, 33030144, 2064384, 129024, 8064, 504, 2147483679],
                    f = o.DES = i.extend({
                      _doReset: function() {
                        for (var e = this._key.words, t = [], n = 0; n < 56; n++) {
                          var r = a[n] - 1;
                          t[n] = e[r >>> 5] >>> 31 - r % 32 & 1
                        }
                        for (var i = this._subKeys = [], o = 0; o < 16; o++) {
                          var u = i[o] = [],
                            l = c[o];
                          for (n = 0; n < 24; n++) u[n / 6 | 0] |= t[(s[n] - 1 + l) % 28] << 31 - n % 6, u[4 + (n / 6 | 0)] |= t[28 + (s[n + 24] - 1 + l) % 28] << 31 - n % 6;
                          for (u[0] = u[0] << 1 | u[0] >>> 31, n = 1; n < 7; n++) u[n] = u[n] >>> 4 * (n - 1) + 3;
                          u[7] = u[7] << 5 | u[7] >>> 27
                        }
                        var f = this._invSubKeys = [];
                        for (n = 0; n < 16; n++) f[n] = i[15 - n]
                      },
                      encryptBlock: function(e, t) {
                        this._doCryptBlock(e, t, this._subKeys)
                      },
                      decryptBlock: function(e, t) {
                        this._doCryptBlock(e, t, this._invSubKeys)
                      },
                      _doCryptBlock: function(e, t, n) {
                        this._lBlock = e[t], this._rBlock = e[t + 1], d.call(this, 4, 252645135), d.call(this, 16, 65535), p.call(this, 2, 858993459), p.call(this, 8, 16711935), d.call(this, 1, 1431655765);
                        for (var r = 0; r < 16; r++) {
                          for (var i = n[r], o = this._lBlock, a = this._rBlock, s = 0, c = 0; c < 8; c++) s |= u[c][((a ^ i[c]) & l[c]) >>> 0];
                          this._lBlock = a, this._rBlock = o ^ s
                        }
                        var f = this._lBlock;
                        this._lBlock = this._rBlock, this._rBlock = f, d.call(this, 1, 1431655765), p.call(this, 8, 16711935), p.call(this, 2, 858993459), d.call(this, 16, 65535), d.call(this, 4, 252645135), e[t] = this._lBlock, e[t + 1] = this._rBlock
                      },
                      keySize: 2,
                      ivSize: 2,
                      blockSize: 2
                    });

                  function d(e, t) {
                    var n = (this._lBlock >>> e ^ this._rBlock) & t;
                    this._rBlock ^= n, this._lBlock ^= n << e
                  }

                  function p(e, t) {
                    var n = (this._rBlock >>> e ^ this._lBlock) & t;
                    this._lBlock ^= n, this._rBlock ^= n << e
                  }
                  t.DES = i._createHelper(f);
                  var h = o.TripleDES = i.extend({
                    _doReset: function() {
                      var e = this._key.words;
                      if (2 !== e.length && 4 !== e.length && e.length < 6) throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");
                      var t = e.slice(0, 2),
                        n = e.length < 4 ? e.slice(0, 2) : e.slice(2, 4),
                        i = e.length < 6 ? e.slice(0, 2) : e.slice(4, 6);
                      this._des1 = f.createEncryptor(r.create(t)), this._des2 = f.createEncryptor(r.create(n)), this._des3 = f.createEncryptor(r.create(i))
                    },
                    encryptBlock: function(e, t) {
                      this._des1.encryptBlock(e, t), this._des2.decryptBlock(e, t), this._des3.encryptBlock(e, t)
                    },
                    decryptBlock: function(e, t) {
                      this._des3.decryptBlock(e, t), this._des2.encryptBlock(e, t), this._des1.decryptBlock(e, t)
                    },
                    keySize: 6,
                    ivSize: 2,
                    blockSize: 2
                  });
                  t.TripleDES = i._createHelper(h)
                }(), e.TripleDES
              }, "object" == e(t) ? r.exports = t = a(n("./core"), n("./enc-base64"), n("./md5"), n("./evpkdf"), n("./cipher-core")) : "function" == typeof define && define.amd ? define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i,
                "./enc-base64": o,
                "./md5": a,
                "./evpkdf": s,
                "./cipher-core": c
              }
            }))
          }
        }
      })), System.register("chunks:///_virtual/x64-core.js", ["./cjs-loader.mjs", "./core.js"], (function(t, n) {
        var r, i;
        return {
          setters: [function(e) {
            r = e.default
          }, function(e) {
            i = e.__cjsMetaURL
          }],
          execute: function() {
            var o = t("__cjsMetaURL", n.meta.url);
            r.define(o, (function(t, n, r, i, o) {
              var a;
              a = function(e) {
                var t, n, r, i, o;
                return n = (t = e).lib, r = n.Base, i = n.WordArray, (o = t.x64 = {}).Word = r.extend({
                  init: function(e, t) {
                    this.high = e, this.low = t
                  }
                }), o.WordArray = r.extend({
                  init: function(e, t) {
                    e = this.words = e || [], this.sigBytes = null != t ? t : 8 * e.length
                  },
                  toX32: function() {
                    for (var e = this.words, t = e.length, n = [], r = 0; r < t; r++) {
                      var o = e[r];
                      n.push(o.high), n.push(o.low)
                    }
                    return i.create(n, this.sigBytes)
                  },
                  clone: function() {
                    for (var e = r.clone.call(this), t = e.words = this.words.slice(0), n = t.length, i = 0; i < n; i++) t[i] = t[i].clone();
                    return e
                  }
                }), e
              }, "object" == e(t) ? r.exports = t = a(n("./core")) : "function" == typeof define && define.amd ? define(["./core"], a) : a(this.CryptoJS), r.exports
            }), (function() {
              return {
                "./core": i
              }
            }))
          }
        }
      }))
    }
  }
}));
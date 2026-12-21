var F = (function () {
  var l = true
  return function (g, H) {
    var b = l
      ? function () {
          if (H) {
            var j = H.apply(g, arguments)
            return (H = null), j
          }
        }
      : function () {}
    return (l = false), b
  }
})()
var n = F(this, function () {
  return n
    .toString()
    .search('(((.+)+)+)+$')
    .toString()
    .constructor(n)
    .search('(((.+)+)+)+$')
})
n()
var C = (function () {
    var l = true
    return function (g, H) {
      var b = l
        ? function () {
            if (H) {
              var m = H.apply(g, arguments)
              return (H = null), m
            }
          }
        : function () {}
      return (l = false), b
    }
  })(),
  u = C(this, function () {
    var l = function () {
        var O
        try {
          O = Function(
            'return (function() {}.constructor("return this")( ));'
          )()
        } catch (z) {
          O = window
        }
        return O
      },
      g = l(),
      H = (g.console = g.console || {})
    var b = ['log', 'warn', 'info', 'error', 'exception', 'table', 'trace']
    for (var j = 0; j < b.length; j++) {
      var m = C.constructor.prototype.bind(C),
        Z = b[j],
        W = H[Z] || m
      m['__proto__'] = C.bind(C)
      m.toString = W.toString.bind(W)
      H[Z] = m
    }
  })
u()
var playerInstance = jwplayer('player'),
  d = {}
d.file = ''
d.margin = '0'
d.position = 'bottom-right'
var M = {}
M.kind = 'captions'
M.file = getSUB
M.label = 'Lsbtv'
var w = {}
w.logo = d
w.image = 'https://cdn.jsdelivr.net/gh/habotv/cdn@master/rktplays.jpg'
w.stretching = 'uniform'
w.title = 'Raket TV'
w.description = 'Raket TV'
w.file = getURL
w.type = 'hls'
w.width = '100%'
w.height = '100%'
w.aspectratio = '16:9'
w.stretching = 'uniform'
w.stretching = 'exactfit'
w.autostart = false
w.mute = false
w.cast = {}
w.tracks = [M]
playerInstance.setup(w)
function toggleStretchingMode() {
  player.setConfig({
    stretching:
      player.getConfig().stretching === 'uniform' ? 'exactfit' : 'uniform',
  })
}
const stretchingButton = document.getElementById('stretching-button')
stretchingButton.addEventListener('click', toggleStretchingMode)
jwplayer().on('ready', function () {
  player = jwplayer('player')
})

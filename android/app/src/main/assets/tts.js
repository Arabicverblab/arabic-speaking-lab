/* Speaking Lab app: the page's speechSynthesis runs on Android's own text-to-speech */
(function () {
  if (window.__aslTtsReady || !window.AndroidTTS) return;
  window.__aslTtsReady = 1;
  var A = window.AndroidTTS, seq = 0, live = {}, voices = [], vcl = [];
  function load() {
    try { voices = JSON.parse(A.voices() || '[]').map(function (v) { return { name: v.n, lang: v.l, voiceURI: v.n, localService: true, 'default': false }; }); }
    catch (e) { voices = []; }
  }
  function Utt(t) { this.text = t || ''; this.lang = ''; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null;
    this.onstart = this.onend = this.onerror = this.onboundary = this.onpause = this.onresume = this.onmark = null; this._l = {}; }
  Utt.prototype.addEventListener = function (n, f) { (this._l[n] = this._l[n] || []).push(f); };
  Utt.prototype.removeEventListener = function (n, f) { var a = this._l[n] || []; var i = a.indexOf(f); if (i >= 0) a.splice(i, 1); };
  function fire(u, type, extra) {
    var e = { type: type, utterance: u, charIndex: 0, charLength: 0, elapsedTime: 0, name: 'word' };
    for (var k in extra) e[k] = extra[k];
    var f = u['on' + type]; if (f) { try { f.call(u, e); } catch (x) {} }
    (u._l[type] || []).slice().forEach(function (g) { try { g.call(u, e); } catch (x) {} });
  }
  var ss = {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    getVoices: function () { if (!voices.length) load(); return voices.slice(); },
    speak: function (u) {
      if (!u) return; var id = 'u' + (++seq); live[id] = u; ss.speaking = true;
      var v = u.voice && u.voice.name ? u.voice.name : '';
      var r = +u.rate || 1, p = +u.pitch || 1;
      if (!A.speak(id, String(u.text || ''), v, String(u.lang || (u.voice && u.voice.lang) || 'ar'), r, p)) {
        delete live[id]; ss.speaking = Object.keys(live).length > 0; setTimeout(function () { fire(u, 'error', { error: 'synthesis-unavailable' }); }, 0);
      }
    },
    cancel: function () {
      var ids = Object.keys(live), us = ids.map(function (k) { return live[k]; }); live = {}; ss.speaking = false; A.stop();
      us.forEach(function (u) { fire(u, 'error', { error: 'interrupted' }); });
    },
    pause: function () {}, resume: function () {},
    addEventListener: function (n, f) { if (n === 'voiceschanged') vcl.push(f); },
    removeEventListener: function (n, f) { var i = vcl.indexOf(f); if (i >= 0) vcl.splice(i, 1); }
  };
  window.__aslTts = function (id, type, at) {
    var u = live[id]; if (!u) return;
    if (type === 'end' || type === 'error') { delete live[id]; ss.speaking = Object.keys(live).length > 0; }
    fire(u, type, type === 'boundary' ? { charIndex: at || 0 } : (type === 'error' ? { error: 'synthesis-failed' } : {}));
  };
  window.__aslVoices = function () {
    load(); var e = { type: 'voiceschanged' };
    if (ss.onvoiceschanged) { try { ss.onvoiceschanged(e); } catch (x) {} }
    vcl.slice().forEach(function (f) { try { f(e); } catch (x) {} });
  };
  try { Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true, writable: true }); } catch (e) { window.speechSynthesis = ss; }
  window.SpeechSynthesisUtterance = Utt;
  load();
})();

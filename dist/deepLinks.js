function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
export class DeepLinkListeners {
  constructor() {
    _defineProperty(this, "listeners", new Set());
    _defineProperty(this, "pending", []);
  }
  add(handler) {
    if (typeof handler !== "function") {
      throw new TypeError("Deep link listener must be a function");
    }
    var listener = event => handler(event);
    this.listeners.add(listener);
    while (this.listeners.size > 0 && this.pending.length > 0) {
      this.dispatch(this.pending.shift());
    }
    return () => {
      this.listeners.delete(listener);
    };
  }
  dispatch(event) {
    if (this.listeners.size === 0) {
      this.pending.push(event);
      return;
    }
    for (var listener of Array.from(this.listeners)) {
      if (!this.listeners.has(listener)) continue;
      try {
        Promise.resolve(listener(event)).catch(error => {
          console.error("[Natively] Deep link listener failed", error);
        });
      } catch (error) {
        console.error("[Natively] Deep link listener failed", error);
      }
    }
  }
}
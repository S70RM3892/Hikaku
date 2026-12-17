"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/react/cjs/react.production.min.js
var require_react_production_min = __commonJS({
  "node_modules/react/cjs/react.production.min.js"(exports2) {
    "use strict";
    var l = Symbol.for("react.element");
    var n = Symbol.for("react.portal");
    var p = Symbol.for("react.fragment");
    var q = Symbol.for("react.strict_mode");
    var r = Symbol.for("react.profiler");
    var t = Symbol.for("react.provider");
    var u = Symbol.for("react.context");
    var v = Symbol.for("react.forward_ref");
    var w = Symbol.for("react.suspense");
    var x = Symbol.for("react.memo");
    var y = Symbol.for("react.lazy");
    var z = Symbol.iterator;
    function A(a) {
      if (null === a || "object" !== typeof a) return null;
      a = z && a[z] || a["@@iterator"];
      return "function" === typeof a ? a : null;
    }
    var B = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } };
    var C = Object.assign;
    var D = {};
    function E(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    E.prototype.isReactComponent = {};
    E.prototype.setState = function(a, b) {
      if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, a, b, "setState");
    };
    E.prototype.forceUpdate = function(a) {
      this.updater.enqueueForceUpdate(this, a, "forceUpdate");
    };
    function F() {
    }
    F.prototype = E.prototype;
    function G(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    var H = G.prototype = new F();
    H.constructor = G;
    C(H, E.prototype);
    H.isPureReactComponent = true;
    var I = Array.isArray;
    var J = Object.prototype.hasOwnProperty;
    var K = { current: null };
    var L = { key: true, ref: true, __self: true, __source: true };
    function M(a, b, e) {
      var d, c2 = {}, k2 = null, h = null;
      if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c2[d] = b[d]);
      var g = arguments.length - 2;
      if (1 === g) c2.children = e;
      else if (1 < g) {
        for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
        c2.children = f;
      }
      if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c2[d] && (c2[d] = g[d]);
      return { $$typeof: l, type: a, key: k2, ref: h, props: c2, _owner: K.current };
    }
    function N(a, b) {
      return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
    }
    function O(a) {
      return "object" === typeof a && null !== a && a.$$typeof === l;
    }
    function escape(a) {
      var b = { "=": "=0", ":": "=2" };
      return "$" + a.replace(/[=:]/g, function(a2) {
        return b[a2];
      });
    }
    var P = /\/+/g;
    function Q(a, b) {
      return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
    }
    function R(a, b, e, d, c2) {
      var k2 = typeof a;
      if ("undefined" === k2 || "boolean" === k2) a = null;
      var h = false;
      if (null === a) h = true;
      else switch (k2) {
        case "string":
        case "number":
          h = true;
          break;
        case "object":
          switch (a.$$typeof) {
            case l:
            case n:
              h = true;
          }
      }
      if (h) return h = a, c2 = c2(h), a = "" === d ? "." + Q(h, 0) : d, I(c2) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c2, b, e, "", function(a2) {
        return a2;
      })) : null != c2 && (O(c2) && (c2 = N(c2, e + (!c2.key || h && h.key === c2.key ? "" : ("" + c2.key).replace(P, "$&/") + "/") + a)), b.push(c2)), 1;
      h = 0;
      d = "" === d ? "." : d + ":";
      if (I(a)) for (var g = 0; g < a.length; g++) {
        k2 = a[g];
        var f = d + Q(k2, g);
        h += R(k2, b, e, f, c2);
      }
      else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f = d + Q(k2, g++), h += R(k2, b, e, f, c2);
      else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
      return h;
    }
    function S(a, b, e) {
      if (null == a) return a;
      var d = [], c2 = 0;
      R(a, d, "", "", function(a2) {
        return b.call(e, a2, c2++);
      });
      return d;
    }
    function T(a) {
      if (-1 === a._status) {
        var b = a._result;
        b = b();
        b.then(function(b2) {
          if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
        }, function(b2) {
          if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
        });
        -1 === a._status && (a._status = 0, a._result = b);
      }
      if (1 === a._status) return a._result.default;
      throw a._result;
    }
    var U = { current: null };
    var V = { transition: null };
    var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
    function X() {
      throw Error("act(...) is not supported in production builds of React.");
    }
    exports2.Children = { map: S, forEach: function(a, b, e) {
      S(a, function() {
        b.apply(this, arguments);
      }, e);
    }, count: function(a) {
      var b = 0;
      S(a, function() {
        b++;
      });
      return b;
    }, toArray: function(a) {
      return S(a, function(a2) {
        return a2;
      }) || [];
    }, only: function(a) {
      if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
      return a;
    } };
    exports2.Component = E;
    exports2.Fragment = p;
    exports2.Profiler = r;
    exports2.PureComponent = G;
    exports2.StrictMode = q;
    exports2.Suspense = w;
    exports2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
    exports2.act = X;
    exports2.cloneElement = function(a, b, e) {
      if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
      var d = C({}, a.props), c2 = a.key, k2 = a.ref, h = a._owner;
      if (null != b) {
        void 0 !== b.ref && (k2 = b.ref, h = K.current);
        void 0 !== b.key && (c2 = "" + b.key);
        if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
        for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
      }
      var f = arguments.length - 2;
      if (1 === f) d.children = e;
      else if (1 < f) {
        g = Array(f);
        for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
        d.children = g;
      }
      return { $$typeof: l, type: a.type, key: c2, ref: k2, props: d, _owner: h };
    };
    exports2.createContext = function(a) {
      a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
      a.Provider = { $$typeof: t, _context: a };
      return a.Consumer = a;
    };
    exports2.createElement = M;
    exports2.createFactory = function(a) {
      var b = M.bind(null, a);
      b.type = a;
      return b;
    };
    exports2.createRef = function() {
      return { current: null };
    };
    exports2.forwardRef = function(a) {
      return { $$typeof: v, render: a };
    };
    exports2.isValidElement = O;
    exports2.lazy = function(a) {
      return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
    };
    exports2.memo = function(a, b) {
      return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
    };
    exports2.startTransition = function(a) {
      var b = V.transition;
      V.transition = {};
      try {
        a();
      } finally {
        V.transition = b;
      }
    };
    exports2.unstable_act = X;
    exports2.useCallback = function(a, b) {
      return U.current.useCallback(a, b);
    };
    exports2.useContext = function(a) {
      return U.current.useContext(a);
    };
    exports2.useDebugValue = function() {
    };
    exports2.useDeferredValue = function(a) {
      return U.current.useDeferredValue(a);
    };
    exports2.useEffect = function(a, b) {
      return U.current.useEffect(a, b);
    };
    exports2.useId = function() {
      return U.current.useId();
    };
    exports2.useImperativeHandle = function(a, b, e) {
      return U.current.useImperativeHandle(a, b, e);
    };
    exports2.useInsertionEffect = function(a, b) {
      return U.current.useInsertionEffect(a, b);
    };
    exports2.useLayoutEffect = function(a, b) {
      return U.current.useLayoutEffect(a, b);
    };
    exports2.useMemo = function(a, b) {
      return U.current.useMemo(a, b);
    };
    exports2.useReducer = function(a, b, e) {
      return U.current.useReducer(a, b, e);
    };
    exports2.useRef = function(a) {
      return U.current.useRef(a);
    };
    exports2.useState = function(a) {
      return U.current.useState(a);
    };
    exports2.useSyncExternalStore = function(a, b, e) {
      return U.current.useSyncExternalStore(a, b, e);
    };
    exports2.useTransition = function() {
      return U.current.useTransition();
    };
    exports2.version = "18.3.1";
  }
});

// node_modules/react/cjs/react.development.js
var require_react_development = __commonJS({
  "node_modules/react/cjs/react.development.js"(exports2, module2) {
    "use strict";
    if (process.env.NODE_ENV !== "production") {
      (function() {
        "use strict";
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart === "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
        }
        var ReactVersion = "18.3.1";
        var REACT_ELEMENT_TYPE = Symbol.for("react.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_PROVIDER_TYPE = Symbol.for("react.provider");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var REACT_OFFSCREEN_TYPE = Symbol.for("react.offscreen");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = "@@iterator";
        function getIteratorFn(maybeIterable) {
          if (maybeIterable === null || typeof maybeIterable !== "object") {
            return null;
          }
          var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
          if (typeof maybeIterator === "function") {
            return maybeIterator;
          }
          return null;
        }
        var ReactCurrentDispatcher = {
          /**
           * @internal
           * @type {ReactComponent}
           */
          current: null
        };
        var ReactCurrentBatchConfig = {
          transition: null
        };
        var ReactCurrentActQueue = {
          current: null,
          // Used to reproduce behavior of `batchedUpdates` in legacy mode.
          isBatchingLegacy: false,
          didScheduleLegacyUpdate: false
        };
        var ReactCurrentOwner = {
          /**
           * @internal
           * @type {ReactComponent}
           */
          current: null
        };
        var ReactDebugCurrentFrame = {};
        var currentExtraStackFrame = null;
        function setExtraStackFrame(stack) {
          {
            currentExtraStackFrame = stack;
          }
        }
        {
          ReactDebugCurrentFrame.setExtraStackFrame = function(stack) {
            {
              currentExtraStackFrame = stack;
            }
          };
          ReactDebugCurrentFrame.getCurrentStack = null;
          ReactDebugCurrentFrame.getStackAddendum = function() {
            var stack = "";
            if (currentExtraStackFrame) {
              stack += currentExtraStackFrame;
            }
            var impl = ReactDebugCurrentFrame.getCurrentStack;
            if (impl) {
              stack += impl() || "";
            }
            return stack;
          };
        }
        var enableScopeAPI = false;
        var enableCacheElement = false;
        var enableTransitionTracing = false;
        var enableLegacyHidden = false;
        var enableDebugTracing = false;
        var ReactSharedInternals = {
          ReactCurrentDispatcher,
          ReactCurrentBatchConfig,
          ReactCurrentOwner
        };
        {
          ReactSharedInternals.ReactDebugCurrentFrame = ReactDebugCurrentFrame;
          ReactSharedInternals.ReactCurrentActQueue = ReactCurrentActQueue;
        }
        function warn(format) {
          {
            {
              for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
                args[_key - 1] = arguments[_key];
              }
              printWarning("warn", format, args);
            }
          }
        }
        function error(format) {
          {
            {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }
              printWarning("error", format, args);
            }
          }
        }
        function printWarning(level, format, args) {
          {
            var ReactDebugCurrentFrame2 = ReactSharedInternals.ReactDebugCurrentFrame;
            var stack = ReactDebugCurrentFrame2.getStackAddendum();
            if (stack !== "") {
              format += "%s";
              args = args.concat([stack]);
            }
            var argsWithFormat = args.map(function(item) {
              return String(item);
            });
            argsWithFormat.unshift("Warning: " + format);
            Function.prototype.apply.call(console[level], console, argsWithFormat);
          }
        }
        var didWarnStateUpdateForUnmountedComponent = {};
        function warnNoop(publicInstance, callerName) {
          {
            var _constructor = publicInstance.constructor;
            var componentName = _constructor && (_constructor.displayName || _constructor.name) || "ReactClass";
            var warningKey = componentName + "." + callerName;
            if (didWarnStateUpdateForUnmountedComponent[warningKey]) {
              return;
            }
            error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", callerName, componentName);
            didWarnStateUpdateForUnmountedComponent[warningKey] = true;
          }
        }
        var ReactNoopUpdateQueue = {
          /**
           * Checks whether or not this composite component is mounted.
           * @param {ReactClass} publicInstance The instance we want to test.
           * @return {boolean} True if mounted, false otherwise.
           * @protected
           * @final
           */
          isMounted: function(publicInstance) {
            return false;
          },
          /**
           * Forces an update. This should only be invoked when it is known with
           * certainty that we are **not** in a DOM transaction.
           *
           * You may want to call this when you know that some deeper aspect of the
           * component's state has changed but `setState` was not called.
           *
           * This will not invoke `shouldComponentUpdate`, but it will invoke
           * `componentWillUpdate` and `componentDidUpdate`.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {?function} callback Called after component is updated.
           * @param {?string} callerName name of the calling function in the public API.
           * @internal
           */
          enqueueForceUpdate: function(publicInstance, callback, callerName) {
            warnNoop(publicInstance, "forceUpdate");
          },
          /**
           * Replaces all of the state. Always use this or `setState` to mutate state.
           * You should treat `this.state` as immutable.
           *
           * There is no guarantee that `this.state` will be immediately updated, so
           * accessing `this.state` after calling this method may return the old value.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {object} completeState Next state.
           * @param {?function} callback Called after component is updated.
           * @param {?string} callerName name of the calling function in the public API.
           * @internal
           */
          enqueueReplaceState: function(publicInstance, completeState, callback, callerName) {
            warnNoop(publicInstance, "replaceState");
          },
          /**
           * Sets a subset of the state. This only exists because _pendingState is
           * internal. This provides a merging strategy that is not available to deep
           * properties which is confusing. TODO: Expose pendingState or don't use it
           * during the merge.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {object} partialState Next partial state to be merged with state.
           * @param {?function} callback Called after component is updated.
           * @param {?string} Name of the calling function in the public API.
           * @internal
           */
          enqueueSetState: function(publicInstance, partialState, callback, callerName) {
            warnNoop(publicInstance, "setState");
          }
        };
        var assign = Object.assign;
        var emptyObject = {};
        {
          Object.freeze(emptyObject);
        }
        function Component(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        Component.prototype.isReactComponent = {};
        Component.prototype.setState = function(partialState, callback) {
          if (typeof partialState !== "object" && typeof partialState !== "function" && partialState != null) {
            throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
          }
          this.updater.enqueueSetState(this, partialState, callback, "setState");
        };
        Component.prototype.forceUpdate = function(callback) {
          this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
        };
        {
          var deprecatedAPIs = {
            isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
            replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
          };
          var defineDeprecationWarning = function(methodName, info) {
            Object.defineProperty(Component.prototype, methodName, {
              get: function() {
                warn("%s(...) is deprecated in plain JavaScript React classes. %s", info[0], info[1]);
                return void 0;
              }
            });
          };
          for (var fnName in deprecatedAPIs) {
            if (deprecatedAPIs.hasOwnProperty(fnName)) {
              defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
            }
          }
        }
        function ComponentDummy() {
        }
        ComponentDummy.prototype = Component.prototype;
        function PureComponent(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
        pureComponentPrototype.constructor = PureComponent;
        assign(pureComponentPrototype, Component.prototype);
        pureComponentPrototype.isPureReactComponent = true;
        function createRef() {
          var refObject = {
            current: null
          };
          {
            Object.seal(refObject);
          }
          return refObject;
        }
        var isArrayImpl = Array.isArray;
        function isArray(a) {
          return isArrayImpl(a);
        }
        function typeName(value) {
          {
            var hasToStringTag = typeof Symbol === "function" && Symbol.toStringTag;
            var type = hasToStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            return type;
          }
        }
        function willCoercionThrow(value) {
          {
            try {
              testStringCoercion(value);
              return false;
            } catch (e) {
              return true;
            }
          }
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          {
            if (willCoercionThrow(value)) {
              error("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", typeName(value));
              return testStringCoercion(value);
            }
          }
        }
        function getWrappedName(outerType, innerType, wrapperName) {
          var displayName = outerType.displayName;
          if (displayName) {
            return displayName;
          }
          var functionName = innerType.displayName || innerType.name || "";
          return functionName !== "" ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
          return type.displayName || "Context";
        }
        function getComponentNameFromType(type) {
          if (type == null) {
            return null;
          }
          {
            if (typeof type.tag === "number") {
              error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
          }
          if (typeof type === "function") {
            return type.displayName || type.name || null;
          }
          if (typeof type === "string") {
            return type;
          }
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                var context = type;
                return getContextName(context) + ".Consumer";
              case REACT_PROVIDER_TYPE:
                var provider = type;
                return getContextName(provider._context) + ".Provider";
              case REACT_FORWARD_REF_TYPE:
                return getWrappedName(type, type.render, "ForwardRef");
              case REACT_MEMO_TYPE:
                var outerName = type.displayName || null;
                if (outerName !== null) {
                  return outerName;
                }
                return getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return getComponentNameFromType(init(payload));
                } catch (x) {
                  return null;
                }
              }
            }
          }
          return null;
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var RESERVED_PROPS = {
          key: true,
          ref: true,
          __self: true,
          __source: true
        };
        var specialPropKeyWarningShown, specialPropRefWarningShown, didWarnAboutStringRefs;
        {
          didWarnAboutStringRefs = {};
        }
        function hasValidRef(config) {
          {
            if (hasOwnProperty.call(config, "ref")) {
              var getter = Object.getOwnPropertyDescriptor(config, "ref").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.ref !== void 0;
        }
        function hasValidKey(config) {
          {
            if (hasOwnProperty.call(config, "key")) {
              var getter = Object.getOwnPropertyDescriptor(config, "key").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.key !== void 0;
        }
        function defineKeyPropWarningGetter(props, displayName) {
          var warnAboutAccessingKey = function() {
            {
              if (!specialPropKeyWarningShown) {
                specialPropKeyWarningShown = true;
                error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            }
          };
          warnAboutAccessingKey.isReactWarning = true;
          Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: true
          });
        }
        function defineRefPropWarningGetter(props, displayName) {
          var warnAboutAccessingRef = function() {
            {
              if (!specialPropRefWarningShown) {
                specialPropRefWarningShown = true;
                error("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            }
          };
          warnAboutAccessingRef.isReactWarning = true;
          Object.defineProperty(props, "ref", {
            get: warnAboutAccessingRef,
            configurable: true
          });
        }
        function warnIfStringRefCannotBeAutoConverted(config) {
          {
            if (typeof config.ref === "string" && ReactCurrentOwner.current && config.__self && ReactCurrentOwner.current.stateNode !== config.__self) {
              var componentName = getComponentNameFromType(ReactCurrentOwner.current.type);
              if (!didWarnAboutStringRefs[componentName]) {
                error('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', componentName, config.ref);
                didWarnAboutStringRefs[componentName] = true;
              }
            }
          }
        }
        var ReactElement = function(type, key, ref, self2, source, owner, props) {
          var element = {
            // This tag allows us to uniquely identify this as a React Element
            $$typeof: REACT_ELEMENT_TYPE,
            // Built-in properties that belong on the element
            type,
            key,
            ref,
            props,
            // Record the component responsible for creating this element.
            _owner: owner
          };
          {
            element._store = {};
            Object.defineProperty(element._store, "validated", {
              configurable: false,
              enumerable: false,
              writable: true,
              value: false
            });
            Object.defineProperty(element, "_self", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: self2
            });
            Object.defineProperty(element, "_source", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: source
            });
            if (Object.freeze) {
              Object.freeze(element.props);
              Object.freeze(element);
            }
          }
          return element;
        };
        function createElement(type, config, children) {
          var propName;
          var props = {};
          var key = null;
          var ref = null;
          var self2 = null;
          var source = null;
          if (config != null) {
            if (hasValidRef(config)) {
              ref = config.ref;
              {
                warnIfStringRefCannotBeAutoConverted(config);
              }
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            self2 = config.__self === void 0 ? null : config.__self;
            source = config.__source === void 0 ? null : config.__source;
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                props[propName] = config[propName];
              }
            }
          }
          var childrenLength = arguments.length - 2;
          if (childrenLength === 1) {
            props.children = children;
          } else if (childrenLength > 1) {
            var childArray = Array(childrenLength);
            for (var i = 0; i < childrenLength; i++) {
              childArray[i] = arguments[i + 2];
            }
            {
              if (Object.freeze) {
                Object.freeze(childArray);
              }
            }
            props.children = childArray;
          }
          if (type && type.defaultProps) {
            var defaultProps = type.defaultProps;
            for (propName in defaultProps) {
              if (props[propName] === void 0) {
                props[propName] = defaultProps[propName];
              }
            }
          }
          {
            if (key || ref) {
              var displayName = typeof type === "function" ? type.displayName || type.name || "Unknown" : type;
              if (key) {
                defineKeyPropWarningGetter(props, displayName);
              }
              if (ref) {
                defineRefPropWarningGetter(props, displayName);
              }
            }
          }
          return ReactElement(type, key, ref, self2, source, ReactCurrentOwner.current, props);
        }
        function cloneAndReplaceKey(oldElement, newKey) {
          var newElement = ReactElement(oldElement.type, newKey, oldElement.ref, oldElement._self, oldElement._source, oldElement._owner, oldElement.props);
          return newElement;
        }
        function cloneElement(element, config, children) {
          if (element === null || element === void 0) {
            throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + element + ".");
          }
          var propName;
          var props = assign({}, element.props);
          var key = element.key;
          var ref = element.ref;
          var self2 = element._self;
          var source = element._source;
          var owner = element._owner;
          if (config != null) {
            if (hasValidRef(config)) {
              ref = config.ref;
              owner = ReactCurrentOwner.current;
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            var defaultProps;
            if (element.type && element.type.defaultProps) {
              defaultProps = element.type.defaultProps;
            }
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                if (config[propName] === void 0 && defaultProps !== void 0) {
                  props[propName] = defaultProps[propName];
                } else {
                  props[propName] = config[propName];
                }
              }
            }
          }
          var childrenLength = arguments.length - 2;
          if (childrenLength === 1) {
            props.children = children;
          } else if (childrenLength > 1) {
            var childArray = Array(childrenLength);
            for (var i = 0; i < childrenLength; i++) {
              childArray[i] = arguments[i + 2];
            }
            props.children = childArray;
          }
          return ReactElement(element.type, key, ref, self2, source, owner, props);
        }
        function isValidElement(object) {
          return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        var SEPARATOR = ".";
        var SUBSEPARATOR = ":";
        function escape(key) {
          var escapeRegex = /[=:]/g;
          var escaperLookup = {
            "=": "=0",
            ":": "=2"
          };
          var escapedString = key.replace(escapeRegex, function(match) {
            return escaperLookup[match];
          });
          return "$" + escapedString;
        }
        var didWarnAboutMaps = false;
        var userProvidedKeyEscapeRegex = /\/+/g;
        function escapeUserProvidedKey(text) {
          return text.replace(userProvidedKeyEscapeRegex, "$&/");
        }
        function getElementKey(element, index) {
          if (typeof element === "object" && element !== null && element.key != null) {
            {
              checkKeyStringCoercion(element.key);
            }
            return escape("" + element.key);
          }
          return index.toString(36);
        }
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
          var type = typeof children;
          if (type === "undefined" || type === "boolean") {
            children = null;
          }
          var invokeCallback = false;
          if (children === null) {
            invokeCallback = true;
          } else {
            switch (type) {
              case "string":
              case "number":
                invokeCallback = true;
                break;
              case "object":
                switch (children.$$typeof) {
                  case REACT_ELEMENT_TYPE:
                  case REACT_PORTAL_TYPE:
                    invokeCallback = true;
                }
            }
          }
          if (invokeCallback) {
            var _child = children;
            var mappedChild = callback(_child);
            var childKey = nameSoFar === "" ? SEPARATOR + getElementKey(_child, 0) : nameSoFar;
            if (isArray(mappedChild)) {
              var escapedChildKey = "";
              if (childKey != null) {
                escapedChildKey = escapeUserProvidedKey(childKey) + "/";
              }
              mapIntoArray(mappedChild, array, escapedChildKey, "", function(c2) {
                return c2;
              });
            } else if (mappedChild != null) {
              if (isValidElement(mappedChild)) {
                {
                  if (mappedChild.key && (!_child || _child.key !== mappedChild.key)) {
                    checkKeyStringCoercion(mappedChild.key);
                  }
                }
                mappedChild = cloneAndReplaceKey(
                  mappedChild,
                  // Keep both the (mapped) and old keys if they differ, just as
                  // traverseAllChildren used to do for objects as children
                  escapedPrefix + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
                  (mappedChild.key && (!_child || _child.key !== mappedChild.key) ? (
                    // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
                    // eslint-disable-next-line react-internal/safe-string-coercion
                    escapeUserProvidedKey("" + mappedChild.key) + "/"
                  ) : "") + childKey
                );
              }
              array.push(mappedChild);
            }
            return 1;
          }
          var child;
          var nextName;
          var subtreeCount = 0;
          var nextNamePrefix = nameSoFar === "" ? SEPARATOR : nameSoFar + SUBSEPARATOR;
          if (isArray(children)) {
            for (var i = 0; i < children.length; i++) {
              child = children[i];
              nextName = nextNamePrefix + getElementKey(child, i);
              subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
            }
          } else {
            var iteratorFn = getIteratorFn(children);
            if (typeof iteratorFn === "function") {
              var iterableChildren = children;
              {
                if (iteratorFn === iterableChildren.entries) {
                  if (!didWarnAboutMaps) {
                    warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead.");
                  }
                  didWarnAboutMaps = true;
                }
              }
              var iterator = iteratorFn.call(iterableChildren);
              var step;
              var ii = 0;
              while (!(step = iterator.next()).done) {
                child = step.value;
                nextName = nextNamePrefix + getElementKey(child, ii++);
                subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
              }
            } else if (type === "object") {
              var childrenString = String(children);
              throw new Error("Objects are not valid as a React child (found: " + (childrenString === "[object Object]" ? "object with keys {" + Object.keys(children).join(", ") + "}" : childrenString) + "). If you meant to render a collection of children, use an array instead.");
            }
          }
          return subtreeCount;
        }
        function mapChildren(children, func, context) {
          if (children == null) {
            return children;
          }
          var result = [];
          var count = 0;
          mapIntoArray(children, result, "", "", function(child) {
            return func.call(context, child, count++);
          });
          return result;
        }
        function countChildren(children) {
          var n = 0;
          mapChildren(children, function() {
            n++;
          });
          return n;
        }
        function forEachChildren(children, forEachFunc, forEachContext) {
          mapChildren(children, function() {
            forEachFunc.apply(this, arguments);
          }, forEachContext);
        }
        function toArray(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        }
        function onlyChild(children) {
          if (!isValidElement(children)) {
            throw new Error("React.Children.only expected to receive a single React element child.");
          }
          return children;
        }
        function createContext(defaultValue) {
          var context = {
            $$typeof: REACT_CONTEXT_TYPE,
            // As a workaround to support multiple concurrent renderers, we categorize
            // some renderers as primary and others as secondary. We only expect
            // there to be two concurrent renderers at most: React Native (primary) and
            // Fabric (secondary); React DOM (primary) and React ART (secondary).
            // Secondary renderers store their context values on separate fields.
            _currentValue: defaultValue,
            _currentValue2: defaultValue,
            // Used to track how many concurrent renderers this context currently
            // supports within in a single renderer. Such as parallel server rendering.
            _threadCount: 0,
            // These are circular
            Provider: null,
            Consumer: null,
            // Add these to use same hidden class in VM as ServerContext
            _defaultValue: null,
            _globalName: null
          };
          context.Provider = {
            $$typeof: REACT_PROVIDER_TYPE,
            _context: context
          };
          var hasWarnedAboutUsingNestedContextConsumers = false;
          var hasWarnedAboutUsingConsumerProvider = false;
          var hasWarnedAboutDisplayNameOnConsumer = false;
          {
            var Consumer = {
              $$typeof: REACT_CONTEXT_TYPE,
              _context: context
            };
            Object.defineProperties(Consumer, {
              Provider: {
                get: function() {
                  if (!hasWarnedAboutUsingConsumerProvider) {
                    hasWarnedAboutUsingConsumerProvider = true;
                    error("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?");
                  }
                  return context.Provider;
                },
                set: function(_Provider) {
                  context.Provider = _Provider;
                }
              },
              _currentValue: {
                get: function() {
                  return context._currentValue;
                },
                set: function(_currentValue) {
                  context._currentValue = _currentValue;
                }
              },
              _currentValue2: {
                get: function() {
                  return context._currentValue2;
                },
                set: function(_currentValue2) {
                  context._currentValue2 = _currentValue2;
                }
              },
              _threadCount: {
                get: function() {
                  return context._threadCount;
                },
                set: function(_threadCount) {
                  context._threadCount = _threadCount;
                }
              },
              Consumer: {
                get: function() {
                  if (!hasWarnedAboutUsingNestedContextConsumers) {
                    hasWarnedAboutUsingNestedContextConsumers = true;
                    error("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?");
                  }
                  return context.Consumer;
                }
              },
              displayName: {
                get: function() {
                  return context.displayName;
                },
                set: function(displayName) {
                  if (!hasWarnedAboutDisplayNameOnConsumer) {
                    warn("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", displayName);
                    hasWarnedAboutDisplayNameOnConsumer = true;
                  }
                }
              }
            });
            context.Consumer = Consumer;
          }
          {
            context._currentRenderer = null;
            context._currentRenderer2 = null;
          }
          return context;
        }
        var Uninitialized = -1;
        var Pending = 0;
        var Resolved = 1;
        var Rejected = 2;
        function lazyInitializer(payload) {
          if (payload._status === Uninitialized) {
            var ctor = payload._result;
            var thenable = ctor();
            thenable.then(function(moduleObject2) {
              if (payload._status === Pending || payload._status === Uninitialized) {
                var resolved = payload;
                resolved._status = Resolved;
                resolved._result = moduleObject2;
              }
            }, function(error2) {
              if (payload._status === Pending || payload._status === Uninitialized) {
                var rejected = payload;
                rejected._status = Rejected;
                rejected._result = error2;
              }
            });
            if (payload._status === Uninitialized) {
              var pending = payload;
              pending._status = Pending;
              pending._result = thenable;
            }
          }
          if (payload._status === Resolved) {
            var moduleObject = payload._result;
            {
              if (moduleObject === void 0) {
                error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", moduleObject);
              }
            }
            {
              if (!("default" in moduleObject)) {
                error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", moduleObject);
              }
            }
            return moduleObject.default;
          } else {
            throw payload._result;
          }
        }
        function lazy(ctor) {
          var payload = {
            // We use these fields to store the result.
            _status: Uninitialized,
            _result: ctor
          };
          var lazyType = {
            $$typeof: REACT_LAZY_TYPE,
            _payload: payload,
            _init: lazyInitializer
          };
          {
            var defaultProps;
            var propTypes;
            Object.defineProperties(lazyType, {
              defaultProps: {
                configurable: true,
                get: function() {
                  return defaultProps;
                },
                set: function(newDefaultProps) {
                  error("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it.");
                  defaultProps = newDefaultProps;
                  Object.defineProperty(lazyType, "defaultProps", {
                    enumerable: true
                  });
                }
              },
              propTypes: {
                configurable: true,
                get: function() {
                  return propTypes;
                },
                set: function(newPropTypes) {
                  error("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it.");
                  propTypes = newPropTypes;
                  Object.defineProperty(lazyType, "propTypes", {
                    enumerable: true
                  });
                }
              }
            });
          }
          return lazyType;
        }
        function forwardRef(render) {
          {
            if (render != null && render.$$typeof === REACT_MEMO_TYPE) {
              error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).");
            } else if (typeof render !== "function") {
              error("forwardRef requires a render function but was given %s.", render === null ? "null" : typeof render);
            } else {
              if (render.length !== 0 && render.length !== 2) {
                error("forwardRef render functions accept exactly two parameters: props and ref. %s", render.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.");
              }
            }
            if (render != null) {
              if (render.defaultProps != null || render.propTypes != null) {
                error("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
              }
            }
          }
          var elementType = {
            $$typeof: REACT_FORWARD_REF_TYPE,
            render
          };
          {
            var ownName;
            Object.defineProperty(elementType, "displayName", {
              enumerable: false,
              configurable: true,
              get: function() {
                return ownName;
              },
              set: function(name) {
                ownName = name;
                if (!render.name && !render.displayName) {
                  render.displayName = name;
                }
              }
            });
          }
          return elementType;
        }
        var REACT_MODULE_REFERENCE;
        {
          REACT_MODULE_REFERENCE = Symbol.for("react.module.reference");
        }
        function isValidElementType(type) {
          if (typeof type === "string" || typeof type === "function") {
            return true;
          }
          if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
            return true;
          }
          if (typeof type === "object" && type !== null) {
            if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
            // types supported by any Flight configuration anywhere since
            // we don't know which Flight build this will end up being used
            // with.
            type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== void 0) {
              return true;
            }
          }
          return false;
        }
        function memo(type, compare) {
          {
            if (!isValidElementType(type)) {
              error("memo: The first argument must be a component. Instead received: %s", type === null ? "null" : typeof type);
            }
          }
          var elementType = {
            $$typeof: REACT_MEMO_TYPE,
            type,
            compare: compare === void 0 ? null : compare
          };
          {
            var ownName;
            Object.defineProperty(elementType, "displayName", {
              enumerable: false,
              configurable: true,
              get: function() {
                return ownName;
              },
              set: function(name) {
                ownName = name;
                if (!type.name && !type.displayName) {
                  type.displayName = name;
                }
              }
            });
          }
          return elementType;
        }
        function resolveDispatcher() {
          var dispatcher = ReactCurrentDispatcher.current;
          {
            if (dispatcher === null) {
              error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.");
            }
          }
          return dispatcher;
        }
        function useContext(Context) {
          var dispatcher = resolveDispatcher();
          {
            if (Context._context !== void 0) {
              var realContext = Context._context;
              if (realContext.Consumer === Context) {
                error("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?");
              } else if (realContext.Provider === Context) {
                error("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
              }
            }
          }
          return dispatcher.useContext(Context);
        }
        function useState2(initialState) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useState(initialState);
        }
        function useReducer(reducer, initialArg, init) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useReducer(reducer, initialArg, init);
        }
        function useRef2(initialValue) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useRef(initialValue);
        }
        function useEffect2(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useEffect(create, deps);
        }
        function useInsertionEffect(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useInsertionEffect(create, deps);
        }
        function useLayoutEffect(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useLayoutEffect(create, deps);
        }
        function useCallback(callback, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useCallback(callback, deps);
        }
        function useMemo2(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useMemo(create, deps);
        }
        function useImperativeHandle(ref, create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useImperativeHandle(ref, create, deps);
        }
        function useDebugValue(value, formatterFn) {
          {
            var dispatcher = resolveDispatcher();
            return dispatcher.useDebugValue(value, formatterFn);
          }
        }
        function useTransition() {
          var dispatcher = resolveDispatcher();
          return dispatcher.useTransition();
        }
        function useDeferredValue(value) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useDeferredValue(value);
        }
        function useId() {
          var dispatcher = resolveDispatcher();
          return dispatcher.useId();
        }
        function useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
        }
        var disabledDepth = 0;
        var prevLog;
        var prevInfo;
        var prevWarn;
        var prevError;
        var prevGroup;
        var prevGroupCollapsed;
        var prevGroupEnd;
        function disabledLog() {
        }
        disabledLog.__reactDisabledLog = true;
        function disableLogs() {
          {
            if (disabledDepth === 0) {
              prevLog = console.log;
              prevInfo = console.info;
              prevWarn = console.warn;
              prevError = console.error;
              prevGroup = console.group;
              prevGroupCollapsed = console.groupCollapsed;
              prevGroupEnd = console.groupEnd;
              var props = {
                configurable: true,
                enumerable: true,
                value: disabledLog,
                writable: true
              };
              Object.defineProperties(console, {
                info: props,
                log: props,
                warn: props,
                error: props,
                group: props,
                groupCollapsed: props,
                groupEnd: props
              });
            }
            disabledDepth++;
          }
        }
        function reenableLogs() {
          {
            disabledDepth--;
            if (disabledDepth === 0) {
              var props = {
                configurable: true,
                enumerable: true,
                writable: true
              };
              Object.defineProperties(console, {
                log: assign({}, props, {
                  value: prevLog
                }),
                info: assign({}, props, {
                  value: prevInfo
                }),
                warn: assign({}, props, {
                  value: prevWarn
                }),
                error: assign({}, props, {
                  value: prevError
                }),
                group: assign({}, props, {
                  value: prevGroup
                }),
                groupCollapsed: assign({}, props, {
                  value: prevGroupCollapsed
                }),
                groupEnd: assign({}, props, {
                  value: prevGroupEnd
                })
              });
            }
            if (disabledDepth < 0) {
              error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
            }
          }
        }
        var ReactCurrentDispatcher$1 = ReactSharedInternals.ReactCurrentDispatcher;
        var prefix;
        function describeBuiltInComponentFrame(name, source, ownerFn) {
          {
            if (prefix === void 0) {
              try {
                throw Error();
              } catch (x) {
                var match = x.stack.trim().match(/\n( *(at )?)/);
                prefix = match && match[1] || "";
              }
            }
            return "\n" + prefix + name;
          }
        }
        var reentry = false;
        var componentFrameCache;
        {
          var PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
          componentFrameCache = new PossiblyWeakMap();
        }
        function describeNativeComponentFrame(fn, construct) {
          if (!fn || reentry) {
            return "";
          }
          {
            var frame = componentFrameCache.get(fn);
            if (frame !== void 0) {
              return frame;
            }
          }
          var control;
          reentry = true;
          var previousPrepareStackTrace = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          var previousDispatcher;
          {
            previousDispatcher = ReactCurrentDispatcher$1.current;
            ReactCurrentDispatcher$1.current = null;
            disableLogs();
          }
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if (typeof Reflect === "object" && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x) {
                  control = x;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                control = x;
              }
              fn();
            }
          } catch (sample) {
            if (sample && control && typeof sample.stack === "string") {
              var sampleLines = sample.stack.split("\n");
              var controlLines = control.stack.split("\n");
              var s = sampleLines.length - 1;
              var c2 = controlLines.length - 1;
              while (s >= 1 && c2 >= 0 && sampleLines[s] !== controlLines[c2]) {
                c2--;
              }
              for (; s >= 1 && c2 >= 0; s--, c2--) {
                if (sampleLines[s] !== controlLines[c2]) {
                  if (s !== 1 || c2 !== 1) {
                    do {
                      s--;
                      c2--;
                      if (c2 < 0 || sampleLines[s] !== controlLines[c2]) {
                        var _frame = "\n" + sampleLines[s].replace(" at new ", " at ");
                        if (fn.displayName && _frame.includes("<anonymous>")) {
                          _frame = _frame.replace("<anonymous>", fn.displayName);
                        }
                        {
                          if (typeof fn === "function") {
                            componentFrameCache.set(fn, _frame);
                          }
                        }
                        return _frame;
                      }
                    } while (s >= 1 && c2 >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            reentry = false;
            {
              ReactCurrentDispatcher$1.current = previousDispatcher;
              reenableLogs();
            }
            Error.prepareStackTrace = previousPrepareStackTrace;
          }
          var name = fn ? fn.displayName || fn.name : "";
          var syntheticFrame = name ? describeBuiltInComponentFrame(name) : "";
          {
            if (typeof fn === "function") {
              componentFrameCache.set(fn, syntheticFrame);
            }
          }
          return syntheticFrame;
        }
        function describeFunctionComponentFrame(fn, source, ownerFn) {
          {
            return describeNativeComponentFrame(fn, false);
          }
        }
        function shouldConstruct(Component2) {
          var prototype = Component2.prototype;
          return !!(prototype && prototype.isReactComponent);
        }
        function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
          if (type == null) {
            return "";
          }
          if (typeof type === "function") {
            {
              return describeNativeComponentFrame(type, shouldConstruct(type));
            }
          }
          if (typeof type === "string") {
            return describeBuiltInComponentFrame(type);
          }
          switch (type) {
            case REACT_SUSPENSE_TYPE:
              return describeBuiltInComponentFrame("Suspense");
            case REACT_SUSPENSE_LIST_TYPE:
              return describeBuiltInComponentFrame("SuspenseList");
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);
              case REACT_MEMO_TYPE:
                return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return describeUnknownElementTypeFrameInDEV(init(payload), source, ownerFn);
                } catch (x) {
                }
              }
            }
          }
          return "";
        }
        var loggedTypeFailures = {};
        var ReactDebugCurrentFrame$1 = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame$1.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame$1.setExtraStackFrame(null);
            }
          }
        }
        function checkPropTypes(typeSpecs, values, location, componentName, element) {
          {
            var has = Function.call.bind(hasOwnProperty);
            for (var typeSpecName in typeSpecs) {
              if (has(typeSpecs, typeSpecName)) {
                var error$1 = void 0;
                try {
                  if (typeof typeSpecs[typeSpecName] !== "function") {
                    var err = Error((componentName || "React class") + ": " + location + " type `" + typeSpecName + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof typeSpecs[typeSpecName] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                    err.name = "Invariant Violation";
                    throw err;
                  }
                  error$1 = typeSpecs[typeSpecName](values, typeSpecName, componentName, location, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
                } catch (ex) {
                  error$1 = ex;
                }
                if (error$1 && !(error$1 instanceof Error)) {
                  setCurrentlyValidatingElement(element);
                  error("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", componentName || "React class", location, typeSpecName, typeof error$1);
                  setCurrentlyValidatingElement(null);
                }
                if (error$1 instanceof Error && !(error$1.message in loggedTypeFailures)) {
                  loggedTypeFailures[error$1.message] = true;
                  setCurrentlyValidatingElement(element);
                  error("Failed %s type: %s", location, error$1.message);
                  setCurrentlyValidatingElement(null);
                }
              }
            }
          }
        }
        function setCurrentlyValidatingElement$1(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              setExtraStackFrame(stack);
            } else {
              setExtraStackFrame(null);
            }
          }
        }
        var propTypesMisspellWarningShown;
        {
          propTypesMisspellWarningShown = false;
        }
        function getDeclarationErrorAddendum() {
          if (ReactCurrentOwner.current) {
            var name = getComponentNameFromType(ReactCurrentOwner.current.type);
            if (name) {
              return "\n\nCheck the render method of `" + name + "`.";
            }
          }
          return "";
        }
        function getSourceInfoErrorAddendum(source) {
          if (source !== void 0) {
            var fileName = source.fileName.replace(/^.*[\\\/]/, "");
            var lineNumber = source.lineNumber;
            return "\n\nCheck your code at " + fileName + ":" + lineNumber + ".";
          }
          return "";
        }
        function getSourceInfoErrorAddendumForProps(elementProps) {
          if (elementProps !== null && elementProps !== void 0) {
            return getSourceInfoErrorAddendum(elementProps.__source);
          }
          return "";
        }
        var ownerHasKeyUseWarning = {};
        function getCurrentComponentErrorInfo(parentType) {
          var info = getDeclarationErrorAddendum();
          if (!info) {
            var parentName = typeof parentType === "string" ? parentType : parentType.displayName || parentType.name;
            if (parentName) {
              info = "\n\nCheck the top-level render call using <" + parentName + ">.";
            }
          }
          return info;
        }
        function validateExplicitKey(element, parentType) {
          if (!element._store || element._store.validated || element.key != null) {
            return;
          }
          element._store.validated = true;
          var currentComponentErrorInfo = getCurrentComponentErrorInfo(parentType);
          if (ownerHasKeyUseWarning[currentComponentErrorInfo]) {
            return;
          }
          ownerHasKeyUseWarning[currentComponentErrorInfo] = true;
          var childOwner = "";
          if (element && element._owner && element._owner !== ReactCurrentOwner.current) {
            childOwner = " It was passed a child from " + getComponentNameFromType(element._owner.type) + ".";
          }
          {
            setCurrentlyValidatingElement$1(element);
            error('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', currentComponentErrorInfo, childOwner);
            setCurrentlyValidatingElement$1(null);
          }
        }
        function validateChildKeys(node, parentType) {
          if (typeof node !== "object") {
            return;
          }
          if (isArray(node)) {
            for (var i = 0; i < node.length; i++) {
              var child = node[i];
              if (isValidElement(child)) {
                validateExplicitKey(child, parentType);
              }
            }
          } else if (isValidElement(node)) {
            if (node._store) {
              node._store.validated = true;
            }
          } else if (node) {
            var iteratorFn = getIteratorFn(node);
            if (typeof iteratorFn === "function") {
              if (iteratorFn !== node.entries) {
                var iterator = iteratorFn.call(node);
                var step;
                while (!(step = iterator.next()).done) {
                  if (isValidElement(step.value)) {
                    validateExplicitKey(step.value, parentType);
                  }
                }
              }
            }
          }
        }
        function validatePropTypes(element) {
          {
            var type = element.type;
            if (type === null || type === void 0 || typeof type === "string") {
              return;
            }
            var propTypes;
            if (typeof type === "function") {
              propTypes = type.propTypes;
            } else if (typeof type === "object" && (type.$$typeof === REACT_FORWARD_REF_TYPE || // Note: Memo only checks outer props here.
            // Inner props are checked in the reconciler.
            type.$$typeof === REACT_MEMO_TYPE)) {
              propTypes = type.propTypes;
            } else {
              return;
            }
            if (propTypes) {
              var name = getComponentNameFromType(type);
              checkPropTypes(propTypes, element.props, "prop", name, element);
            } else if (type.PropTypes !== void 0 && !propTypesMisspellWarningShown) {
              propTypesMisspellWarningShown = true;
              var _name = getComponentNameFromType(type);
              error("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", _name || "Unknown");
            }
            if (typeof type.getDefaultProps === "function" && !type.getDefaultProps.isReactClassApproved) {
              error("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
            }
          }
        }
        function validateFragmentProps(fragment) {
          {
            var keys = Object.keys(fragment.props);
            for (var i = 0; i < keys.length; i++) {
              var key = keys[i];
              if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);
                error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", key);
                setCurrentlyValidatingElement$1(null);
                break;
              }
            }
            if (fragment.ref !== null) {
              setCurrentlyValidatingElement$1(fragment);
              error("Invalid attribute `ref` supplied to `React.Fragment`.");
              setCurrentlyValidatingElement$1(null);
            }
          }
        }
        function createElementWithValidation(type, props, children) {
          var validType = isValidElementType(type);
          if (!validType) {
            var info = "";
            if (type === void 0 || typeof type === "object" && type !== null && Object.keys(type).length === 0) {
              info += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
            }
            var sourceInfo = getSourceInfoErrorAddendumForProps(props);
            if (sourceInfo) {
              info += sourceInfo;
            } else {
              info += getDeclarationErrorAddendum();
            }
            var typeString;
            if (type === null) {
              typeString = "null";
            } else if (isArray(type)) {
              typeString = "array";
            } else if (type !== void 0 && type.$$typeof === REACT_ELEMENT_TYPE) {
              typeString = "<" + (getComponentNameFromType(type.type) || "Unknown") + " />";
              info = " Did you accidentally export a JSX literal instead of a component?";
            } else {
              typeString = typeof type;
            }
            {
              error("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", typeString, info);
            }
          }
          var element = createElement.apply(this, arguments);
          if (element == null) {
            return element;
          }
          if (validType) {
            for (var i = 2; i < arguments.length; i++) {
              validateChildKeys(arguments[i], type);
            }
          }
          if (type === REACT_FRAGMENT_TYPE) {
            validateFragmentProps(element);
          } else {
            validatePropTypes(element);
          }
          return element;
        }
        var didWarnAboutDeprecatedCreateFactory = false;
        function createFactoryWithValidation(type) {
          var validatedFactory = createElementWithValidation.bind(null, type);
          validatedFactory.type = type;
          {
            if (!didWarnAboutDeprecatedCreateFactory) {
              didWarnAboutDeprecatedCreateFactory = true;
              warn("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.");
            }
            Object.defineProperty(validatedFactory, "type", {
              enumerable: false,
              get: function() {
                warn("Factory.type is deprecated. Access the class directly before passing it to createFactory.");
                Object.defineProperty(this, "type", {
                  value: type
                });
                return type;
              }
            });
          }
          return validatedFactory;
        }
        function cloneElementWithValidation(element, props, children) {
          var newElement = cloneElement.apply(this, arguments);
          for (var i = 2; i < arguments.length; i++) {
            validateChildKeys(arguments[i], newElement.type);
          }
          validatePropTypes(newElement);
          return newElement;
        }
        function startTransition(scope, options) {
          var prevTransition = ReactCurrentBatchConfig.transition;
          ReactCurrentBatchConfig.transition = {};
          var currentTransition = ReactCurrentBatchConfig.transition;
          {
            ReactCurrentBatchConfig.transition._updatedFibers = /* @__PURE__ */ new Set();
          }
          try {
            scope();
          } finally {
            ReactCurrentBatchConfig.transition = prevTransition;
            {
              if (prevTransition === null && currentTransition._updatedFibers) {
                var updatedFibersCount = currentTransition._updatedFibers.size;
                if (updatedFibersCount > 10) {
                  warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.");
                }
                currentTransition._updatedFibers.clear();
              }
            }
          }
        }
        var didWarnAboutMessageChannel = false;
        var enqueueTaskImpl = null;
        function enqueueTask(task) {
          if (enqueueTaskImpl === null) {
            try {
              var requireString = ("require" + Math.random()).slice(0, 7);
              var nodeRequire = module2 && module2[requireString];
              enqueueTaskImpl = nodeRequire.call(module2, "timers").setImmediate;
            } catch (_err) {
              enqueueTaskImpl = function(callback) {
                {
                  if (didWarnAboutMessageChannel === false) {
                    didWarnAboutMessageChannel = true;
                    if (typeof MessageChannel === "undefined") {
                      error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning.");
                    }
                  }
                }
                var channel = new MessageChannel();
                channel.port1.onmessage = callback;
                channel.port2.postMessage(void 0);
              };
            }
          }
          return enqueueTaskImpl(task);
        }
        var actScopeDepth = 0;
        var didWarnNoAwaitAct = false;
        function act(callback) {
          {
            var prevActScopeDepth = actScopeDepth;
            actScopeDepth++;
            if (ReactCurrentActQueue.current === null) {
              ReactCurrentActQueue.current = [];
            }
            var prevIsBatchingLegacy = ReactCurrentActQueue.isBatchingLegacy;
            var result;
            try {
              ReactCurrentActQueue.isBatchingLegacy = true;
              result = callback();
              if (!prevIsBatchingLegacy && ReactCurrentActQueue.didScheduleLegacyUpdate) {
                var queue = ReactCurrentActQueue.current;
                if (queue !== null) {
                  ReactCurrentActQueue.didScheduleLegacyUpdate = false;
                  flushActQueue(queue);
                }
              }
            } catch (error2) {
              popActScope(prevActScopeDepth);
              throw error2;
            } finally {
              ReactCurrentActQueue.isBatchingLegacy = prevIsBatchingLegacy;
            }
            if (result !== null && typeof result === "object" && typeof result.then === "function") {
              var thenableResult = result;
              var wasAwaited = false;
              var thenable = {
                then: function(resolve, reject) {
                  wasAwaited = true;
                  thenableResult.then(function(returnValue2) {
                    popActScope(prevActScopeDepth);
                    if (actScopeDepth === 0) {
                      recursivelyFlushAsyncActWork(returnValue2, resolve, reject);
                    } else {
                      resolve(returnValue2);
                    }
                  }, function(error2) {
                    popActScope(prevActScopeDepth);
                    reject(error2);
                  });
                }
              };
              {
                if (!didWarnNoAwaitAct && typeof Promise !== "undefined") {
                  Promise.resolve().then(function() {
                  }).then(function() {
                    if (!wasAwaited) {
                      didWarnNoAwaitAct = true;
                      error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);");
                    }
                  });
                }
              }
              return thenable;
            } else {
              var returnValue = result;
              popActScope(prevActScopeDepth);
              if (actScopeDepth === 0) {
                var _queue = ReactCurrentActQueue.current;
                if (_queue !== null) {
                  flushActQueue(_queue);
                  ReactCurrentActQueue.current = null;
                }
                var _thenable = {
                  then: function(resolve, reject) {
                    if (ReactCurrentActQueue.current === null) {
                      ReactCurrentActQueue.current = [];
                      recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                    } else {
                      resolve(returnValue);
                    }
                  }
                };
                return _thenable;
              } else {
                var _thenable2 = {
                  then: function(resolve, reject) {
                    resolve(returnValue);
                  }
                };
                return _thenable2;
              }
            }
          }
        }
        function popActScope(prevActScopeDepth) {
          {
            if (prevActScopeDepth !== actScopeDepth - 1) {
              error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. ");
            }
            actScopeDepth = prevActScopeDepth;
          }
        }
        function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
          {
            var queue = ReactCurrentActQueue.current;
            if (queue !== null) {
              try {
                flushActQueue(queue);
                enqueueTask(function() {
                  if (queue.length === 0) {
                    ReactCurrentActQueue.current = null;
                    resolve(returnValue);
                  } else {
                    recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                  }
                });
              } catch (error2) {
                reject(error2);
              }
            } else {
              resolve(returnValue);
            }
          }
        }
        var isFlushing = false;
        function flushActQueue(queue) {
          {
            if (!isFlushing) {
              isFlushing = true;
              var i = 0;
              try {
                for (; i < queue.length; i++) {
                  var callback = queue[i];
                  do {
                    callback = callback(true);
                  } while (callback !== null);
                }
                queue.length = 0;
              } catch (error2) {
                queue = queue.slice(i + 1);
                throw error2;
              } finally {
                isFlushing = false;
              }
            }
          }
        }
        var createElement$1 = createElementWithValidation;
        var cloneElement$1 = cloneElementWithValidation;
        var createFactory = createFactoryWithValidation;
        var Children = {
          map: mapChildren,
          forEach: forEachChildren,
          count: countChildren,
          toArray,
          only: onlyChild
        };
        exports2.Children = Children;
        exports2.Component = Component;
        exports2.Fragment = REACT_FRAGMENT_TYPE;
        exports2.Profiler = REACT_PROFILER_TYPE;
        exports2.PureComponent = PureComponent;
        exports2.StrictMode = REACT_STRICT_MODE_TYPE;
        exports2.Suspense = REACT_SUSPENSE_TYPE;
        exports2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ReactSharedInternals;
        exports2.act = act;
        exports2.cloneElement = cloneElement$1;
        exports2.createContext = createContext;
        exports2.createElement = createElement$1;
        exports2.createFactory = createFactory;
        exports2.createRef = createRef;
        exports2.forwardRef = forwardRef;
        exports2.isValidElement = isValidElement;
        exports2.lazy = lazy;
        exports2.memo = memo;
        exports2.startTransition = startTransition;
        exports2.unstable_act = act;
        exports2.useCallback = useCallback;
        exports2.useContext = useContext;
        exports2.useDebugValue = useDebugValue;
        exports2.useDeferredValue = useDeferredValue;
        exports2.useEffect = useEffect2;
        exports2.useId = useId;
        exports2.useImperativeHandle = useImperativeHandle;
        exports2.useInsertionEffect = useInsertionEffect;
        exports2.useLayoutEffect = useLayoutEffect;
        exports2.useMemo = useMemo2;
        exports2.useReducer = useReducer;
        exports2.useRef = useRef2;
        exports2.useState = useState2;
        exports2.useSyncExternalStore = useSyncExternalStore;
        exports2.useTransition = useTransition;
        exports2.version = ReactVersion;
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop === "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
        }
      })();
    }
  }
});

// node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/react/index.js"(exports2, module2) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module2.exports = require_react_production_min();
    } else {
      module2.exports = require_react_development();
    }
  }
});

// node_modules/html2canvas/dist/html2canvas.js
var require_html2canvas = __commonJS({
  "node_modules/html2canvas/dist/html2canvas.js"(exports2, module2) {
    (function(global, factory) {
      typeof exports2 === "object" && typeof module2 !== "undefined" ? module2.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.html2canvas = factory());
    })(exports2, function() {
      "use strict";
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      function __extends(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      }
      var __assign = function() {
        __assign = Object.assign || function __assign2(t) {
          for (var s, i2 = 1, n = arguments.length; i2 < n; i2++) {
            s = arguments[i2];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
          return t;
        };
        return __assign.apply(this, arguments);
      };
      function __awaiter(thisArg, _arguments, P, generator) {
        function adopt(value) {
          return value instanceof P ? value : new P(function(resolve) {
            resolve(value);
          });
        }
        return new (P || (P = Promise))(function(resolve, reject) {
          function fulfilled(value) {
            try {
              step(generator.next(value));
            } catch (e2) {
              reject(e2);
            }
          }
          function rejected(value) {
            try {
              step(generator["throw"](value));
            } catch (e2) {
              reject(e2);
            }
          }
          function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
          }
          step((generator = generator.apply(thisArg, _arguments || [])).next());
        });
      }
      function __generator(thisArg, body) {
        var _ = { label: 0, sent: function() {
          if (t[0] & 1) throw t[1];
          return t[1];
        }, trys: [], ops: [] }, f2, y, t, g;
        return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
          return this;
        }), g;
        function verb(n) {
          return function(v) {
            return step([n, v]);
          };
        }
        function step(op) {
          if (f2) throw new TypeError("Generator is already executing.");
          while (_) try {
            if (f2 = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
              case 0:
              case 1:
                t = op;
                break;
              case 4:
                _.label++;
                return { value: op[1], done: false };
              case 5:
                _.label++;
                y = op[1];
                op = [0];
                continue;
              case 7:
                op = _.ops.pop();
                _.trys.pop();
                continue;
              default:
                if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                  _ = 0;
                  continue;
                }
                if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                  _.label = op[1];
                  break;
                }
                if (op[0] === 6 && _.label < t[1]) {
                  _.label = t[1];
                  t = op;
                  break;
                }
                if (t && _.label < t[2]) {
                  _.label = t[2];
                  _.ops.push(op);
                  break;
                }
                if (t[2]) _.ops.pop();
                _.trys.pop();
                continue;
            }
            op = body.call(thisArg, _);
          } catch (e2) {
            op = [6, e2];
            y = 0;
          } finally {
            f2 = t = 0;
          }
          if (op[0] & 5) throw op[1];
          return { value: op[0] ? op[1] : void 0, done: true };
        }
      }
      function __spreadArray(to, from, pack2) {
        if (pack2 || arguments.length === 2) for (var i2 = 0, l = from.length, ar; i2 < l; i2++) {
          if (ar || !(i2 in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i2);
            ar[i2] = from[i2];
          }
        }
        return to.concat(ar || from);
      }
      var Bounds = (
        /** @class */
        function() {
          function Bounds2(left, top, width, height) {
            this.left = left;
            this.top = top;
            this.width = width;
            this.height = height;
          }
          Bounds2.prototype.add = function(x, y, w, h) {
            return new Bounds2(this.left + x, this.top + y, this.width + w, this.height + h);
          };
          Bounds2.fromClientRect = function(context, clientRect) {
            return new Bounds2(clientRect.left + context.windowBounds.left, clientRect.top + context.windowBounds.top, clientRect.width, clientRect.height);
          };
          Bounds2.fromDOMRectList = function(context, domRectList) {
            var domRect = Array.from(domRectList).find(function(rect) {
              return rect.width !== 0;
            });
            return domRect ? new Bounds2(domRect.left + context.windowBounds.left, domRect.top + context.windowBounds.top, domRect.width, domRect.height) : Bounds2.EMPTY;
          };
          Bounds2.EMPTY = new Bounds2(0, 0, 0, 0);
          return Bounds2;
        }()
      );
      var parseBounds = function(context, node) {
        return Bounds.fromClientRect(context, node.getBoundingClientRect());
      };
      var parseDocumentSize = function(document2) {
        var body = document2.body;
        var documentElement = document2.documentElement;
        if (!body || !documentElement) {
          throw new Error("Unable to get document size");
        }
        var width = Math.max(Math.max(body.scrollWidth, documentElement.scrollWidth), Math.max(body.offsetWidth, documentElement.offsetWidth), Math.max(body.clientWidth, documentElement.clientWidth));
        var height = Math.max(Math.max(body.scrollHeight, documentElement.scrollHeight), Math.max(body.offsetHeight, documentElement.offsetHeight), Math.max(body.clientHeight, documentElement.clientHeight));
        return new Bounds(0, 0, width, height);
      };
      var toCodePoints$1 = function(str) {
        var codePoints = [];
        var i2 = 0;
        var length = str.length;
        while (i2 < length) {
          var value = str.charCodeAt(i2++);
          if (value >= 55296 && value <= 56319 && i2 < length) {
            var extra = str.charCodeAt(i2++);
            if ((extra & 64512) === 56320) {
              codePoints.push(((value & 1023) << 10) + (extra & 1023) + 65536);
            } else {
              codePoints.push(value);
              i2--;
            }
          } else {
            codePoints.push(value);
          }
        }
        return codePoints;
      };
      var fromCodePoint$1 = function() {
        var codePoints = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          codePoints[_i] = arguments[_i];
        }
        if (String.fromCodePoint) {
          return String.fromCodePoint.apply(String, codePoints);
        }
        var length = codePoints.length;
        if (!length) {
          return "";
        }
        var codeUnits = [];
        var index = -1;
        var result = "";
        while (++index < length) {
          var codePoint = codePoints[index];
          if (codePoint <= 65535) {
            codeUnits.push(codePoint);
          } else {
            codePoint -= 65536;
            codeUnits.push((codePoint >> 10) + 55296, codePoint % 1024 + 56320);
          }
          if (index + 1 === length || codeUnits.length > 16384) {
            result += String.fromCharCode.apply(String, codeUnits);
            codeUnits.length = 0;
          }
        }
        return result;
      };
      var chars$2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var lookup$2 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
      for (var i$2 = 0; i$2 < chars$2.length; i$2++) {
        lookup$2[chars$2.charCodeAt(i$2)] = i$2;
      }
      var chars$1$1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var lookup$1$1 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
      for (var i$1$1 = 0; i$1$1 < chars$1$1.length; i$1$1++) {
        lookup$1$1[chars$1$1.charCodeAt(i$1$1)] = i$1$1;
      }
      var decode$1 = function(base642) {
        var bufferLength = base642.length * 0.75, len = base642.length, i2, p = 0, encoded1, encoded2, encoded3, encoded4;
        if (base642[base642.length - 1] === "=") {
          bufferLength--;
          if (base642[base642.length - 2] === "=") {
            bufferLength--;
          }
        }
        var buffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined" && typeof Uint8Array.prototype.slice !== "undefined" ? new ArrayBuffer(bufferLength) : new Array(bufferLength);
        var bytes = Array.isArray(buffer) ? buffer : new Uint8Array(buffer);
        for (i2 = 0; i2 < len; i2 += 4) {
          encoded1 = lookup$1$1[base642.charCodeAt(i2)];
          encoded2 = lookup$1$1[base642.charCodeAt(i2 + 1)];
          encoded3 = lookup$1$1[base642.charCodeAt(i2 + 2)];
          encoded4 = lookup$1$1[base642.charCodeAt(i2 + 3)];
          bytes[p++] = encoded1 << 2 | encoded2 >> 4;
          bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
          bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
        }
        return buffer;
      };
      var polyUint16Array$1 = function(buffer) {
        var length = buffer.length;
        var bytes = [];
        for (var i2 = 0; i2 < length; i2 += 2) {
          bytes.push(buffer[i2 + 1] << 8 | buffer[i2]);
        }
        return bytes;
      };
      var polyUint32Array$1 = function(buffer) {
        var length = buffer.length;
        var bytes = [];
        for (var i2 = 0; i2 < length; i2 += 4) {
          bytes.push(buffer[i2 + 3] << 24 | buffer[i2 + 2] << 16 | buffer[i2 + 1] << 8 | buffer[i2]);
        }
        return bytes;
      };
      var UTRIE2_SHIFT_2$1 = 5;
      var UTRIE2_SHIFT_1$1 = 6 + 5;
      var UTRIE2_INDEX_SHIFT$1 = 2;
      var UTRIE2_SHIFT_1_2$1 = UTRIE2_SHIFT_1$1 - UTRIE2_SHIFT_2$1;
      var UTRIE2_LSCP_INDEX_2_OFFSET$1 = 65536 >> UTRIE2_SHIFT_2$1;
      var UTRIE2_DATA_BLOCK_LENGTH$1 = 1 << UTRIE2_SHIFT_2$1;
      var UTRIE2_DATA_MASK$1 = UTRIE2_DATA_BLOCK_LENGTH$1 - 1;
      var UTRIE2_LSCP_INDEX_2_LENGTH$1 = 1024 >> UTRIE2_SHIFT_2$1;
      var UTRIE2_INDEX_2_BMP_LENGTH$1 = UTRIE2_LSCP_INDEX_2_OFFSET$1 + UTRIE2_LSCP_INDEX_2_LENGTH$1;
      var UTRIE2_UTF8_2B_INDEX_2_OFFSET$1 = UTRIE2_INDEX_2_BMP_LENGTH$1;
      var UTRIE2_UTF8_2B_INDEX_2_LENGTH$1 = 2048 >> 6;
      var UTRIE2_INDEX_1_OFFSET$1 = UTRIE2_UTF8_2B_INDEX_2_OFFSET$1 + UTRIE2_UTF8_2B_INDEX_2_LENGTH$1;
      var UTRIE2_OMITTED_BMP_INDEX_1_LENGTH$1 = 65536 >> UTRIE2_SHIFT_1$1;
      var UTRIE2_INDEX_2_BLOCK_LENGTH$1 = 1 << UTRIE2_SHIFT_1_2$1;
      var UTRIE2_INDEX_2_MASK$1 = UTRIE2_INDEX_2_BLOCK_LENGTH$1 - 1;
      var slice16$1 = function(view, start, end) {
        if (view.slice) {
          return view.slice(start, end);
        }
        return new Uint16Array(Array.prototype.slice.call(view, start, end));
      };
      var slice32$1 = function(view, start, end) {
        if (view.slice) {
          return view.slice(start, end);
        }
        return new Uint32Array(Array.prototype.slice.call(view, start, end));
      };
      var createTrieFromBase64$1 = function(base642, _byteLength) {
        var buffer = decode$1(base642);
        var view32 = Array.isArray(buffer) ? polyUint32Array$1(buffer) : new Uint32Array(buffer);
        var view16 = Array.isArray(buffer) ? polyUint16Array$1(buffer) : new Uint16Array(buffer);
        var headerLength = 24;
        var index = slice16$1(view16, headerLength / 2, view32[4] / 2);
        var data = view32[5] === 2 ? slice16$1(view16, (headerLength + view32[4]) / 2) : slice32$1(view32, Math.ceil((headerLength + view32[4]) / 4));
        return new Trie$1(view32[0], view32[1], view32[2], view32[3], index, data);
      };
      var Trie$1 = (
        /** @class */
        function() {
          function Trie2(initialValue, errorValue, highStart, highValueIndex, index, data) {
            this.initialValue = initialValue;
            this.errorValue = errorValue;
            this.highStart = highStart;
            this.highValueIndex = highValueIndex;
            this.index = index;
            this.data = data;
          }
          Trie2.prototype.get = function(codePoint) {
            var ix;
            if (codePoint >= 0) {
              if (codePoint < 55296 || codePoint > 56319 && codePoint <= 65535) {
                ix = this.index[codePoint >> UTRIE2_SHIFT_2$1];
                ix = (ix << UTRIE2_INDEX_SHIFT$1) + (codePoint & UTRIE2_DATA_MASK$1);
                return this.data[ix];
              }
              if (codePoint <= 65535) {
                ix = this.index[UTRIE2_LSCP_INDEX_2_OFFSET$1 + (codePoint - 55296 >> UTRIE2_SHIFT_2$1)];
                ix = (ix << UTRIE2_INDEX_SHIFT$1) + (codePoint & UTRIE2_DATA_MASK$1);
                return this.data[ix];
              }
              if (codePoint < this.highStart) {
                ix = UTRIE2_INDEX_1_OFFSET$1 - UTRIE2_OMITTED_BMP_INDEX_1_LENGTH$1 + (codePoint >> UTRIE2_SHIFT_1$1);
                ix = this.index[ix];
                ix += codePoint >> UTRIE2_SHIFT_2$1 & UTRIE2_INDEX_2_MASK$1;
                ix = this.index[ix];
                ix = (ix << UTRIE2_INDEX_SHIFT$1) + (codePoint & UTRIE2_DATA_MASK$1);
                return this.data[ix];
              }
              if (codePoint <= 1114111) {
                return this.data[this.highValueIndex];
              }
            }
            return this.errorValue;
          };
          return Trie2;
        }()
      );
      var chars$3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var lookup$3 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
      for (var i$3 = 0; i$3 < chars$3.length; i$3++) {
        lookup$3[chars$3.charCodeAt(i$3)] = i$3;
      }
      var base64$1 = "KwAAAAAAAAAACA4AUD0AADAgAAACAAAAAAAIABAAGABAAEgAUABYAGAAaABgAGgAYgBqAF8AZwBgAGgAcQB5AHUAfQCFAI0AlQCdAKIAqgCyALoAYABoAGAAaABgAGgAwgDKAGAAaADGAM4A0wDbAOEA6QDxAPkAAQEJAQ8BFwF1AH0AHAEkASwBNAE6AUIBQQFJAVEBWQFhAWgBcAF4ATAAgAGGAY4BlQGXAZ8BpwGvAbUBvQHFAc0B0wHbAeMB6wHxAfkBAQIJAvEBEQIZAiECKQIxAjgCQAJGAk4CVgJeAmQCbAJ0AnwCgQKJApECmQKgAqgCsAK4ArwCxAIwAMwC0wLbAjAA4wLrAvMC+AIAAwcDDwMwABcDHQMlAy0DNQN1AD0DQQNJA0kDSQNRA1EDVwNZA1kDdQB1AGEDdQBpA20DdQN1AHsDdQCBA4kDkQN1AHUAmQOhA3UAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AKYDrgN1AHUAtgO+A8YDzgPWAxcD3gPjA+sD8wN1AHUA+wMDBAkEdQANBBUEHQQlBCoEFwMyBDgEYABABBcDSARQBFgEYARoBDAAcAQzAXgEgASIBJAEdQCXBHUAnwSnBK4EtgS6BMIEyAR1AHUAdQB1AHUAdQCVANAEYABgAGAAYABgAGAAYABgANgEYADcBOQEYADsBPQE/AQEBQwFFAUcBSQFLAU0BWQEPAVEBUsFUwVbBWAAYgVgAGoFcgV6BYIFigWRBWAAmQWfBaYFYABgAGAAYABgAKoFYACxBbAFuQW6BcEFwQXHBcEFwQXPBdMF2wXjBeoF8gX6BQIGCgYSBhoGIgYqBjIGOgZgAD4GRgZMBmAAUwZaBmAAYABgAGAAYABgAGAAYABgAGAAYABgAGIGYABpBnAGYABgAGAAYABgAGAAYABgAGAAYAB4Bn8GhQZgAGAAYAB1AHcDFQSLBmAAYABgAJMGdQA9A3UAmwajBqsGqwaVALMGuwbDBjAAywbSBtIG1QbSBtIG0gbSBtIG0gbdBuMG6wbzBvsGAwcLBxMHAwcbByMHJwcsBywHMQcsB9IGOAdAB0gHTgfSBkgHVgfSBtIG0gbSBtIG0gbSBtIG0gbSBiwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdgAGAALAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdbB2MHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB2kH0gZwB64EdQB1AHUAdQB1AHUAdQB1AHUHfQdgAIUHjQd1AHUAlQedB2AAYAClB6sHYACzB7YHvgfGB3UAzgfWBzMB3gfmB1EB7gf1B/0HlQENAQUIDQh1ABUIHQglCBcDLQg1CD0IRQhNCEEDUwh1AHUAdQBbCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIcAh3CHoIMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIgggwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAALAcsBywHLAcsBywHLAcsBywHLAcsB4oILAcsB44I0gaWCJ4Ipgh1AHUAqgiyCHUAdQB1AHUAdQB1AHUAdQB1AHUAtwh8AXUAvwh1AMUIyQjRCNkI4AjoCHUAdQB1AO4I9gj+CAYJDgkTCS0HGwkjCYIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiAAIAAAAFAAYABgAGIAXwBgAHEAdQBFAJUAogCyAKAAYABgAEIA4ABGANMA4QDxAMEBDwE1AFwBLAE6AQEBUQF4QkhCmEKoQrhCgAHIQsAB0MLAAcABwAHAAeDC6ABoAHDCwMMAAcABwAHAAdDDGMMAAcAB6MM4wwjDWMNow3jDaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAEjDqABWw6bDqABpg6gAaABoAHcDvwOPA+gAaABfA/8DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DpcPAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcAB9cPKwkyCToJMAB1AHUAdQBCCUoJTQl1AFUJXAljCWcJawkwADAAMAAwAHMJdQB2CX4JdQCECYoJjgmWCXUAngkwAGAAYABxAHUApgn3A64JtAl1ALkJdQDACTAAMAAwADAAdQB1AHUAdQB1AHUAdQB1AHUAowYNBMUIMAAwADAAMADICcsJ0wnZCRUE4QkwAOkJ8An4CTAAMAB1AAAKvwh1AAgKDwoXCh8KdQAwACcKLgp1ADYKqAmICT4KRgowADAAdQB1AE4KMAB1AFYKdQBeCnUAZQowADAAMAAwADAAMAAwADAAMAAVBHUAbQowADAAdQC5CXUKMAAwAHwBxAijBogEMgF9CoQKiASMCpQKmgqIBKIKqgquCogEDQG2Cr4KxgrLCjAAMADTCtsKCgHjCusK8Qr5CgELMAAwADAAMAB1AIsECQsRC3UANAEZCzAAMAAwADAAMAB1ACELKQswAHUANAExCzkLdQBBC0kLMABRC1kLMAAwADAAMAAwADAAdQBhCzAAMAAwAGAAYABpC3ELdwt/CzAAMACHC4sLkwubC58Lpwt1AK4Ltgt1APsDMAAwADAAMAAwADAAMAAwAL4LwwvLC9IL1wvdCzAAMADlC+kL8Qv5C/8LSQswADAAMAAwADAAMAAwADAAMAAHDDAAMAAwADAAMAAODBYMHgx1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1ACYMMAAwADAAdQB1AHUALgx1AHUAdQB1AHUAdQA2DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AD4MdQBGDHUAdQB1AHUAdQB1AEkMdQB1AHUAdQB1AFAMMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQBYDHUAdQB1AF8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUA+wMVBGcMMAAwAHwBbwx1AHcMfwyHDI8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAYABgAJcMMAAwADAAdQB1AJ8MlQClDDAAMACtDCwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB7UMLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AA0EMAC9DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAsBywHLAcsBywHLAcsBywHLQcwAMEMyAwsBywHLAcsBywHLAcsBywHLAcsBywHzAwwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1ANQM2QzhDDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABgAGAAYABgAGAAYABgAOkMYADxDGAA+AwADQYNYABhCWAAYAAODTAAMAAwADAAFg1gAGAAHg37AzAAMAAwADAAYABgACYNYAAsDTQNPA1gAEMNPg1LDWAAYABgAGAAYABgAGAAYABgAGAAUg1aDYsGVglhDV0NcQBnDW0NdQ15DWAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAlQCBDZUAiA2PDZcNMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAnw2nDTAAMAAwADAAMAAwAHUArw23DTAAMAAwADAAMAAwADAAMAAwADAAMAB1AL8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQDHDTAAYABgAM8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA1w11ANwNMAAwAD0B5A0wADAAMAAwADAAMADsDfQN/A0EDgwOFA4wABsOMAAwADAAMAAwADAAMAAwANIG0gbSBtIG0gbSBtIG0gYjDigOwQUuDsEFMw7SBjoO0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGQg5KDlIOVg7SBtIGXg5lDm0OdQ7SBtIGfQ6EDooOjQ6UDtIGmg6hDtIG0gaoDqwO0ga0DrwO0gZgAGAAYADEDmAAYAAkBtIGzA5gANIOYADaDokO0gbSBt8O5w7SBu8O0gb1DvwO0gZgAGAAxA7SBtIG0gbSBtIGYABgAGAAYAAED2AAsAUMD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHJA8sBywHLAcsBywHLAccDywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywPLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAc0D9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHPA/SBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gYUD0QPlQCVAJUAMAAwADAAMACVAJUAlQCVAJUAlQCVAEwPMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA//8EAAQABAAEAAQABAAEAAQABAANAAMAAQABAAIABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACgATABcAHgAbABoAHgAXABYAEgAeABsAGAAPABgAHABLAEsASwBLAEsASwBLAEsASwBLABgAGAAeAB4AHgATAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABYAGwASAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWAA0AEQAeAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJABYAGgAbABsAGwAeAB0AHQAeAE8AFwAeAA0AHgAeABoAGwBPAE8ADgBQAB0AHQAdAE8ATwAXAE8ATwBPABYAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAFAATwBAAE8ATwBPAEAATwBQAFAATwBQAB4AHgAeAB4AHgAeAB0AHQAdAB0AHgAdAB4ADgBQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgBQAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAkACQAJAAkACQAJAAkABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAFAAHgAeAB4AKwArAFAAUABQAFAAGABQACsAKwArACsAHgAeAFAAHgBQAFAAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUAAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAYAA0AKwArAB4AHgAbACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAB4ABAAEAB4ABAAEABMABAArACsAKwArACsAKwArACsAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAKwArACsAKwBWAFYAVgBWAB4AHgArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AGgAaABoAGAAYAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQAEwAEACsAEwATAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABLAEsASwBLAEsASwBLAEsASwBLABoAGQAZAB4AUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABMAUAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABABQAFAABAAEAB4ABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUAAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAFAABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQAUABQAB4AHgAYABMAUAArACsABAAbABsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAFAABAAEAAQABAAEAFAABAAEAAQAUAAEAAQABAAEAAQAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArACsAHgArAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAUAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEAA0ADQBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUAArACsAKwBQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABABQACsAKwArACsAKwArACsAKwAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUAAaABoAUABQAFAAUABQAEwAHgAbAFAAHgAEACsAKwAEAAQABAArAFAAUABQAFAAUABQACsAKwArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQACsAUABQACsAKwAEACsABAAEAAQABAAEACsAKwArACsABAAEACsAKwAEAAQABAArACsAKwAEACsAKwArACsAKwArACsAUABQAFAAUAArAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLAAQABABQAFAAUAAEAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAArACsAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AGwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAKwArACsAKwArAAQABAAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAAQAUAArAFAAUABQAFAAUABQACsAKwArAFAAUABQACsAUABQAFAAUAArACsAKwBQAFAAKwBQACsAUABQACsAKwArAFAAUAArACsAKwBQAFAAUAArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArAAQABAAEAAQABAArACsAKwAEAAQABAArAAQABAAEAAQAKwArAFAAKwArACsAKwArACsABAArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAHgAeAB4AHgAeAB4AGwAeACsAKwArACsAKwAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAUABQAFAAKwArACsAKwArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwAOAFAAUABQAFAAUABQAFAAHgBQAAQABAAEAA4AUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAKwArAAQAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAKwArACsAKwArACsAUAArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAFAABAAEAAQABAAEAAQABAArAAQABAAEACsABAAEAAQABABQAB4AKwArACsAKwBQAFAAUAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQABoAUABQAFAAUABQAFAAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQACsAUAArACsAUABQAFAAUABQAFAAUAArACsAKwAEACsAKwArACsABAAEAAQABAAEAAQAKwAEACsABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArAAQABAAeACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAXAAqACoAKgAqACoAKgAqACsAKwArACsAGwBcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAeAEsASwBLAEsASwBLAEsASwBLAEsADQANACsAKwArACsAKwBcAFwAKwBcACsAXABcAFwAXABcACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAXAArAFwAXABcAFwAXABcAFwAXABcAFwAKgBcAFwAKgAqACoAKgAqACoAKgAqACoAXAArACsAXABcAFwAXABcACsAXAArACoAKgAqACoAKgAqACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwBcAFwAXABcAFAADgAOAA4ADgAeAA4ADgAJAA4ADgANAAkAEwATABMAEwATAAkAHgATAB4AHgAeAAQABAAeAB4AHgAeAB4AHgBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQAFAADQAEAB4ABAAeAAQAFgARABYAEQAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAAQABAAEAAQADQAEAAQAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAA0ADQAeAB4AHgAeAB4AHgAEAB4AHgAeAB4AHgAeACsAHgAeAA4ADgANAA4AHgAeAB4AHgAeAAkACQArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgBcAEsASwBLAEsASwBLAEsASwBLAEsADQANAB4AHgAeAB4AXABcAFwAXABcAFwAKgAqACoAKgBcAFwAXABcACoAKgAqAFwAKgAqACoAXABcACoAKgAqACoAKgAqACoAXABcAFwAKgAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqAFwAKgBLAEsASwBLAEsASwBLAEsASwBLACoAKgAqACoAKgAqAFAAUABQAFAAUABQACsAUAArACsAKwArACsAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAKwBQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsABAAEAAQAHgANAB4AHgAeAB4AHgAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUAArACsADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWABEAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQANAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAANAA0AKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUAArAAQABAArACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqAA0ADQAVAFwADQAeAA0AGwBcACoAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwAeAB4AEwATAA0ADQAOAB4AEwATAB4ABAAEAAQACQArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAHgArACsAKwATABMASwBLAEsASwBLAEsASwBLAEsASwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAXABcAFwAXABcACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAXAArACsAKwAqACoAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsAHgAeAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKwAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKwArAAQASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACoAKgAqACoAKgAqACoAXAAqACoAKgAqACoAKgArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABABQAFAAUABQAFAAUABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwANAA0AHgANAA0ADQANAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwAeAB4AHgAeAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArAA0ADQANAA0ADQBLAEsASwBLAEsASwBLAEsASwBLACsAKwArAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUAAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAAQAUABQAFAAUABQAFAABABQAFAABAAEAAQAUAArACsAKwArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQACsAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAFAAUABQACsAHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQACsAKwAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQACsAHgAeAB4AHgAeAB4AHgAOAB4AKwANAA0ADQANAA0ADQANAAkADQANAA0ACAAEAAsABAAEAA0ACQANAA0ADAAdAB0AHgAXABcAFgAXABcAFwAWABcAHQAdAB4AHgAUABQAFAANAAEAAQAEAAQABAAEAAQACQAaABoAGgAaABoAGgAaABoAHgAXABcAHQAVABUAHgAeAB4AHgAeAB4AGAAWABEAFQAVABUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ADQAeAA0ADQANAA0AHgANAA0ADQAHAB4AHgAeAB4AKwAEAAQABAAEAAQABAAEAAQABAAEAFAAUAArACsATwBQAFAAUABQAFAAHgAeAB4AFgARAE8AUABPAE8ATwBPAFAAUABQAFAAUAAeAB4AHgAWABEAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArABsAGwAbABsAGwAbABsAGgAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGgAbABsAGwAbABoAGwAbABoAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAHgAeAFAAGgAeAB0AHgBQAB4AGgAeAB4AHgAeAB4AHgAeAB4AHgBPAB4AUAAbAB4AHgBQAFAAUABQAFAAHgAeAB4AHQAdAB4AUAAeAFAAHgBQAB4AUABPAFAAUAAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgBQAFAAUABQAE8ATwBQAFAAUABQAFAATwBQAFAATwBQAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAUABQAFAATwBPAE8ATwBPAE8ATwBPAE8ATwBQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABPAB4AHgArACsAKwArAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHQAdAB4AHgAeAB0AHQAeAB4AHQAeAB4AHgAdAB4AHQAbABsAHgAdAB4AHgAeAB4AHQAeAB4AHQAdAB0AHQAeAB4AHQAeAB0AHgAdAB0AHQAdAB0AHQAeAB0AHgAeAB4AHgAeAB0AHQAdAB0AHgAeAB4AHgAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHgAeAB0AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAeAB0AHQAdAB0AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAdAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAWABEAHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAWABEAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AHQAdAB0AHgAeAB0AHgAeAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlAB4AHQAdAB4AHgAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AJQAlAB0AHQAlAB4AJQAlACUAIAAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAdAB0AHQAeAB0AJQAdAB0AHgAdAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAdAB0AHQAdACUAHgAlACUAJQAdACUAJQAdAB0AHQAlACUAHQAdACUAHQAdACUAJQAlAB4AHQAeAB4AHgAeAB0AHQAlAB0AHQAdAB0AHQAdACUAJQAlACUAJQAdACUAJQAgACUAHQAdACUAJQAlACUAJQAlACUAJQAeAB4AHgAlACUAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AFwAXABcAFwAXABcAHgATABMAJQAeAB4AHgAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARABYAEQAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAEAAQABAAeAB4AKwArACsAKwArABMADQANAA0AUAATAA0AUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUAANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAA0ADQANAA0ADQANAA0ADQAeAA0AFgANAB4AHgAXABcAHgAeABcAFwAWABEAFgARABYAEQAWABEADQANAA0ADQATAFAADQANAB4ADQANAB4AHgAeAB4AHgAMAAwADQANAA0AHgANAA0AFgANAA0ADQANAA0ADQANAA0AHgANAB4ADQANAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArAA0AEQARACUAJQBHAFcAVwAWABEAFgARABYAEQAWABEAFgARACUAJQAWABEAFgARABYAEQAWABEAFQAWABEAEQAlAFcAVwBXAFcAVwBXAFcAVwBXAAQABAAEAAQABAAEACUAVwBXAFcAVwA2ACUAJQBXAFcAVwBHAEcAJQAlACUAKwBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBRAFcAUQBXAFEAVwBXAFcAVwBXAFcAUQBXAFcAVwBXAFcAVwBRAFEAKwArAAQABAAVABUARwBHAFcAFQBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBRAFcAVwBXAFcAVwBXAFEAUQBXAFcAVwBXABUAUQBHAEcAVwArACsAKwArACsAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwAlACUAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACsAKwArACsAKwArACsAKwArACsAKwArAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBPAE8ATwBPAE8ATwBPAE8AJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADQATAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABLAEsASwBLAEsASwBLAEsASwBLAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAABAAEAAQABAAeAAQABAAEAAQABAAEAAQABAAEAAQAHgBQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAeAA0ADQANAA0ADQArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAAQAUABQAFAABABQAFAAUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAeAB4AHgAeAAQAKwArACsAUABQAFAAUABQAFAAHgAeABoAHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADgAOABMAEwArACsAKwArACsAKwArACsABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwANAA0ASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUAAeAB4AHgBQAA4AUABQAAQAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArAB4AWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYACsAKwArAAQAHgAeAB4AHgAeAB4ADQANAA0AHgAeAB4AHgArAFAASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArAB4AHgBcAFwAXABcAFwAKgBcAFwAXABcAFwAXABcAFwAXABcAEsASwBLAEsASwBLAEsASwBLAEsAXABcAFwAXABcACsAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAFAAUABQAAQAUABQAFAAUABQAFAAUABQAAQABAArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAHgANAA0ADQBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAXAAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAKgAqACoAXABcACoAKgBcAFwAXABcAFwAKgAqAFwAKgBcACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcACoAKgBQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAA0ADQBQAFAAUAAEAAQAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQADQAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAVABVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBUAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVACsAKwArACsAKwArACsAKwArACsAKwArAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAKwArACsAKwBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAKwArACsAKwAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAKwArACsAKwArAFYABABWAFYAVgBWAFYAVgBWAFYAVgBWAB4AVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgArAFYAVgBWAFYAVgArAFYAKwBWAFYAKwBWAFYAKwBWAFYAVgBWAFYAVgBWAFYAVgBWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAEQAWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAaAB4AKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAGAARABEAGAAYABMAEwAWABEAFAArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACUAJQAlACUAJQAWABEAFgARABYAEQAWABEAFgARABYAEQAlACUAFgARACUAJQAlACUAJQAlACUAEQAlABEAKwAVABUAEwATACUAFgARABYAEQAWABEAJQAlACUAJQAlACUAJQAlACsAJQAbABoAJQArACsAKwArAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAcAKwATACUAJQAbABoAJQAlABYAEQAlACUAEQAlABEAJQBXAFcAVwBXAFcAVwBXAFcAVwBXABUAFQAlACUAJQATACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXABYAJQARACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAWACUAEQAlABYAEQARABYAEQARABUAVwBRAFEAUQBRAFEAUQBRAFEAUQBRAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcARwArACsAVwBXAFcAVwBXAFcAKwArAFcAVwBXAFcAVwBXACsAKwBXAFcAVwBXAFcAVwArACsAVwBXAFcAKwArACsAGgAbACUAJQAlABsAGwArAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAAQAB0AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsADQANAA0AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAA0AUABQAFAAUAArACsAKwArAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwArAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwBQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAUABQAFAAUABQAAQABAAEACsABAAEACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAKwBQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAA0ADQANAA0ADQANAA0ADQAeACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAArACsAKwArAFAAUABQAFAAUAANAA0ADQANAA0ADQAUACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsADQANAA0ADQANAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArAAQABAANACsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAB4AHgAeAB4AHgArACsAKwArACsAKwAEAAQABAAEAAQABAAEAA0ADQAeAB4AHgAeAB4AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsASwBLAEsASwBLAEsASwBLAEsASwANAA0ADQANAFAABAAEAFAAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAeAA4AUAArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAADQANAB4ADQAEAAQABAAEAB4ABAAEAEsASwBLAEsASwBLAEsASwBLAEsAUAAOAFAADQANAA0AKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAANAA0AHgANAA0AHgAEACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAA0AKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsABAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsABAAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAUAArACsAKwArACsAKwAEACsAKwArACsAKwBQAFAAUABQAFAABAAEACsAKwAEAAQABAAEAAQABAAEACsAKwArAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAAQABABQAFAAUABQAA0ADQANAA0AHgBLAEsASwBLAEsASwBLAEsASwBLAA0ADQArAB4ABABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUAAeAFAAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABAAEAAQADgANAA0AEwATAB4AHgAeAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAFAAUABQAFAABAAEACsAKwAEAA0ADQAeAFAAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKwArACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBcAFwADQANAA0AKgBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAKwArAFAAKwArAFAAUABQAFAAUABQAFAAUAArAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQAKwAEAAQAKwArAAQABAAEAAQAUAAEAFAABAAEAA0ADQANACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABABQAA4AUAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAFAABAAEAAQABAAOAB4ADQANAA0ADQAOAB4ABAArACsAKwArACsAKwArACsAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAA0ADQANAFAADgAOAA4ADQANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAAQABAAEAFAADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAOABMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAArACsAKwAEACsABAAEACsABAAEAAQABAAEAAQABABQAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAaABoAGgAaAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABIAEgAQwBDAEMAUABQAFAAUABDAFAAUABQAEgAQwBIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABDAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAJAAkACQAJAAkACQAJABYAEQArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwANAA0AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAANACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAA0ADQANAB4AHgAeAB4AHgAeAFAAUABQAFAADQAeACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAA0AHgAeACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAARwBHABUARwAJACsAKwArACsAKwArACsAKwArACsAKwAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUQBRAFEAKwArACsAKwArACsAKwArACsAKwArACsAKwBRAFEAUQBRACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAHgAEAAQADQAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQABAAEAAQABAAeAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQAHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAKwArAFAAKwArAFAAUAArACsAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUAArAFAAUABQAFAAUABQAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAHgAeAFAAUABQAFAAUAArAFAAKwArACsAUABQAFAAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeACsAKwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4ABAAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAHgAeAA0ADQANAA0AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArAAQABAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwBQAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArABsAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAB4AHgAeAB4ABAAEAAQABAAEAAQABABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArABYAFgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAGgBQAFAAUAAaAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUAArACsAKwArACsAKwBQACsAKwArACsAUAArAFAAKwBQACsAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUAArAFAAKwBQACsAUAArAFAAUAArAFAAKwArAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAKwBQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8AJQAlACUAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB4AHgAeACUAJQAlAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAlACUAJQAlACUAHgAlACUAJQAlACUAIAAgACAAJQAlACAAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACEAIQAhACEAIQAlACUAIAAgACUAJQAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAIAAlACUAJQAlACAAIAAgACUAIAAgACAAJQAlACUAJQAlACUAJQAgACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAlAB4AJQAeACUAJQAlACUAJQAgACUAJQAlACUAHgAlAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACAAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABcAFwAXABUAFQAVAB4AHgAeAB4AJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAgACUAJQAgACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAIAAgACUAJQAgACAAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACAAIAAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACAAIAAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAA==";
      var LETTER_NUMBER_MODIFIER = 50;
      var BK = 1;
      var CR$1 = 2;
      var LF$1 = 3;
      var CM = 4;
      var NL = 5;
      var WJ = 7;
      var ZW = 8;
      var GL = 9;
      var SP = 10;
      var ZWJ$1 = 11;
      var B2 = 12;
      var BA = 13;
      var BB = 14;
      var HY = 15;
      var CB = 16;
      var CL = 17;
      var CP = 18;
      var EX = 19;
      var IN = 20;
      var NS = 21;
      var OP = 22;
      var QU = 23;
      var IS = 24;
      var NU = 25;
      var PO = 26;
      var PR = 27;
      var SY = 28;
      var AI = 29;
      var AL = 30;
      var CJ = 31;
      var EB = 32;
      var EM = 33;
      var H2 = 34;
      var H3 = 35;
      var HL = 36;
      var ID = 37;
      var JL = 38;
      var JV = 39;
      var JT = 40;
      var RI$1 = 41;
      var SA = 42;
      var XX = 43;
      var ea_OP = [9001, 65288];
      var BREAK_MANDATORY = "!";
      var BREAK_NOT_ALLOWED$1 = "\xD7";
      var BREAK_ALLOWED$1 = "\xF7";
      var UnicodeTrie$1 = createTrieFromBase64$1(base64$1);
      var ALPHABETICS = [AL, HL];
      var HARD_LINE_BREAKS = [BK, CR$1, LF$1, NL];
      var SPACE$1 = [SP, ZW];
      var PREFIX_POSTFIX = [PR, PO];
      var LINE_BREAKS = HARD_LINE_BREAKS.concat(SPACE$1);
      var KOREAN_SYLLABLE_BLOCK = [JL, JV, JT, H2, H3];
      var HYPHEN = [HY, BA];
      var codePointsToCharacterClasses = function(codePoints, lineBreak2) {
        if (lineBreak2 === void 0) {
          lineBreak2 = "strict";
        }
        var types = [];
        var indices = [];
        var categories = [];
        codePoints.forEach(function(codePoint, index) {
          var classType = UnicodeTrie$1.get(codePoint);
          if (classType > LETTER_NUMBER_MODIFIER) {
            categories.push(true);
            classType -= LETTER_NUMBER_MODIFIER;
          } else {
            categories.push(false);
          }
          if (["normal", "auto", "loose"].indexOf(lineBreak2) !== -1) {
            if ([8208, 8211, 12316, 12448].indexOf(codePoint) !== -1) {
              indices.push(index);
              return types.push(CB);
            }
          }
          if (classType === CM || classType === ZWJ$1) {
            if (index === 0) {
              indices.push(index);
              return types.push(AL);
            }
            var prev = types[index - 1];
            if (LINE_BREAKS.indexOf(prev) === -1) {
              indices.push(indices[index - 1]);
              return types.push(prev);
            }
            indices.push(index);
            return types.push(AL);
          }
          indices.push(index);
          if (classType === CJ) {
            return types.push(lineBreak2 === "strict" ? NS : ID);
          }
          if (classType === SA) {
            return types.push(AL);
          }
          if (classType === AI) {
            return types.push(AL);
          }
          if (classType === XX) {
            if (codePoint >= 131072 && codePoint <= 196605 || codePoint >= 196608 && codePoint <= 262141) {
              return types.push(ID);
            } else {
              return types.push(AL);
            }
          }
          types.push(classType);
        });
        return [indices, types, categories];
      };
      var isAdjacentWithSpaceIgnored = function(a2, b, currentIndex, classTypes) {
        var current = classTypes[currentIndex];
        if (Array.isArray(a2) ? a2.indexOf(current) !== -1 : a2 === current) {
          var i2 = currentIndex;
          while (i2 <= classTypes.length) {
            i2++;
            var next = classTypes[i2];
            if (next === b) {
              return true;
            }
            if (next !== SP) {
              break;
            }
          }
        }
        if (current === SP) {
          var i2 = currentIndex;
          while (i2 > 0) {
            i2--;
            var prev = classTypes[i2];
            if (Array.isArray(a2) ? a2.indexOf(prev) !== -1 : a2 === prev) {
              var n = currentIndex;
              while (n <= classTypes.length) {
                n++;
                var next = classTypes[n];
                if (next === b) {
                  return true;
                }
                if (next !== SP) {
                  break;
                }
              }
            }
            if (prev !== SP) {
              break;
            }
          }
        }
        return false;
      };
      var previousNonSpaceClassType = function(currentIndex, classTypes) {
        var i2 = currentIndex;
        while (i2 >= 0) {
          var type = classTypes[i2];
          if (type === SP) {
            i2--;
          } else {
            return type;
          }
        }
        return 0;
      };
      var _lineBreakAtIndex = function(codePoints, classTypes, indicies, index, forbiddenBreaks) {
        if (indicies[index] === 0) {
          return BREAK_NOT_ALLOWED$1;
        }
        var currentIndex = index - 1;
        if (Array.isArray(forbiddenBreaks) && forbiddenBreaks[currentIndex] === true) {
          return BREAK_NOT_ALLOWED$1;
        }
        var beforeIndex = currentIndex - 1;
        var afterIndex = currentIndex + 1;
        var current = classTypes[currentIndex];
        var before = beforeIndex >= 0 ? classTypes[beforeIndex] : 0;
        var next = classTypes[afterIndex];
        if (current === CR$1 && next === LF$1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (HARD_LINE_BREAKS.indexOf(current) !== -1) {
          return BREAK_MANDATORY;
        }
        if (HARD_LINE_BREAKS.indexOf(next) !== -1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (SPACE$1.indexOf(next) !== -1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (previousNonSpaceClassType(currentIndex, classTypes) === ZW) {
          return BREAK_ALLOWED$1;
        }
        if (UnicodeTrie$1.get(codePoints[currentIndex]) === ZWJ$1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if ((current === EB || current === EM) && UnicodeTrie$1.get(codePoints[afterIndex]) === ZWJ$1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (current === WJ || next === WJ) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (current === GL) {
          return BREAK_NOT_ALLOWED$1;
        }
        if ([SP, BA, HY].indexOf(current) === -1 && next === GL) {
          return BREAK_NOT_ALLOWED$1;
        }
        if ([CL, CP, EX, IS, SY].indexOf(next) !== -1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (previousNonSpaceClassType(currentIndex, classTypes) === OP) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (isAdjacentWithSpaceIgnored(QU, OP, currentIndex, classTypes)) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (isAdjacentWithSpaceIgnored([CL, CP], NS, currentIndex, classTypes)) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (isAdjacentWithSpaceIgnored(B2, B2, currentIndex, classTypes)) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (current === SP) {
          return BREAK_ALLOWED$1;
        }
        if (current === QU || next === QU) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (next === CB || current === CB) {
          return BREAK_ALLOWED$1;
        }
        if ([BA, HY, NS].indexOf(next) !== -1 || current === BB) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (before === HL && HYPHEN.indexOf(current) !== -1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (current === SY && next === HL) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (next === IN) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (ALPHABETICS.indexOf(next) !== -1 && current === NU || ALPHABETICS.indexOf(current) !== -1 && next === NU) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (current === PR && [ID, EB, EM].indexOf(next) !== -1 || [ID, EB, EM].indexOf(current) !== -1 && next === PO) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (ALPHABETICS.indexOf(current) !== -1 && PREFIX_POSTFIX.indexOf(next) !== -1 || PREFIX_POSTFIX.indexOf(current) !== -1 && ALPHABETICS.indexOf(next) !== -1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (
          // (PR | PO) × ( OP | HY )? NU
          [PR, PO].indexOf(current) !== -1 && (next === NU || [OP, HY].indexOf(next) !== -1 && classTypes[afterIndex + 1] === NU) || // ( OP | HY ) × NU
          [OP, HY].indexOf(current) !== -1 && next === NU || // NU ×	(NU | SY | IS)
          current === NU && [NU, SY, IS].indexOf(next) !== -1
        ) {
          return BREAK_NOT_ALLOWED$1;
        }
        if ([NU, SY, IS, CL, CP].indexOf(next) !== -1) {
          var prevIndex = currentIndex;
          while (prevIndex >= 0) {
            var type = classTypes[prevIndex];
            if (type === NU) {
              return BREAK_NOT_ALLOWED$1;
            } else if ([SY, IS].indexOf(type) !== -1) {
              prevIndex--;
            } else {
              break;
            }
          }
        }
        if ([PR, PO].indexOf(next) !== -1) {
          var prevIndex = [CL, CP].indexOf(current) !== -1 ? beforeIndex : currentIndex;
          while (prevIndex >= 0) {
            var type = classTypes[prevIndex];
            if (type === NU) {
              return BREAK_NOT_ALLOWED$1;
            } else if ([SY, IS].indexOf(type) !== -1) {
              prevIndex--;
            } else {
              break;
            }
          }
        }
        if (JL === current && [JL, JV, H2, H3].indexOf(next) !== -1 || [JV, H2].indexOf(current) !== -1 && [JV, JT].indexOf(next) !== -1 || [JT, H3].indexOf(current) !== -1 && next === JT) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (KOREAN_SYLLABLE_BLOCK.indexOf(current) !== -1 && [IN, PO].indexOf(next) !== -1 || KOREAN_SYLLABLE_BLOCK.indexOf(next) !== -1 && current === PR) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (ALPHABETICS.indexOf(current) !== -1 && ALPHABETICS.indexOf(next) !== -1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (current === IS && ALPHABETICS.indexOf(next) !== -1) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (ALPHABETICS.concat(NU).indexOf(current) !== -1 && next === OP && ea_OP.indexOf(codePoints[afterIndex]) === -1 || ALPHABETICS.concat(NU).indexOf(next) !== -1 && current === CP) {
          return BREAK_NOT_ALLOWED$1;
        }
        if (current === RI$1 && next === RI$1) {
          var i2 = indicies[currentIndex];
          var count = 1;
          while (i2 > 0) {
            i2--;
            if (classTypes[i2] === RI$1) {
              count++;
            } else {
              break;
            }
          }
          if (count % 2 !== 0) {
            return BREAK_NOT_ALLOWED$1;
          }
        }
        if (current === EB && next === EM) {
          return BREAK_NOT_ALLOWED$1;
        }
        return BREAK_ALLOWED$1;
      };
      var cssFormattedClasses = function(codePoints, options) {
        if (!options) {
          options = { lineBreak: "normal", wordBreak: "normal" };
        }
        var _a = codePointsToCharacterClasses(codePoints, options.lineBreak), indicies = _a[0], classTypes = _a[1], isLetterNumber = _a[2];
        if (options.wordBreak === "break-all" || options.wordBreak === "break-word") {
          classTypes = classTypes.map(function(type) {
            return [NU, AL, SA].indexOf(type) !== -1 ? ID : type;
          });
        }
        var forbiddenBreakpoints = options.wordBreak === "keep-all" ? isLetterNumber.map(function(letterNumber, i2) {
          return letterNumber && codePoints[i2] >= 19968 && codePoints[i2] <= 40959;
        }) : void 0;
        return [indicies, classTypes, forbiddenBreakpoints];
      };
      var Break = (
        /** @class */
        function() {
          function Break2(codePoints, lineBreak2, start, end) {
            this.codePoints = codePoints;
            this.required = lineBreak2 === BREAK_MANDATORY;
            this.start = start;
            this.end = end;
          }
          Break2.prototype.slice = function() {
            return fromCodePoint$1.apply(void 0, this.codePoints.slice(this.start, this.end));
          };
          return Break2;
        }()
      );
      var LineBreaker = function(str, options) {
        var codePoints = toCodePoints$1(str);
        var _a = cssFormattedClasses(codePoints, options), indicies = _a[0], classTypes = _a[1], forbiddenBreakpoints = _a[2];
        var length = codePoints.length;
        var lastEnd = 0;
        var nextIndex = 0;
        return {
          next: function() {
            if (nextIndex >= length) {
              return { done: true, value: null };
            }
            var lineBreak2 = BREAK_NOT_ALLOWED$1;
            while (nextIndex < length && (lineBreak2 = _lineBreakAtIndex(codePoints, classTypes, indicies, ++nextIndex, forbiddenBreakpoints)) === BREAK_NOT_ALLOWED$1) {
            }
            if (lineBreak2 !== BREAK_NOT_ALLOWED$1 || nextIndex === length) {
              var value = new Break(codePoints, lineBreak2, lastEnd, nextIndex);
              lastEnd = nextIndex;
              return { value, done: false };
            }
            return { done: true, value: null };
          }
        };
      };
      var FLAG_UNRESTRICTED = 1 << 0;
      var FLAG_ID = 1 << 1;
      var FLAG_INTEGER = 1 << 2;
      var FLAG_NUMBER = 1 << 3;
      var LINE_FEED = 10;
      var SOLIDUS = 47;
      var REVERSE_SOLIDUS = 92;
      var CHARACTER_TABULATION = 9;
      var SPACE = 32;
      var QUOTATION_MARK = 34;
      var EQUALS_SIGN = 61;
      var NUMBER_SIGN = 35;
      var DOLLAR_SIGN = 36;
      var PERCENTAGE_SIGN = 37;
      var APOSTROPHE = 39;
      var LEFT_PARENTHESIS = 40;
      var RIGHT_PARENTHESIS = 41;
      var LOW_LINE = 95;
      var HYPHEN_MINUS = 45;
      var EXCLAMATION_MARK = 33;
      var LESS_THAN_SIGN = 60;
      var GREATER_THAN_SIGN = 62;
      var COMMERCIAL_AT = 64;
      var LEFT_SQUARE_BRACKET = 91;
      var RIGHT_SQUARE_BRACKET = 93;
      var CIRCUMFLEX_ACCENT = 61;
      var LEFT_CURLY_BRACKET = 123;
      var QUESTION_MARK = 63;
      var RIGHT_CURLY_BRACKET = 125;
      var VERTICAL_LINE = 124;
      var TILDE = 126;
      var CONTROL = 128;
      var REPLACEMENT_CHARACTER = 65533;
      var ASTERISK = 42;
      var PLUS_SIGN = 43;
      var COMMA = 44;
      var COLON = 58;
      var SEMICOLON = 59;
      var FULL_STOP = 46;
      var NULL = 0;
      var BACKSPACE = 8;
      var LINE_TABULATION = 11;
      var SHIFT_OUT = 14;
      var INFORMATION_SEPARATOR_ONE = 31;
      var DELETE = 127;
      var EOF = -1;
      var ZERO = 48;
      var a = 97;
      var e = 101;
      var f = 102;
      var u = 117;
      var z = 122;
      var A = 65;
      var E = 69;
      var F = 70;
      var U = 85;
      var Z = 90;
      var isDigit = function(codePoint) {
        return codePoint >= ZERO && codePoint <= 57;
      };
      var isSurrogateCodePoint = function(codePoint) {
        return codePoint >= 55296 && codePoint <= 57343;
      };
      var isHex = function(codePoint) {
        return isDigit(codePoint) || codePoint >= A && codePoint <= F || codePoint >= a && codePoint <= f;
      };
      var isLowerCaseLetter = function(codePoint) {
        return codePoint >= a && codePoint <= z;
      };
      var isUpperCaseLetter = function(codePoint) {
        return codePoint >= A && codePoint <= Z;
      };
      var isLetter = function(codePoint) {
        return isLowerCaseLetter(codePoint) || isUpperCaseLetter(codePoint);
      };
      var isNonASCIICodePoint = function(codePoint) {
        return codePoint >= CONTROL;
      };
      var isWhiteSpace = function(codePoint) {
        return codePoint === LINE_FEED || codePoint === CHARACTER_TABULATION || codePoint === SPACE;
      };
      var isNameStartCodePoint = function(codePoint) {
        return isLetter(codePoint) || isNonASCIICodePoint(codePoint) || codePoint === LOW_LINE;
      };
      var isNameCodePoint = function(codePoint) {
        return isNameStartCodePoint(codePoint) || isDigit(codePoint) || codePoint === HYPHEN_MINUS;
      };
      var isNonPrintableCodePoint = function(codePoint) {
        return codePoint >= NULL && codePoint <= BACKSPACE || codePoint === LINE_TABULATION || codePoint >= SHIFT_OUT && codePoint <= INFORMATION_SEPARATOR_ONE || codePoint === DELETE;
      };
      var isValidEscape = function(c1, c2) {
        if (c1 !== REVERSE_SOLIDUS) {
          return false;
        }
        return c2 !== LINE_FEED;
      };
      var isIdentifierStart = function(c1, c2, c3) {
        if (c1 === HYPHEN_MINUS) {
          return isNameStartCodePoint(c2) || isValidEscape(c2, c3);
        } else if (isNameStartCodePoint(c1)) {
          return true;
        } else if (c1 === REVERSE_SOLIDUS && isValidEscape(c1, c2)) {
          return true;
        }
        return false;
      };
      var isNumberStart = function(c1, c2, c3) {
        if (c1 === PLUS_SIGN || c1 === HYPHEN_MINUS) {
          if (isDigit(c2)) {
            return true;
          }
          return c2 === FULL_STOP && isDigit(c3);
        }
        if (c1 === FULL_STOP) {
          return isDigit(c2);
        }
        return isDigit(c1);
      };
      var stringToNumber = function(codePoints) {
        var c2 = 0;
        var sign2 = 1;
        if (codePoints[c2] === PLUS_SIGN || codePoints[c2] === HYPHEN_MINUS) {
          if (codePoints[c2] === HYPHEN_MINUS) {
            sign2 = -1;
          }
          c2++;
        }
        var integers = [];
        while (isDigit(codePoints[c2])) {
          integers.push(codePoints[c2++]);
        }
        var int = integers.length ? parseInt(fromCodePoint$1.apply(void 0, integers), 10) : 0;
        if (codePoints[c2] === FULL_STOP) {
          c2++;
        }
        var fraction = [];
        while (isDigit(codePoints[c2])) {
          fraction.push(codePoints[c2++]);
        }
        var fracd = fraction.length;
        var frac = fracd ? parseInt(fromCodePoint$1.apply(void 0, fraction), 10) : 0;
        if (codePoints[c2] === E || codePoints[c2] === e) {
          c2++;
        }
        var expsign = 1;
        if (codePoints[c2] === PLUS_SIGN || codePoints[c2] === HYPHEN_MINUS) {
          if (codePoints[c2] === HYPHEN_MINUS) {
            expsign = -1;
          }
          c2++;
        }
        var exponent = [];
        while (isDigit(codePoints[c2])) {
          exponent.push(codePoints[c2++]);
        }
        var exp = exponent.length ? parseInt(fromCodePoint$1.apply(void 0, exponent), 10) : 0;
        return sign2 * (int + frac * Math.pow(10, -fracd)) * Math.pow(10, expsign * exp);
      };
      var LEFT_PARENTHESIS_TOKEN = {
        type: 2
        /* LEFT_PARENTHESIS_TOKEN */
      };
      var RIGHT_PARENTHESIS_TOKEN = {
        type: 3
        /* RIGHT_PARENTHESIS_TOKEN */
      };
      var COMMA_TOKEN = {
        type: 4
        /* COMMA_TOKEN */
      };
      var SUFFIX_MATCH_TOKEN = {
        type: 13
        /* SUFFIX_MATCH_TOKEN */
      };
      var PREFIX_MATCH_TOKEN = {
        type: 8
        /* PREFIX_MATCH_TOKEN */
      };
      var COLUMN_TOKEN = {
        type: 21
        /* COLUMN_TOKEN */
      };
      var DASH_MATCH_TOKEN = {
        type: 9
        /* DASH_MATCH_TOKEN */
      };
      var INCLUDE_MATCH_TOKEN = {
        type: 10
        /* INCLUDE_MATCH_TOKEN */
      };
      var LEFT_CURLY_BRACKET_TOKEN = {
        type: 11
        /* LEFT_CURLY_BRACKET_TOKEN */
      };
      var RIGHT_CURLY_BRACKET_TOKEN = {
        type: 12
        /* RIGHT_CURLY_BRACKET_TOKEN */
      };
      var SUBSTRING_MATCH_TOKEN = {
        type: 14
        /* SUBSTRING_MATCH_TOKEN */
      };
      var BAD_URL_TOKEN = {
        type: 23
        /* BAD_URL_TOKEN */
      };
      var BAD_STRING_TOKEN = {
        type: 1
        /* BAD_STRING_TOKEN */
      };
      var CDO_TOKEN = {
        type: 25
        /* CDO_TOKEN */
      };
      var CDC_TOKEN = {
        type: 24
        /* CDC_TOKEN */
      };
      var COLON_TOKEN = {
        type: 26
        /* COLON_TOKEN */
      };
      var SEMICOLON_TOKEN = {
        type: 27
        /* SEMICOLON_TOKEN */
      };
      var LEFT_SQUARE_BRACKET_TOKEN = {
        type: 28
        /* LEFT_SQUARE_BRACKET_TOKEN */
      };
      var RIGHT_SQUARE_BRACKET_TOKEN = {
        type: 29
        /* RIGHT_SQUARE_BRACKET_TOKEN */
      };
      var WHITESPACE_TOKEN = {
        type: 31
        /* WHITESPACE_TOKEN */
      };
      var EOF_TOKEN = {
        type: 32
        /* EOF_TOKEN */
      };
      var Tokenizer = (
        /** @class */
        function() {
          function Tokenizer2() {
            this._value = [];
          }
          Tokenizer2.prototype.write = function(chunk) {
            this._value = this._value.concat(toCodePoints$1(chunk));
          };
          Tokenizer2.prototype.read = function() {
            var tokens = [];
            var token = this.consumeToken();
            while (token !== EOF_TOKEN) {
              tokens.push(token);
              token = this.consumeToken();
            }
            return tokens;
          };
          Tokenizer2.prototype.consumeToken = function() {
            var codePoint = this.consumeCodePoint();
            switch (codePoint) {
              case QUOTATION_MARK:
                return this.consumeStringToken(QUOTATION_MARK);
              case NUMBER_SIGN:
                var c1 = this.peekCodePoint(0);
                var c2 = this.peekCodePoint(1);
                var c3 = this.peekCodePoint(2);
                if (isNameCodePoint(c1) || isValidEscape(c2, c3)) {
                  var flags = isIdentifierStart(c1, c2, c3) ? FLAG_ID : FLAG_UNRESTRICTED;
                  var value = this.consumeName();
                  return { type: 5, value, flags };
                }
                break;
              case DOLLAR_SIGN:
                if (this.peekCodePoint(0) === EQUALS_SIGN) {
                  this.consumeCodePoint();
                  return SUFFIX_MATCH_TOKEN;
                }
                break;
              case APOSTROPHE:
                return this.consumeStringToken(APOSTROPHE);
              case LEFT_PARENTHESIS:
                return LEFT_PARENTHESIS_TOKEN;
              case RIGHT_PARENTHESIS:
                return RIGHT_PARENTHESIS_TOKEN;
              case ASTERISK:
                if (this.peekCodePoint(0) === EQUALS_SIGN) {
                  this.consumeCodePoint();
                  return SUBSTRING_MATCH_TOKEN;
                }
                break;
              case PLUS_SIGN:
                if (isNumberStart(codePoint, this.peekCodePoint(0), this.peekCodePoint(1))) {
                  this.reconsumeCodePoint(codePoint);
                  return this.consumeNumericToken();
                }
                break;
              case COMMA:
                return COMMA_TOKEN;
              case HYPHEN_MINUS:
                var e1 = codePoint;
                var e2 = this.peekCodePoint(0);
                var e3 = this.peekCodePoint(1);
                if (isNumberStart(e1, e2, e3)) {
                  this.reconsumeCodePoint(codePoint);
                  return this.consumeNumericToken();
                }
                if (isIdentifierStart(e1, e2, e3)) {
                  this.reconsumeCodePoint(codePoint);
                  return this.consumeIdentLikeToken();
                }
                if (e2 === HYPHEN_MINUS && e3 === GREATER_THAN_SIGN) {
                  this.consumeCodePoint();
                  this.consumeCodePoint();
                  return CDC_TOKEN;
                }
                break;
              case FULL_STOP:
                if (isNumberStart(codePoint, this.peekCodePoint(0), this.peekCodePoint(1))) {
                  this.reconsumeCodePoint(codePoint);
                  return this.consumeNumericToken();
                }
                break;
              case SOLIDUS:
                if (this.peekCodePoint(0) === ASTERISK) {
                  this.consumeCodePoint();
                  while (true) {
                    var c4 = this.consumeCodePoint();
                    if (c4 === ASTERISK) {
                      c4 = this.consumeCodePoint();
                      if (c4 === SOLIDUS) {
                        return this.consumeToken();
                      }
                    }
                    if (c4 === EOF) {
                      return this.consumeToken();
                    }
                  }
                }
                break;
              case COLON:
                return COLON_TOKEN;
              case SEMICOLON:
                return SEMICOLON_TOKEN;
              case LESS_THAN_SIGN:
                if (this.peekCodePoint(0) === EXCLAMATION_MARK && this.peekCodePoint(1) === HYPHEN_MINUS && this.peekCodePoint(2) === HYPHEN_MINUS) {
                  this.consumeCodePoint();
                  this.consumeCodePoint();
                  return CDO_TOKEN;
                }
                break;
              case COMMERCIAL_AT:
                var a1 = this.peekCodePoint(0);
                var a2 = this.peekCodePoint(1);
                var a3 = this.peekCodePoint(2);
                if (isIdentifierStart(a1, a2, a3)) {
                  var value = this.consumeName();
                  return { type: 7, value };
                }
                break;
              case LEFT_SQUARE_BRACKET:
                return LEFT_SQUARE_BRACKET_TOKEN;
              case REVERSE_SOLIDUS:
                if (isValidEscape(codePoint, this.peekCodePoint(0))) {
                  this.reconsumeCodePoint(codePoint);
                  return this.consumeIdentLikeToken();
                }
                break;
              case RIGHT_SQUARE_BRACKET:
                return RIGHT_SQUARE_BRACKET_TOKEN;
              case CIRCUMFLEX_ACCENT:
                if (this.peekCodePoint(0) === EQUALS_SIGN) {
                  this.consumeCodePoint();
                  return PREFIX_MATCH_TOKEN;
                }
                break;
              case LEFT_CURLY_BRACKET:
                return LEFT_CURLY_BRACKET_TOKEN;
              case RIGHT_CURLY_BRACKET:
                return RIGHT_CURLY_BRACKET_TOKEN;
              case u:
              case U:
                var u1 = this.peekCodePoint(0);
                var u2 = this.peekCodePoint(1);
                if (u1 === PLUS_SIGN && (isHex(u2) || u2 === QUESTION_MARK)) {
                  this.consumeCodePoint();
                  this.consumeUnicodeRangeToken();
                }
                this.reconsumeCodePoint(codePoint);
                return this.consumeIdentLikeToken();
              case VERTICAL_LINE:
                if (this.peekCodePoint(0) === EQUALS_SIGN) {
                  this.consumeCodePoint();
                  return DASH_MATCH_TOKEN;
                }
                if (this.peekCodePoint(0) === VERTICAL_LINE) {
                  this.consumeCodePoint();
                  return COLUMN_TOKEN;
                }
                break;
              case TILDE:
                if (this.peekCodePoint(0) === EQUALS_SIGN) {
                  this.consumeCodePoint();
                  return INCLUDE_MATCH_TOKEN;
                }
                break;
              case EOF:
                return EOF_TOKEN;
            }
            if (isWhiteSpace(codePoint)) {
              this.consumeWhiteSpace();
              return WHITESPACE_TOKEN;
            }
            if (isDigit(codePoint)) {
              this.reconsumeCodePoint(codePoint);
              return this.consumeNumericToken();
            }
            if (isNameStartCodePoint(codePoint)) {
              this.reconsumeCodePoint(codePoint);
              return this.consumeIdentLikeToken();
            }
            return { type: 6, value: fromCodePoint$1(codePoint) };
          };
          Tokenizer2.prototype.consumeCodePoint = function() {
            var value = this._value.shift();
            return typeof value === "undefined" ? -1 : value;
          };
          Tokenizer2.prototype.reconsumeCodePoint = function(codePoint) {
            this._value.unshift(codePoint);
          };
          Tokenizer2.prototype.peekCodePoint = function(delta) {
            if (delta >= this._value.length) {
              return -1;
            }
            return this._value[delta];
          };
          Tokenizer2.prototype.consumeUnicodeRangeToken = function() {
            var digits = [];
            var codePoint = this.consumeCodePoint();
            while (isHex(codePoint) && digits.length < 6) {
              digits.push(codePoint);
              codePoint = this.consumeCodePoint();
            }
            var questionMarks = false;
            while (codePoint === QUESTION_MARK && digits.length < 6) {
              digits.push(codePoint);
              codePoint = this.consumeCodePoint();
              questionMarks = true;
            }
            if (questionMarks) {
              var start_1 = parseInt(fromCodePoint$1.apply(void 0, digits.map(function(digit) {
                return digit === QUESTION_MARK ? ZERO : digit;
              })), 16);
              var end = parseInt(fromCodePoint$1.apply(void 0, digits.map(function(digit) {
                return digit === QUESTION_MARK ? F : digit;
              })), 16);
              return { type: 30, start: start_1, end };
            }
            var start = parseInt(fromCodePoint$1.apply(void 0, digits), 16);
            if (this.peekCodePoint(0) === HYPHEN_MINUS && isHex(this.peekCodePoint(1))) {
              this.consumeCodePoint();
              codePoint = this.consumeCodePoint();
              var endDigits = [];
              while (isHex(codePoint) && endDigits.length < 6) {
                endDigits.push(codePoint);
                codePoint = this.consumeCodePoint();
              }
              var end = parseInt(fromCodePoint$1.apply(void 0, endDigits), 16);
              return { type: 30, start, end };
            } else {
              return { type: 30, start, end: start };
            }
          };
          Tokenizer2.prototype.consumeIdentLikeToken = function() {
            var value = this.consumeName();
            if (value.toLowerCase() === "url" && this.peekCodePoint(0) === LEFT_PARENTHESIS) {
              this.consumeCodePoint();
              return this.consumeUrlToken();
            } else if (this.peekCodePoint(0) === LEFT_PARENTHESIS) {
              this.consumeCodePoint();
              return { type: 19, value };
            }
            return { type: 20, value };
          };
          Tokenizer2.prototype.consumeUrlToken = function() {
            var value = [];
            this.consumeWhiteSpace();
            if (this.peekCodePoint(0) === EOF) {
              return { type: 22, value: "" };
            }
            var next = this.peekCodePoint(0);
            if (next === APOSTROPHE || next === QUOTATION_MARK) {
              var stringToken = this.consumeStringToken(this.consumeCodePoint());
              if (stringToken.type === 0) {
                this.consumeWhiteSpace();
                if (this.peekCodePoint(0) === EOF || this.peekCodePoint(0) === RIGHT_PARENTHESIS) {
                  this.consumeCodePoint();
                  return { type: 22, value: stringToken.value };
                }
              }
              this.consumeBadUrlRemnants();
              return BAD_URL_TOKEN;
            }
            while (true) {
              var codePoint = this.consumeCodePoint();
              if (codePoint === EOF || codePoint === RIGHT_PARENTHESIS) {
                return { type: 22, value: fromCodePoint$1.apply(void 0, value) };
              } else if (isWhiteSpace(codePoint)) {
                this.consumeWhiteSpace();
                if (this.peekCodePoint(0) === EOF || this.peekCodePoint(0) === RIGHT_PARENTHESIS) {
                  this.consumeCodePoint();
                  return { type: 22, value: fromCodePoint$1.apply(void 0, value) };
                }
                this.consumeBadUrlRemnants();
                return BAD_URL_TOKEN;
              } else if (codePoint === QUOTATION_MARK || codePoint === APOSTROPHE || codePoint === LEFT_PARENTHESIS || isNonPrintableCodePoint(codePoint)) {
                this.consumeBadUrlRemnants();
                return BAD_URL_TOKEN;
              } else if (codePoint === REVERSE_SOLIDUS) {
                if (isValidEscape(codePoint, this.peekCodePoint(0))) {
                  value.push(this.consumeEscapedCodePoint());
                } else {
                  this.consumeBadUrlRemnants();
                  return BAD_URL_TOKEN;
                }
              } else {
                value.push(codePoint);
              }
            }
          };
          Tokenizer2.prototype.consumeWhiteSpace = function() {
            while (isWhiteSpace(this.peekCodePoint(0))) {
              this.consumeCodePoint();
            }
          };
          Tokenizer2.prototype.consumeBadUrlRemnants = function() {
            while (true) {
              var codePoint = this.consumeCodePoint();
              if (codePoint === RIGHT_PARENTHESIS || codePoint === EOF) {
                return;
              }
              if (isValidEscape(codePoint, this.peekCodePoint(0))) {
                this.consumeEscapedCodePoint();
              }
            }
          };
          Tokenizer2.prototype.consumeStringSlice = function(count) {
            var SLICE_STACK_SIZE = 5e4;
            var value = "";
            while (count > 0) {
              var amount = Math.min(SLICE_STACK_SIZE, count);
              value += fromCodePoint$1.apply(void 0, this._value.splice(0, amount));
              count -= amount;
            }
            this._value.shift();
            return value;
          };
          Tokenizer2.prototype.consumeStringToken = function(endingCodePoint) {
            var value = "";
            var i2 = 0;
            do {
              var codePoint = this._value[i2];
              if (codePoint === EOF || codePoint === void 0 || codePoint === endingCodePoint) {
                value += this.consumeStringSlice(i2);
                return { type: 0, value };
              }
              if (codePoint === LINE_FEED) {
                this._value.splice(0, i2);
                return BAD_STRING_TOKEN;
              }
              if (codePoint === REVERSE_SOLIDUS) {
                var next = this._value[i2 + 1];
                if (next !== EOF && next !== void 0) {
                  if (next === LINE_FEED) {
                    value += this.consumeStringSlice(i2);
                    i2 = -1;
                    this._value.shift();
                  } else if (isValidEscape(codePoint, next)) {
                    value += this.consumeStringSlice(i2);
                    value += fromCodePoint$1(this.consumeEscapedCodePoint());
                    i2 = -1;
                  }
                }
              }
              i2++;
            } while (true);
          };
          Tokenizer2.prototype.consumeNumber = function() {
            var repr = [];
            var type = FLAG_INTEGER;
            var c1 = this.peekCodePoint(0);
            if (c1 === PLUS_SIGN || c1 === HYPHEN_MINUS) {
              repr.push(this.consumeCodePoint());
            }
            while (isDigit(this.peekCodePoint(0))) {
              repr.push(this.consumeCodePoint());
            }
            c1 = this.peekCodePoint(0);
            var c2 = this.peekCodePoint(1);
            if (c1 === FULL_STOP && isDigit(c2)) {
              repr.push(this.consumeCodePoint(), this.consumeCodePoint());
              type = FLAG_NUMBER;
              while (isDigit(this.peekCodePoint(0))) {
                repr.push(this.consumeCodePoint());
              }
            }
            c1 = this.peekCodePoint(0);
            c2 = this.peekCodePoint(1);
            var c3 = this.peekCodePoint(2);
            if ((c1 === E || c1 === e) && ((c2 === PLUS_SIGN || c2 === HYPHEN_MINUS) && isDigit(c3) || isDigit(c2))) {
              repr.push(this.consumeCodePoint(), this.consumeCodePoint());
              type = FLAG_NUMBER;
              while (isDigit(this.peekCodePoint(0))) {
                repr.push(this.consumeCodePoint());
              }
            }
            return [stringToNumber(repr), type];
          };
          Tokenizer2.prototype.consumeNumericToken = function() {
            var _a = this.consumeNumber(), number = _a[0], flags = _a[1];
            var c1 = this.peekCodePoint(0);
            var c2 = this.peekCodePoint(1);
            var c3 = this.peekCodePoint(2);
            if (isIdentifierStart(c1, c2, c3)) {
              var unit = this.consumeName();
              return { type: 15, number, flags, unit };
            }
            if (c1 === PERCENTAGE_SIGN) {
              this.consumeCodePoint();
              return { type: 16, number, flags };
            }
            return { type: 17, number, flags };
          };
          Tokenizer2.prototype.consumeEscapedCodePoint = function() {
            var codePoint = this.consumeCodePoint();
            if (isHex(codePoint)) {
              var hex = fromCodePoint$1(codePoint);
              while (isHex(this.peekCodePoint(0)) && hex.length < 6) {
                hex += fromCodePoint$1(this.consumeCodePoint());
              }
              if (isWhiteSpace(this.peekCodePoint(0))) {
                this.consumeCodePoint();
              }
              var hexCodePoint = parseInt(hex, 16);
              if (hexCodePoint === 0 || isSurrogateCodePoint(hexCodePoint) || hexCodePoint > 1114111) {
                return REPLACEMENT_CHARACTER;
              }
              return hexCodePoint;
            }
            if (codePoint === EOF) {
              return REPLACEMENT_CHARACTER;
            }
            return codePoint;
          };
          Tokenizer2.prototype.consumeName = function() {
            var result = "";
            while (true) {
              var codePoint = this.consumeCodePoint();
              if (isNameCodePoint(codePoint)) {
                result += fromCodePoint$1(codePoint);
              } else if (isValidEscape(codePoint, this.peekCodePoint(0))) {
                result += fromCodePoint$1(this.consumeEscapedCodePoint());
              } else {
                this.reconsumeCodePoint(codePoint);
                return result;
              }
            }
          };
          return Tokenizer2;
        }()
      );
      var Parser = (
        /** @class */
        function() {
          function Parser2(tokens) {
            this._tokens = tokens;
          }
          Parser2.create = function(value) {
            var tokenizer = new Tokenizer();
            tokenizer.write(value);
            return new Parser2(tokenizer.read());
          };
          Parser2.parseValue = function(value) {
            return Parser2.create(value).parseComponentValue();
          };
          Parser2.parseValues = function(value) {
            return Parser2.create(value).parseComponentValues();
          };
          Parser2.prototype.parseComponentValue = function() {
            var token = this.consumeToken();
            while (token.type === 31) {
              token = this.consumeToken();
            }
            if (token.type === 32) {
              throw new SyntaxError("Error parsing CSS component value, unexpected EOF");
            }
            this.reconsumeToken(token);
            var value = this.consumeComponentValue();
            do {
              token = this.consumeToken();
            } while (token.type === 31);
            if (token.type === 32) {
              return value;
            }
            throw new SyntaxError("Error parsing CSS component value, multiple values found when expecting only one");
          };
          Parser2.prototype.parseComponentValues = function() {
            var values = [];
            while (true) {
              var value = this.consumeComponentValue();
              if (value.type === 32) {
                return values;
              }
              values.push(value);
              values.push();
            }
          };
          Parser2.prototype.consumeComponentValue = function() {
            var token = this.consumeToken();
            switch (token.type) {
              case 11:
              case 28:
              case 2:
                return this.consumeSimpleBlock(token.type);
              case 19:
                return this.consumeFunction(token);
            }
            return token;
          };
          Parser2.prototype.consumeSimpleBlock = function(type) {
            var block = { type, values: [] };
            var token = this.consumeToken();
            while (true) {
              if (token.type === 32 || isEndingTokenFor(token, type)) {
                return block;
              }
              this.reconsumeToken(token);
              block.values.push(this.consumeComponentValue());
              token = this.consumeToken();
            }
          };
          Parser2.prototype.consumeFunction = function(functionToken) {
            var cssFunction = {
              name: functionToken.value,
              values: [],
              type: 18
              /* FUNCTION */
            };
            while (true) {
              var token = this.consumeToken();
              if (token.type === 32 || token.type === 3) {
                return cssFunction;
              }
              this.reconsumeToken(token);
              cssFunction.values.push(this.consumeComponentValue());
            }
          };
          Parser2.prototype.consumeToken = function() {
            var token = this._tokens.shift();
            return typeof token === "undefined" ? EOF_TOKEN : token;
          };
          Parser2.prototype.reconsumeToken = function(token) {
            this._tokens.unshift(token);
          };
          return Parser2;
        }()
      );
      var isDimensionToken = function(token) {
        return token.type === 15;
      };
      var isNumberToken = function(token) {
        return token.type === 17;
      };
      var isIdentToken = function(token) {
        return token.type === 20;
      };
      var isStringToken = function(token) {
        return token.type === 0;
      };
      var isIdentWithValue = function(token, value) {
        return isIdentToken(token) && token.value === value;
      };
      var nonWhiteSpace = function(token) {
        return token.type !== 31;
      };
      var nonFunctionArgSeparator = function(token) {
        return token.type !== 31 && token.type !== 4;
      };
      var parseFunctionArgs = function(tokens) {
        var args = [];
        var arg = [];
        tokens.forEach(function(token) {
          if (token.type === 4) {
            if (arg.length === 0) {
              throw new Error("Error parsing function args, zero tokens for arg");
            }
            args.push(arg);
            arg = [];
            return;
          }
          if (token.type !== 31) {
            arg.push(token);
          }
        });
        if (arg.length) {
          args.push(arg);
        }
        return args;
      };
      var isEndingTokenFor = function(token, type) {
        if (type === 11 && token.type === 12) {
          return true;
        }
        if (type === 28 && token.type === 29) {
          return true;
        }
        return type === 2 && token.type === 3;
      };
      var isLength = function(token) {
        return token.type === 17 || token.type === 15;
      };
      var isLengthPercentage = function(token) {
        return token.type === 16 || isLength(token);
      };
      var parseLengthPercentageTuple = function(tokens) {
        return tokens.length > 1 ? [tokens[0], tokens[1]] : [tokens[0]];
      };
      var ZERO_LENGTH = {
        type: 17,
        number: 0,
        flags: FLAG_INTEGER
      };
      var FIFTY_PERCENT = {
        type: 16,
        number: 50,
        flags: FLAG_INTEGER
      };
      var HUNDRED_PERCENT = {
        type: 16,
        number: 100,
        flags: FLAG_INTEGER
      };
      var getAbsoluteValueForTuple = function(tuple, width, height) {
        var x = tuple[0], y = tuple[1];
        return [getAbsoluteValue(x, width), getAbsoluteValue(typeof y !== "undefined" ? y : x, height)];
      };
      var getAbsoluteValue = function(token, parent) {
        if (token.type === 16) {
          return token.number / 100 * parent;
        }
        if (isDimensionToken(token)) {
          switch (token.unit) {
            case "rem":
            case "em":
              return 16 * token.number;
            // TODO use correct font-size
            case "px":
            default:
              return token.number;
          }
        }
        return token.number;
      };
      var DEG = "deg";
      var GRAD = "grad";
      var RAD = "rad";
      var TURN = "turn";
      var angle = {
        name: "angle",
        parse: function(_context, value) {
          if (value.type === 15) {
            switch (value.unit) {
              case DEG:
                return Math.PI * value.number / 180;
              case GRAD:
                return Math.PI / 200 * value.number;
              case RAD:
                return value.number;
              case TURN:
                return Math.PI * 2 * value.number;
            }
          }
          throw new Error("Unsupported angle type");
        }
      };
      var isAngle = function(value) {
        if (value.type === 15) {
          if (value.unit === DEG || value.unit === GRAD || value.unit === RAD || value.unit === TURN) {
            return true;
          }
        }
        return false;
      };
      var parseNamedSide = function(tokens) {
        var sideOrCorner = tokens.filter(isIdentToken).map(function(ident) {
          return ident.value;
        }).join(" ");
        switch (sideOrCorner) {
          case "to bottom right":
          case "to right bottom":
          case "left top":
          case "top left":
            return [ZERO_LENGTH, ZERO_LENGTH];
          case "to top":
          case "bottom":
            return deg(0);
          case "to bottom left":
          case "to left bottom":
          case "right top":
          case "top right":
            return [ZERO_LENGTH, HUNDRED_PERCENT];
          case "to right":
          case "left":
            return deg(90);
          case "to top left":
          case "to left top":
          case "right bottom":
          case "bottom right":
            return [HUNDRED_PERCENT, HUNDRED_PERCENT];
          case "to bottom":
          case "top":
            return deg(180);
          case "to top right":
          case "to right top":
          case "left bottom":
          case "bottom left":
            return [HUNDRED_PERCENT, ZERO_LENGTH];
          case "to left":
          case "right":
            return deg(270);
        }
        return 0;
      };
      var deg = function(deg2) {
        return Math.PI * deg2 / 180;
      };
      var color$1 = {
        name: "color",
        parse: function(context, value) {
          if (value.type === 18) {
            var colorFunction = SUPPORTED_COLOR_FUNCTIONS[value.name];
            if (typeof colorFunction === "undefined") {
              throw new Error('Attempting to parse an unsupported color function "' + value.name + '"');
            }
            return colorFunction(context, value.values);
          }
          if (value.type === 5) {
            if (value.value.length === 3) {
              var r = value.value.substring(0, 1);
              var g = value.value.substring(1, 2);
              var b = value.value.substring(2, 3);
              return pack(parseInt(r + r, 16), parseInt(g + g, 16), parseInt(b + b, 16), 1);
            }
            if (value.value.length === 4) {
              var r = value.value.substring(0, 1);
              var g = value.value.substring(1, 2);
              var b = value.value.substring(2, 3);
              var a2 = value.value.substring(3, 4);
              return pack(parseInt(r + r, 16), parseInt(g + g, 16), parseInt(b + b, 16), parseInt(a2 + a2, 16) / 255);
            }
            if (value.value.length === 6) {
              var r = value.value.substring(0, 2);
              var g = value.value.substring(2, 4);
              var b = value.value.substring(4, 6);
              return pack(parseInt(r, 16), parseInt(g, 16), parseInt(b, 16), 1);
            }
            if (value.value.length === 8) {
              var r = value.value.substring(0, 2);
              var g = value.value.substring(2, 4);
              var b = value.value.substring(4, 6);
              var a2 = value.value.substring(6, 8);
              return pack(parseInt(r, 16), parseInt(g, 16), parseInt(b, 16), parseInt(a2, 16) / 255);
            }
          }
          if (value.type === 20) {
            var namedColor = COLORS[value.value.toUpperCase()];
            if (typeof namedColor !== "undefined") {
              return namedColor;
            }
          }
          return COLORS.TRANSPARENT;
        }
      };
      var isTransparent = function(color2) {
        return (255 & color2) === 0;
      };
      var asString = function(color2) {
        var alpha = 255 & color2;
        var blue = 255 & color2 >> 8;
        var green = 255 & color2 >> 16;
        var red = 255 & color2 >> 24;
        return alpha < 255 ? "rgba(" + red + "," + green + "," + blue + "," + alpha / 255 + ")" : "rgb(" + red + "," + green + "," + blue + ")";
      };
      var pack = function(r, g, b, a2) {
        return (r << 24 | g << 16 | b << 8 | Math.round(a2 * 255) << 0) >>> 0;
      };
      var getTokenColorValue = function(token, i2) {
        if (token.type === 17) {
          return token.number;
        }
        if (token.type === 16) {
          var max = i2 === 3 ? 1 : 255;
          return i2 === 3 ? token.number / 100 * max : Math.round(token.number / 100 * max);
        }
        return 0;
      };
      var rgb = function(_context, args) {
        var tokens = args.filter(nonFunctionArgSeparator);
        if (tokens.length === 3) {
          var _a = tokens.map(getTokenColorValue), r = _a[0], g = _a[1], b = _a[2];
          return pack(r, g, b, 1);
        }
        if (tokens.length === 4) {
          var _b = tokens.map(getTokenColorValue), r = _b[0], g = _b[1], b = _b[2], a2 = _b[3];
          return pack(r, g, b, a2);
        }
        return 0;
      };
      function hue2rgb(t1, t2, hue) {
        if (hue < 0) {
          hue += 1;
        }
        if (hue >= 1) {
          hue -= 1;
        }
        if (hue < 1 / 6) {
          return (t2 - t1) * hue * 6 + t1;
        } else if (hue < 1 / 2) {
          return t2;
        } else if (hue < 2 / 3) {
          return (t2 - t1) * 6 * (2 / 3 - hue) + t1;
        } else {
          return t1;
        }
      }
      var hsl = function(context, args) {
        var tokens = args.filter(nonFunctionArgSeparator);
        var hue = tokens[0], saturation = tokens[1], lightness = tokens[2], alpha = tokens[3];
        var h = (hue.type === 17 ? deg(hue.number) : angle.parse(context, hue)) / (Math.PI * 2);
        var s = isLengthPercentage(saturation) ? saturation.number / 100 : 0;
        var l = isLengthPercentage(lightness) ? lightness.number / 100 : 0;
        var a2 = typeof alpha !== "undefined" && isLengthPercentage(alpha) ? getAbsoluteValue(alpha, 1) : 1;
        if (s === 0) {
          return pack(l * 255, l * 255, l * 255, 1);
        }
        var t2 = l <= 0.5 ? l * (s + 1) : l + s - l * s;
        var t1 = l * 2 - t2;
        var r = hue2rgb(t1, t2, h + 1 / 3);
        var g = hue2rgb(t1, t2, h);
        var b = hue2rgb(t1, t2, h - 1 / 3);
        return pack(r * 255, g * 255, b * 255, a2);
      };
      var SUPPORTED_COLOR_FUNCTIONS = {
        hsl,
        hsla: hsl,
        rgb,
        rgba: rgb
      };
      var parseColor = function(context, value) {
        return color$1.parse(context, Parser.create(value).parseComponentValue());
      };
      var COLORS = {
        ALICEBLUE: 4042850303,
        ANTIQUEWHITE: 4209760255,
        AQUA: 16777215,
        AQUAMARINE: 2147472639,
        AZURE: 4043309055,
        BEIGE: 4126530815,
        BISQUE: 4293182719,
        BLACK: 255,
        BLANCHEDALMOND: 4293643775,
        BLUE: 65535,
        BLUEVIOLET: 2318131967,
        BROWN: 2771004159,
        BURLYWOOD: 3736635391,
        CADETBLUE: 1604231423,
        CHARTREUSE: 2147418367,
        CHOCOLATE: 3530104575,
        CORAL: 4286533887,
        CORNFLOWERBLUE: 1687547391,
        CORNSILK: 4294499583,
        CRIMSON: 3692313855,
        CYAN: 16777215,
        DARKBLUE: 35839,
        DARKCYAN: 9145343,
        DARKGOLDENROD: 3095837695,
        DARKGRAY: 2846468607,
        DARKGREEN: 6553855,
        DARKGREY: 2846468607,
        DARKKHAKI: 3182914559,
        DARKMAGENTA: 2332068863,
        DARKOLIVEGREEN: 1433087999,
        DARKORANGE: 4287365375,
        DARKORCHID: 2570243327,
        DARKRED: 2332033279,
        DARKSALMON: 3918953215,
        DARKSEAGREEN: 2411499519,
        DARKSLATEBLUE: 1211993087,
        DARKSLATEGRAY: 793726975,
        DARKSLATEGREY: 793726975,
        DARKTURQUOISE: 13554175,
        DARKVIOLET: 2483082239,
        DEEPPINK: 4279538687,
        DEEPSKYBLUE: 12582911,
        DIMGRAY: 1768516095,
        DIMGREY: 1768516095,
        DODGERBLUE: 512819199,
        FIREBRICK: 2988581631,
        FLORALWHITE: 4294635775,
        FORESTGREEN: 579543807,
        FUCHSIA: 4278255615,
        GAINSBORO: 3705462015,
        GHOSTWHITE: 4177068031,
        GOLD: 4292280575,
        GOLDENROD: 3668254975,
        GRAY: 2155905279,
        GREEN: 8388863,
        GREENYELLOW: 2919182335,
        GREY: 2155905279,
        HONEYDEW: 4043305215,
        HOTPINK: 4285117695,
        INDIANRED: 3445382399,
        INDIGO: 1258324735,
        IVORY: 4294963455,
        KHAKI: 4041641215,
        LAVENDER: 3873897215,
        LAVENDERBLUSH: 4293981695,
        LAWNGREEN: 2096890111,
        LEMONCHIFFON: 4294626815,
        LIGHTBLUE: 2916673279,
        LIGHTCORAL: 4034953471,
        LIGHTCYAN: 3774873599,
        LIGHTGOLDENRODYELLOW: 4210742015,
        LIGHTGRAY: 3553874943,
        LIGHTGREEN: 2431553791,
        LIGHTGREY: 3553874943,
        LIGHTPINK: 4290167295,
        LIGHTSALMON: 4288707327,
        LIGHTSEAGREEN: 548580095,
        LIGHTSKYBLUE: 2278488831,
        LIGHTSLATEGRAY: 2005441023,
        LIGHTSLATEGREY: 2005441023,
        LIGHTSTEELBLUE: 2965692159,
        LIGHTYELLOW: 4294959359,
        LIME: 16711935,
        LIMEGREEN: 852308735,
        LINEN: 4210091775,
        MAGENTA: 4278255615,
        MAROON: 2147483903,
        MEDIUMAQUAMARINE: 1724754687,
        MEDIUMBLUE: 52735,
        MEDIUMORCHID: 3126187007,
        MEDIUMPURPLE: 2473647103,
        MEDIUMSEAGREEN: 1018393087,
        MEDIUMSLATEBLUE: 2070474495,
        MEDIUMSPRINGGREEN: 16423679,
        MEDIUMTURQUOISE: 1221709055,
        MEDIUMVIOLETRED: 3340076543,
        MIDNIGHTBLUE: 421097727,
        MINTCREAM: 4127193855,
        MISTYROSE: 4293190143,
        MOCCASIN: 4293178879,
        NAVAJOWHITE: 4292783615,
        NAVY: 33023,
        OLDLACE: 4260751103,
        OLIVE: 2155872511,
        OLIVEDRAB: 1804477439,
        ORANGE: 4289003775,
        ORANGERED: 4282712319,
        ORCHID: 3664828159,
        PALEGOLDENROD: 4008225535,
        PALEGREEN: 2566625535,
        PALETURQUOISE: 2951671551,
        PALEVIOLETRED: 3681588223,
        PAPAYAWHIP: 4293907967,
        PEACHPUFF: 4292524543,
        PERU: 3448061951,
        PINK: 4290825215,
        PLUM: 3718307327,
        POWDERBLUE: 2967529215,
        PURPLE: 2147516671,
        REBECCAPURPLE: 1714657791,
        RED: 4278190335,
        ROSYBROWN: 3163525119,
        ROYALBLUE: 1097458175,
        SADDLEBROWN: 2336560127,
        SALMON: 4202722047,
        SANDYBROWN: 4104413439,
        SEAGREEN: 780883967,
        SEASHELL: 4294307583,
        SIENNA: 2689740287,
        SILVER: 3233857791,
        SKYBLUE: 2278484991,
        SLATEBLUE: 1784335871,
        SLATEGRAY: 1887473919,
        SLATEGREY: 1887473919,
        SNOW: 4294638335,
        SPRINGGREEN: 16744447,
        STEELBLUE: 1182971135,
        TAN: 3535047935,
        TEAL: 8421631,
        THISTLE: 3636451583,
        TOMATO: 4284696575,
        TRANSPARENT: 0,
        TURQUOISE: 1088475391,
        VIOLET: 4001558271,
        WHEAT: 4125012991,
        WHITE: 4294967295,
        WHITESMOKE: 4126537215,
        YELLOW: 4294902015,
        YELLOWGREEN: 2597139199
      };
      var backgroundClip = {
        name: "background-clip",
        initialValue: "border-box",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          return tokens.map(function(token) {
            if (isIdentToken(token)) {
              switch (token.value) {
                case "padding-box":
                  return 1;
                case "content-box":
                  return 2;
              }
            }
            return 0;
          });
        }
      };
      var backgroundColor = {
        name: "background-color",
        initialValue: "transparent",
        prefix: false,
        type: 3,
        format: "color"
      };
      var parseColorStop = function(context, args) {
        var color2 = color$1.parse(context, args[0]);
        var stop = args[1];
        return stop && isLengthPercentage(stop) ? { color: color2, stop } : { color: color2, stop: null };
      };
      var processColorStops = function(stops, lineLength) {
        var first = stops[0];
        var last = stops[stops.length - 1];
        if (first.stop === null) {
          first.stop = ZERO_LENGTH;
        }
        if (last.stop === null) {
          last.stop = HUNDRED_PERCENT;
        }
        var processStops = [];
        var previous = 0;
        for (var i2 = 0; i2 < stops.length; i2++) {
          var stop_1 = stops[i2].stop;
          if (stop_1 !== null) {
            var absoluteValue = getAbsoluteValue(stop_1, lineLength);
            if (absoluteValue > previous) {
              processStops.push(absoluteValue);
            } else {
              processStops.push(previous);
            }
            previous = absoluteValue;
          } else {
            processStops.push(null);
          }
        }
        var gapBegin = null;
        for (var i2 = 0; i2 < processStops.length; i2++) {
          var stop_2 = processStops[i2];
          if (stop_2 === null) {
            if (gapBegin === null) {
              gapBegin = i2;
            }
          } else if (gapBegin !== null) {
            var gapLength = i2 - gapBegin;
            var beforeGap = processStops[gapBegin - 1];
            var gapValue = (stop_2 - beforeGap) / (gapLength + 1);
            for (var g = 1; g <= gapLength; g++) {
              processStops[gapBegin + g - 1] = gapValue * g;
            }
            gapBegin = null;
          }
        }
        return stops.map(function(_a, i3) {
          var color2 = _a.color;
          return { color: color2, stop: Math.max(Math.min(1, processStops[i3] / lineLength), 0) };
        });
      };
      var getAngleFromCorner = function(corner, width, height) {
        var centerX = width / 2;
        var centerY = height / 2;
        var x = getAbsoluteValue(corner[0], width) - centerX;
        var y = centerY - getAbsoluteValue(corner[1], height);
        return (Math.atan2(y, x) + Math.PI * 2) % (Math.PI * 2);
      };
      var calculateGradientDirection = function(angle2, width, height) {
        var radian = typeof angle2 === "number" ? angle2 : getAngleFromCorner(angle2, width, height);
        var lineLength = Math.abs(width * Math.sin(radian)) + Math.abs(height * Math.cos(radian));
        var halfWidth = width / 2;
        var halfHeight = height / 2;
        var halfLineLength = lineLength / 2;
        var yDiff = Math.sin(radian - Math.PI / 2) * halfLineLength;
        var xDiff = Math.cos(radian - Math.PI / 2) * halfLineLength;
        return [lineLength, halfWidth - xDiff, halfWidth + xDiff, halfHeight - yDiff, halfHeight + yDiff];
      };
      var distance = function(a2, b) {
        return Math.sqrt(a2 * a2 + b * b);
      };
      var findCorner = function(width, height, x, y, closest) {
        var corners = [
          [0, 0],
          [0, height],
          [width, 0],
          [width, height]
        ];
        return corners.reduce(function(stat, corner) {
          var cx = corner[0], cy = corner[1];
          var d = distance(x - cx, y - cy);
          if (closest ? d < stat.optimumDistance : d > stat.optimumDistance) {
            return {
              optimumCorner: corner,
              optimumDistance: d
            };
          }
          return stat;
        }, {
          optimumDistance: closest ? Infinity : -Infinity,
          optimumCorner: null
        }).optimumCorner;
      };
      var calculateRadius = function(gradient, x, y, width, height) {
        var rx = 0;
        var ry = 0;
        switch (gradient.size) {
          case 0:
            if (gradient.shape === 0) {
              rx = ry = Math.min(Math.abs(x), Math.abs(x - width), Math.abs(y), Math.abs(y - height));
            } else if (gradient.shape === 1) {
              rx = Math.min(Math.abs(x), Math.abs(x - width));
              ry = Math.min(Math.abs(y), Math.abs(y - height));
            }
            break;
          case 2:
            if (gradient.shape === 0) {
              rx = ry = Math.min(distance(x, y), distance(x, y - height), distance(x - width, y), distance(x - width, y - height));
            } else if (gradient.shape === 1) {
              var c2 = Math.min(Math.abs(y), Math.abs(y - height)) / Math.min(Math.abs(x), Math.abs(x - width));
              var _a = findCorner(width, height, x, y, true), cx = _a[0], cy = _a[1];
              rx = distance(cx - x, (cy - y) / c2);
              ry = c2 * rx;
            }
            break;
          case 1:
            if (gradient.shape === 0) {
              rx = ry = Math.max(Math.abs(x), Math.abs(x - width), Math.abs(y), Math.abs(y - height));
            } else if (gradient.shape === 1) {
              rx = Math.max(Math.abs(x), Math.abs(x - width));
              ry = Math.max(Math.abs(y), Math.abs(y - height));
            }
            break;
          case 3:
            if (gradient.shape === 0) {
              rx = ry = Math.max(distance(x, y), distance(x, y - height), distance(x - width, y), distance(x - width, y - height));
            } else if (gradient.shape === 1) {
              var c2 = Math.max(Math.abs(y), Math.abs(y - height)) / Math.max(Math.abs(x), Math.abs(x - width));
              var _b = findCorner(width, height, x, y, false), cx = _b[0], cy = _b[1];
              rx = distance(cx - x, (cy - y) / c2);
              ry = c2 * rx;
            }
            break;
        }
        if (Array.isArray(gradient.size)) {
          rx = getAbsoluteValue(gradient.size[0], width);
          ry = gradient.size.length === 2 ? getAbsoluteValue(gradient.size[1], height) : rx;
        }
        return [rx, ry];
      };
      var linearGradient = function(context, tokens) {
        var angle$1 = deg(180);
        var stops = [];
        parseFunctionArgs(tokens).forEach(function(arg, i2) {
          if (i2 === 0) {
            var firstToken = arg[0];
            if (firstToken.type === 20 && firstToken.value === "to") {
              angle$1 = parseNamedSide(arg);
              return;
            } else if (isAngle(firstToken)) {
              angle$1 = angle.parse(context, firstToken);
              return;
            }
          }
          var colorStop = parseColorStop(context, arg);
          stops.push(colorStop);
        });
        return {
          angle: angle$1,
          stops,
          type: 1
          /* LINEAR_GRADIENT */
        };
      };
      var prefixLinearGradient = function(context, tokens) {
        var angle$1 = deg(180);
        var stops = [];
        parseFunctionArgs(tokens).forEach(function(arg, i2) {
          if (i2 === 0) {
            var firstToken = arg[0];
            if (firstToken.type === 20 && ["top", "left", "right", "bottom"].indexOf(firstToken.value) !== -1) {
              angle$1 = parseNamedSide(arg);
              return;
            } else if (isAngle(firstToken)) {
              angle$1 = (angle.parse(context, firstToken) + deg(270)) % deg(360);
              return;
            }
          }
          var colorStop = parseColorStop(context, arg);
          stops.push(colorStop);
        });
        return {
          angle: angle$1,
          stops,
          type: 1
          /* LINEAR_GRADIENT */
        };
      };
      var webkitGradient = function(context, tokens) {
        var angle2 = deg(180);
        var stops = [];
        var type = 1;
        var shape = 0;
        var size = 3;
        var position2 = [];
        parseFunctionArgs(tokens).forEach(function(arg, i2) {
          var firstToken = arg[0];
          if (i2 === 0) {
            if (isIdentToken(firstToken) && firstToken.value === "linear") {
              type = 1;
              return;
            } else if (isIdentToken(firstToken) && firstToken.value === "radial") {
              type = 2;
              return;
            }
          }
          if (firstToken.type === 18) {
            if (firstToken.name === "from") {
              var color2 = color$1.parse(context, firstToken.values[0]);
              stops.push({ stop: ZERO_LENGTH, color: color2 });
            } else if (firstToken.name === "to") {
              var color2 = color$1.parse(context, firstToken.values[0]);
              stops.push({ stop: HUNDRED_PERCENT, color: color2 });
            } else if (firstToken.name === "color-stop") {
              var values = firstToken.values.filter(nonFunctionArgSeparator);
              if (values.length === 2) {
                var color2 = color$1.parse(context, values[1]);
                var stop_1 = values[0];
                if (isNumberToken(stop_1)) {
                  stops.push({
                    stop: { type: 16, number: stop_1.number * 100, flags: stop_1.flags },
                    color: color2
                  });
                }
              }
            }
          }
        });
        return type === 1 ? {
          angle: (angle2 + deg(180)) % deg(360),
          stops,
          type
        } : { size, shape, stops, position: position2, type };
      };
      var CLOSEST_SIDE = "closest-side";
      var FARTHEST_SIDE = "farthest-side";
      var CLOSEST_CORNER = "closest-corner";
      var FARTHEST_CORNER = "farthest-corner";
      var CIRCLE = "circle";
      var ELLIPSE = "ellipse";
      var COVER = "cover";
      var CONTAIN = "contain";
      var radialGradient = function(context, tokens) {
        var shape = 0;
        var size = 3;
        var stops = [];
        var position2 = [];
        parseFunctionArgs(tokens).forEach(function(arg, i2) {
          var isColorStop = true;
          if (i2 === 0) {
            var isAtPosition_1 = false;
            isColorStop = arg.reduce(function(acc, token) {
              if (isAtPosition_1) {
                if (isIdentToken(token)) {
                  switch (token.value) {
                    case "center":
                      position2.push(FIFTY_PERCENT);
                      return acc;
                    case "top":
                    case "left":
                      position2.push(ZERO_LENGTH);
                      return acc;
                    case "right":
                    case "bottom":
                      position2.push(HUNDRED_PERCENT);
                      return acc;
                  }
                } else if (isLengthPercentage(token) || isLength(token)) {
                  position2.push(token);
                }
              } else if (isIdentToken(token)) {
                switch (token.value) {
                  case CIRCLE:
                    shape = 0;
                    return false;
                  case ELLIPSE:
                    shape = 1;
                    return false;
                  case "at":
                    isAtPosition_1 = true;
                    return false;
                  case CLOSEST_SIDE:
                    size = 0;
                    return false;
                  case COVER:
                  case FARTHEST_SIDE:
                    size = 1;
                    return false;
                  case CONTAIN:
                  case CLOSEST_CORNER:
                    size = 2;
                    return false;
                  case FARTHEST_CORNER:
                    size = 3;
                    return false;
                }
              } else if (isLength(token) || isLengthPercentage(token)) {
                if (!Array.isArray(size)) {
                  size = [];
                }
                size.push(token);
                return false;
              }
              return acc;
            }, isColorStop);
          }
          if (isColorStop) {
            var colorStop = parseColorStop(context, arg);
            stops.push(colorStop);
          }
        });
        return {
          size,
          shape,
          stops,
          position: position2,
          type: 2
          /* RADIAL_GRADIENT */
        };
      };
      var prefixRadialGradient = function(context, tokens) {
        var shape = 0;
        var size = 3;
        var stops = [];
        var position2 = [];
        parseFunctionArgs(tokens).forEach(function(arg, i2) {
          var isColorStop = true;
          if (i2 === 0) {
            isColorStop = arg.reduce(function(acc, token) {
              if (isIdentToken(token)) {
                switch (token.value) {
                  case "center":
                    position2.push(FIFTY_PERCENT);
                    return false;
                  case "top":
                  case "left":
                    position2.push(ZERO_LENGTH);
                    return false;
                  case "right":
                  case "bottom":
                    position2.push(HUNDRED_PERCENT);
                    return false;
                }
              } else if (isLengthPercentage(token) || isLength(token)) {
                position2.push(token);
                return false;
              }
              return acc;
            }, isColorStop);
          } else if (i2 === 1) {
            isColorStop = arg.reduce(function(acc, token) {
              if (isIdentToken(token)) {
                switch (token.value) {
                  case CIRCLE:
                    shape = 0;
                    return false;
                  case ELLIPSE:
                    shape = 1;
                    return false;
                  case CONTAIN:
                  case CLOSEST_SIDE:
                    size = 0;
                    return false;
                  case FARTHEST_SIDE:
                    size = 1;
                    return false;
                  case CLOSEST_CORNER:
                    size = 2;
                    return false;
                  case COVER:
                  case FARTHEST_CORNER:
                    size = 3;
                    return false;
                }
              } else if (isLength(token) || isLengthPercentage(token)) {
                if (!Array.isArray(size)) {
                  size = [];
                }
                size.push(token);
                return false;
              }
              return acc;
            }, isColorStop);
          }
          if (isColorStop) {
            var colorStop = parseColorStop(context, arg);
            stops.push(colorStop);
          }
        });
        return {
          size,
          shape,
          stops,
          position: position2,
          type: 2
          /* RADIAL_GRADIENT */
        };
      };
      var isLinearGradient = function(background) {
        return background.type === 1;
      };
      var isRadialGradient = function(background) {
        return background.type === 2;
      };
      var image = {
        name: "image",
        parse: function(context, value) {
          if (value.type === 22) {
            var image_1 = {
              url: value.value,
              type: 0
              /* URL */
            };
            context.cache.addImage(value.value);
            return image_1;
          }
          if (value.type === 18) {
            var imageFunction = SUPPORTED_IMAGE_FUNCTIONS[value.name];
            if (typeof imageFunction === "undefined") {
              throw new Error('Attempting to parse an unsupported image function "' + value.name + '"');
            }
            return imageFunction(context, value.values);
          }
          throw new Error("Unsupported image type " + value.type);
        }
      };
      function isSupportedImage(value) {
        return !(value.type === 20 && value.value === "none") && (value.type !== 18 || !!SUPPORTED_IMAGE_FUNCTIONS[value.name]);
      }
      var SUPPORTED_IMAGE_FUNCTIONS = {
        "linear-gradient": linearGradient,
        "-moz-linear-gradient": prefixLinearGradient,
        "-ms-linear-gradient": prefixLinearGradient,
        "-o-linear-gradient": prefixLinearGradient,
        "-webkit-linear-gradient": prefixLinearGradient,
        "radial-gradient": radialGradient,
        "-moz-radial-gradient": prefixRadialGradient,
        "-ms-radial-gradient": prefixRadialGradient,
        "-o-radial-gradient": prefixRadialGradient,
        "-webkit-radial-gradient": prefixRadialGradient,
        "-webkit-gradient": webkitGradient
      };
      var backgroundImage = {
        name: "background-image",
        initialValue: "none",
        type: 1,
        prefix: false,
        parse: function(context, tokens) {
          if (tokens.length === 0) {
            return [];
          }
          var first = tokens[0];
          if (first.type === 20 && first.value === "none") {
            return [];
          }
          return tokens.filter(function(value) {
            return nonFunctionArgSeparator(value) && isSupportedImage(value);
          }).map(function(value) {
            return image.parse(context, value);
          });
        }
      };
      var backgroundOrigin = {
        name: "background-origin",
        initialValue: "border-box",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          return tokens.map(function(token) {
            if (isIdentToken(token)) {
              switch (token.value) {
                case "padding-box":
                  return 1;
                case "content-box":
                  return 2;
              }
            }
            return 0;
          });
        }
      };
      var backgroundPosition = {
        name: "background-position",
        initialValue: "0% 0%",
        type: 1,
        prefix: false,
        parse: function(_context, tokens) {
          return parseFunctionArgs(tokens).map(function(values) {
            return values.filter(isLengthPercentage);
          }).map(parseLengthPercentageTuple);
        }
      };
      var backgroundRepeat = {
        name: "background-repeat",
        initialValue: "repeat",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          return parseFunctionArgs(tokens).map(function(values) {
            return values.filter(isIdentToken).map(function(token) {
              return token.value;
            }).join(" ");
          }).map(parseBackgroundRepeat);
        }
      };
      var parseBackgroundRepeat = function(value) {
        switch (value) {
          case "no-repeat":
            return 1;
          case "repeat-x":
          case "repeat no-repeat":
            return 2;
          case "repeat-y":
          case "no-repeat repeat":
            return 3;
          case "repeat":
          default:
            return 0;
        }
      };
      var BACKGROUND_SIZE;
      (function(BACKGROUND_SIZE2) {
        BACKGROUND_SIZE2["AUTO"] = "auto";
        BACKGROUND_SIZE2["CONTAIN"] = "contain";
        BACKGROUND_SIZE2["COVER"] = "cover";
      })(BACKGROUND_SIZE || (BACKGROUND_SIZE = {}));
      var backgroundSize = {
        name: "background-size",
        initialValue: "0",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          return parseFunctionArgs(tokens).map(function(values) {
            return values.filter(isBackgroundSizeInfoToken);
          });
        }
      };
      var isBackgroundSizeInfoToken = function(value) {
        return isIdentToken(value) || isLengthPercentage(value);
      };
      var borderColorForSide = function(side) {
        return {
          name: "border-" + side + "-color",
          initialValue: "transparent",
          prefix: false,
          type: 3,
          format: "color"
        };
      };
      var borderTopColor = borderColorForSide("top");
      var borderRightColor = borderColorForSide("right");
      var borderBottomColor = borderColorForSide("bottom");
      var borderLeftColor = borderColorForSide("left");
      var borderRadiusForSide = function(side) {
        return {
          name: "border-radius-" + side,
          initialValue: "0 0",
          prefix: false,
          type: 1,
          parse: function(_context, tokens) {
            return parseLengthPercentageTuple(tokens.filter(isLengthPercentage));
          }
        };
      };
      var borderTopLeftRadius = borderRadiusForSide("top-left");
      var borderTopRightRadius = borderRadiusForSide("top-right");
      var borderBottomRightRadius = borderRadiusForSide("bottom-right");
      var borderBottomLeftRadius = borderRadiusForSide("bottom-left");
      var borderStyleForSide = function(side) {
        return {
          name: "border-" + side + "-style",
          initialValue: "solid",
          prefix: false,
          type: 2,
          parse: function(_context, style) {
            switch (style) {
              case "none":
                return 0;
              case "dashed":
                return 2;
              case "dotted":
                return 3;
              case "double":
                return 4;
            }
            return 1;
          }
        };
      };
      var borderTopStyle = borderStyleForSide("top");
      var borderRightStyle = borderStyleForSide("right");
      var borderBottomStyle = borderStyleForSide("bottom");
      var borderLeftStyle = borderStyleForSide("left");
      var borderWidthForSide = function(side) {
        return {
          name: "border-" + side + "-width",
          initialValue: "0",
          type: 0,
          prefix: false,
          parse: function(_context, token) {
            if (isDimensionToken(token)) {
              return token.number;
            }
            return 0;
          }
        };
      };
      var borderTopWidth = borderWidthForSide("top");
      var borderRightWidth = borderWidthForSide("right");
      var borderBottomWidth = borderWidthForSide("bottom");
      var borderLeftWidth = borderWidthForSide("left");
      var color = {
        name: "color",
        initialValue: "transparent",
        prefix: false,
        type: 3,
        format: "color"
      };
      var direction = {
        name: "direction",
        initialValue: "ltr",
        prefix: false,
        type: 2,
        parse: function(_context, direction2) {
          switch (direction2) {
            case "rtl":
              return 1;
            case "ltr":
            default:
              return 0;
          }
        }
      };
      var display = {
        name: "display",
        initialValue: "inline-block",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          return tokens.filter(isIdentToken).reduce(
            function(bit, token) {
              return bit | parseDisplayValue(token.value);
            },
            0
            /* NONE */
          );
        }
      };
      var parseDisplayValue = function(display2) {
        switch (display2) {
          case "block":
          case "-webkit-box":
            return 2;
          case "inline":
            return 4;
          case "run-in":
            return 8;
          case "flow":
            return 16;
          case "flow-root":
            return 32;
          case "table":
            return 64;
          case "flex":
          case "-webkit-flex":
            return 128;
          case "grid":
          case "-ms-grid":
            return 256;
          case "ruby":
            return 512;
          case "subgrid":
            return 1024;
          case "list-item":
            return 2048;
          case "table-row-group":
            return 4096;
          case "table-header-group":
            return 8192;
          case "table-footer-group":
            return 16384;
          case "table-row":
            return 32768;
          case "table-cell":
            return 65536;
          case "table-column-group":
            return 131072;
          case "table-column":
            return 262144;
          case "table-caption":
            return 524288;
          case "ruby-base":
            return 1048576;
          case "ruby-text":
            return 2097152;
          case "ruby-base-container":
            return 4194304;
          case "ruby-text-container":
            return 8388608;
          case "contents":
            return 16777216;
          case "inline-block":
            return 33554432;
          case "inline-list-item":
            return 67108864;
          case "inline-table":
            return 134217728;
          case "inline-flex":
            return 268435456;
          case "inline-grid":
            return 536870912;
        }
        return 0;
      };
      var float = {
        name: "float",
        initialValue: "none",
        prefix: false,
        type: 2,
        parse: function(_context, float2) {
          switch (float2) {
            case "left":
              return 1;
            case "right":
              return 2;
            case "inline-start":
              return 3;
            case "inline-end":
              return 4;
          }
          return 0;
        }
      };
      var letterSpacing = {
        name: "letter-spacing",
        initialValue: "0",
        prefix: false,
        type: 0,
        parse: function(_context, token) {
          if (token.type === 20 && token.value === "normal") {
            return 0;
          }
          if (token.type === 17) {
            return token.number;
          }
          if (token.type === 15) {
            return token.number;
          }
          return 0;
        }
      };
      var LINE_BREAK;
      (function(LINE_BREAK2) {
        LINE_BREAK2["NORMAL"] = "normal";
        LINE_BREAK2["STRICT"] = "strict";
      })(LINE_BREAK || (LINE_BREAK = {}));
      var lineBreak = {
        name: "line-break",
        initialValue: "normal",
        prefix: false,
        type: 2,
        parse: function(_context, lineBreak2) {
          switch (lineBreak2) {
            case "strict":
              return LINE_BREAK.STRICT;
            case "normal":
            default:
              return LINE_BREAK.NORMAL;
          }
        }
      };
      var lineHeight = {
        name: "line-height",
        initialValue: "normal",
        prefix: false,
        type: 4
        /* TOKEN_VALUE */
      };
      var computeLineHeight = function(token, fontSize2) {
        if (isIdentToken(token) && token.value === "normal") {
          return 1.2 * fontSize2;
        } else if (token.type === 17) {
          return fontSize2 * token.number;
        } else if (isLengthPercentage(token)) {
          return getAbsoluteValue(token, fontSize2);
        }
        return fontSize2;
      };
      var listStyleImage = {
        name: "list-style-image",
        initialValue: "none",
        type: 0,
        prefix: false,
        parse: function(context, token) {
          if (token.type === 20 && token.value === "none") {
            return null;
          }
          return image.parse(context, token);
        }
      };
      var listStylePosition = {
        name: "list-style-position",
        initialValue: "outside",
        prefix: false,
        type: 2,
        parse: function(_context, position2) {
          switch (position2) {
            case "inside":
              return 0;
            case "outside":
            default:
              return 1;
          }
        }
      };
      var listStyleType = {
        name: "list-style-type",
        initialValue: "none",
        prefix: false,
        type: 2,
        parse: function(_context, type) {
          switch (type) {
            case "disc":
              return 0;
            case "circle":
              return 1;
            case "square":
              return 2;
            case "decimal":
              return 3;
            case "cjk-decimal":
              return 4;
            case "decimal-leading-zero":
              return 5;
            case "lower-roman":
              return 6;
            case "upper-roman":
              return 7;
            case "lower-greek":
              return 8;
            case "lower-alpha":
              return 9;
            case "upper-alpha":
              return 10;
            case "arabic-indic":
              return 11;
            case "armenian":
              return 12;
            case "bengali":
              return 13;
            case "cambodian":
              return 14;
            case "cjk-earthly-branch":
              return 15;
            case "cjk-heavenly-stem":
              return 16;
            case "cjk-ideographic":
              return 17;
            case "devanagari":
              return 18;
            case "ethiopic-numeric":
              return 19;
            case "georgian":
              return 20;
            case "gujarati":
              return 21;
            case "gurmukhi":
              return 22;
            case "hebrew":
              return 22;
            case "hiragana":
              return 23;
            case "hiragana-iroha":
              return 24;
            case "japanese-formal":
              return 25;
            case "japanese-informal":
              return 26;
            case "kannada":
              return 27;
            case "katakana":
              return 28;
            case "katakana-iroha":
              return 29;
            case "khmer":
              return 30;
            case "korean-hangul-formal":
              return 31;
            case "korean-hanja-formal":
              return 32;
            case "korean-hanja-informal":
              return 33;
            case "lao":
              return 34;
            case "lower-armenian":
              return 35;
            case "malayalam":
              return 36;
            case "mongolian":
              return 37;
            case "myanmar":
              return 38;
            case "oriya":
              return 39;
            case "persian":
              return 40;
            case "simp-chinese-formal":
              return 41;
            case "simp-chinese-informal":
              return 42;
            case "tamil":
              return 43;
            case "telugu":
              return 44;
            case "thai":
              return 45;
            case "tibetan":
              return 46;
            case "trad-chinese-formal":
              return 47;
            case "trad-chinese-informal":
              return 48;
            case "upper-armenian":
              return 49;
            case "disclosure-open":
              return 50;
            case "disclosure-closed":
              return 51;
            case "none":
            default:
              return -1;
          }
        }
      };
      var marginForSide = function(side) {
        return {
          name: "margin-" + side,
          initialValue: "0",
          prefix: false,
          type: 4
          /* TOKEN_VALUE */
        };
      };
      var marginTop = marginForSide("top");
      var marginRight = marginForSide("right");
      var marginBottom = marginForSide("bottom");
      var marginLeft = marginForSide("left");
      var overflow = {
        name: "overflow",
        initialValue: "visible",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          return tokens.filter(isIdentToken).map(function(overflow2) {
            switch (overflow2.value) {
              case "hidden":
                return 1;
              case "scroll":
                return 2;
              case "clip":
                return 3;
              case "auto":
                return 4;
              case "visible":
              default:
                return 0;
            }
          });
        }
      };
      var overflowWrap = {
        name: "overflow-wrap",
        initialValue: "normal",
        prefix: false,
        type: 2,
        parse: function(_context, overflow2) {
          switch (overflow2) {
            case "break-word":
              return "break-word";
            case "normal":
            default:
              return "normal";
          }
        }
      };
      var paddingForSide = function(side) {
        return {
          name: "padding-" + side,
          initialValue: "0",
          prefix: false,
          type: 3,
          format: "length-percentage"
        };
      };
      var paddingTop = paddingForSide("top");
      var paddingRight = paddingForSide("right");
      var paddingBottom = paddingForSide("bottom");
      var paddingLeft = paddingForSide("left");
      var textAlign = {
        name: "text-align",
        initialValue: "left",
        prefix: false,
        type: 2,
        parse: function(_context, textAlign2) {
          switch (textAlign2) {
            case "right":
              return 2;
            case "center":
            case "justify":
              return 1;
            case "left":
            default:
              return 0;
          }
        }
      };
      var position = {
        name: "position",
        initialValue: "static",
        prefix: false,
        type: 2,
        parse: function(_context, position2) {
          switch (position2) {
            case "relative":
              return 1;
            case "absolute":
              return 2;
            case "fixed":
              return 3;
            case "sticky":
              return 4;
          }
          return 0;
        }
      };
      var textShadow = {
        name: "text-shadow",
        initialValue: "none",
        type: 1,
        prefix: false,
        parse: function(context, tokens) {
          if (tokens.length === 1 && isIdentWithValue(tokens[0], "none")) {
            return [];
          }
          return parseFunctionArgs(tokens).map(function(values) {
            var shadow = {
              color: COLORS.TRANSPARENT,
              offsetX: ZERO_LENGTH,
              offsetY: ZERO_LENGTH,
              blur: ZERO_LENGTH
            };
            var c2 = 0;
            for (var i2 = 0; i2 < values.length; i2++) {
              var token = values[i2];
              if (isLength(token)) {
                if (c2 === 0) {
                  shadow.offsetX = token;
                } else if (c2 === 1) {
                  shadow.offsetY = token;
                } else {
                  shadow.blur = token;
                }
                c2++;
              } else {
                shadow.color = color$1.parse(context, token);
              }
            }
            return shadow;
          });
        }
      };
      var textTransform = {
        name: "text-transform",
        initialValue: "none",
        prefix: false,
        type: 2,
        parse: function(_context, textTransform2) {
          switch (textTransform2) {
            case "uppercase":
              return 2;
            case "lowercase":
              return 1;
            case "capitalize":
              return 3;
          }
          return 0;
        }
      };
      var transform$1 = {
        name: "transform",
        initialValue: "none",
        prefix: true,
        type: 0,
        parse: function(_context, token) {
          if (token.type === 20 && token.value === "none") {
            return null;
          }
          if (token.type === 18) {
            var transformFunction = SUPPORTED_TRANSFORM_FUNCTIONS[token.name];
            if (typeof transformFunction === "undefined") {
              throw new Error('Attempting to parse an unsupported transform function "' + token.name + '"');
            }
            return transformFunction(token.values);
          }
          return null;
        }
      };
      var matrix = function(args) {
        var values = args.filter(function(arg) {
          return arg.type === 17;
        }).map(function(arg) {
          return arg.number;
        });
        return values.length === 6 ? values : null;
      };
      var matrix3d = function(args) {
        var values = args.filter(function(arg) {
          return arg.type === 17;
        }).map(function(arg) {
          return arg.number;
        });
        var a1 = values[0], b1 = values[1];
        values[2];
        values[3];
        var a2 = values[4], b2 = values[5];
        values[6];
        values[7];
        values[8];
        values[9];
        values[10];
        values[11];
        var a4 = values[12], b4 = values[13];
        values[14];
        values[15];
        return values.length === 16 ? [a1, b1, a2, b2, a4, b4] : null;
      };
      var SUPPORTED_TRANSFORM_FUNCTIONS = {
        matrix,
        matrix3d
      };
      var DEFAULT_VALUE = {
        type: 16,
        number: 50,
        flags: FLAG_INTEGER
      };
      var DEFAULT = [DEFAULT_VALUE, DEFAULT_VALUE];
      var transformOrigin = {
        name: "transform-origin",
        initialValue: "50% 50%",
        prefix: true,
        type: 1,
        parse: function(_context, tokens) {
          var origins = tokens.filter(isLengthPercentage);
          if (origins.length !== 2) {
            return DEFAULT;
          }
          return [origins[0], origins[1]];
        }
      };
      var visibility = {
        name: "visible",
        initialValue: "none",
        prefix: false,
        type: 2,
        parse: function(_context, visibility2) {
          switch (visibility2) {
            case "hidden":
              return 1;
            case "collapse":
              return 2;
            case "visible":
            default:
              return 0;
          }
        }
      };
      var WORD_BREAK;
      (function(WORD_BREAK2) {
        WORD_BREAK2["NORMAL"] = "normal";
        WORD_BREAK2["BREAK_ALL"] = "break-all";
        WORD_BREAK2["KEEP_ALL"] = "keep-all";
      })(WORD_BREAK || (WORD_BREAK = {}));
      var wordBreak = {
        name: "word-break",
        initialValue: "normal",
        prefix: false,
        type: 2,
        parse: function(_context, wordBreak2) {
          switch (wordBreak2) {
            case "break-all":
              return WORD_BREAK.BREAK_ALL;
            case "keep-all":
              return WORD_BREAK.KEEP_ALL;
            case "normal":
            default:
              return WORD_BREAK.NORMAL;
          }
        }
      };
      var zIndex = {
        name: "z-index",
        initialValue: "auto",
        prefix: false,
        type: 0,
        parse: function(_context, token) {
          if (token.type === 20) {
            return { auto: true, order: 0 };
          }
          if (isNumberToken(token)) {
            return { auto: false, order: token.number };
          }
          throw new Error("Invalid z-index number parsed");
        }
      };
      var time = {
        name: "time",
        parse: function(_context, value) {
          if (value.type === 15) {
            switch (value.unit.toLowerCase()) {
              case "s":
                return 1e3 * value.number;
              case "ms":
                return value.number;
            }
          }
          throw new Error("Unsupported time type");
        }
      };
      var opacity = {
        name: "opacity",
        initialValue: "1",
        type: 0,
        prefix: false,
        parse: function(_context, token) {
          if (isNumberToken(token)) {
            return token.number;
          }
          return 1;
        }
      };
      var textDecorationColor = {
        name: "text-decoration-color",
        initialValue: "transparent",
        prefix: false,
        type: 3,
        format: "color"
      };
      var textDecorationLine = {
        name: "text-decoration-line",
        initialValue: "none",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          return tokens.filter(isIdentToken).map(function(token) {
            switch (token.value) {
              case "underline":
                return 1;
              case "overline":
                return 2;
              case "line-through":
                return 3;
              case "none":
                return 4;
            }
            return 0;
          }).filter(function(line) {
            return line !== 0;
          });
        }
      };
      var fontFamily = {
        name: "font-family",
        initialValue: "",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          var accumulator = [];
          var results = [];
          tokens.forEach(function(token) {
            switch (token.type) {
              case 20:
              case 0:
                accumulator.push(token.value);
                break;
              case 17:
                accumulator.push(token.number.toString());
                break;
              case 4:
                results.push(accumulator.join(" "));
                accumulator.length = 0;
                break;
            }
          });
          if (accumulator.length) {
            results.push(accumulator.join(" "));
          }
          return results.map(function(result) {
            return result.indexOf(" ") === -1 ? result : "'" + result + "'";
          });
        }
      };
      var fontSize = {
        name: "font-size",
        initialValue: "0",
        prefix: false,
        type: 3,
        format: "length"
      };
      var fontWeight = {
        name: "font-weight",
        initialValue: "normal",
        type: 0,
        prefix: false,
        parse: function(_context, token) {
          if (isNumberToken(token)) {
            return token.number;
          }
          if (isIdentToken(token)) {
            switch (token.value) {
              case "bold":
                return 700;
              case "normal":
              default:
                return 400;
            }
          }
          return 400;
        }
      };
      var fontVariant = {
        name: "font-variant",
        initialValue: "none",
        type: 1,
        prefix: false,
        parse: function(_context, tokens) {
          return tokens.filter(isIdentToken).map(function(token) {
            return token.value;
          });
        }
      };
      var fontStyle = {
        name: "font-style",
        initialValue: "normal",
        prefix: false,
        type: 2,
        parse: function(_context, overflow2) {
          switch (overflow2) {
            case "oblique":
              return "oblique";
            case "italic":
              return "italic";
            case "normal":
            default:
              return "normal";
          }
        }
      };
      var contains = function(bit, value) {
        return (bit & value) !== 0;
      };
      var content = {
        name: "content",
        initialValue: "none",
        type: 1,
        prefix: false,
        parse: function(_context, tokens) {
          if (tokens.length === 0) {
            return [];
          }
          var first = tokens[0];
          if (first.type === 20 && first.value === "none") {
            return [];
          }
          return tokens;
        }
      };
      var counterIncrement = {
        name: "counter-increment",
        initialValue: "none",
        prefix: true,
        type: 1,
        parse: function(_context, tokens) {
          if (tokens.length === 0) {
            return null;
          }
          var first = tokens[0];
          if (first.type === 20 && first.value === "none") {
            return null;
          }
          var increments = [];
          var filtered = tokens.filter(nonWhiteSpace);
          for (var i2 = 0; i2 < filtered.length; i2++) {
            var counter = filtered[i2];
            var next = filtered[i2 + 1];
            if (counter.type === 20) {
              var increment = next && isNumberToken(next) ? next.number : 1;
              increments.push({ counter: counter.value, increment });
            }
          }
          return increments;
        }
      };
      var counterReset = {
        name: "counter-reset",
        initialValue: "none",
        prefix: true,
        type: 1,
        parse: function(_context, tokens) {
          if (tokens.length === 0) {
            return [];
          }
          var resets = [];
          var filtered = tokens.filter(nonWhiteSpace);
          for (var i2 = 0; i2 < filtered.length; i2++) {
            var counter = filtered[i2];
            var next = filtered[i2 + 1];
            if (isIdentToken(counter) && counter.value !== "none") {
              var reset = next && isNumberToken(next) ? next.number : 0;
              resets.push({ counter: counter.value, reset });
            }
          }
          return resets;
        }
      };
      var duration = {
        name: "duration",
        initialValue: "0s",
        prefix: false,
        type: 1,
        parse: function(context, tokens) {
          return tokens.filter(isDimensionToken).map(function(token) {
            return time.parse(context, token);
          });
        }
      };
      var quotes = {
        name: "quotes",
        initialValue: "none",
        prefix: true,
        type: 1,
        parse: function(_context, tokens) {
          if (tokens.length === 0) {
            return null;
          }
          var first = tokens[0];
          if (first.type === 20 && first.value === "none") {
            return null;
          }
          var quotes2 = [];
          var filtered = tokens.filter(isStringToken);
          if (filtered.length % 2 !== 0) {
            return null;
          }
          for (var i2 = 0; i2 < filtered.length; i2 += 2) {
            var open_1 = filtered[i2].value;
            var close_1 = filtered[i2 + 1].value;
            quotes2.push({ open: open_1, close: close_1 });
          }
          return quotes2;
        }
      };
      var getQuote = function(quotes2, depth, open) {
        if (!quotes2) {
          return "";
        }
        var quote = quotes2[Math.min(depth, quotes2.length - 1)];
        if (!quote) {
          return "";
        }
        return open ? quote.open : quote.close;
      };
      var boxShadow = {
        name: "box-shadow",
        initialValue: "none",
        type: 1,
        prefix: false,
        parse: function(context, tokens) {
          if (tokens.length === 1 && isIdentWithValue(tokens[0], "none")) {
            return [];
          }
          return parseFunctionArgs(tokens).map(function(values) {
            var shadow = {
              color: 255,
              offsetX: ZERO_LENGTH,
              offsetY: ZERO_LENGTH,
              blur: ZERO_LENGTH,
              spread: ZERO_LENGTH,
              inset: false
            };
            var c2 = 0;
            for (var i2 = 0; i2 < values.length; i2++) {
              var token = values[i2];
              if (isIdentWithValue(token, "inset")) {
                shadow.inset = true;
              } else if (isLength(token)) {
                if (c2 === 0) {
                  shadow.offsetX = token;
                } else if (c2 === 1) {
                  shadow.offsetY = token;
                } else if (c2 === 2) {
                  shadow.blur = token;
                } else {
                  shadow.spread = token;
                }
                c2++;
              } else {
                shadow.color = color$1.parse(context, token);
              }
            }
            return shadow;
          });
        }
      };
      var paintOrder = {
        name: "paint-order",
        initialValue: "normal",
        prefix: false,
        type: 1,
        parse: function(_context, tokens) {
          var DEFAULT_VALUE2 = [
            0,
            1,
            2
            /* MARKERS */
          ];
          var layers = [];
          tokens.filter(isIdentToken).forEach(function(token) {
            switch (token.value) {
              case "stroke":
                layers.push(
                  1
                  /* STROKE */
                );
                break;
              case "fill":
                layers.push(
                  0
                  /* FILL */
                );
                break;
              case "markers":
                layers.push(
                  2
                  /* MARKERS */
                );
                break;
            }
          });
          DEFAULT_VALUE2.forEach(function(value) {
            if (layers.indexOf(value) === -1) {
              layers.push(value);
            }
          });
          return layers;
        }
      };
      var webkitTextStrokeColor = {
        name: "-webkit-text-stroke-color",
        initialValue: "currentcolor",
        prefix: false,
        type: 3,
        format: "color"
      };
      var webkitTextStrokeWidth = {
        name: "-webkit-text-stroke-width",
        initialValue: "0",
        type: 0,
        prefix: false,
        parse: function(_context, token) {
          if (isDimensionToken(token)) {
            return token.number;
          }
          return 0;
        }
      };
      var CSSParsedDeclaration = (
        /** @class */
        function() {
          function CSSParsedDeclaration2(context, declaration) {
            var _a, _b;
            this.animationDuration = parse(context, duration, declaration.animationDuration);
            this.backgroundClip = parse(context, backgroundClip, declaration.backgroundClip);
            this.backgroundColor = parse(context, backgroundColor, declaration.backgroundColor);
            this.backgroundImage = parse(context, backgroundImage, declaration.backgroundImage);
            this.backgroundOrigin = parse(context, backgroundOrigin, declaration.backgroundOrigin);
            this.backgroundPosition = parse(context, backgroundPosition, declaration.backgroundPosition);
            this.backgroundRepeat = parse(context, backgroundRepeat, declaration.backgroundRepeat);
            this.backgroundSize = parse(context, backgroundSize, declaration.backgroundSize);
            this.borderTopColor = parse(context, borderTopColor, declaration.borderTopColor);
            this.borderRightColor = parse(context, borderRightColor, declaration.borderRightColor);
            this.borderBottomColor = parse(context, borderBottomColor, declaration.borderBottomColor);
            this.borderLeftColor = parse(context, borderLeftColor, declaration.borderLeftColor);
            this.borderTopLeftRadius = parse(context, borderTopLeftRadius, declaration.borderTopLeftRadius);
            this.borderTopRightRadius = parse(context, borderTopRightRadius, declaration.borderTopRightRadius);
            this.borderBottomRightRadius = parse(context, borderBottomRightRadius, declaration.borderBottomRightRadius);
            this.borderBottomLeftRadius = parse(context, borderBottomLeftRadius, declaration.borderBottomLeftRadius);
            this.borderTopStyle = parse(context, borderTopStyle, declaration.borderTopStyle);
            this.borderRightStyle = parse(context, borderRightStyle, declaration.borderRightStyle);
            this.borderBottomStyle = parse(context, borderBottomStyle, declaration.borderBottomStyle);
            this.borderLeftStyle = parse(context, borderLeftStyle, declaration.borderLeftStyle);
            this.borderTopWidth = parse(context, borderTopWidth, declaration.borderTopWidth);
            this.borderRightWidth = parse(context, borderRightWidth, declaration.borderRightWidth);
            this.borderBottomWidth = parse(context, borderBottomWidth, declaration.borderBottomWidth);
            this.borderLeftWidth = parse(context, borderLeftWidth, declaration.borderLeftWidth);
            this.boxShadow = parse(context, boxShadow, declaration.boxShadow);
            this.color = parse(context, color, declaration.color);
            this.direction = parse(context, direction, declaration.direction);
            this.display = parse(context, display, declaration.display);
            this.float = parse(context, float, declaration.cssFloat);
            this.fontFamily = parse(context, fontFamily, declaration.fontFamily);
            this.fontSize = parse(context, fontSize, declaration.fontSize);
            this.fontStyle = parse(context, fontStyle, declaration.fontStyle);
            this.fontVariant = parse(context, fontVariant, declaration.fontVariant);
            this.fontWeight = parse(context, fontWeight, declaration.fontWeight);
            this.letterSpacing = parse(context, letterSpacing, declaration.letterSpacing);
            this.lineBreak = parse(context, lineBreak, declaration.lineBreak);
            this.lineHeight = parse(context, lineHeight, declaration.lineHeight);
            this.listStyleImage = parse(context, listStyleImage, declaration.listStyleImage);
            this.listStylePosition = parse(context, listStylePosition, declaration.listStylePosition);
            this.listStyleType = parse(context, listStyleType, declaration.listStyleType);
            this.marginTop = parse(context, marginTop, declaration.marginTop);
            this.marginRight = parse(context, marginRight, declaration.marginRight);
            this.marginBottom = parse(context, marginBottom, declaration.marginBottom);
            this.marginLeft = parse(context, marginLeft, declaration.marginLeft);
            this.opacity = parse(context, opacity, declaration.opacity);
            var overflowTuple = parse(context, overflow, declaration.overflow);
            this.overflowX = overflowTuple[0];
            this.overflowY = overflowTuple[overflowTuple.length > 1 ? 1 : 0];
            this.overflowWrap = parse(context, overflowWrap, declaration.overflowWrap);
            this.paddingTop = parse(context, paddingTop, declaration.paddingTop);
            this.paddingRight = parse(context, paddingRight, declaration.paddingRight);
            this.paddingBottom = parse(context, paddingBottom, declaration.paddingBottom);
            this.paddingLeft = parse(context, paddingLeft, declaration.paddingLeft);
            this.paintOrder = parse(context, paintOrder, declaration.paintOrder);
            this.position = parse(context, position, declaration.position);
            this.textAlign = parse(context, textAlign, declaration.textAlign);
            this.textDecorationColor = parse(context, textDecorationColor, (_a = declaration.textDecorationColor) !== null && _a !== void 0 ? _a : declaration.color);
            this.textDecorationLine = parse(context, textDecorationLine, (_b = declaration.textDecorationLine) !== null && _b !== void 0 ? _b : declaration.textDecoration);
            this.textShadow = parse(context, textShadow, declaration.textShadow);
            this.textTransform = parse(context, textTransform, declaration.textTransform);
            this.transform = parse(context, transform$1, declaration.transform);
            this.transformOrigin = parse(context, transformOrigin, declaration.transformOrigin);
            this.visibility = parse(context, visibility, declaration.visibility);
            this.webkitTextStrokeColor = parse(context, webkitTextStrokeColor, declaration.webkitTextStrokeColor);
            this.webkitTextStrokeWidth = parse(context, webkitTextStrokeWidth, declaration.webkitTextStrokeWidth);
            this.wordBreak = parse(context, wordBreak, declaration.wordBreak);
            this.zIndex = parse(context, zIndex, declaration.zIndex);
          }
          CSSParsedDeclaration2.prototype.isVisible = function() {
            return this.display > 0 && this.opacity > 0 && this.visibility === 0;
          };
          CSSParsedDeclaration2.prototype.isTransparent = function() {
            return isTransparent(this.backgroundColor);
          };
          CSSParsedDeclaration2.prototype.isTransformed = function() {
            return this.transform !== null;
          };
          CSSParsedDeclaration2.prototype.isPositioned = function() {
            return this.position !== 0;
          };
          CSSParsedDeclaration2.prototype.isPositionedWithZIndex = function() {
            return this.isPositioned() && !this.zIndex.auto;
          };
          CSSParsedDeclaration2.prototype.isFloating = function() {
            return this.float !== 0;
          };
          CSSParsedDeclaration2.prototype.isInlineLevel = function() {
            return contains(
              this.display,
              4
              /* INLINE */
            ) || contains(
              this.display,
              33554432
              /* INLINE_BLOCK */
            ) || contains(
              this.display,
              268435456
              /* INLINE_FLEX */
            ) || contains(
              this.display,
              536870912
              /* INLINE_GRID */
            ) || contains(
              this.display,
              67108864
              /* INLINE_LIST_ITEM */
            ) || contains(
              this.display,
              134217728
              /* INLINE_TABLE */
            );
          };
          return CSSParsedDeclaration2;
        }()
      );
      var CSSParsedPseudoDeclaration = (
        /** @class */
        /* @__PURE__ */ function() {
          function CSSParsedPseudoDeclaration2(context, declaration) {
            this.content = parse(context, content, declaration.content);
            this.quotes = parse(context, quotes, declaration.quotes);
          }
          return CSSParsedPseudoDeclaration2;
        }()
      );
      var CSSParsedCounterDeclaration = (
        /** @class */
        /* @__PURE__ */ function() {
          function CSSParsedCounterDeclaration2(context, declaration) {
            this.counterIncrement = parse(context, counterIncrement, declaration.counterIncrement);
            this.counterReset = parse(context, counterReset, declaration.counterReset);
          }
          return CSSParsedCounterDeclaration2;
        }()
      );
      var parse = function(context, descriptor, style) {
        var tokenizer = new Tokenizer();
        var value = style !== null && typeof style !== "undefined" ? style.toString() : descriptor.initialValue;
        tokenizer.write(value);
        var parser = new Parser(tokenizer.read());
        switch (descriptor.type) {
          case 2:
            var token = parser.parseComponentValue();
            return descriptor.parse(context, isIdentToken(token) ? token.value : descriptor.initialValue);
          case 0:
            return descriptor.parse(context, parser.parseComponentValue());
          case 1:
            return descriptor.parse(context, parser.parseComponentValues());
          case 4:
            return parser.parseComponentValue();
          case 3:
            switch (descriptor.format) {
              case "angle":
                return angle.parse(context, parser.parseComponentValue());
              case "color":
                return color$1.parse(context, parser.parseComponentValue());
              case "image":
                return image.parse(context, parser.parseComponentValue());
              case "length":
                var length_1 = parser.parseComponentValue();
                return isLength(length_1) ? length_1 : ZERO_LENGTH;
              case "length-percentage":
                var value_1 = parser.parseComponentValue();
                return isLengthPercentage(value_1) ? value_1 : ZERO_LENGTH;
              case "time":
                return time.parse(context, parser.parseComponentValue());
            }
            break;
        }
      };
      var elementDebuggerAttribute = "data-html2canvas-debug";
      var getElementDebugType = function(element) {
        var attribute = element.getAttribute(elementDebuggerAttribute);
        switch (attribute) {
          case "all":
            return 1;
          case "clone":
            return 2;
          case "parse":
            return 3;
          case "render":
            return 4;
          default:
            return 0;
        }
      };
      var isDebugging = function(element, type) {
        var elementType = getElementDebugType(element);
        return elementType === 1 || type === elementType;
      };
      var ElementContainer = (
        /** @class */
        /* @__PURE__ */ function() {
          function ElementContainer2(context, element) {
            this.context = context;
            this.textNodes = [];
            this.elements = [];
            this.flags = 0;
            if (isDebugging(
              element,
              3
              /* PARSE */
            )) {
              debugger;
            }
            this.styles = new CSSParsedDeclaration(context, window.getComputedStyle(element, null));
            if (isHTMLElementNode(element)) {
              if (this.styles.animationDuration.some(function(duration2) {
                return duration2 > 0;
              })) {
                element.style.animationDuration = "0s";
              }
              if (this.styles.transform !== null) {
                element.style.transform = "none";
              }
            }
            this.bounds = parseBounds(this.context, element);
            if (isDebugging(
              element,
              4
              /* RENDER */
            )) {
              this.flags |= 16;
            }
          }
          return ElementContainer2;
        }()
      );
      var base64 = "AAAAAAAAAAAAEA4AGBkAAFAaAAACAAAAAAAIABAAGAAwADgACAAQAAgAEAAIABAACAAQAAgAEAAIABAACAAQAAgAEAAIABAAQABIAEQATAAIABAACAAQAAgAEAAIABAAVABcAAgAEAAIABAACAAQAGAAaABwAHgAgACIAI4AlgAIABAAmwCjAKgAsAC2AL4AvQDFAMoA0gBPAVYBWgEIAAgACACMANoAYgFkAWwBdAF8AX0BhQGNAZUBlgGeAaMBlQGWAasBswF8AbsBwwF0AcsBYwHTAQgA2wG/AOMBdAF8AekB8QF0AfkB+wHiAHQBfAEIAAMC5gQIAAsCEgIIAAgAFgIeAggAIgIpAggAMQI5AkACygEIAAgASAJQAlgCYAIIAAgACAAKBQoFCgUTBRMFGQUrBSsFCAAIAAgACAAIAAgACAAIAAgACABdAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABoAmgCrwGvAQgAbgJ2AggAHgEIAAgACADnAXsCCAAIAAgAgwIIAAgACAAIAAgACACKAggAkQKZAggAPADJAAgAoQKkAqwCsgK6AsICCADJAggA0AIIAAgACAAIANYC3gIIAAgACAAIAAgACABAAOYCCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAkASoB+QIEAAgACAA8AEMCCABCBQgACABJBVAFCAAIAAgACAAIAAgACAAIAAgACABTBVoFCAAIAFoFCABfBWUFCAAIAAgACAAIAAgAbQUIAAgACAAIAAgACABzBXsFfQWFBYoFigWKBZEFigWKBYoFmAWfBaYFrgWxBbkFCAAIAAgACAAIAAgACAAIAAgACAAIAMEFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAMgFCADQBQgACAAIAAgACAAIAAgACAAIAAgACAAIAO4CCAAIAAgAiQAIAAgACABAAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAD0AggACAD8AggACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIANYFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAMDvwAIAAgAJAIIAAgACAAIAAgACAAIAAgACwMTAwgACAB9BOsEGwMjAwgAKwMyAwsFYgE3A/MEPwMIAEUDTQNRAwgAWQOsAGEDCAAIAAgACAAIAAgACABpAzQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFIQUoBSwFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABtAwgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABMAEwACAAIAAgACAAIABgACAAIAAgACAC/AAgACAAyAQgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACAAIAAwAAgACAAIAAgACAAIAAgACAAIAAAARABIAAgACAAIABQASAAIAAgAIABwAEAAjgCIABsAqAC2AL0AigDQAtwC+IJIQqVAZUBWQqVAZUBlQGVAZUBlQGrC5UBlQGVAZUBlQGVAZUBlQGVAXsKlQGVAbAK6wsrDGUMpQzlDJUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAfAKAAuZA64AtwCJALoC6ADwAAgAuACgA/oEpgO6AqsD+AAIAAgAswMIAAgACAAIAIkAuwP5AfsBwwPLAwgACAAIAAgACADRA9kDCAAIAOED6QMIAAgACAAIAAgACADuA/YDCAAIAP4DyQAIAAgABgQIAAgAXQAOBAgACAAIAAgACAAIABMECAAIAAgACAAIAAgACAD8AAQBCAAIAAgAGgQiBCoECAExBAgAEAEIAAgACAAIAAgACAAIAAgACAAIAAgACAA4BAgACABABEYECAAIAAgATAQYAQgAVAQIAAgACAAIAAgACAAIAAgACAAIAFoECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAOQEIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAB+BAcACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAEABhgSMBAgACAAIAAgAlAQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAwAEAAQABAADAAMAAwADAAQABAAEAAQABAAEAAQABHATAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAdQMIAAgACAAIAAgACAAIAMkACAAIAAgAfQMIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACFA4kDCAAIAAgACAAIAOcBCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAIcDCAAIAAgACAAIAAgACAAIAAgACAAIAJEDCAAIAAgACADFAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABgBAgAZgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAbAQCBXIECAAIAHkECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABAAJwEQACjBKoEsgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAC6BMIECAAIAAgACAAIAAgACABmBAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAxwQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAGYECAAIAAgAzgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBd0FXwUIAOIF6gXxBYoF3gT5BQAGCAaKBYoFigWKBYoFigWKBYoFigWKBYoFigXWBIoFigWKBYoFigWKBYoFigWKBYsFEAaKBYoFigWKBYoFigWKBRQGCACKBYoFigWKBQgACAAIANEECAAIABgGigUgBggAJgYIAC4GMwaKBYoF0wQ3Bj4GigWKBYoFigWKBYoFigWKBYoFigWKBYoFigUIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWLBf///////wQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQAAgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAQADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUAAAAFAAUAAAAFAAUAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAQAAAAUABQAFAAUABQAFAAAAAAAFAAUAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAFAAUAAQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAAABwAHAAcAAAAHAAcABwAFAAEAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAcABwAFAAUAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAQABAAAAAAAAAAAAAAAFAAUABQAFAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAHAAcAAAAHAAcAAAAAAAUABQAHAAUAAQAHAAEABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwABAAUABQAFAAUAAAAAAAAAAAAAAAEAAQABAAEAAQABAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABQANAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABQAHAAUABQAFAAAAAAAAAAcABQAFAAUABQAFAAQABAAEAAQABAAEAAQABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUAAAAFAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAUAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAcABwAFAAcABwAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUABwAHAAUABQAFAAUAAAAAAAcABwAAAAAABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAAAAAAAAAAABQAFAAAAAAAFAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAFAAUABQAFAAUAAAAFAAUABwAAAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABwAFAAUABQAFAAAAAAAHAAcAAAAAAAcABwAFAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAAAAAAAAAHAAcABwAAAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAUABQAFAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAHAAcABQAHAAcAAAAFAAcABwAAAAcABwAFAAUAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAFAAcABwAFAAUABQAAAAUAAAAHAAcABwAHAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAHAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUAAAAFAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAUAAAAFAAUAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABwAFAAUABQAFAAUABQAAAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABQAFAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAFAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAHAAUABQAFAAUABQAFAAUABwAHAAcABwAHAAcABwAHAAUABwAHAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABwAHAAcABwAFAAUABwAHAAcAAAAAAAAAAAAHAAcABQAHAAcABwAHAAcABwAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAUABQAFAAUABQAFAAUAAAAFAAAABQAAAAAABQAFAAUABQAFAAUABQAFAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAUABQAFAAUABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABwAFAAcABwAHAAcABwAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAUABQAFAAUABwAHAAUABQAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABQAFAAcABwAHAAUABwAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAcABQAFAAUABQAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAAAAAABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAAAAAAAAAFAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAUABQAHAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAFAAUABQAFAAcABwAFAAUABwAHAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAcABwAFAAUABwAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABQAAAAAABQAFAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAcABwAAAAAAAAAAAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAcABwAFAAcABwAAAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAFAAUABQAAAAUABQAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABwAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAHAAcABQAHAAUABQAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAAABwAHAAAAAAAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAFAAUABwAFAAcABwAFAAcABQAFAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAAAAAABwAHAAcABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAFAAcABwAFAAUABQAFAAUABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAUABQAFAAcABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABQAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAAAAAAFAAUABwAHAAcABwAFAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAHAAUABQAFAAUABQAFAAUABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAABQAAAAUABQAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAHAAcAAAAFAAUAAAAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABQAFAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAABQAFAAUABQAFAAUABQAAAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAFAAUABQAFAAUADgAOAA4ADgAOAA4ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAMAAwADAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAAAAAAAAAAAAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAAAAAAAAAAAAsADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACwAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAADgAOAA4AAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAAAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4AAAAOAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAAAAAAAAAAAA4AAAAOAAAAAAAAAAAADgAOAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAA=";
      var chars$1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var lookup$1 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
      for (var i$1 = 0; i$1 < chars$1.length; i$1++) {
        lookup$1[chars$1.charCodeAt(i$1)] = i$1;
      }
      var decode = function(base642) {
        var bufferLength = base642.length * 0.75, len = base642.length, i2, p = 0, encoded1, encoded2, encoded3, encoded4;
        if (base642[base642.length - 1] === "=") {
          bufferLength--;
          if (base642[base642.length - 2] === "=") {
            bufferLength--;
          }
        }
        var buffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined" && typeof Uint8Array.prototype.slice !== "undefined" ? new ArrayBuffer(bufferLength) : new Array(bufferLength);
        var bytes = Array.isArray(buffer) ? buffer : new Uint8Array(buffer);
        for (i2 = 0; i2 < len; i2 += 4) {
          encoded1 = lookup$1[base642.charCodeAt(i2)];
          encoded2 = lookup$1[base642.charCodeAt(i2 + 1)];
          encoded3 = lookup$1[base642.charCodeAt(i2 + 2)];
          encoded4 = lookup$1[base642.charCodeAt(i2 + 3)];
          bytes[p++] = encoded1 << 2 | encoded2 >> 4;
          bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
          bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
        }
        return buffer;
      };
      var polyUint16Array = function(buffer) {
        var length = buffer.length;
        var bytes = [];
        for (var i2 = 0; i2 < length; i2 += 2) {
          bytes.push(buffer[i2 + 1] << 8 | buffer[i2]);
        }
        return bytes;
      };
      var polyUint32Array = function(buffer) {
        var length = buffer.length;
        var bytes = [];
        for (var i2 = 0; i2 < length; i2 += 4) {
          bytes.push(buffer[i2 + 3] << 24 | buffer[i2 + 2] << 16 | buffer[i2 + 1] << 8 | buffer[i2]);
        }
        return bytes;
      };
      var UTRIE2_SHIFT_2 = 5;
      var UTRIE2_SHIFT_1 = 6 + 5;
      var UTRIE2_INDEX_SHIFT = 2;
      var UTRIE2_SHIFT_1_2 = UTRIE2_SHIFT_1 - UTRIE2_SHIFT_2;
      var UTRIE2_LSCP_INDEX_2_OFFSET = 65536 >> UTRIE2_SHIFT_2;
      var UTRIE2_DATA_BLOCK_LENGTH = 1 << UTRIE2_SHIFT_2;
      var UTRIE2_DATA_MASK = UTRIE2_DATA_BLOCK_LENGTH - 1;
      var UTRIE2_LSCP_INDEX_2_LENGTH = 1024 >> UTRIE2_SHIFT_2;
      var UTRIE2_INDEX_2_BMP_LENGTH = UTRIE2_LSCP_INDEX_2_OFFSET + UTRIE2_LSCP_INDEX_2_LENGTH;
      var UTRIE2_UTF8_2B_INDEX_2_OFFSET = UTRIE2_INDEX_2_BMP_LENGTH;
      var UTRIE2_UTF8_2B_INDEX_2_LENGTH = 2048 >> 6;
      var UTRIE2_INDEX_1_OFFSET = UTRIE2_UTF8_2B_INDEX_2_OFFSET + UTRIE2_UTF8_2B_INDEX_2_LENGTH;
      var UTRIE2_OMITTED_BMP_INDEX_1_LENGTH = 65536 >> UTRIE2_SHIFT_1;
      var UTRIE2_INDEX_2_BLOCK_LENGTH = 1 << UTRIE2_SHIFT_1_2;
      var UTRIE2_INDEX_2_MASK = UTRIE2_INDEX_2_BLOCK_LENGTH - 1;
      var slice16 = function(view, start, end) {
        if (view.slice) {
          return view.slice(start, end);
        }
        return new Uint16Array(Array.prototype.slice.call(view, start, end));
      };
      var slice32 = function(view, start, end) {
        if (view.slice) {
          return view.slice(start, end);
        }
        return new Uint32Array(Array.prototype.slice.call(view, start, end));
      };
      var createTrieFromBase64 = function(base642, _byteLength) {
        var buffer = decode(base642);
        var view32 = Array.isArray(buffer) ? polyUint32Array(buffer) : new Uint32Array(buffer);
        var view16 = Array.isArray(buffer) ? polyUint16Array(buffer) : new Uint16Array(buffer);
        var headerLength = 24;
        var index = slice16(view16, headerLength / 2, view32[4] / 2);
        var data = view32[5] === 2 ? slice16(view16, (headerLength + view32[4]) / 2) : slice32(view32, Math.ceil((headerLength + view32[4]) / 4));
        return new Trie(view32[0], view32[1], view32[2], view32[3], index, data);
      };
      var Trie = (
        /** @class */
        function() {
          function Trie2(initialValue, errorValue, highStart, highValueIndex, index, data) {
            this.initialValue = initialValue;
            this.errorValue = errorValue;
            this.highStart = highStart;
            this.highValueIndex = highValueIndex;
            this.index = index;
            this.data = data;
          }
          Trie2.prototype.get = function(codePoint) {
            var ix;
            if (codePoint >= 0) {
              if (codePoint < 55296 || codePoint > 56319 && codePoint <= 65535) {
                ix = this.index[codePoint >> UTRIE2_SHIFT_2];
                ix = (ix << UTRIE2_INDEX_SHIFT) + (codePoint & UTRIE2_DATA_MASK);
                return this.data[ix];
              }
              if (codePoint <= 65535) {
                ix = this.index[UTRIE2_LSCP_INDEX_2_OFFSET + (codePoint - 55296 >> UTRIE2_SHIFT_2)];
                ix = (ix << UTRIE2_INDEX_SHIFT) + (codePoint & UTRIE2_DATA_MASK);
                return this.data[ix];
              }
              if (codePoint < this.highStart) {
                ix = UTRIE2_INDEX_1_OFFSET - UTRIE2_OMITTED_BMP_INDEX_1_LENGTH + (codePoint >> UTRIE2_SHIFT_1);
                ix = this.index[ix];
                ix += codePoint >> UTRIE2_SHIFT_2 & UTRIE2_INDEX_2_MASK;
                ix = this.index[ix];
                ix = (ix << UTRIE2_INDEX_SHIFT) + (codePoint & UTRIE2_DATA_MASK);
                return this.data[ix];
              }
              if (codePoint <= 1114111) {
                return this.data[this.highValueIndex];
              }
            }
            return this.errorValue;
          };
          return Trie2;
        }()
      );
      var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
      for (var i = 0; i < chars.length; i++) {
        lookup[chars.charCodeAt(i)] = i;
      }
      var Prepend = 1;
      var CR = 2;
      var LF = 3;
      var Control = 4;
      var Extend = 5;
      var SpacingMark = 7;
      var L = 8;
      var V = 9;
      var T = 10;
      var LV = 11;
      var LVT = 12;
      var ZWJ = 13;
      var Extended_Pictographic = 14;
      var RI = 15;
      var toCodePoints = function(str) {
        var codePoints = [];
        var i2 = 0;
        var length = str.length;
        while (i2 < length) {
          var value = str.charCodeAt(i2++);
          if (value >= 55296 && value <= 56319 && i2 < length) {
            var extra = str.charCodeAt(i2++);
            if ((extra & 64512) === 56320) {
              codePoints.push(((value & 1023) << 10) + (extra & 1023) + 65536);
            } else {
              codePoints.push(value);
              i2--;
            }
          } else {
            codePoints.push(value);
          }
        }
        return codePoints;
      };
      var fromCodePoint = function() {
        var codePoints = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          codePoints[_i] = arguments[_i];
        }
        if (String.fromCodePoint) {
          return String.fromCodePoint.apply(String, codePoints);
        }
        var length = codePoints.length;
        if (!length) {
          return "";
        }
        var codeUnits = [];
        var index = -1;
        var result = "";
        while (++index < length) {
          var codePoint = codePoints[index];
          if (codePoint <= 65535) {
            codeUnits.push(codePoint);
          } else {
            codePoint -= 65536;
            codeUnits.push((codePoint >> 10) + 55296, codePoint % 1024 + 56320);
          }
          if (index + 1 === length || codeUnits.length > 16384) {
            result += String.fromCharCode.apply(String, codeUnits);
            codeUnits.length = 0;
          }
        }
        return result;
      };
      var UnicodeTrie = createTrieFromBase64(base64);
      var BREAK_NOT_ALLOWED = "\xD7";
      var BREAK_ALLOWED = "\xF7";
      var codePointToClass = function(codePoint) {
        return UnicodeTrie.get(codePoint);
      };
      var _graphemeBreakAtIndex = function(_codePoints, classTypes, index) {
        var prevIndex = index - 2;
        var prev = classTypes[prevIndex];
        var current = classTypes[index - 1];
        var next = classTypes[index];
        if (current === CR && next === LF) {
          return BREAK_NOT_ALLOWED;
        }
        if (current === CR || current === LF || current === Control) {
          return BREAK_ALLOWED;
        }
        if (next === CR || next === LF || next === Control) {
          return BREAK_ALLOWED;
        }
        if (current === L && [L, V, LV, LVT].indexOf(next) !== -1) {
          return BREAK_NOT_ALLOWED;
        }
        if ((current === LV || current === V) && (next === V || next === T)) {
          return BREAK_NOT_ALLOWED;
        }
        if ((current === LVT || current === T) && next === T) {
          return BREAK_NOT_ALLOWED;
        }
        if (next === ZWJ || next === Extend) {
          return BREAK_NOT_ALLOWED;
        }
        if (next === SpacingMark) {
          return BREAK_NOT_ALLOWED;
        }
        if (current === Prepend) {
          return BREAK_NOT_ALLOWED;
        }
        if (current === ZWJ && next === Extended_Pictographic) {
          while (prev === Extend) {
            prev = classTypes[--prevIndex];
          }
          if (prev === Extended_Pictographic) {
            return BREAK_NOT_ALLOWED;
          }
        }
        if (current === RI && next === RI) {
          var countRI = 0;
          while (prev === RI) {
            countRI++;
            prev = classTypes[--prevIndex];
          }
          if (countRI % 2 === 0) {
            return BREAK_NOT_ALLOWED;
          }
        }
        return BREAK_ALLOWED;
      };
      var GraphemeBreaker = function(str) {
        var codePoints = toCodePoints(str);
        var length = codePoints.length;
        var index = 0;
        var lastEnd = 0;
        var classTypes = codePoints.map(codePointToClass);
        return {
          next: function() {
            if (index >= length) {
              return { done: true, value: null };
            }
            var graphemeBreak = BREAK_NOT_ALLOWED;
            while (index < length && (graphemeBreak = _graphemeBreakAtIndex(codePoints, classTypes, ++index)) === BREAK_NOT_ALLOWED) {
            }
            if (graphemeBreak !== BREAK_NOT_ALLOWED || index === length) {
              var value = fromCodePoint.apply(null, codePoints.slice(lastEnd, index));
              lastEnd = index;
              return { value, done: false };
            }
            return { done: true, value: null };
          }
        };
      };
      var splitGraphemes = function(str) {
        var breaker = GraphemeBreaker(str);
        var graphemes = [];
        var bk;
        while (!(bk = breaker.next()).done) {
          if (bk.value) {
            graphemes.push(bk.value.slice());
          }
        }
        return graphemes;
      };
      var testRangeBounds = function(document2) {
        var TEST_HEIGHT = 123;
        if (document2.createRange) {
          var range = document2.createRange();
          if (range.getBoundingClientRect) {
            var testElement = document2.createElement("boundtest");
            testElement.style.height = TEST_HEIGHT + "px";
            testElement.style.display = "block";
            document2.body.appendChild(testElement);
            range.selectNode(testElement);
            var rangeBounds = range.getBoundingClientRect();
            var rangeHeight = Math.round(rangeBounds.height);
            document2.body.removeChild(testElement);
            if (rangeHeight === TEST_HEIGHT) {
              return true;
            }
          }
        }
        return false;
      };
      var testIOSLineBreak = function(document2) {
        var testElement = document2.createElement("boundtest");
        testElement.style.width = "50px";
        testElement.style.display = "block";
        testElement.style.fontSize = "12px";
        testElement.style.letterSpacing = "0px";
        testElement.style.wordSpacing = "0px";
        document2.body.appendChild(testElement);
        var range = document2.createRange();
        testElement.innerHTML = typeof "".repeat === "function" ? "&#128104;".repeat(10) : "";
        var node = testElement.firstChild;
        var textList = toCodePoints$1(node.data).map(function(i2) {
          return fromCodePoint$1(i2);
        });
        var offset = 0;
        var prev = {};
        var supports = textList.every(function(text, i2) {
          range.setStart(node, offset);
          range.setEnd(node, offset + text.length);
          var rect = range.getBoundingClientRect();
          offset += text.length;
          var boundAhead = rect.x > prev.x || rect.y > prev.y;
          prev = rect;
          if (i2 === 0) {
            return true;
          }
          return boundAhead;
        });
        document2.body.removeChild(testElement);
        return supports;
      };
      var testCORS = function() {
        return typeof new Image().crossOrigin !== "undefined";
      };
      var testResponseType = function() {
        return typeof new XMLHttpRequest().responseType === "string";
      };
      var testSVG = function(document2) {
        var img = new Image();
        var canvas = document2.createElement("canvas");
        var ctx = canvas.getContext("2d");
        if (!ctx) {
          return false;
        }
        img.src = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>";
        try {
          ctx.drawImage(img, 0, 0);
          canvas.toDataURL();
        } catch (e2) {
          return false;
        }
        return true;
      };
      var isGreenPixel = function(data) {
        return data[0] === 0 && data[1] === 255 && data[2] === 0 && data[3] === 255;
      };
      var testForeignObject = function(document2) {
        var canvas = document2.createElement("canvas");
        var size = 100;
        canvas.width = size;
        canvas.height = size;
        var ctx = canvas.getContext("2d");
        if (!ctx) {
          return Promise.reject(false);
        }
        ctx.fillStyle = "rgb(0, 255, 0)";
        ctx.fillRect(0, 0, size, size);
        var img = new Image();
        var greenImageSrc = canvas.toDataURL();
        img.src = greenImageSrc;
        var svg = createForeignObjectSVG(size, size, 0, 0, img);
        ctx.fillStyle = "red";
        ctx.fillRect(0, 0, size, size);
        return loadSerializedSVG$1(svg).then(function(img2) {
          ctx.drawImage(img2, 0, 0);
          var data = ctx.getImageData(0, 0, size, size).data;
          ctx.fillStyle = "red";
          ctx.fillRect(0, 0, size, size);
          var node = document2.createElement("div");
          node.style.backgroundImage = "url(" + greenImageSrc + ")";
          node.style.height = size + "px";
          return isGreenPixel(data) ? loadSerializedSVG$1(createForeignObjectSVG(size, size, 0, 0, node)) : Promise.reject(false);
        }).then(function(img2) {
          ctx.drawImage(img2, 0, 0);
          return isGreenPixel(ctx.getImageData(0, 0, size, size).data);
        }).catch(function() {
          return false;
        });
      };
      var createForeignObjectSVG = function(width, height, x, y, node) {
        var xmlns = "http://www.w3.org/2000/svg";
        var svg = document.createElementNS(xmlns, "svg");
        var foreignObject = document.createElementNS(xmlns, "foreignObject");
        svg.setAttributeNS(null, "width", width.toString());
        svg.setAttributeNS(null, "height", height.toString());
        foreignObject.setAttributeNS(null, "width", "100%");
        foreignObject.setAttributeNS(null, "height", "100%");
        foreignObject.setAttributeNS(null, "x", x.toString());
        foreignObject.setAttributeNS(null, "y", y.toString());
        foreignObject.setAttributeNS(null, "externalResourcesRequired", "true");
        svg.appendChild(foreignObject);
        foreignObject.appendChild(node);
        return svg;
      };
      var loadSerializedSVG$1 = function(svg) {
        return new Promise(function(resolve, reject) {
          var img = new Image();
          img.onload = function() {
            return resolve(img);
          };
          img.onerror = reject;
          img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
        });
      };
      var FEATURES = {
        get SUPPORT_RANGE_BOUNDS() {
          var value = testRangeBounds(document);
          Object.defineProperty(FEATURES, "SUPPORT_RANGE_BOUNDS", { value });
          return value;
        },
        get SUPPORT_WORD_BREAKING() {
          var value = FEATURES.SUPPORT_RANGE_BOUNDS && testIOSLineBreak(document);
          Object.defineProperty(FEATURES, "SUPPORT_WORD_BREAKING", { value });
          return value;
        },
        get SUPPORT_SVG_DRAWING() {
          var value = testSVG(document);
          Object.defineProperty(FEATURES, "SUPPORT_SVG_DRAWING", { value });
          return value;
        },
        get SUPPORT_FOREIGNOBJECT_DRAWING() {
          var value = typeof Array.from === "function" && typeof window.fetch === "function" ? testForeignObject(document) : Promise.resolve(false);
          Object.defineProperty(FEATURES, "SUPPORT_FOREIGNOBJECT_DRAWING", { value });
          return value;
        },
        get SUPPORT_CORS_IMAGES() {
          var value = testCORS();
          Object.defineProperty(FEATURES, "SUPPORT_CORS_IMAGES", { value });
          return value;
        },
        get SUPPORT_RESPONSE_TYPE() {
          var value = testResponseType();
          Object.defineProperty(FEATURES, "SUPPORT_RESPONSE_TYPE", { value });
          return value;
        },
        get SUPPORT_CORS_XHR() {
          var value = "withCredentials" in new XMLHttpRequest();
          Object.defineProperty(FEATURES, "SUPPORT_CORS_XHR", { value });
          return value;
        },
        get SUPPORT_NATIVE_TEXT_SEGMENTATION() {
          var value = !!(typeof Intl !== "undefined" && Intl.Segmenter);
          Object.defineProperty(FEATURES, "SUPPORT_NATIVE_TEXT_SEGMENTATION", { value });
          return value;
        }
      };
      var TextBounds = (
        /** @class */
        /* @__PURE__ */ function() {
          function TextBounds2(text, bounds) {
            this.text = text;
            this.bounds = bounds;
          }
          return TextBounds2;
        }()
      );
      var parseTextBounds = function(context, value, styles, node) {
        var textList = breakText(value, styles);
        var textBounds = [];
        var offset = 0;
        textList.forEach(function(text) {
          if (styles.textDecorationLine.length || text.trim().length > 0) {
            if (FEATURES.SUPPORT_RANGE_BOUNDS) {
              var clientRects = createRange(node, offset, text.length).getClientRects();
              if (clientRects.length > 1) {
                var subSegments = segmentGraphemes(text);
                var subOffset_1 = 0;
                subSegments.forEach(function(subSegment) {
                  textBounds.push(new TextBounds(subSegment, Bounds.fromDOMRectList(context, createRange(node, subOffset_1 + offset, subSegment.length).getClientRects())));
                  subOffset_1 += subSegment.length;
                });
              } else {
                textBounds.push(new TextBounds(text, Bounds.fromDOMRectList(context, clientRects)));
              }
            } else {
              var replacementNode = node.splitText(text.length);
              textBounds.push(new TextBounds(text, getWrapperBounds(context, node)));
              node = replacementNode;
            }
          } else if (!FEATURES.SUPPORT_RANGE_BOUNDS) {
            node = node.splitText(text.length);
          }
          offset += text.length;
        });
        return textBounds;
      };
      var getWrapperBounds = function(context, node) {
        var ownerDocument = node.ownerDocument;
        if (ownerDocument) {
          var wrapper = ownerDocument.createElement("html2canvaswrapper");
          wrapper.appendChild(node.cloneNode(true));
          var parentNode = node.parentNode;
          if (parentNode) {
            parentNode.replaceChild(wrapper, node);
            var bounds = parseBounds(context, wrapper);
            if (wrapper.firstChild) {
              parentNode.replaceChild(wrapper.firstChild, wrapper);
            }
            return bounds;
          }
        }
        return Bounds.EMPTY;
      };
      var createRange = function(node, offset, length) {
        var ownerDocument = node.ownerDocument;
        if (!ownerDocument) {
          throw new Error("Node has no owner document");
        }
        var range = ownerDocument.createRange();
        range.setStart(node, offset);
        range.setEnd(node, offset + length);
        return range;
      };
      var segmentGraphemes = function(value) {
        if (FEATURES.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
          var segmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
          return Array.from(segmenter.segment(value)).map(function(segment) {
            return segment.segment;
          });
        }
        return splitGraphemes(value);
      };
      var segmentWords = function(value, styles) {
        if (FEATURES.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
          var segmenter = new Intl.Segmenter(void 0, {
            granularity: "word"
          });
          return Array.from(segmenter.segment(value)).map(function(segment) {
            return segment.segment;
          });
        }
        return breakWords(value, styles);
      };
      var breakText = function(value, styles) {
        return styles.letterSpacing !== 0 ? segmentGraphemes(value) : segmentWords(value, styles);
      };
      var wordSeparators = [32, 160, 4961, 65792, 65793, 4153, 4241];
      var breakWords = function(str, styles) {
        var breaker = LineBreaker(str, {
          lineBreak: styles.lineBreak,
          wordBreak: styles.overflowWrap === "break-word" ? "break-word" : styles.wordBreak
        });
        var words = [];
        var bk;
        var _loop_1 = function() {
          if (bk.value) {
            var value = bk.value.slice();
            var codePoints = toCodePoints$1(value);
            var word_1 = "";
            codePoints.forEach(function(codePoint) {
              if (wordSeparators.indexOf(codePoint) === -1) {
                word_1 += fromCodePoint$1(codePoint);
              } else {
                if (word_1.length) {
                  words.push(word_1);
                }
                words.push(fromCodePoint$1(codePoint));
                word_1 = "";
              }
            });
            if (word_1.length) {
              words.push(word_1);
            }
          }
        };
        while (!(bk = breaker.next()).done) {
          _loop_1();
        }
        return words;
      };
      var TextContainer = (
        /** @class */
        /* @__PURE__ */ function() {
          function TextContainer2(context, node, styles) {
            this.text = transform(node.data, styles.textTransform);
            this.textBounds = parseTextBounds(context, this.text, styles, node);
          }
          return TextContainer2;
        }()
      );
      var transform = function(text, transform2) {
        switch (transform2) {
          case 1:
            return text.toLowerCase();
          case 3:
            return text.replace(CAPITALIZE, capitalize);
          case 2:
            return text.toUpperCase();
          default:
            return text;
        }
      };
      var CAPITALIZE = /(^|\s|:|-|\(|\))([a-z])/g;
      var capitalize = function(m, p1, p2) {
        if (m.length > 0) {
          return p1 + p2.toUpperCase();
        }
        return m;
      };
      var ImageElementContainer = (
        /** @class */
        function(_super) {
          __extends(ImageElementContainer2, _super);
          function ImageElementContainer2(context, img) {
            var _this = _super.call(this, context, img) || this;
            _this.src = img.currentSrc || img.src;
            _this.intrinsicWidth = img.naturalWidth;
            _this.intrinsicHeight = img.naturalHeight;
            _this.context.cache.addImage(_this.src);
            return _this;
          }
          return ImageElementContainer2;
        }(ElementContainer)
      );
      var CanvasElementContainer = (
        /** @class */
        function(_super) {
          __extends(CanvasElementContainer2, _super);
          function CanvasElementContainer2(context, canvas) {
            var _this = _super.call(this, context, canvas) || this;
            _this.canvas = canvas;
            _this.intrinsicWidth = canvas.width;
            _this.intrinsicHeight = canvas.height;
            return _this;
          }
          return CanvasElementContainer2;
        }(ElementContainer)
      );
      var SVGElementContainer = (
        /** @class */
        function(_super) {
          __extends(SVGElementContainer2, _super);
          function SVGElementContainer2(context, img) {
            var _this = _super.call(this, context, img) || this;
            var s = new XMLSerializer();
            var bounds = parseBounds(context, img);
            img.setAttribute("width", bounds.width + "px");
            img.setAttribute("height", bounds.height + "px");
            _this.svg = "data:image/svg+xml," + encodeURIComponent(s.serializeToString(img));
            _this.intrinsicWidth = img.width.baseVal.value;
            _this.intrinsicHeight = img.height.baseVal.value;
            _this.context.cache.addImage(_this.svg);
            return _this;
          }
          return SVGElementContainer2;
        }(ElementContainer)
      );
      var LIElementContainer = (
        /** @class */
        function(_super) {
          __extends(LIElementContainer2, _super);
          function LIElementContainer2(context, element) {
            var _this = _super.call(this, context, element) || this;
            _this.value = element.value;
            return _this;
          }
          return LIElementContainer2;
        }(ElementContainer)
      );
      var OLElementContainer = (
        /** @class */
        function(_super) {
          __extends(OLElementContainer2, _super);
          function OLElementContainer2(context, element) {
            var _this = _super.call(this, context, element) || this;
            _this.start = element.start;
            _this.reversed = typeof element.reversed === "boolean" && element.reversed === true;
            return _this;
          }
          return OLElementContainer2;
        }(ElementContainer)
      );
      var CHECKBOX_BORDER_RADIUS = [
        {
          type: 15,
          flags: 0,
          unit: "px",
          number: 3
        }
      ];
      var RADIO_BORDER_RADIUS = [
        {
          type: 16,
          flags: 0,
          number: 50
        }
      ];
      var reformatInputBounds = function(bounds) {
        if (bounds.width > bounds.height) {
          return new Bounds(bounds.left + (bounds.width - bounds.height) / 2, bounds.top, bounds.height, bounds.height);
        } else if (bounds.width < bounds.height) {
          return new Bounds(bounds.left, bounds.top + (bounds.height - bounds.width) / 2, bounds.width, bounds.width);
        }
        return bounds;
      };
      var getInputValue = function(node) {
        var value = node.type === PASSWORD ? new Array(node.value.length + 1).join("\u2022") : node.value;
        return value.length === 0 ? node.placeholder || "" : value;
      };
      var CHECKBOX = "checkbox";
      var RADIO = "radio";
      var PASSWORD = "password";
      var INPUT_COLOR = 707406591;
      var InputElementContainer = (
        /** @class */
        function(_super) {
          __extends(InputElementContainer2, _super);
          function InputElementContainer2(context, input) {
            var _this = _super.call(this, context, input) || this;
            _this.type = input.type.toLowerCase();
            _this.checked = input.checked;
            _this.value = getInputValue(input);
            if (_this.type === CHECKBOX || _this.type === RADIO) {
              _this.styles.backgroundColor = 3739148031;
              _this.styles.borderTopColor = _this.styles.borderRightColor = _this.styles.borderBottomColor = _this.styles.borderLeftColor = 2779096575;
              _this.styles.borderTopWidth = _this.styles.borderRightWidth = _this.styles.borderBottomWidth = _this.styles.borderLeftWidth = 1;
              _this.styles.borderTopStyle = _this.styles.borderRightStyle = _this.styles.borderBottomStyle = _this.styles.borderLeftStyle = 1;
              _this.styles.backgroundClip = [
                0
                /* BORDER_BOX */
              ];
              _this.styles.backgroundOrigin = [
                0
                /* BORDER_BOX */
              ];
              _this.bounds = reformatInputBounds(_this.bounds);
            }
            switch (_this.type) {
              case CHECKBOX:
                _this.styles.borderTopRightRadius = _this.styles.borderTopLeftRadius = _this.styles.borderBottomRightRadius = _this.styles.borderBottomLeftRadius = CHECKBOX_BORDER_RADIUS;
                break;
              case RADIO:
                _this.styles.borderTopRightRadius = _this.styles.borderTopLeftRadius = _this.styles.borderBottomRightRadius = _this.styles.borderBottomLeftRadius = RADIO_BORDER_RADIUS;
                break;
            }
            return _this;
          }
          return InputElementContainer2;
        }(ElementContainer)
      );
      var SelectElementContainer = (
        /** @class */
        function(_super) {
          __extends(SelectElementContainer2, _super);
          function SelectElementContainer2(context, element) {
            var _this = _super.call(this, context, element) || this;
            var option = element.options[element.selectedIndex || 0];
            _this.value = option ? option.text || "" : "";
            return _this;
          }
          return SelectElementContainer2;
        }(ElementContainer)
      );
      var TextareaElementContainer = (
        /** @class */
        function(_super) {
          __extends(TextareaElementContainer2, _super);
          function TextareaElementContainer2(context, element) {
            var _this = _super.call(this, context, element) || this;
            _this.value = element.value;
            return _this;
          }
          return TextareaElementContainer2;
        }(ElementContainer)
      );
      var IFrameElementContainer = (
        /** @class */
        function(_super) {
          __extends(IFrameElementContainer2, _super);
          function IFrameElementContainer2(context, iframe) {
            var _this = _super.call(this, context, iframe) || this;
            _this.src = iframe.src;
            _this.width = parseInt(iframe.width, 10) || 0;
            _this.height = parseInt(iframe.height, 10) || 0;
            _this.backgroundColor = _this.styles.backgroundColor;
            try {
              if (iframe.contentWindow && iframe.contentWindow.document && iframe.contentWindow.document.documentElement) {
                _this.tree = parseTree(context, iframe.contentWindow.document.documentElement);
                var documentBackgroundColor = iframe.contentWindow.document.documentElement ? parseColor(context, getComputedStyle(iframe.contentWindow.document.documentElement).backgroundColor) : COLORS.TRANSPARENT;
                var bodyBackgroundColor = iframe.contentWindow.document.body ? parseColor(context, getComputedStyle(iframe.contentWindow.document.body).backgroundColor) : COLORS.TRANSPARENT;
                _this.backgroundColor = isTransparent(documentBackgroundColor) ? isTransparent(bodyBackgroundColor) ? _this.styles.backgroundColor : bodyBackgroundColor : documentBackgroundColor;
              }
            } catch (e2) {
            }
            return _this;
          }
          return IFrameElementContainer2;
        }(ElementContainer)
      );
      var LIST_OWNERS = ["OL", "UL", "MENU"];
      var parseNodeTree = function(context, node, parent, root) {
        for (var childNode = node.firstChild, nextNode = void 0; childNode; childNode = nextNode) {
          nextNode = childNode.nextSibling;
          if (isTextNode(childNode) && childNode.data.trim().length > 0) {
            parent.textNodes.push(new TextContainer(context, childNode, parent.styles));
          } else if (isElementNode(childNode)) {
            if (isSlotElement(childNode) && childNode.assignedNodes) {
              childNode.assignedNodes().forEach(function(childNode2) {
                return parseNodeTree(context, childNode2, parent, root);
              });
            } else {
              var container = createContainer(context, childNode);
              if (container.styles.isVisible()) {
                if (createsRealStackingContext(childNode, container, root)) {
                  container.flags |= 4;
                } else if (createsStackingContext(container.styles)) {
                  container.flags |= 2;
                }
                if (LIST_OWNERS.indexOf(childNode.tagName) !== -1) {
                  container.flags |= 8;
                }
                parent.elements.push(container);
                childNode.slot;
                if (childNode.shadowRoot) {
                  parseNodeTree(context, childNode.shadowRoot, container, root);
                } else if (!isTextareaElement(childNode) && !isSVGElement(childNode) && !isSelectElement(childNode)) {
                  parseNodeTree(context, childNode, container, root);
                }
              }
            }
          }
        }
      };
      var createContainer = function(context, element) {
        if (isImageElement(element)) {
          return new ImageElementContainer(context, element);
        }
        if (isCanvasElement(element)) {
          return new CanvasElementContainer(context, element);
        }
        if (isSVGElement(element)) {
          return new SVGElementContainer(context, element);
        }
        if (isLIElement(element)) {
          return new LIElementContainer(context, element);
        }
        if (isOLElement(element)) {
          return new OLElementContainer(context, element);
        }
        if (isInputElement(element)) {
          return new InputElementContainer(context, element);
        }
        if (isSelectElement(element)) {
          return new SelectElementContainer(context, element);
        }
        if (isTextareaElement(element)) {
          return new TextareaElementContainer(context, element);
        }
        if (isIFrameElement(element)) {
          return new IFrameElementContainer(context, element);
        }
        return new ElementContainer(context, element);
      };
      var parseTree = function(context, element) {
        var container = createContainer(context, element);
        container.flags |= 4;
        parseNodeTree(context, element, container, container);
        return container;
      };
      var createsRealStackingContext = function(node, container, root) {
        return container.styles.isPositionedWithZIndex() || container.styles.opacity < 1 || container.styles.isTransformed() || isBodyElement(node) && root.styles.isTransparent();
      };
      var createsStackingContext = function(styles) {
        return styles.isPositioned() || styles.isFloating();
      };
      var isTextNode = function(node) {
        return node.nodeType === Node.TEXT_NODE;
      };
      var isElementNode = function(node) {
        return node.nodeType === Node.ELEMENT_NODE;
      };
      var isHTMLElementNode = function(node) {
        return isElementNode(node) && typeof node.style !== "undefined" && !isSVGElementNode(node);
      };
      var isSVGElementNode = function(element) {
        return typeof element.className === "object";
      };
      var isLIElement = function(node) {
        return node.tagName === "LI";
      };
      var isOLElement = function(node) {
        return node.tagName === "OL";
      };
      var isInputElement = function(node) {
        return node.tagName === "INPUT";
      };
      var isHTMLElement = function(node) {
        return node.tagName === "HTML";
      };
      var isSVGElement = function(node) {
        return node.tagName === "svg";
      };
      var isBodyElement = function(node) {
        return node.tagName === "BODY";
      };
      var isCanvasElement = function(node) {
        return node.tagName === "CANVAS";
      };
      var isVideoElement = function(node) {
        return node.tagName === "VIDEO";
      };
      var isImageElement = function(node) {
        return node.tagName === "IMG";
      };
      var isIFrameElement = function(node) {
        return node.tagName === "IFRAME";
      };
      var isStyleElement = function(node) {
        return node.tagName === "STYLE";
      };
      var isScriptElement = function(node) {
        return node.tagName === "SCRIPT";
      };
      var isTextareaElement = function(node) {
        return node.tagName === "TEXTAREA";
      };
      var isSelectElement = function(node) {
        return node.tagName === "SELECT";
      };
      var isSlotElement = function(node) {
        return node.tagName === "SLOT";
      };
      var isCustomElement = function(node) {
        return node.tagName.indexOf("-") > 0;
      };
      var CounterState = (
        /** @class */
        function() {
          function CounterState2() {
            this.counters = {};
          }
          CounterState2.prototype.getCounterValue = function(name) {
            var counter = this.counters[name];
            if (counter && counter.length) {
              return counter[counter.length - 1];
            }
            return 1;
          };
          CounterState2.prototype.getCounterValues = function(name) {
            var counter = this.counters[name];
            return counter ? counter : [];
          };
          CounterState2.prototype.pop = function(counters) {
            var _this = this;
            counters.forEach(function(counter) {
              return _this.counters[counter].pop();
            });
          };
          CounterState2.prototype.parse = function(style) {
            var _this = this;
            var counterIncrement2 = style.counterIncrement;
            var counterReset2 = style.counterReset;
            var canReset = true;
            if (counterIncrement2 !== null) {
              counterIncrement2.forEach(function(entry) {
                var counter = _this.counters[entry.counter];
                if (counter && entry.increment !== 0) {
                  canReset = false;
                  if (!counter.length) {
                    counter.push(1);
                  }
                  counter[Math.max(0, counter.length - 1)] += entry.increment;
                }
              });
            }
            var counterNames = [];
            if (canReset) {
              counterReset2.forEach(function(entry) {
                var counter = _this.counters[entry.counter];
                counterNames.push(entry.counter);
                if (!counter) {
                  counter = _this.counters[entry.counter] = [];
                }
                counter.push(entry.reset);
              });
            }
            return counterNames;
          };
          return CounterState2;
        }()
      );
      var ROMAN_UPPER = {
        integers: [1e3, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1],
        values: ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"]
      };
      var ARMENIAN = {
        integers: [
          9e3,
          8e3,
          7e3,
          6e3,
          5e3,
          4e3,
          3e3,
          2e3,
          1e3,
          900,
          800,
          700,
          600,
          500,
          400,
          300,
          200,
          100,
          90,
          80,
          70,
          60,
          50,
          40,
          30,
          20,
          10,
          9,
          8,
          7,
          6,
          5,
          4,
          3,
          2,
          1
        ],
        values: [
          "\u0554",
          "\u0553",
          "\u0552",
          "\u0551",
          "\u0550",
          "\u054F",
          "\u054E",
          "\u054D",
          "\u054C",
          "\u054B",
          "\u054A",
          "\u0549",
          "\u0548",
          "\u0547",
          "\u0546",
          "\u0545",
          "\u0544",
          "\u0543",
          "\u0542",
          "\u0541",
          "\u0540",
          "\u053F",
          "\u053E",
          "\u053D",
          "\u053C",
          "\u053B",
          "\u053A",
          "\u0539",
          "\u0538",
          "\u0537",
          "\u0536",
          "\u0535",
          "\u0534",
          "\u0533",
          "\u0532",
          "\u0531"
        ]
      };
      var HEBREW = {
        integers: [
          1e4,
          9e3,
          8e3,
          7e3,
          6e3,
          5e3,
          4e3,
          3e3,
          2e3,
          1e3,
          400,
          300,
          200,
          100,
          90,
          80,
          70,
          60,
          50,
          40,
          30,
          20,
          19,
          18,
          17,
          16,
          15,
          10,
          9,
          8,
          7,
          6,
          5,
          4,
          3,
          2,
          1
        ],
        values: [
          "\u05D9\u05F3",
          "\u05D8\u05F3",
          "\u05D7\u05F3",
          "\u05D6\u05F3",
          "\u05D5\u05F3",
          "\u05D4\u05F3",
          "\u05D3\u05F3",
          "\u05D2\u05F3",
          "\u05D1\u05F3",
          "\u05D0\u05F3",
          "\u05EA",
          "\u05E9",
          "\u05E8",
          "\u05E7",
          "\u05E6",
          "\u05E4",
          "\u05E2",
          "\u05E1",
          "\u05E0",
          "\u05DE",
          "\u05DC",
          "\u05DB",
          "\u05D9\u05D8",
          "\u05D9\u05D7",
          "\u05D9\u05D6",
          "\u05D8\u05D6",
          "\u05D8\u05D5",
          "\u05D9",
          "\u05D8",
          "\u05D7",
          "\u05D6",
          "\u05D5",
          "\u05D4",
          "\u05D3",
          "\u05D2",
          "\u05D1",
          "\u05D0"
        ]
      };
      var GEORGIAN = {
        integers: [
          1e4,
          9e3,
          8e3,
          7e3,
          6e3,
          5e3,
          4e3,
          3e3,
          2e3,
          1e3,
          900,
          800,
          700,
          600,
          500,
          400,
          300,
          200,
          100,
          90,
          80,
          70,
          60,
          50,
          40,
          30,
          20,
          10,
          9,
          8,
          7,
          6,
          5,
          4,
          3,
          2,
          1
        ],
        values: [
          "\u10F5",
          "\u10F0",
          "\u10EF",
          "\u10F4",
          "\u10EE",
          "\u10ED",
          "\u10EC",
          "\u10EB",
          "\u10EA",
          "\u10E9",
          "\u10E8",
          "\u10E7",
          "\u10E6",
          "\u10E5",
          "\u10E4",
          "\u10F3",
          "\u10E2",
          "\u10E1",
          "\u10E0",
          "\u10DF",
          "\u10DE",
          "\u10DD",
          "\u10F2",
          "\u10DC",
          "\u10DB",
          "\u10DA",
          "\u10D9",
          "\u10D8",
          "\u10D7",
          "\u10F1",
          "\u10D6",
          "\u10D5",
          "\u10D4",
          "\u10D3",
          "\u10D2",
          "\u10D1",
          "\u10D0"
        ]
      };
      var createAdditiveCounter = function(value, min, max, symbols, fallback, suffix) {
        if (value < min || value > max) {
          return createCounterText(value, fallback, suffix.length > 0);
        }
        return symbols.integers.reduce(function(string, integer, index) {
          while (value >= integer) {
            value -= integer;
            string += symbols.values[index];
          }
          return string;
        }, "") + suffix;
      };
      var createCounterStyleWithSymbolResolver = function(value, codePointRangeLength, isNumeric, resolver) {
        var string = "";
        do {
          if (!isNumeric) {
            value--;
          }
          string = resolver(value) + string;
          value /= codePointRangeLength;
        } while (value * codePointRangeLength >= codePointRangeLength);
        return string;
      };
      var createCounterStyleFromRange = function(value, codePointRangeStart, codePointRangeEnd, isNumeric, suffix) {
        var codePointRangeLength = codePointRangeEnd - codePointRangeStart + 1;
        return (value < 0 ? "-" : "") + (createCounterStyleWithSymbolResolver(Math.abs(value), codePointRangeLength, isNumeric, function(codePoint) {
          return fromCodePoint$1(Math.floor(codePoint % codePointRangeLength) + codePointRangeStart);
        }) + suffix);
      };
      var createCounterStyleFromSymbols = function(value, symbols, suffix) {
        if (suffix === void 0) {
          suffix = ". ";
        }
        var codePointRangeLength = symbols.length;
        return createCounterStyleWithSymbolResolver(Math.abs(value), codePointRangeLength, false, function(codePoint) {
          return symbols[Math.floor(codePoint % codePointRangeLength)];
        }) + suffix;
      };
      var CJK_ZEROS = 1 << 0;
      var CJK_TEN_COEFFICIENTS = 1 << 1;
      var CJK_TEN_HIGH_COEFFICIENTS = 1 << 2;
      var CJK_HUNDRED_COEFFICIENTS = 1 << 3;
      var createCJKCounter = function(value, numbers, multipliers, negativeSign, suffix, flags) {
        if (value < -9999 || value > 9999) {
          return createCounterText(value, 4, suffix.length > 0);
        }
        var tmp = Math.abs(value);
        var string = suffix;
        if (tmp === 0) {
          return numbers[0] + string;
        }
        for (var digit = 0; tmp > 0 && digit <= 4; digit++) {
          var coefficient = tmp % 10;
          if (coefficient === 0 && contains(flags, CJK_ZEROS) && string !== "") {
            string = numbers[coefficient] + string;
          } else if (coefficient > 1 || coefficient === 1 && digit === 0 || coefficient === 1 && digit === 1 && contains(flags, CJK_TEN_COEFFICIENTS) || coefficient === 1 && digit === 1 && contains(flags, CJK_TEN_HIGH_COEFFICIENTS) && value > 100 || coefficient === 1 && digit > 1 && contains(flags, CJK_HUNDRED_COEFFICIENTS)) {
            string = numbers[coefficient] + (digit > 0 ? multipliers[digit - 1] : "") + string;
          } else if (coefficient === 1 && digit > 0) {
            string = multipliers[digit - 1] + string;
          }
          tmp = Math.floor(tmp / 10);
        }
        return (value < 0 ? negativeSign : "") + string;
      };
      var CHINESE_INFORMAL_MULTIPLIERS = "\u5341\u767E\u5343\u842C";
      var CHINESE_FORMAL_MULTIPLIERS = "\u62FE\u4F70\u4EDF\u842C";
      var JAPANESE_NEGATIVE = "\u30DE\u30A4\u30CA\u30B9";
      var KOREAN_NEGATIVE = "\uB9C8\uC774\uB108\uC2A4";
      var createCounterText = function(value, type, appendSuffix) {
        var defaultSuffix = appendSuffix ? ". " : "";
        var cjkSuffix = appendSuffix ? "\u3001" : "";
        var koreanSuffix = appendSuffix ? ", " : "";
        var spaceSuffix = appendSuffix ? " " : "";
        switch (type) {
          case 0:
            return "\u2022" + spaceSuffix;
          case 1:
            return "\u25E6" + spaceSuffix;
          case 2:
            return "\u25FE" + spaceSuffix;
          case 5:
            var string = createCounterStyleFromRange(value, 48, 57, true, defaultSuffix);
            return string.length < 4 ? "0" + string : string;
          case 4:
            return createCounterStyleFromSymbols(value, "\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", cjkSuffix);
          case 6:
            return createAdditiveCounter(value, 1, 3999, ROMAN_UPPER, 3, defaultSuffix).toLowerCase();
          case 7:
            return createAdditiveCounter(value, 1, 3999, ROMAN_UPPER, 3, defaultSuffix);
          case 8:
            return createCounterStyleFromRange(value, 945, 969, false, defaultSuffix);
          case 9:
            return createCounterStyleFromRange(value, 97, 122, false, defaultSuffix);
          case 10:
            return createCounterStyleFromRange(value, 65, 90, false, defaultSuffix);
          case 11:
            return createCounterStyleFromRange(value, 1632, 1641, true, defaultSuffix);
          case 12:
          case 49:
            return createAdditiveCounter(value, 1, 9999, ARMENIAN, 3, defaultSuffix);
          case 35:
            return createAdditiveCounter(value, 1, 9999, ARMENIAN, 3, defaultSuffix).toLowerCase();
          case 13:
            return createCounterStyleFromRange(value, 2534, 2543, true, defaultSuffix);
          case 14:
          case 30:
            return createCounterStyleFromRange(value, 6112, 6121, true, defaultSuffix);
          case 15:
            return createCounterStyleFromSymbols(value, "\u5B50\u4E11\u5BC5\u536F\u8FB0\u5DF3\u5348\u672A\u7533\u9149\u620C\u4EA5", cjkSuffix);
          case 16:
            return createCounterStyleFromSymbols(value, "\u7532\u4E59\u4E19\u4E01\u620A\u5DF1\u5E9A\u8F9B\u58EC\u7678", cjkSuffix);
          case 17:
          case 48:
            return createCJKCounter(value, "\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", CHINESE_INFORMAL_MULTIPLIERS, "\u8CA0", cjkSuffix, CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
          case 47:
            return createCJKCounter(value, "\u96F6\u58F9\u8CB3\u53C3\u8086\u4F0D\u9678\u67D2\u634C\u7396", CHINESE_FORMAL_MULTIPLIERS, "\u8CA0", cjkSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
          case 42:
            return createCJKCounter(value, "\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", CHINESE_INFORMAL_MULTIPLIERS, "\u8D1F", cjkSuffix, CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
          case 41:
            return createCJKCounter(value, "\u96F6\u58F9\u8D30\u53C1\u8086\u4F0D\u9646\u67D2\u634C\u7396", CHINESE_FORMAL_MULTIPLIERS, "\u8D1F", cjkSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
          case 26:
            return createCJKCounter(value, "\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", "\u5341\u767E\u5343\u4E07", JAPANESE_NEGATIVE, cjkSuffix, 0);
          case 25:
            return createCJKCounter(value, "\u96F6\u58F1\u5F10\u53C2\u56DB\u4F0D\u516D\u4E03\u516B\u4E5D", "\u62FE\u767E\u5343\u4E07", JAPANESE_NEGATIVE, cjkSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS);
          case 31:
            return createCJKCounter(value, "\uC601\uC77C\uC774\uC0BC\uC0AC\uC624\uC721\uCE60\uD314\uAD6C", "\uC2ED\uBC31\uCC9C\uB9CC", KOREAN_NEGATIVE, koreanSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS);
          case 33:
            return createCJKCounter(value, "\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", "\u5341\u767E\u5343\u842C", KOREAN_NEGATIVE, koreanSuffix, 0);
          case 32:
            return createCJKCounter(value, "\u96F6\u58F9\u8CB3\u53C3\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", "\u62FE\u767E\u5343", KOREAN_NEGATIVE, koreanSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS);
          case 18:
            return createCounterStyleFromRange(value, 2406, 2415, true, defaultSuffix);
          case 20:
            return createAdditiveCounter(value, 1, 19999, GEORGIAN, 3, defaultSuffix);
          case 21:
            return createCounterStyleFromRange(value, 2790, 2799, true, defaultSuffix);
          case 22:
            return createCounterStyleFromRange(value, 2662, 2671, true, defaultSuffix);
          case 22:
            return createAdditiveCounter(value, 1, 10999, HEBREW, 3, defaultSuffix);
          case 23:
            return createCounterStyleFromSymbols(value, "\u3042\u3044\u3046\u3048\u304A\u304B\u304D\u304F\u3051\u3053\u3055\u3057\u3059\u305B\u305D\u305F\u3061\u3064\u3066\u3068\u306A\u306B\u306C\u306D\u306E\u306F\u3072\u3075\u3078\u307B\u307E\u307F\u3080\u3081\u3082\u3084\u3086\u3088\u3089\u308A\u308B\u308C\u308D\u308F\u3090\u3091\u3092\u3093");
          case 24:
            return createCounterStyleFromSymbols(value, "\u3044\u308D\u306F\u306B\u307B\u3078\u3068\u3061\u308A\u306C\u308B\u3092\u308F\u304B\u3088\u305F\u308C\u305D\u3064\u306D\u306A\u3089\u3080\u3046\u3090\u306E\u304A\u304F\u3084\u307E\u3051\u3075\u3053\u3048\u3066\u3042\u3055\u304D\u3086\u3081\u307F\u3057\u3091\u3072\u3082\u305B\u3059");
          case 27:
            return createCounterStyleFromRange(value, 3302, 3311, true, defaultSuffix);
          case 28:
            return createCounterStyleFromSymbols(value, "\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F0\u30F1\u30F2\u30F3", cjkSuffix);
          case 29:
            return createCounterStyleFromSymbols(value, "\u30A4\u30ED\u30CF\u30CB\u30DB\u30D8\u30C8\u30C1\u30EA\u30CC\u30EB\u30F2\u30EF\u30AB\u30E8\u30BF\u30EC\u30BD\u30C4\u30CD\u30CA\u30E9\u30E0\u30A6\u30F0\u30CE\u30AA\u30AF\u30E4\u30DE\u30B1\u30D5\u30B3\u30A8\u30C6\u30A2\u30B5\u30AD\u30E6\u30E1\u30DF\u30B7\u30F1\u30D2\u30E2\u30BB\u30B9", cjkSuffix);
          case 34:
            return createCounterStyleFromRange(value, 3792, 3801, true, defaultSuffix);
          case 37:
            return createCounterStyleFromRange(value, 6160, 6169, true, defaultSuffix);
          case 38:
            return createCounterStyleFromRange(value, 4160, 4169, true, defaultSuffix);
          case 39:
            return createCounterStyleFromRange(value, 2918, 2927, true, defaultSuffix);
          case 40:
            return createCounterStyleFromRange(value, 1776, 1785, true, defaultSuffix);
          case 43:
            return createCounterStyleFromRange(value, 3046, 3055, true, defaultSuffix);
          case 44:
            return createCounterStyleFromRange(value, 3174, 3183, true, defaultSuffix);
          case 45:
            return createCounterStyleFromRange(value, 3664, 3673, true, defaultSuffix);
          case 46:
            return createCounterStyleFromRange(value, 3872, 3881, true, defaultSuffix);
          case 3:
          default:
            return createCounterStyleFromRange(value, 48, 57, true, defaultSuffix);
        }
      };
      var IGNORE_ATTRIBUTE = "data-html2canvas-ignore";
      var DocumentCloner = (
        /** @class */
        function() {
          function DocumentCloner2(context, element, options) {
            this.context = context;
            this.options = options;
            this.scrolledElements = [];
            this.referenceElement = element;
            this.counters = new CounterState();
            this.quoteDepth = 0;
            if (!element.ownerDocument) {
              throw new Error("Cloned element does not have an owner document");
            }
            this.documentElement = this.cloneNode(element.ownerDocument.documentElement, false);
          }
          DocumentCloner2.prototype.toIFrame = function(ownerDocument, windowSize) {
            var _this = this;
            var iframe = createIFrameContainer(ownerDocument, windowSize);
            if (!iframe.contentWindow) {
              return Promise.reject("Unable to find iframe window");
            }
            var scrollX = ownerDocument.defaultView.pageXOffset;
            var scrollY = ownerDocument.defaultView.pageYOffset;
            var cloneWindow = iframe.contentWindow;
            var documentClone = cloneWindow.document;
            var iframeLoad = iframeLoader(iframe).then(function() {
              return __awaiter(_this, void 0, void 0, function() {
                var onclone, referenceElement;
                return __generator(this, function(_a) {
                  switch (_a.label) {
                    case 0:
                      this.scrolledElements.forEach(restoreNodeScroll);
                      if (cloneWindow) {
                        cloneWindow.scrollTo(windowSize.left, windowSize.top);
                        if (/(iPad|iPhone|iPod)/g.test(navigator.userAgent) && (cloneWindow.scrollY !== windowSize.top || cloneWindow.scrollX !== windowSize.left)) {
                          this.context.logger.warn("Unable to restore scroll position for cloned document");
                          this.context.windowBounds = this.context.windowBounds.add(cloneWindow.scrollX - windowSize.left, cloneWindow.scrollY - windowSize.top, 0, 0);
                        }
                      }
                      onclone = this.options.onclone;
                      referenceElement = this.clonedReferenceElement;
                      if (typeof referenceElement === "undefined") {
                        return [2, Promise.reject("Error finding the " + this.referenceElement.nodeName + " in the cloned document")];
                      }
                      if (!(documentClone.fonts && documentClone.fonts.ready)) return [3, 2];
                      return [4, documentClone.fonts.ready];
                    case 1:
                      _a.sent();
                      _a.label = 2;
                    case 2:
                      if (!/(AppleWebKit)/g.test(navigator.userAgent)) return [3, 4];
                      return [4, imagesReady(documentClone)];
                    case 3:
                      _a.sent();
                      _a.label = 4;
                    case 4:
                      if (typeof onclone === "function") {
                        return [2, Promise.resolve().then(function() {
                          return onclone(documentClone, referenceElement);
                        }).then(function() {
                          return iframe;
                        })];
                      }
                      return [2, iframe];
                  }
                });
              });
            });
            documentClone.open();
            documentClone.write(serializeDoctype(document.doctype) + "<html></html>");
            restoreOwnerScroll(this.referenceElement.ownerDocument, scrollX, scrollY);
            documentClone.replaceChild(documentClone.adoptNode(this.documentElement), documentClone.documentElement);
            documentClone.close();
            return iframeLoad;
          };
          DocumentCloner2.prototype.createElementClone = function(node) {
            if (isDebugging(
              node,
              2
              /* CLONE */
            )) {
              debugger;
            }
            if (isCanvasElement(node)) {
              return this.createCanvasClone(node);
            }
            if (isVideoElement(node)) {
              return this.createVideoClone(node);
            }
            if (isStyleElement(node)) {
              return this.createStyleClone(node);
            }
            var clone = node.cloneNode(false);
            if (isImageElement(clone)) {
              if (isImageElement(node) && node.currentSrc && node.currentSrc !== node.src) {
                clone.src = node.currentSrc;
                clone.srcset = "";
              }
              if (clone.loading === "lazy") {
                clone.loading = "eager";
              }
            }
            if (isCustomElement(clone)) {
              return this.createCustomElementClone(clone);
            }
            return clone;
          };
          DocumentCloner2.prototype.createCustomElementClone = function(node) {
            var clone = document.createElement("html2canvascustomelement");
            copyCSSStyles(node.style, clone);
            return clone;
          };
          DocumentCloner2.prototype.createStyleClone = function(node) {
            try {
              var sheet = node.sheet;
              if (sheet && sheet.cssRules) {
                var css = [].slice.call(sheet.cssRules, 0).reduce(function(css2, rule) {
                  if (rule && typeof rule.cssText === "string") {
                    return css2 + rule.cssText;
                  }
                  return css2;
                }, "");
                var style = node.cloneNode(false);
                style.textContent = css;
                return style;
              }
            } catch (e2) {
              this.context.logger.error("Unable to access cssRules property", e2);
              if (e2.name !== "SecurityError") {
                throw e2;
              }
            }
            return node.cloneNode(false);
          };
          DocumentCloner2.prototype.createCanvasClone = function(canvas) {
            var _a;
            if (this.options.inlineImages && canvas.ownerDocument) {
              var img = canvas.ownerDocument.createElement("img");
              try {
                img.src = canvas.toDataURL();
                return img;
              } catch (e2) {
                this.context.logger.info("Unable to inline canvas contents, canvas is tainted", canvas);
              }
            }
            var clonedCanvas = canvas.cloneNode(false);
            try {
              clonedCanvas.width = canvas.width;
              clonedCanvas.height = canvas.height;
              var ctx = canvas.getContext("2d");
              var clonedCtx = clonedCanvas.getContext("2d");
              if (clonedCtx) {
                if (!this.options.allowTaint && ctx) {
                  clonedCtx.putImageData(ctx.getImageData(0, 0, canvas.width, canvas.height), 0, 0);
                } else {
                  var gl = (_a = canvas.getContext("webgl2")) !== null && _a !== void 0 ? _a : canvas.getContext("webgl");
                  if (gl) {
                    var attribs = gl.getContextAttributes();
                    if ((attribs === null || attribs === void 0 ? void 0 : attribs.preserveDrawingBuffer) === false) {
                      this.context.logger.warn("Unable to clone WebGL context as it has preserveDrawingBuffer=false", canvas);
                    }
                  }
                  clonedCtx.drawImage(canvas, 0, 0);
                }
              }
              return clonedCanvas;
            } catch (e2) {
              this.context.logger.info("Unable to clone canvas as it is tainted", canvas);
            }
            return clonedCanvas;
          };
          DocumentCloner2.prototype.createVideoClone = function(video) {
            var canvas = video.ownerDocument.createElement("canvas");
            canvas.width = video.offsetWidth;
            canvas.height = video.offsetHeight;
            var ctx = canvas.getContext("2d");
            try {
              if (ctx) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                if (!this.options.allowTaint) {
                  ctx.getImageData(0, 0, canvas.width, canvas.height);
                }
              }
              return canvas;
            } catch (e2) {
              this.context.logger.info("Unable to clone video as it is tainted", video);
            }
            var blankCanvas = video.ownerDocument.createElement("canvas");
            blankCanvas.width = video.offsetWidth;
            blankCanvas.height = video.offsetHeight;
            return blankCanvas;
          };
          DocumentCloner2.prototype.appendChildNode = function(clone, child, copyStyles) {
            if (!isElementNode(child) || !isScriptElement(child) && !child.hasAttribute(IGNORE_ATTRIBUTE) && (typeof this.options.ignoreElements !== "function" || !this.options.ignoreElements(child))) {
              if (!this.options.copyStyles || !isElementNode(child) || !isStyleElement(child)) {
                clone.appendChild(this.cloneNode(child, copyStyles));
              }
            }
          };
          DocumentCloner2.prototype.cloneChildNodes = function(node, clone, copyStyles) {
            var _this = this;
            for (var child = node.shadowRoot ? node.shadowRoot.firstChild : node.firstChild; child; child = child.nextSibling) {
              if (isElementNode(child) && isSlotElement(child) && typeof child.assignedNodes === "function") {
                var assignedNodes = child.assignedNodes();
                if (assignedNodes.length) {
                  assignedNodes.forEach(function(assignedNode) {
                    return _this.appendChildNode(clone, assignedNode, copyStyles);
                  });
                }
              } else {
                this.appendChildNode(clone, child, copyStyles);
              }
            }
          };
          DocumentCloner2.prototype.cloneNode = function(node, copyStyles) {
            if (isTextNode(node)) {
              return document.createTextNode(node.data);
            }
            if (!node.ownerDocument) {
              return node.cloneNode(false);
            }
            var window2 = node.ownerDocument.defaultView;
            if (window2 && isElementNode(node) && (isHTMLElementNode(node) || isSVGElementNode(node))) {
              var clone = this.createElementClone(node);
              clone.style.transitionProperty = "none";
              var style = window2.getComputedStyle(node);
              var styleBefore = window2.getComputedStyle(node, ":before");
              var styleAfter = window2.getComputedStyle(node, ":after");
              if (this.referenceElement === node && isHTMLElementNode(clone)) {
                this.clonedReferenceElement = clone;
              }
              if (isBodyElement(clone)) {
                createPseudoHideStyles(clone);
              }
              var counters = this.counters.parse(new CSSParsedCounterDeclaration(this.context, style));
              var before = this.resolvePseudoContent(node, clone, styleBefore, PseudoElementType.BEFORE);
              if (isCustomElement(node)) {
                copyStyles = true;
              }
              if (!isVideoElement(node)) {
                this.cloneChildNodes(node, clone, copyStyles);
              }
              if (before) {
                clone.insertBefore(before, clone.firstChild);
              }
              var after = this.resolvePseudoContent(node, clone, styleAfter, PseudoElementType.AFTER);
              if (after) {
                clone.appendChild(after);
              }
              this.counters.pop(counters);
              if (style && (this.options.copyStyles || isSVGElementNode(node)) && !isIFrameElement(node) || copyStyles) {
                copyCSSStyles(style, clone);
              }
              if (node.scrollTop !== 0 || node.scrollLeft !== 0) {
                this.scrolledElements.push([clone, node.scrollLeft, node.scrollTop]);
              }
              if ((isTextareaElement(node) || isSelectElement(node)) && (isTextareaElement(clone) || isSelectElement(clone))) {
                clone.value = node.value;
              }
              return clone;
            }
            return node.cloneNode(false);
          };
          DocumentCloner2.prototype.resolvePseudoContent = function(node, clone, style, pseudoElt) {
            var _this = this;
            if (!style) {
              return;
            }
            var value = style.content;
            var document2 = clone.ownerDocument;
            if (!document2 || !value || value === "none" || value === "-moz-alt-content" || style.display === "none") {
              return;
            }
            this.counters.parse(new CSSParsedCounterDeclaration(this.context, style));
            var declaration = new CSSParsedPseudoDeclaration(this.context, style);
            var anonymousReplacedElement = document2.createElement("html2canvaspseudoelement");
            copyCSSStyles(style, anonymousReplacedElement);
            declaration.content.forEach(function(token) {
              if (token.type === 0) {
                anonymousReplacedElement.appendChild(document2.createTextNode(token.value));
              } else if (token.type === 22) {
                var img = document2.createElement("img");
                img.src = token.value;
                img.style.opacity = "1";
                anonymousReplacedElement.appendChild(img);
              } else if (token.type === 18) {
                if (token.name === "attr") {
                  var attr = token.values.filter(isIdentToken);
                  if (attr.length) {
                    anonymousReplacedElement.appendChild(document2.createTextNode(node.getAttribute(attr[0].value) || ""));
                  }
                } else if (token.name === "counter") {
                  var _a = token.values.filter(nonFunctionArgSeparator), counter = _a[0], counterStyle = _a[1];
                  if (counter && isIdentToken(counter)) {
                    var counterState = _this.counters.getCounterValue(counter.value);
                    var counterType = counterStyle && isIdentToken(counterStyle) ? listStyleType.parse(_this.context, counterStyle.value) : 3;
                    anonymousReplacedElement.appendChild(document2.createTextNode(createCounterText(counterState, counterType, false)));
                  }
                } else if (token.name === "counters") {
                  var _b = token.values.filter(nonFunctionArgSeparator), counter = _b[0], delim = _b[1], counterStyle = _b[2];
                  if (counter && isIdentToken(counter)) {
                    var counterStates = _this.counters.getCounterValues(counter.value);
                    var counterType_1 = counterStyle && isIdentToken(counterStyle) ? listStyleType.parse(_this.context, counterStyle.value) : 3;
                    var separator = delim && delim.type === 0 ? delim.value : "";
                    var text = counterStates.map(function(value2) {
                      return createCounterText(value2, counterType_1, false);
                    }).join(separator);
                    anonymousReplacedElement.appendChild(document2.createTextNode(text));
                  }
                } else ;
              } else if (token.type === 20) {
                switch (token.value) {
                  case "open-quote":
                    anonymousReplacedElement.appendChild(document2.createTextNode(getQuote(declaration.quotes, _this.quoteDepth++, true)));
                    break;
                  case "close-quote":
                    anonymousReplacedElement.appendChild(document2.createTextNode(getQuote(declaration.quotes, --_this.quoteDepth, false)));
                    break;
                  default:
                    anonymousReplacedElement.appendChild(document2.createTextNode(token.value));
                }
              }
            });
            anonymousReplacedElement.className = PSEUDO_HIDE_ELEMENT_CLASS_BEFORE + " " + PSEUDO_HIDE_ELEMENT_CLASS_AFTER;
            var newClassName = pseudoElt === PseudoElementType.BEFORE ? " " + PSEUDO_HIDE_ELEMENT_CLASS_BEFORE : " " + PSEUDO_HIDE_ELEMENT_CLASS_AFTER;
            if (isSVGElementNode(clone)) {
              clone.className.baseValue += newClassName;
            } else {
              clone.className += newClassName;
            }
            return anonymousReplacedElement;
          };
          DocumentCloner2.destroy = function(container) {
            if (container.parentNode) {
              container.parentNode.removeChild(container);
              return true;
            }
            return false;
          };
          return DocumentCloner2;
        }()
      );
      var PseudoElementType;
      (function(PseudoElementType2) {
        PseudoElementType2[PseudoElementType2["BEFORE"] = 0] = "BEFORE";
        PseudoElementType2[PseudoElementType2["AFTER"] = 1] = "AFTER";
      })(PseudoElementType || (PseudoElementType = {}));
      var createIFrameContainer = function(ownerDocument, bounds) {
        var cloneIframeContainer = ownerDocument.createElement("iframe");
        cloneIframeContainer.className = "html2canvas-container";
        cloneIframeContainer.style.visibility = "hidden";
        cloneIframeContainer.style.position = "fixed";
        cloneIframeContainer.style.left = "-10000px";
        cloneIframeContainer.style.top = "0px";
        cloneIframeContainer.style.border = "0";
        cloneIframeContainer.width = bounds.width.toString();
        cloneIframeContainer.height = bounds.height.toString();
        cloneIframeContainer.scrolling = "no";
        cloneIframeContainer.setAttribute(IGNORE_ATTRIBUTE, "true");
        ownerDocument.body.appendChild(cloneIframeContainer);
        return cloneIframeContainer;
      };
      var imageReady = function(img) {
        return new Promise(function(resolve) {
          if (img.complete) {
            resolve();
            return;
          }
          if (!img.src) {
            resolve();
            return;
          }
          img.onload = resolve;
          img.onerror = resolve;
        });
      };
      var imagesReady = function(document2) {
        return Promise.all([].slice.call(document2.images, 0).map(imageReady));
      };
      var iframeLoader = function(iframe) {
        return new Promise(function(resolve, reject) {
          var cloneWindow = iframe.contentWindow;
          if (!cloneWindow) {
            return reject("No window assigned for iframe");
          }
          var documentClone = cloneWindow.document;
          cloneWindow.onload = iframe.onload = function() {
            cloneWindow.onload = iframe.onload = null;
            var interval = setInterval(function() {
              if (documentClone.body.childNodes.length > 0 && documentClone.readyState === "complete") {
                clearInterval(interval);
                resolve(iframe);
              }
            }, 50);
          };
        });
      };
      var ignoredStyleProperties = [
        "all",
        "d",
        "content"
        // Safari shows pseudoelements if content is set
      ];
      var copyCSSStyles = function(style, target) {
        for (var i2 = style.length - 1; i2 >= 0; i2--) {
          var property = style.item(i2);
          if (ignoredStyleProperties.indexOf(property) === -1) {
            target.style.setProperty(property, style.getPropertyValue(property));
          }
        }
        return target;
      };
      var serializeDoctype = function(doctype) {
        var str = "";
        if (doctype) {
          str += "<!DOCTYPE ";
          if (doctype.name) {
            str += doctype.name;
          }
          if (doctype.internalSubset) {
            str += doctype.internalSubset;
          }
          if (doctype.publicId) {
            str += '"' + doctype.publicId + '"';
          }
          if (doctype.systemId) {
            str += '"' + doctype.systemId + '"';
          }
          str += ">";
        }
        return str;
      };
      var restoreOwnerScroll = function(ownerDocument, x, y) {
        if (ownerDocument && ownerDocument.defaultView && (x !== ownerDocument.defaultView.pageXOffset || y !== ownerDocument.defaultView.pageYOffset)) {
          ownerDocument.defaultView.scrollTo(x, y);
        }
      };
      var restoreNodeScroll = function(_a) {
        var element = _a[0], x = _a[1], y = _a[2];
        element.scrollLeft = x;
        element.scrollTop = y;
      };
      var PSEUDO_BEFORE = ":before";
      var PSEUDO_AFTER = ":after";
      var PSEUDO_HIDE_ELEMENT_CLASS_BEFORE = "___html2canvas___pseudoelement_before";
      var PSEUDO_HIDE_ELEMENT_CLASS_AFTER = "___html2canvas___pseudoelement_after";
      var PSEUDO_HIDE_ELEMENT_STYLE = '{\n    content: "" !important;\n    display: none !important;\n}';
      var createPseudoHideStyles = function(body) {
        createStyles(body, "." + PSEUDO_HIDE_ELEMENT_CLASS_BEFORE + PSEUDO_BEFORE + PSEUDO_HIDE_ELEMENT_STYLE + "\n         ." + PSEUDO_HIDE_ELEMENT_CLASS_AFTER + PSEUDO_AFTER + PSEUDO_HIDE_ELEMENT_STYLE);
      };
      var createStyles = function(body, styles) {
        var document2 = body.ownerDocument;
        if (document2) {
          var style = document2.createElement("style");
          style.textContent = styles;
          body.appendChild(style);
        }
      };
      var CacheStorage = (
        /** @class */
        function() {
          function CacheStorage2() {
          }
          CacheStorage2.getOrigin = function(url) {
            var link = CacheStorage2._link;
            if (!link) {
              return "about:blank";
            }
            link.href = url;
            link.href = link.href;
            return link.protocol + link.hostname + link.port;
          };
          CacheStorage2.isSameOrigin = function(src) {
            return CacheStorage2.getOrigin(src) === CacheStorage2._origin;
          };
          CacheStorage2.setContext = function(window2) {
            CacheStorage2._link = window2.document.createElement("a");
            CacheStorage2._origin = CacheStorage2.getOrigin(window2.location.href);
          };
          CacheStorage2._origin = "about:blank";
          return CacheStorage2;
        }()
      );
      var Cache = (
        /** @class */
        function() {
          function Cache2(context, _options) {
            this.context = context;
            this._options = _options;
            this._cache = {};
          }
          Cache2.prototype.addImage = function(src) {
            var result = Promise.resolve();
            if (this.has(src)) {
              return result;
            }
            if (isBlobImage(src) || isRenderable(src)) {
              (this._cache[src] = this.loadImage(src)).catch(function() {
              });
              return result;
            }
            return result;
          };
          Cache2.prototype.match = function(src) {
            return this._cache[src];
          };
          Cache2.prototype.loadImage = function(key) {
            return __awaiter(this, void 0, void 0, function() {
              var isSameOrigin, useCORS, useProxy, src;
              var _this = this;
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    isSameOrigin = CacheStorage.isSameOrigin(key);
                    useCORS = !isInlineImage(key) && this._options.useCORS === true && FEATURES.SUPPORT_CORS_IMAGES && !isSameOrigin;
                    useProxy = !isInlineImage(key) && !isSameOrigin && !isBlobImage(key) && typeof this._options.proxy === "string" && FEATURES.SUPPORT_CORS_XHR && !useCORS;
                    if (!isSameOrigin && this._options.allowTaint === false && !isInlineImage(key) && !isBlobImage(key) && !useProxy && !useCORS) {
                      return [
                        2
                        /*return*/
                      ];
                    }
                    src = key;
                    if (!useProxy) return [3, 2];
                    return [4, this.proxy(src)];
                  case 1:
                    src = _a.sent();
                    _a.label = 2;
                  case 2:
                    this.context.logger.debug("Added image " + key.substring(0, 256));
                    return [4, new Promise(function(resolve, reject) {
                      var img = new Image();
                      img.onload = function() {
                        return resolve(img);
                      };
                      img.onerror = reject;
                      if (isInlineBase64Image(src) || useCORS) {
                        img.crossOrigin = "anonymous";
                      }
                      img.src = src;
                      if (img.complete === true) {
                        setTimeout(function() {
                          return resolve(img);
                        }, 500);
                      }
                      if (_this._options.imageTimeout > 0) {
                        setTimeout(function() {
                          return reject("Timed out (" + _this._options.imageTimeout + "ms) loading image");
                        }, _this._options.imageTimeout);
                      }
                    })];
                  case 3:
                    return [2, _a.sent()];
                }
              });
            });
          };
          Cache2.prototype.has = function(key) {
            return typeof this._cache[key] !== "undefined";
          };
          Cache2.prototype.keys = function() {
            return Promise.resolve(Object.keys(this._cache));
          };
          Cache2.prototype.proxy = function(src) {
            var _this = this;
            var proxy = this._options.proxy;
            if (!proxy) {
              throw new Error("No proxy defined");
            }
            var key = src.substring(0, 256);
            return new Promise(function(resolve, reject) {
              var responseType = FEATURES.SUPPORT_RESPONSE_TYPE ? "blob" : "text";
              var xhr = new XMLHttpRequest();
              xhr.onload = function() {
                if (xhr.status === 200) {
                  if (responseType === "text") {
                    resolve(xhr.response);
                  } else {
                    var reader_1 = new FileReader();
                    reader_1.addEventListener("load", function() {
                      return resolve(reader_1.result);
                    }, false);
                    reader_1.addEventListener("error", function(e2) {
                      return reject(e2);
                    }, false);
                    reader_1.readAsDataURL(xhr.response);
                  }
                } else {
                  reject("Failed to proxy resource " + key + " with status code " + xhr.status);
                }
              };
              xhr.onerror = reject;
              var queryString = proxy.indexOf("?") > -1 ? "&" : "?";
              xhr.open("GET", "" + proxy + queryString + "url=" + encodeURIComponent(src) + "&responseType=" + responseType);
              if (responseType !== "text" && xhr instanceof XMLHttpRequest) {
                xhr.responseType = responseType;
              }
              if (_this._options.imageTimeout) {
                var timeout_1 = _this._options.imageTimeout;
                xhr.timeout = timeout_1;
                xhr.ontimeout = function() {
                  return reject("Timed out (" + timeout_1 + "ms) proxying " + key);
                };
              }
              xhr.send();
            });
          };
          return Cache2;
        }()
      );
      var INLINE_SVG = /^data:image\/svg\+xml/i;
      var INLINE_BASE64 = /^data:image\/.*;base64,/i;
      var INLINE_IMG = /^data:image\/.*/i;
      var isRenderable = function(src) {
        return FEATURES.SUPPORT_SVG_DRAWING || !isSVG(src);
      };
      var isInlineImage = function(src) {
        return INLINE_IMG.test(src);
      };
      var isInlineBase64Image = function(src) {
        return INLINE_BASE64.test(src);
      };
      var isBlobImage = function(src) {
        return src.substr(0, 4) === "blob";
      };
      var isSVG = function(src) {
        return src.substr(-3).toLowerCase() === "svg" || INLINE_SVG.test(src);
      };
      var Vector = (
        /** @class */
        function() {
          function Vector2(x, y) {
            this.type = 0;
            this.x = x;
            this.y = y;
          }
          Vector2.prototype.add = function(deltaX, deltaY) {
            return new Vector2(this.x + deltaX, this.y + deltaY);
          };
          return Vector2;
        }()
      );
      var lerp = function(a2, b, t) {
        return new Vector(a2.x + (b.x - a2.x) * t, a2.y + (b.y - a2.y) * t);
      };
      var BezierCurve = (
        /** @class */
        function() {
          function BezierCurve2(start, startControl, endControl, end) {
            this.type = 1;
            this.start = start;
            this.startControl = startControl;
            this.endControl = endControl;
            this.end = end;
          }
          BezierCurve2.prototype.subdivide = function(t, firstHalf) {
            var ab = lerp(this.start, this.startControl, t);
            var bc = lerp(this.startControl, this.endControl, t);
            var cd = lerp(this.endControl, this.end, t);
            var abbc = lerp(ab, bc, t);
            var bccd = lerp(bc, cd, t);
            var dest = lerp(abbc, bccd, t);
            return firstHalf ? new BezierCurve2(this.start, ab, abbc, dest) : new BezierCurve2(dest, bccd, cd, this.end);
          };
          BezierCurve2.prototype.add = function(deltaX, deltaY) {
            return new BezierCurve2(this.start.add(deltaX, deltaY), this.startControl.add(deltaX, deltaY), this.endControl.add(deltaX, deltaY), this.end.add(deltaX, deltaY));
          };
          BezierCurve2.prototype.reverse = function() {
            return new BezierCurve2(this.end, this.endControl, this.startControl, this.start);
          };
          return BezierCurve2;
        }()
      );
      var isBezierCurve = function(path) {
        return path.type === 1;
      };
      var BoundCurves = (
        /** @class */
        /* @__PURE__ */ function() {
          function BoundCurves2(element) {
            var styles = element.styles;
            var bounds = element.bounds;
            var _a = getAbsoluteValueForTuple(styles.borderTopLeftRadius, bounds.width, bounds.height), tlh = _a[0], tlv = _a[1];
            var _b = getAbsoluteValueForTuple(styles.borderTopRightRadius, bounds.width, bounds.height), trh = _b[0], trv = _b[1];
            var _c = getAbsoluteValueForTuple(styles.borderBottomRightRadius, bounds.width, bounds.height), brh = _c[0], brv = _c[1];
            var _d = getAbsoluteValueForTuple(styles.borderBottomLeftRadius, bounds.width, bounds.height), blh = _d[0], blv = _d[1];
            var factors = [];
            factors.push((tlh + trh) / bounds.width);
            factors.push((blh + brh) / bounds.width);
            factors.push((tlv + blv) / bounds.height);
            factors.push((trv + brv) / bounds.height);
            var maxFactor = Math.max.apply(Math, factors);
            if (maxFactor > 1) {
              tlh /= maxFactor;
              tlv /= maxFactor;
              trh /= maxFactor;
              trv /= maxFactor;
              brh /= maxFactor;
              brv /= maxFactor;
              blh /= maxFactor;
              blv /= maxFactor;
            }
            var topWidth = bounds.width - trh;
            var rightHeight = bounds.height - brv;
            var bottomWidth = bounds.width - brh;
            var leftHeight = bounds.height - blv;
            var borderTopWidth2 = styles.borderTopWidth;
            var borderRightWidth2 = styles.borderRightWidth;
            var borderBottomWidth2 = styles.borderBottomWidth;
            var borderLeftWidth2 = styles.borderLeftWidth;
            var paddingTop2 = getAbsoluteValue(styles.paddingTop, element.bounds.width);
            var paddingRight2 = getAbsoluteValue(styles.paddingRight, element.bounds.width);
            var paddingBottom2 = getAbsoluteValue(styles.paddingBottom, element.bounds.width);
            var paddingLeft2 = getAbsoluteValue(styles.paddingLeft, element.bounds.width);
            this.topLeftBorderDoubleOuterBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 / 3, bounds.top + borderTopWidth2 / 3, tlh - borderLeftWidth2 / 3, tlv - borderTopWidth2 / 3, CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth2 / 3, bounds.top + borderTopWidth2 / 3);
            this.topRightBorderDoubleOuterBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth2 / 3, trh - borderRightWidth2 / 3, trv - borderTopWidth2 / 3, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2 / 3, bounds.top + borderTopWidth2 / 3);
            this.bottomRightBorderDoubleOuterBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth2 / 3, brv - borderBottomWidth2 / 3, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2 / 3, bounds.top + bounds.height - borderBottomWidth2 / 3);
            this.bottomLeftBorderDoubleOuterBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 / 3, bounds.top + leftHeight, blh - borderLeftWidth2 / 3, blv - borderBottomWidth2 / 3, CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth2 / 3, bounds.top + bounds.height - borderBottomWidth2 / 3);
            this.topLeftBorderDoubleInnerBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 * 2 / 3, bounds.top + borderTopWidth2 * 2 / 3, tlh - borderLeftWidth2 * 2 / 3, tlv - borderTopWidth2 * 2 / 3, CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth2 * 2 / 3, bounds.top + borderTopWidth2 * 2 / 3);
            this.topRightBorderDoubleInnerBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth2 * 2 / 3, trh - borderRightWidth2 * 2 / 3, trv - borderTopWidth2 * 2 / 3, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2 * 2 / 3, bounds.top + borderTopWidth2 * 2 / 3);
            this.bottomRightBorderDoubleInnerBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth2 * 2 / 3, brv - borderBottomWidth2 * 2 / 3, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2 * 2 / 3, bounds.top + bounds.height - borderBottomWidth2 * 2 / 3);
            this.bottomLeftBorderDoubleInnerBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 * 2 / 3, bounds.top + leftHeight, blh - borderLeftWidth2 * 2 / 3, blv - borderBottomWidth2 * 2 / 3, CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth2 * 2 / 3, bounds.top + bounds.height - borderBottomWidth2 * 2 / 3);
            this.topLeftBorderStroke = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 / 2, bounds.top + borderTopWidth2 / 2, tlh - borderLeftWidth2 / 2, tlv - borderTopWidth2 / 2, CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth2 / 2, bounds.top + borderTopWidth2 / 2);
            this.topRightBorderStroke = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth2 / 2, trh - borderRightWidth2 / 2, trv - borderTopWidth2 / 2, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2 / 2, bounds.top + borderTopWidth2 / 2);
            this.bottomRightBorderStroke = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth2 / 2, brv - borderBottomWidth2 / 2, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2 / 2, bounds.top + bounds.height - borderBottomWidth2 / 2);
            this.bottomLeftBorderStroke = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 / 2, bounds.top + leftHeight, blh - borderLeftWidth2 / 2, blv - borderBottomWidth2 / 2, CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth2 / 2, bounds.top + bounds.height - borderBottomWidth2 / 2);
            this.topLeftBorderBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left, bounds.top, tlh, tlv, CORNER.TOP_LEFT) : new Vector(bounds.left, bounds.top);
            this.topRightBorderBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top, trh, trv, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width, bounds.top);
            this.bottomRightBorderBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh, brv, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width, bounds.top + bounds.height);
            this.bottomLeftBorderBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left, bounds.top + leftHeight, blh, blv, CORNER.BOTTOM_LEFT) : new Vector(bounds.left, bounds.top + bounds.height);
            this.topLeftPaddingBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2, bounds.top + borderTopWidth2, Math.max(0, tlh - borderLeftWidth2), Math.max(0, tlv - borderTopWidth2), CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth2, bounds.top + borderTopWidth2);
            this.topRightPaddingBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + Math.min(topWidth, bounds.width - borderRightWidth2), bounds.top + borderTopWidth2, topWidth > bounds.width + borderRightWidth2 ? 0 : Math.max(0, trh - borderRightWidth2), Math.max(0, trv - borderTopWidth2), CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2, bounds.top + borderTopWidth2);
            this.bottomRightPaddingBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + Math.min(bottomWidth, bounds.width - borderLeftWidth2), bounds.top + Math.min(rightHeight, bounds.height - borderBottomWidth2), Math.max(0, brh - borderRightWidth2), Math.max(0, brv - borderBottomWidth2), CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth2, bounds.top + bounds.height - borderBottomWidth2);
            this.bottomLeftPaddingBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2, bounds.top + Math.min(leftHeight, bounds.height - borderBottomWidth2), Math.max(0, blh - borderLeftWidth2), Math.max(0, blv - borderBottomWidth2), CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth2, bounds.top + bounds.height - borderBottomWidth2);
            this.topLeftContentBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 + paddingLeft2, bounds.top + borderTopWidth2 + paddingTop2, Math.max(0, tlh - (borderLeftWidth2 + paddingLeft2)), Math.max(0, tlv - (borderTopWidth2 + paddingTop2)), CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth2 + paddingLeft2, bounds.top + borderTopWidth2 + paddingTop2);
            this.topRightContentBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + Math.min(topWidth, bounds.width + borderLeftWidth2 + paddingLeft2), bounds.top + borderTopWidth2 + paddingTop2, topWidth > bounds.width + borderLeftWidth2 + paddingLeft2 ? 0 : trh - borderLeftWidth2 + paddingLeft2, trv - (borderTopWidth2 + paddingTop2), CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - (borderRightWidth2 + paddingRight2), bounds.top + borderTopWidth2 + paddingTop2);
            this.bottomRightContentBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + Math.min(bottomWidth, bounds.width - (borderLeftWidth2 + paddingLeft2)), bounds.top + Math.min(rightHeight, bounds.height + borderTopWidth2 + paddingTop2), Math.max(0, brh - (borderRightWidth2 + paddingRight2)), brv - (borderBottomWidth2 + paddingBottom2), CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - (borderRightWidth2 + paddingRight2), bounds.top + bounds.height - (borderBottomWidth2 + paddingBottom2));
            this.bottomLeftContentBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth2 + paddingLeft2, bounds.top + leftHeight, Math.max(0, blh - (borderLeftWidth2 + paddingLeft2)), blv - (borderBottomWidth2 + paddingBottom2), CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth2 + paddingLeft2, bounds.top + bounds.height - (borderBottomWidth2 + paddingBottom2));
          }
          return BoundCurves2;
        }()
      );
      var CORNER;
      (function(CORNER2) {
        CORNER2[CORNER2["TOP_LEFT"] = 0] = "TOP_LEFT";
        CORNER2[CORNER2["TOP_RIGHT"] = 1] = "TOP_RIGHT";
        CORNER2[CORNER2["BOTTOM_RIGHT"] = 2] = "BOTTOM_RIGHT";
        CORNER2[CORNER2["BOTTOM_LEFT"] = 3] = "BOTTOM_LEFT";
      })(CORNER || (CORNER = {}));
      var getCurvePoints = function(x, y, r1, r2, position2) {
        var kappa = 4 * ((Math.sqrt(2) - 1) / 3);
        var ox = r1 * kappa;
        var oy = r2 * kappa;
        var xm = x + r1;
        var ym = y + r2;
        switch (position2) {
          case CORNER.TOP_LEFT:
            return new BezierCurve(new Vector(x, ym), new Vector(x, ym - oy), new Vector(xm - ox, y), new Vector(xm, y));
          case CORNER.TOP_RIGHT:
            return new BezierCurve(new Vector(x, y), new Vector(x + ox, y), new Vector(xm, ym - oy), new Vector(xm, ym));
          case CORNER.BOTTOM_RIGHT:
            return new BezierCurve(new Vector(xm, y), new Vector(xm, y + oy), new Vector(x + ox, ym), new Vector(x, ym));
          case CORNER.BOTTOM_LEFT:
          default:
            return new BezierCurve(new Vector(xm, ym), new Vector(xm - ox, ym), new Vector(x, y + oy), new Vector(x, y));
        }
      };
      var calculateBorderBoxPath = function(curves) {
        return [curves.topLeftBorderBox, curves.topRightBorderBox, curves.bottomRightBorderBox, curves.bottomLeftBorderBox];
      };
      var calculateContentBoxPath = function(curves) {
        return [
          curves.topLeftContentBox,
          curves.topRightContentBox,
          curves.bottomRightContentBox,
          curves.bottomLeftContentBox
        ];
      };
      var calculatePaddingBoxPath = function(curves) {
        return [
          curves.topLeftPaddingBox,
          curves.topRightPaddingBox,
          curves.bottomRightPaddingBox,
          curves.bottomLeftPaddingBox
        ];
      };
      var TransformEffect = (
        /** @class */
        /* @__PURE__ */ function() {
          function TransformEffect2(offsetX, offsetY, matrix2) {
            this.offsetX = offsetX;
            this.offsetY = offsetY;
            this.matrix = matrix2;
            this.type = 0;
            this.target = 2 | 4;
          }
          return TransformEffect2;
        }()
      );
      var ClipEffect = (
        /** @class */
        /* @__PURE__ */ function() {
          function ClipEffect2(path, target) {
            this.path = path;
            this.target = target;
            this.type = 1;
          }
          return ClipEffect2;
        }()
      );
      var OpacityEffect = (
        /** @class */
        /* @__PURE__ */ function() {
          function OpacityEffect2(opacity2) {
            this.opacity = opacity2;
            this.type = 2;
            this.target = 2 | 4;
          }
          return OpacityEffect2;
        }()
      );
      var isTransformEffect = function(effect) {
        return effect.type === 0;
      };
      var isClipEffect = function(effect) {
        return effect.type === 1;
      };
      var isOpacityEffect = function(effect) {
        return effect.type === 2;
      };
      var equalPath = function(a2, b) {
        if (a2.length === b.length) {
          return a2.some(function(v, i2) {
            return v === b[i2];
          });
        }
        return false;
      };
      var transformPath = function(path, deltaX, deltaY, deltaW, deltaH) {
        return path.map(function(point, index) {
          switch (index) {
            case 0:
              return point.add(deltaX, deltaY);
            case 1:
              return point.add(deltaX + deltaW, deltaY);
            case 2:
              return point.add(deltaX + deltaW, deltaY + deltaH);
            case 3:
              return point.add(deltaX, deltaY + deltaH);
          }
          return point;
        });
      };
      var StackingContext = (
        /** @class */
        /* @__PURE__ */ function() {
          function StackingContext2(container) {
            this.element = container;
            this.inlineLevel = [];
            this.nonInlineLevel = [];
            this.negativeZIndex = [];
            this.zeroOrAutoZIndexOrTransformedOrOpacity = [];
            this.positiveZIndex = [];
            this.nonPositionedFloats = [];
            this.nonPositionedInlineLevel = [];
          }
          return StackingContext2;
        }()
      );
      var ElementPaint = (
        /** @class */
        function() {
          function ElementPaint2(container, parent) {
            this.container = container;
            this.parent = parent;
            this.effects = [];
            this.curves = new BoundCurves(this.container);
            if (this.container.styles.opacity < 1) {
              this.effects.push(new OpacityEffect(this.container.styles.opacity));
            }
            if (this.container.styles.transform !== null) {
              var offsetX = this.container.bounds.left + this.container.styles.transformOrigin[0].number;
              var offsetY = this.container.bounds.top + this.container.styles.transformOrigin[1].number;
              var matrix2 = this.container.styles.transform;
              this.effects.push(new TransformEffect(offsetX, offsetY, matrix2));
            }
            if (this.container.styles.overflowX !== 0) {
              var borderBox = calculateBorderBoxPath(this.curves);
              var paddingBox2 = calculatePaddingBoxPath(this.curves);
              if (equalPath(borderBox, paddingBox2)) {
                this.effects.push(new ClipEffect(
                  borderBox,
                  2 | 4
                  /* CONTENT */
                ));
              } else {
                this.effects.push(new ClipEffect(
                  borderBox,
                  2
                  /* BACKGROUND_BORDERS */
                ));
                this.effects.push(new ClipEffect(
                  paddingBox2,
                  4
                  /* CONTENT */
                ));
              }
            }
          }
          ElementPaint2.prototype.getEffects = function(target) {
            var inFlow = [
              2,
              3
              /* FIXED */
            ].indexOf(this.container.styles.position) === -1;
            var parent = this.parent;
            var effects = this.effects.slice(0);
            while (parent) {
              var croplessEffects = parent.effects.filter(function(effect) {
                return !isClipEffect(effect);
              });
              if (inFlow || parent.container.styles.position !== 0 || !parent.parent) {
                effects.unshift.apply(effects, croplessEffects);
                inFlow = [
                  2,
                  3
                  /* FIXED */
                ].indexOf(parent.container.styles.position) === -1;
                if (parent.container.styles.overflowX !== 0) {
                  var borderBox = calculateBorderBoxPath(parent.curves);
                  var paddingBox2 = calculatePaddingBoxPath(parent.curves);
                  if (!equalPath(borderBox, paddingBox2)) {
                    effects.unshift(new ClipEffect(
                      paddingBox2,
                      2 | 4
                      /* CONTENT */
                    ));
                  }
                }
              } else {
                effects.unshift.apply(effects, croplessEffects);
              }
              parent = parent.parent;
            }
            return effects.filter(function(effect) {
              return contains(effect.target, target);
            });
          };
          return ElementPaint2;
        }()
      );
      var parseStackTree = function(parent, stackingContext, realStackingContext, listItems) {
        parent.container.elements.forEach(function(child) {
          var treatAsRealStackingContext = contains(
            child.flags,
            4
            /* CREATES_REAL_STACKING_CONTEXT */
          );
          var createsStackingContext2 = contains(
            child.flags,
            2
            /* CREATES_STACKING_CONTEXT */
          );
          var paintContainer = new ElementPaint(child, parent);
          if (contains(
            child.styles.display,
            2048
            /* LIST_ITEM */
          )) {
            listItems.push(paintContainer);
          }
          var listOwnerItems = contains(
            child.flags,
            8
            /* IS_LIST_OWNER */
          ) ? [] : listItems;
          if (treatAsRealStackingContext || createsStackingContext2) {
            var parentStack = treatAsRealStackingContext || child.styles.isPositioned() ? realStackingContext : stackingContext;
            var stack = new StackingContext(paintContainer);
            if (child.styles.isPositioned() || child.styles.opacity < 1 || child.styles.isTransformed()) {
              var order_1 = child.styles.zIndex.order;
              if (order_1 < 0) {
                var index_1 = 0;
                parentStack.negativeZIndex.some(function(current, i2) {
                  if (order_1 > current.element.container.styles.zIndex.order) {
                    index_1 = i2;
                    return false;
                  } else if (index_1 > 0) {
                    return true;
                  }
                  return false;
                });
                parentStack.negativeZIndex.splice(index_1, 0, stack);
              } else if (order_1 > 0) {
                var index_2 = 0;
                parentStack.positiveZIndex.some(function(current, i2) {
                  if (order_1 >= current.element.container.styles.zIndex.order) {
                    index_2 = i2 + 1;
                    return false;
                  } else if (index_2 > 0) {
                    return true;
                  }
                  return false;
                });
                parentStack.positiveZIndex.splice(index_2, 0, stack);
              } else {
                parentStack.zeroOrAutoZIndexOrTransformedOrOpacity.push(stack);
              }
            } else {
              if (child.styles.isFloating()) {
                parentStack.nonPositionedFloats.push(stack);
              } else {
                parentStack.nonPositionedInlineLevel.push(stack);
              }
            }
            parseStackTree(paintContainer, stack, treatAsRealStackingContext ? stack : realStackingContext, listOwnerItems);
          } else {
            if (child.styles.isInlineLevel()) {
              stackingContext.inlineLevel.push(paintContainer);
            } else {
              stackingContext.nonInlineLevel.push(paintContainer);
            }
            parseStackTree(paintContainer, stackingContext, realStackingContext, listOwnerItems);
          }
          if (contains(
            child.flags,
            8
            /* IS_LIST_OWNER */
          )) {
            processListItems(child, listOwnerItems);
          }
        });
      };
      var processListItems = function(owner, elements) {
        var numbering = owner instanceof OLElementContainer ? owner.start : 1;
        var reversed = owner instanceof OLElementContainer ? owner.reversed : false;
        for (var i2 = 0; i2 < elements.length; i2++) {
          var item = elements[i2];
          if (item.container instanceof LIElementContainer && typeof item.container.value === "number" && item.container.value !== 0) {
            numbering = item.container.value;
          }
          item.listValue = createCounterText(numbering, item.container.styles.listStyleType, true);
          numbering += reversed ? -1 : 1;
        }
      };
      var parseStackingContexts = function(container) {
        var paintContainer = new ElementPaint(container, null);
        var root = new StackingContext(paintContainer);
        var listItems = [];
        parseStackTree(paintContainer, root, root, listItems);
        processListItems(paintContainer.container, listItems);
        return root;
      };
      var parsePathForBorder = function(curves, borderSide) {
        switch (borderSide) {
          case 0:
            return createPathFromCurves(curves.topLeftBorderBox, curves.topLeftPaddingBox, curves.topRightBorderBox, curves.topRightPaddingBox);
          case 1:
            return createPathFromCurves(curves.topRightBorderBox, curves.topRightPaddingBox, curves.bottomRightBorderBox, curves.bottomRightPaddingBox);
          case 2:
            return createPathFromCurves(curves.bottomRightBorderBox, curves.bottomRightPaddingBox, curves.bottomLeftBorderBox, curves.bottomLeftPaddingBox);
          case 3:
          default:
            return createPathFromCurves(curves.bottomLeftBorderBox, curves.bottomLeftPaddingBox, curves.topLeftBorderBox, curves.topLeftPaddingBox);
        }
      };
      var parsePathForBorderDoubleOuter = function(curves, borderSide) {
        switch (borderSide) {
          case 0:
            return createPathFromCurves(curves.topLeftBorderBox, curves.topLeftBorderDoubleOuterBox, curves.topRightBorderBox, curves.topRightBorderDoubleOuterBox);
          case 1:
            return createPathFromCurves(curves.topRightBorderBox, curves.topRightBorderDoubleOuterBox, curves.bottomRightBorderBox, curves.bottomRightBorderDoubleOuterBox);
          case 2:
            return createPathFromCurves(curves.bottomRightBorderBox, curves.bottomRightBorderDoubleOuterBox, curves.bottomLeftBorderBox, curves.bottomLeftBorderDoubleOuterBox);
          case 3:
          default:
            return createPathFromCurves(curves.bottomLeftBorderBox, curves.bottomLeftBorderDoubleOuterBox, curves.topLeftBorderBox, curves.topLeftBorderDoubleOuterBox);
        }
      };
      var parsePathForBorderDoubleInner = function(curves, borderSide) {
        switch (borderSide) {
          case 0:
            return createPathFromCurves(curves.topLeftBorderDoubleInnerBox, curves.topLeftPaddingBox, curves.topRightBorderDoubleInnerBox, curves.topRightPaddingBox);
          case 1:
            return createPathFromCurves(curves.topRightBorderDoubleInnerBox, curves.topRightPaddingBox, curves.bottomRightBorderDoubleInnerBox, curves.bottomRightPaddingBox);
          case 2:
            return createPathFromCurves(curves.bottomRightBorderDoubleInnerBox, curves.bottomRightPaddingBox, curves.bottomLeftBorderDoubleInnerBox, curves.bottomLeftPaddingBox);
          case 3:
          default:
            return createPathFromCurves(curves.bottomLeftBorderDoubleInnerBox, curves.bottomLeftPaddingBox, curves.topLeftBorderDoubleInnerBox, curves.topLeftPaddingBox);
        }
      };
      var parsePathForBorderStroke = function(curves, borderSide) {
        switch (borderSide) {
          case 0:
            return createStrokePathFromCurves(curves.topLeftBorderStroke, curves.topRightBorderStroke);
          case 1:
            return createStrokePathFromCurves(curves.topRightBorderStroke, curves.bottomRightBorderStroke);
          case 2:
            return createStrokePathFromCurves(curves.bottomRightBorderStroke, curves.bottomLeftBorderStroke);
          case 3:
          default:
            return createStrokePathFromCurves(curves.bottomLeftBorderStroke, curves.topLeftBorderStroke);
        }
      };
      var createStrokePathFromCurves = function(outer1, outer2) {
        var path = [];
        if (isBezierCurve(outer1)) {
          path.push(outer1.subdivide(0.5, false));
        } else {
          path.push(outer1);
        }
        if (isBezierCurve(outer2)) {
          path.push(outer2.subdivide(0.5, true));
        } else {
          path.push(outer2);
        }
        return path;
      };
      var createPathFromCurves = function(outer1, inner1, outer2, inner2) {
        var path = [];
        if (isBezierCurve(outer1)) {
          path.push(outer1.subdivide(0.5, false));
        } else {
          path.push(outer1);
        }
        if (isBezierCurve(outer2)) {
          path.push(outer2.subdivide(0.5, true));
        } else {
          path.push(outer2);
        }
        if (isBezierCurve(inner2)) {
          path.push(inner2.subdivide(0.5, true).reverse());
        } else {
          path.push(inner2);
        }
        if (isBezierCurve(inner1)) {
          path.push(inner1.subdivide(0.5, false).reverse());
        } else {
          path.push(inner1);
        }
        return path;
      };
      var paddingBox = function(element) {
        var bounds = element.bounds;
        var styles = element.styles;
        return bounds.add(styles.borderLeftWidth, styles.borderTopWidth, -(styles.borderRightWidth + styles.borderLeftWidth), -(styles.borderTopWidth + styles.borderBottomWidth));
      };
      var contentBox = function(element) {
        var styles = element.styles;
        var bounds = element.bounds;
        var paddingLeft2 = getAbsoluteValue(styles.paddingLeft, bounds.width);
        var paddingRight2 = getAbsoluteValue(styles.paddingRight, bounds.width);
        var paddingTop2 = getAbsoluteValue(styles.paddingTop, bounds.width);
        var paddingBottom2 = getAbsoluteValue(styles.paddingBottom, bounds.width);
        return bounds.add(paddingLeft2 + styles.borderLeftWidth, paddingTop2 + styles.borderTopWidth, -(styles.borderRightWidth + styles.borderLeftWidth + paddingLeft2 + paddingRight2), -(styles.borderTopWidth + styles.borderBottomWidth + paddingTop2 + paddingBottom2));
      };
      var calculateBackgroundPositioningArea = function(backgroundOrigin2, element) {
        if (backgroundOrigin2 === 0) {
          return element.bounds;
        }
        if (backgroundOrigin2 === 2) {
          return contentBox(element);
        }
        return paddingBox(element);
      };
      var calculateBackgroundPaintingArea = function(backgroundClip2, element) {
        if (backgroundClip2 === 0) {
          return element.bounds;
        }
        if (backgroundClip2 === 2) {
          return contentBox(element);
        }
        return paddingBox(element);
      };
      var calculateBackgroundRendering = function(container, index, intrinsicSize) {
        var backgroundPositioningArea = calculateBackgroundPositioningArea(getBackgroundValueForIndex(container.styles.backgroundOrigin, index), container);
        var backgroundPaintingArea = calculateBackgroundPaintingArea(getBackgroundValueForIndex(container.styles.backgroundClip, index), container);
        var backgroundImageSize = calculateBackgroundSize(getBackgroundValueForIndex(container.styles.backgroundSize, index), intrinsicSize, backgroundPositioningArea);
        var sizeWidth = backgroundImageSize[0], sizeHeight = backgroundImageSize[1];
        var position2 = getAbsoluteValueForTuple(getBackgroundValueForIndex(container.styles.backgroundPosition, index), backgroundPositioningArea.width - sizeWidth, backgroundPositioningArea.height - sizeHeight);
        var path = calculateBackgroundRepeatPath(getBackgroundValueForIndex(container.styles.backgroundRepeat, index), position2, backgroundImageSize, backgroundPositioningArea, backgroundPaintingArea);
        var offsetX = Math.round(backgroundPositioningArea.left + position2[0]);
        var offsetY = Math.round(backgroundPositioningArea.top + position2[1]);
        return [path, offsetX, offsetY, sizeWidth, sizeHeight];
      };
      var isAuto = function(token) {
        return isIdentToken(token) && token.value === BACKGROUND_SIZE.AUTO;
      };
      var hasIntrinsicValue = function(value) {
        return typeof value === "number";
      };
      var calculateBackgroundSize = function(size, _a, bounds) {
        var intrinsicWidth = _a[0], intrinsicHeight = _a[1], intrinsicProportion = _a[2];
        var first = size[0], second = size[1];
        if (!first) {
          return [0, 0];
        }
        if (isLengthPercentage(first) && second && isLengthPercentage(second)) {
          return [getAbsoluteValue(first, bounds.width), getAbsoluteValue(second, bounds.height)];
        }
        var hasIntrinsicProportion = hasIntrinsicValue(intrinsicProportion);
        if (isIdentToken(first) && (first.value === BACKGROUND_SIZE.CONTAIN || first.value === BACKGROUND_SIZE.COVER)) {
          if (hasIntrinsicValue(intrinsicProportion)) {
            var targetRatio = bounds.width / bounds.height;
            return targetRatio < intrinsicProportion !== (first.value === BACKGROUND_SIZE.COVER) ? [bounds.width, bounds.width / intrinsicProportion] : [bounds.height * intrinsicProportion, bounds.height];
          }
          return [bounds.width, bounds.height];
        }
        var hasIntrinsicWidth = hasIntrinsicValue(intrinsicWidth);
        var hasIntrinsicHeight = hasIntrinsicValue(intrinsicHeight);
        var hasIntrinsicDimensions = hasIntrinsicWidth || hasIntrinsicHeight;
        if (isAuto(first) && (!second || isAuto(second))) {
          if (hasIntrinsicWidth && hasIntrinsicHeight) {
            return [intrinsicWidth, intrinsicHeight];
          }
          if (!hasIntrinsicProportion && !hasIntrinsicDimensions) {
            return [bounds.width, bounds.height];
          }
          if (hasIntrinsicDimensions && hasIntrinsicProportion) {
            var width_1 = hasIntrinsicWidth ? intrinsicWidth : intrinsicHeight * intrinsicProportion;
            var height_1 = hasIntrinsicHeight ? intrinsicHeight : intrinsicWidth / intrinsicProportion;
            return [width_1, height_1];
          }
          var width_2 = hasIntrinsicWidth ? intrinsicWidth : bounds.width;
          var height_2 = hasIntrinsicHeight ? intrinsicHeight : bounds.height;
          return [width_2, height_2];
        }
        if (hasIntrinsicProportion) {
          var width_3 = 0;
          var height_3 = 0;
          if (isLengthPercentage(first)) {
            width_3 = getAbsoluteValue(first, bounds.width);
          } else if (isLengthPercentage(second)) {
            height_3 = getAbsoluteValue(second, bounds.height);
          }
          if (isAuto(first)) {
            width_3 = height_3 * intrinsicProportion;
          } else if (!second || isAuto(second)) {
            height_3 = width_3 / intrinsicProportion;
          }
          return [width_3, height_3];
        }
        var width = null;
        var height = null;
        if (isLengthPercentage(first)) {
          width = getAbsoluteValue(first, bounds.width);
        } else if (second && isLengthPercentage(second)) {
          height = getAbsoluteValue(second, bounds.height);
        }
        if (width !== null && (!second || isAuto(second))) {
          height = hasIntrinsicWidth && hasIntrinsicHeight ? width / intrinsicWidth * intrinsicHeight : bounds.height;
        }
        if (height !== null && isAuto(first)) {
          width = hasIntrinsicWidth && hasIntrinsicHeight ? height / intrinsicHeight * intrinsicWidth : bounds.width;
        }
        if (width !== null && height !== null) {
          return [width, height];
        }
        throw new Error("Unable to calculate background-size for element");
      };
      var getBackgroundValueForIndex = function(values, index) {
        var value = values[index];
        if (typeof value === "undefined") {
          return values[0];
        }
        return value;
      };
      var calculateBackgroundRepeatPath = function(repeat, _a, _b, backgroundPositioningArea, backgroundPaintingArea) {
        var x = _a[0], y = _a[1];
        var width = _b[0], height = _b[1];
        switch (repeat) {
          case 2:
            return [
              new Vector(Math.round(backgroundPositioningArea.left), Math.round(backgroundPositioningArea.top + y)),
              new Vector(Math.round(backgroundPositioningArea.left + backgroundPositioningArea.width), Math.round(backgroundPositioningArea.top + y)),
              new Vector(Math.round(backgroundPositioningArea.left + backgroundPositioningArea.width), Math.round(height + backgroundPositioningArea.top + y)),
              new Vector(Math.round(backgroundPositioningArea.left), Math.round(height + backgroundPositioningArea.top + y))
            ];
          case 3:
            return [
              new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.top)),
              new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.top)),
              new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.height + backgroundPositioningArea.top)),
              new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.height + backgroundPositioningArea.top))
            ];
          case 1:
            return [
              new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.top + y)),
              new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.top + y)),
              new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.top + y + height)),
              new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.top + y + height))
            ];
          default:
            return [
              new Vector(Math.round(backgroundPaintingArea.left), Math.round(backgroundPaintingArea.top)),
              new Vector(Math.round(backgroundPaintingArea.left + backgroundPaintingArea.width), Math.round(backgroundPaintingArea.top)),
              new Vector(Math.round(backgroundPaintingArea.left + backgroundPaintingArea.width), Math.round(backgroundPaintingArea.height + backgroundPaintingArea.top)),
              new Vector(Math.round(backgroundPaintingArea.left), Math.round(backgroundPaintingArea.height + backgroundPaintingArea.top))
            ];
        }
      };
      var SMALL_IMAGE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
      var SAMPLE_TEXT = "Hidden Text";
      var FontMetrics = (
        /** @class */
        function() {
          function FontMetrics2(document2) {
            this._data = {};
            this._document = document2;
          }
          FontMetrics2.prototype.parseMetrics = function(fontFamily2, fontSize2) {
            var container = this._document.createElement("div");
            var img = this._document.createElement("img");
            var span = this._document.createElement("span");
            var body = this._document.body;
            container.style.visibility = "hidden";
            container.style.fontFamily = fontFamily2;
            container.style.fontSize = fontSize2;
            container.style.margin = "0";
            container.style.padding = "0";
            container.style.whiteSpace = "nowrap";
            body.appendChild(container);
            img.src = SMALL_IMAGE;
            img.width = 1;
            img.height = 1;
            img.style.margin = "0";
            img.style.padding = "0";
            img.style.verticalAlign = "baseline";
            span.style.fontFamily = fontFamily2;
            span.style.fontSize = fontSize2;
            span.style.margin = "0";
            span.style.padding = "0";
            span.appendChild(this._document.createTextNode(SAMPLE_TEXT));
            container.appendChild(span);
            container.appendChild(img);
            var baseline = img.offsetTop - span.offsetTop + 2;
            container.removeChild(span);
            container.appendChild(this._document.createTextNode(SAMPLE_TEXT));
            container.style.lineHeight = "normal";
            img.style.verticalAlign = "super";
            var middle = img.offsetTop - container.offsetTop + 2;
            body.removeChild(container);
            return { baseline, middle };
          };
          FontMetrics2.prototype.getMetrics = function(fontFamily2, fontSize2) {
            var key = fontFamily2 + " " + fontSize2;
            if (typeof this._data[key] === "undefined") {
              this._data[key] = this.parseMetrics(fontFamily2, fontSize2);
            }
            return this._data[key];
          };
          return FontMetrics2;
        }()
      );
      var Renderer = (
        /** @class */
        /* @__PURE__ */ function() {
          function Renderer2(context, options) {
            this.context = context;
            this.options = options;
          }
          return Renderer2;
        }()
      );
      var MASK_OFFSET = 1e4;
      var CanvasRenderer = (
        /** @class */
        function(_super) {
          __extends(CanvasRenderer2, _super);
          function CanvasRenderer2(context, options) {
            var _this = _super.call(this, context, options) || this;
            _this._activeEffects = [];
            _this.canvas = options.canvas ? options.canvas : document.createElement("canvas");
            _this.ctx = _this.canvas.getContext("2d");
            if (!options.canvas) {
              _this.canvas.width = Math.floor(options.width * options.scale);
              _this.canvas.height = Math.floor(options.height * options.scale);
              _this.canvas.style.width = options.width + "px";
              _this.canvas.style.height = options.height + "px";
            }
            _this.fontMetrics = new FontMetrics(document);
            _this.ctx.scale(_this.options.scale, _this.options.scale);
            _this.ctx.translate(-options.x, -options.y);
            _this.ctx.textBaseline = "bottom";
            _this._activeEffects = [];
            _this.context.logger.debug("Canvas renderer initialized (" + options.width + "x" + options.height + ") with scale " + options.scale);
            return _this;
          }
          CanvasRenderer2.prototype.applyEffects = function(effects) {
            var _this = this;
            while (this._activeEffects.length) {
              this.popEffect();
            }
            effects.forEach(function(effect) {
              return _this.applyEffect(effect);
            });
          };
          CanvasRenderer2.prototype.applyEffect = function(effect) {
            this.ctx.save();
            if (isOpacityEffect(effect)) {
              this.ctx.globalAlpha = effect.opacity;
            }
            if (isTransformEffect(effect)) {
              this.ctx.translate(effect.offsetX, effect.offsetY);
              this.ctx.transform(effect.matrix[0], effect.matrix[1], effect.matrix[2], effect.matrix[3], effect.matrix[4], effect.matrix[5]);
              this.ctx.translate(-effect.offsetX, -effect.offsetY);
            }
            if (isClipEffect(effect)) {
              this.path(effect.path);
              this.ctx.clip();
            }
            this._activeEffects.push(effect);
          };
          CanvasRenderer2.prototype.popEffect = function() {
            this._activeEffects.pop();
            this.ctx.restore();
          };
          CanvasRenderer2.prototype.renderStack = function(stack) {
            return __awaiter(this, void 0, void 0, function() {
              var styles;
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    styles = stack.element.container.styles;
                    if (!styles.isVisible()) return [3, 2];
                    return [4, this.renderStackContent(stack)];
                  case 1:
                    _a.sent();
                    _a.label = 2;
                  case 2:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          };
          CanvasRenderer2.prototype.renderNode = function(paint) {
            return __awaiter(this, void 0, void 0, function() {
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    if (contains(
                      paint.container.flags,
                      16
                      /* DEBUG_RENDER */
                    )) {
                      debugger;
                    }
                    if (!paint.container.styles.isVisible()) return [3, 3];
                    return [4, this.renderNodeBackgroundAndBorders(paint)];
                  case 1:
                    _a.sent();
                    return [4, this.renderNodeContent(paint)];
                  case 2:
                    _a.sent();
                    _a.label = 3;
                  case 3:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          };
          CanvasRenderer2.prototype.renderTextWithLetterSpacing = function(text, letterSpacing2, baseline) {
            var _this = this;
            if (letterSpacing2 === 0) {
              this.ctx.fillText(text.text, text.bounds.left, text.bounds.top + baseline);
            } else {
              var letters = segmentGraphemes(text.text);
              letters.reduce(function(left, letter) {
                _this.ctx.fillText(letter, left, text.bounds.top + baseline);
                return left + _this.ctx.measureText(letter).width;
              }, text.bounds.left);
            }
          };
          CanvasRenderer2.prototype.createFontStyle = function(styles) {
            var fontVariant2 = styles.fontVariant.filter(function(variant) {
              return variant === "normal" || variant === "small-caps";
            }).join("");
            var fontFamily2 = fixIOSSystemFonts(styles.fontFamily).join(", ");
            var fontSize2 = isDimensionToken(styles.fontSize) ? "" + styles.fontSize.number + styles.fontSize.unit : styles.fontSize.number + "px";
            return [
              [styles.fontStyle, fontVariant2, styles.fontWeight, fontSize2, fontFamily2].join(" "),
              fontFamily2,
              fontSize2
            ];
          };
          CanvasRenderer2.prototype.renderTextNode = function(text, styles) {
            return __awaiter(this, void 0, void 0, function() {
              var _a, font, fontFamily2, fontSize2, _b, baseline, middle, paintOrder2;
              var _this = this;
              return __generator(this, function(_c) {
                _a = this.createFontStyle(styles), font = _a[0], fontFamily2 = _a[1], fontSize2 = _a[2];
                this.ctx.font = font;
                this.ctx.direction = styles.direction === 1 ? "rtl" : "ltr";
                this.ctx.textAlign = "left";
                this.ctx.textBaseline = "alphabetic";
                _b = this.fontMetrics.getMetrics(fontFamily2, fontSize2), baseline = _b.baseline, middle = _b.middle;
                paintOrder2 = styles.paintOrder;
                text.textBounds.forEach(function(text2) {
                  paintOrder2.forEach(function(paintOrderLayer) {
                    switch (paintOrderLayer) {
                      case 0:
                        _this.ctx.fillStyle = asString(styles.color);
                        _this.renderTextWithLetterSpacing(text2, styles.letterSpacing, baseline);
                        var textShadows = styles.textShadow;
                        if (textShadows.length && text2.text.trim().length) {
                          textShadows.slice(0).reverse().forEach(function(textShadow2) {
                            _this.ctx.shadowColor = asString(textShadow2.color);
                            _this.ctx.shadowOffsetX = textShadow2.offsetX.number * _this.options.scale;
                            _this.ctx.shadowOffsetY = textShadow2.offsetY.number * _this.options.scale;
                            _this.ctx.shadowBlur = textShadow2.blur.number;
                            _this.renderTextWithLetterSpacing(text2, styles.letterSpacing, baseline);
                          });
                          _this.ctx.shadowColor = "";
                          _this.ctx.shadowOffsetX = 0;
                          _this.ctx.shadowOffsetY = 0;
                          _this.ctx.shadowBlur = 0;
                        }
                        if (styles.textDecorationLine.length) {
                          _this.ctx.fillStyle = asString(styles.textDecorationColor || styles.color);
                          styles.textDecorationLine.forEach(function(textDecorationLine2) {
                            switch (textDecorationLine2) {
                              case 1:
                                _this.ctx.fillRect(text2.bounds.left, Math.round(text2.bounds.top + baseline), text2.bounds.width, 1);
                                break;
                              case 2:
                                _this.ctx.fillRect(text2.bounds.left, Math.round(text2.bounds.top), text2.bounds.width, 1);
                                break;
                              case 3:
                                _this.ctx.fillRect(text2.bounds.left, Math.ceil(text2.bounds.top + middle), text2.bounds.width, 1);
                                break;
                            }
                          });
                        }
                        break;
                      case 1:
                        if (styles.webkitTextStrokeWidth && text2.text.trim().length) {
                          _this.ctx.strokeStyle = asString(styles.webkitTextStrokeColor);
                          _this.ctx.lineWidth = styles.webkitTextStrokeWidth;
                          _this.ctx.lineJoin = !!window.chrome ? "miter" : "round";
                          _this.ctx.strokeText(text2.text, text2.bounds.left, text2.bounds.top + baseline);
                        }
                        _this.ctx.strokeStyle = "";
                        _this.ctx.lineWidth = 0;
                        _this.ctx.lineJoin = "miter";
                        break;
                    }
                  });
                });
                return [
                  2
                  /*return*/
                ];
              });
            });
          };
          CanvasRenderer2.prototype.renderReplacedElement = function(container, curves, image2) {
            if (image2 && container.intrinsicWidth > 0 && container.intrinsicHeight > 0) {
              var box = contentBox(container);
              var path = calculatePaddingBoxPath(curves);
              this.path(path);
              this.ctx.save();
              this.ctx.clip();
              this.ctx.drawImage(image2, 0, 0, container.intrinsicWidth, container.intrinsicHeight, box.left, box.top, box.width, box.height);
              this.ctx.restore();
            }
          };
          CanvasRenderer2.prototype.renderNodeContent = function(paint) {
            return __awaiter(this, void 0, void 0, function() {
              var container, curves, styles, _i, _a, child, image2, image2, iframeRenderer, canvas, size, _b, fontFamily2, fontSize2, baseline, bounds, x, textBounds, img, image2, url, fontFamily2, bounds;
              return __generator(this, function(_c) {
                switch (_c.label) {
                  case 0:
                    this.applyEffects(paint.getEffects(
                      4
                      /* CONTENT */
                    ));
                    container = paint.container;
                    curves = paint.curves;
                    styles = container.styles;
                    _i = 0, _a = container.textNodes;
                    _c.label = 1;
                  case 1:
                    if (!(_i < _a.length)) return [3, 4];
                    child = _a[_i];
                    return [4, this.renderTextNode(child, styles)];
                  case 2:
                    _c.sent();
                    _c.label = 3;
                  case 3:
                    _i++;
                    return [3, 1];
                  case 4:
                    if (!(container instanceof ImageElementContainer)) return [3, 8];
                    _c.label = 5;
                  case 5:
                    _c.trys.push([5, 7, , 8]);
                    return [4, this.context.cache.match(container.src)];
                  case 6:
                    image2 = _c.sent();
                    this.renderReplacedElement(container, curves, image2);
                    return [3, 8];
                  case 7:
                    _c.sent();
                    this.context.logger.error("Error loading image " + container.src);
                    return [3, 8];
                  case 8:
                    if (container instanceof CanvasElementContainer) {
                      this.renderReplacedElement(container, curves, container.canvas);
                    }
                    if (!(container instanceof SVGElementContainer)) return [3, 12];
                    _c.label = 9;
                  case 9:
                    _c.trys.push([9, 11, , 12]);
                    return [4, this.context.cache.match(container.svg)];
                  case 10:
                    image2 = _c.sent();
                    this.renderReplacedElement(container, curves, image2);
                    return [3, 12];
                  case 11:
                    _c.sent();
                    this.context.logger.error("Error loading svg " + container.svg.substring(0, 255));
                    return [3, 12];
                  case 12:
                    if (!(container instanceof IFrameElementContainer && container.tree)) return [3, 14];
                    iframeRenderer = new CanvasRenderer2(this.context, {
                      scale: this.options.scale,
                      backgroundColor: container.backgroundColor,
                      x: 0,
                      y: 0,
                      width: container.width,
                      height: container.height
                    });
                    return [4, iframeRenderer.render(container.tree)];
                  case 13:
                    canvas = _c.sent();
                    if (container.width && container.height) {
                      this.ctx.drawImage(canvas, 0, 0, container.width, container.height, container.bounds.left, container.bounds.top, container.bounds.width, container.bounds.height);
                    }
                    _c.label = 14;
                  case 14:
                    if (container instanceof InputElementContainer) {
                      size = Math.min(container.bounds.width, container.bounds.height);
                      if (container.type === CHECKBOX) {
                        if (container.checked) {
                          this.ctx.save();
                          this.path([
                            new Vector(container.bounds.left + size * 0.39363, container.bounds.top + size * 0.79),
                            new Vector(container.bounds.left + size * 0.16, container.bounds.top + size * 0.5549),
                            new Vector(container.bounds.left + size * 0.27347, container.bounds.top + size * 0.44071),
                            new Vector(container.bounds.left + size * 0.39694, container.bounds.top + size * 0.5649),
                            new Vector(container.bounds.left + size * 0.72983, container.bounds.top + size * 0.23),
                            new Vector(container.bounds.left + size * 0.84, container.bounds.top + size * 0.34085),
                            new Vector(container.bounds.left + size * 0.39363, container.bounds.top + size * 0.79)
                          ]);
                          this.ctx.fillStyle = asString(INPUT_COLOR);
                          this.ctx.fill();
                          this.ctx.restore();
                        }
                      } else if (container.type === RADIO) {
                        if (container.checked) {
                          this.ctx.save();
                          this.ctx.beginPath();
                          this.ctx.arc(container.bounds.left + size / 2, container.bounds.top + size / 2, size / 4, 0, Math.PI * 2, true);
                          this.ctx.fillStyle = asString(INPUT_COLOR);
                          this.ctx.fill();
                          this.ctx.restore();
                        }
                      }
                    }
                    if (isTextInputElement(container) && container.value.length) {
                      _b = this.createFontStyle(styles), fontFamily2 = _b[0], fontSize2 = _b[1];
                      baseline = this.fontMetrics.getMetrics(fontFamily2, fontSize2).baseline;
                      this.ctx.font = fontFamily2;
                      this.ctx.fillStyle = asString(styles.color);
                      this.ctx.textBaseline = "alphabetic";
                      this.ctx.textAlign = canvasTextAlign(container.styles.textAlign);
                      bounds = contentBox(container);
                      x = 0;
                      switch (container.styles.textAlign) {
                        case 1:
                          x += bounds.width / 2;
                          break;
                        case 2:
                          x += bounds.width;
                          break;
                      }
                      textBounds = bounds.add(x, 0, 0, -bounds.height / 2 + 1);
                      this.ctx.save();
                      this.path([
                        new Vector(bounds.left, bounds.top),
                        new Vector(bounds.left + bounds.width, bounds.top),
                        new Vector(bounds.left + bounds.width, bounds.top + bounds.height),
                        new Vector(bounds.left, bounds.top + bounds.height)
                      ]);
                      this.ctx.clip();
                      this.renderTextWithLetterSpacing(new TextBounds(container.value, textBounds), styles.letterSpacing, baseline);
                      this.ctx.restore();
                      this.ctx.textBaseline = "alphabetic";
                      this.ctx.textAlign = "left";
                    }
                    if (!contains(
                      container.styles.display,
                      2048
                      /* LIST_ITEM */
                    )) return [3, 20];
                    if (!(container.styles.listStyleImage !== null)) return [3, 19];
                    img = container.styles.listStyleImage;
                    if (!(img.type === 0)) return [3, 18];
                    image2 = void 0;
                    url = img.url;
                    _c.label = 15;
                  case 15:
                    _c.trys.push([15, 17, , 18]);
                    return [4, this.context.cache.match(url)];
                  case 16:
                    image2 = _c.sent();
                    this.ctx.drawImage(image2, container.bounds.left - (image2.width + 10), container.bounds.top);
                    return [3, 18];
                  case 17:
                    _c.sent();
                    this.context.logger.error("Error loading list-style-image " + url);
                    return [3, 18];
                  case 18:
                    return [3, 20];
                  case 19:
                    if (paint.listValue && container.styles.listStyleType !== -1) {
                      fontFamily2 = this.createFontStyle(styles)[0];
                      this.ctx.font = fontFamily2;
                      this.ctx.fillStyle = asString(styles.color);
                      this.ctx.textBaseline = "middle";
                      this.ctx.textAlign = "right";
                      bounds = new Bounds(container.bounds.left, container.bounds.top + getAbsoluteValue(container.styles.paddingTop, container.bounds.width), container.bounds.width, computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2 + 1);
                      this.renderTextWithLetterSpacing(new TextBounds(paint.listValue, bounds), styles.letterSpacing, computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2 + 2);
                      this.ctx.textBaseline = "bottom";
                      this.ctx.textAlign = "left";
                    }
                    _c.label = 20;
                  case 20:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          };
          CanvasRenderer2.prototype.renderStackContent = function(stack) {
            return __awaiter(this, void 0, void 0, function() {
              var _i, _a, child, _b, _c, child, _d, _e, child, _f, _g, child, _h, _j, child, _k, _l, child, _m, _o, child;
              return __generator(this, function(_p) {
                switch (_p.label) {
                  case 0:
                    if (contains(
                      stack.element.container.flags,
                      16
                      /* DEBUG_RENDER */
                    )) {
                      debugger;
                    }
                    return [4, this.renderNodeBackgroundAndBorders(stack.element)];
                  case 1:
                    _p.sent();
                    _i = 0, _a = stack.negativeZIndex;
                    _p.label = 2;
                  case 2:
                    if (!(_i < _a.length)) return [3, 5];
                    child = _a[_i];
                    return [4, this.renderStack(child)];
                  case 3:
                    _p.sent();
                    _p.label = 4;
                  case 4:
                    _i++;
                    return [3, 2];
                  case 5:
                    return [4, this.renderNodeContent(stack.element)];
                  case 6:
                    _p.sent();
                    _b = 0, _c = stack.nonInlineLevel;
                    _p.label = 7;
                  case 7:
                    if (!(_b < _c.length)) return [3, 10];
                    child = _c[_b];
                    return [4, this.renderNode(child)];
                  case 8:
                    _p.sent();
                    _p.label = 9;
                  case 9:
                    _b++;
                    return [3, 7];
                  case 10:
                    _d = 0, _e = stack.nonPositionedFloats;
                    _p.label = 11;
                  case 11:
                    if (!(_d < _e.length)) return [3, 14];
                    child = _e[_d];
                    return [4, this.renderStack(child)];
                  case 12:
                    _p.sent();
                    _p.label = 13;
                  case 13:
                    _d++;
                    return [3, 11];
                  case 14:
                    _f = 0, _g = stack.nonPositionedInlineLevel;
                    _p.label = 15;
                  case 15:
                    if (!(_f < _g.length)) return [3, 18];
                    child = _g[_f];
                    return [4, this.renderStack(child)];
                  case 16:
                    _p.sent();
                    _p.label = 17;
                  case 17:
                    _f++;
                    return [3, 15];
                  case 18:
                    _h = 0, _j = stack.inlineLevel;
                    _p.label = 19;
                  case 19:
                    if (!(_h < _j.length)) return [3, 22];
                    child = _j[_h];
                    return [4, this.renderNode(child)];
                  case 20:
                    _p.sent();
                    _p.label = 21;
                  case 21:
                    _h++;
                    return [3, 19];
                  case 22:
                    _k = 0, _l = stack.zeroOrAutoZIndexOrTransformedOrOpacity;
                    _p.label = 23;
                  case 23:
                    if (!(_k < _l.length)) return [3, 26];
                    child = _l[_k];
                    return [4, this.renderStack(child)];
                  case 24:
                    _p.sent();
                    _p.label = 25;
                  case 25:
                    _k++;
                    return [3, 23];
                  case 26:
                    _m = 0, _o = stack.positiveZIndex;
                    _p.label = 27;
                  case 27:
                    if (!(_m < _o.length)) return [3, 30];
                    child = _o[_m];
                    return [4, this.renderStack(child)];
                  case 28:
                    _p.sent();
                    _p.label = 29;
                  case 29:
                    _m++;
                    return [3, 27];
                  case 30:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          };
          CanvasRenderer2.prototype.mask = function(paths) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, 0);
            this.ctx.lineTo(this.canvas.width, 0);
            this.ctx.lineTo(this.canvas.width, this.canvas.height);
            this.ctx.lineTo(0, this.canvas.height);
            this.ctx.lineTo(0, 0);
            this.formatPath(paths.slice(0).reverse());
            this.ctx.closePath();
          };
          CanvasRenderer2.prototype.path = function(paths) {
            this.ctx.beginPath();
            this.formatPath(paths);
            this.ctx.closePath();
          };
          CanvasRenderer2.prototype.formatPath = function(paths) {
            var _this = this;
            paths.forEach(function(point, index) {
              var start = isBezierCurve(point) ? point.start : point;
              if (index === 0) {
                _this.ctx.moveTo(start.x, start.y);
              } else {
                _this.ctx.lineTo(start.x, start.y);
              }
              if (isBezierCurve(point)) {
                _this.ctx.bezierCurveTo(point.startControl.x, point.startControl.y, point.endControl.x, point.endControl.y, point.end.x, point.end.y);
              }
            });
          };
          CanvasRenderer2.prototype.renderRepeat = function(path, pattern, offsetX, offsetY) {
            this.path(path);
            this.ctx.fillStyle = pattern;
            this.ctx.translate(offsetX, offsetY);
            this.ctx.fill();
            this.ctx.translate(-offsetX, -offsetY);
          };
          CanvasRenderer2.prototype.resizeImage = function(image2, width, height) {
            var _a;
            if (image2.width === width && image2.height === height) {
              return image2;
            }
            var ownerDocument = (_a = this.canvas.ownerDocument) !== null && _a !== void 0 ? _a : document;
            var canvas = ownerDocument.createElement("canvas");
            canvas.width = Math.max(1, width);
            canvas.height = Math.max(1, height);
            var ctx = canvas.getContext("2d");
            ctx.drawImage(image2, 0, 0, image2.width, image2.height, 0, 0, width, height);
            return canvas;
          };
          CanvasRenderer2.prototype.renderBackgroundImage = function(container) {
            return __awaiter(this, void 0, void 0, function() {
              var index, _loop_1, this_1, _i, _a, backgroundImage2;
              return __generator(this, function(_b) {
                switch (_b.label) {
                  case 0:
                    index = container.styles.backgroundImage.length - 1;
                    _loop_1 = function(backgroundImage3) {
                      var image2, url, _c, path, x, y, width, height, pattern, _d, path, x, y, width, height, _e, lineLength, x0, x1, y0, y1, canvas, ctx, gradient_1, pattern, _f, path, left, top_1, width, height, position2, x, y, _g, rx, ry, radialGradient_1, midX, midY, f2, invF;
                      return __generator(this, function(_h) {
                        switch (_h.label) {
                          case 0:
                            if (!(backgroundImage3.type === 0)) return [3, 5];
                            image2 = void 0;
                            url = backgroundImage3.url;
                            _h.label = 1;
                          case 1:
                            _h.trys.push([1, 3, , 4]);
                            return [4, this_1.context.cache.match(url)];
                          case 2:
                            image2 = _h.sent();
                            return [3, 4];
                          case 3:
                            _h.sent();
                            this_1.context.logger.error("Error loading background-image " + url);
                            return [3, 4];
                          case 4:
                            if (image2) {
                              _c = calculateBackgroundRendering(container, index, [
                                image2.width,
                                image2.height,
                                image2.width / image2.height
                              ]), path = _c[0], x = _c[1], y = _c[2], width = _c[3], height = _c[4];
                              pattern = this_1.ctx.createPattern(this_1.resizeImage(image2, width, height), "repeat");
                              this_1.renderRepeat(path, pattern, x, y);
                            }
                            return [3, 6];
                          case 5:
                            if (isLinearGradient(backgroundImage3)) {
                              _d = calculateBackgroundRendering(container, index, [null, null, null]), path = _d[0], x = _d[1], y = _d[2], width = _d[3], height = _d[4];
                              _e = calculateGradientDirection(backgroundImage3.angle, width, height), lineLength = _e[0], x0 = _e[1], x1 = _e[2], y0 = _e[3], y1 = _e[4];
                              canvas = document.createElement("canvas");
                              canvas.width = width;
                              canvas.height = height;
                              ctx = canvas.getContext("2d");
                              gradient_1 = ctx.createLinearGradient(x0, y0, x1, y1);
                              processColorStops(backgroundImage3.stops, lineLength).forEach(function(colorStop) {
                                return gradient_1.addColorStop(colorStop.stop, asString(colorStop.color));
                              });
                              ctx.fillStyle = gradient_1;
                              ctx.fillRect(0, 0, width, height);
                              if (width > 0 && height > 0) {
                                pattern = this_1.ctx.createPattern(canvas, "repeat");
                                this_1.renderRepeat(path, pattern, x, y);
                              }
                            } else if (isRadialGradient(backgroundImage3)) {
                              _f = calculateBackgroundRendering(container, index, [
                                null,
                                null,
                                null
                              ]), path = _f[0], left = _f[1], top_1 = _f[2], width = _f[3], height = _f[4];
                              position2 = backgroundImage3.position.length === 0 ? [FIFTY_PERCENT] : backgroundImage3.position;
                              x = getAbsoluteValue(position2[0], width);
                              y = getAbsoluteValue(position2[position2.length - 1], height);
                              _g = calculateRadius(backgroundImage3, x, y, width, height), rx = _g[0], ry = _g[1];
                              if (rx > 0 && ry > 0) {
                                radialGradient_1 = this_1.ctx.createRadialGradient(left + x, top_1 + y, 0, left + x, top_1 + y, rx);
                                processColorStops(backgroundImage3.stops, rx * 2).forEach(function(colorStop) {
                                  return radialGradient_1.addColorStop(colorStop.stop, asString(colorStop.color));
                                });
                                this_1.path(path);
                                this_1.ctx.fillStyle = radialGradient_1;
                                if (rx !== ry) {
                                  midX = container.bounds.left + 0.5 * container.bounds.width;
                                  midY = container.bounds.top + 0.5 * container.bounds.height;
                                  f2 = ry / rx;
                                  invF = 1 / f2;
                                  this_1.ctx.save();
                                  this_1.ctx.translate(midX, midY);
                                  this_1.ctx.transform(1, 0, 0, f2, 0, 0);
                                  this_1.ctx.translate(-midX, -midY);
                                  this_1.ctx.fillRect(left, invF * (top_1 - midY) + midY, width, height * invF);
                                  this_1.ctx.restore();
                                } else {
                                  this_1.ctx.fill();
                                }
                              }
                            }
                            _h.label = 6;
                          case 6:
                            index--;
                            return [
                              2
                              /*return*/
                            ];
                        }
                      });
                    };
                    this_1 = this;
                    _i = 0, _a = container.styles.backgroundImage.slice(0).reverse();
                    _b.label = 1;
                  case 1:
                    if (!(_i < _a.length)) return [3, 4];
                    backgroundImage2 = _a[_i];
                    return [5, _loop_1(backgroundImage2)];
                  case 2:
                    _b.sent();
                    _b.label = 3;
                  case 3:
                    _i++;
                    return [3, 1];
                  case 4:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          };
          CanvasRenderer2.prototype.renderSolidBorder = function(color2, side, curvePoints) {
            return __awaiter(this, void 0, void 0, function() {
              return __generator(this, function(_a) {
                this.path(parsePathForBorder(curvePoints, side));
                this.ctx.fillStyle = asString(color2);
                this.ctx.fill();
                return [
                  2
                  /*return*/
                ];
              });
            });
          };
          CanvasRenderer2.prototype.renderDoubleBorder = function(color2, width, side, curvePoints) {
            return __awaiter(this, void 0, void 0, function() {
              var outerPaths, innerPaths;
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    if (!(width < 3)) return [3, 2];
                    return [4, this.renderSolidBorder(color2, side, curvePoints)];
                  case 1:
                    _a.sent();
                    return [
                      2
                      /*return*/
                    ];
                  case 2:
                    outerPaths = parsePathForBorderDoubleOuter(curvePoints, side);
                    this.path(outerPaths);
                    this.ctx.fillStyle = asString(color2);
                    this.ctx.fill();
                    innerPaths = parsePathForBorderDoubleInner(curvePoints, side);
                    this.path(innerPaths);
                    this.ctx.fill();
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          };
          CanvasRenderer2.prototype.renderNodeBackgroundAndBorders = function(paint) {
            return __awaiter(this, void 0, void 0, function() {
              var styles, hasBackground, borders, backgroundPaintingArea, side, _i, borders_1, border;
              var _this = this;
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    this.applyEffects(paint.getEffects(
                      2
                      /* BACKGROUND_BORDERS */
                    ));
                    styles = paint.container.styles;
                    hasBackground = !isTransparent(styles.backgroundColor) || styles.backgroundImage.length;
                    borders = [
                      { style: styles.borderTopStyle, color: styles.borderTopColor, width: styles.borderTopWidth },
                      { style: styles.borderRightStyle, color: styles.borderRightColor, width: styles.borderRightWidth },
                      { style: styles.borderBottomStyle, color: styles.borderBottomColor, width: styles.borderBottomWidth },
                      { style: styles.borderLeftStyle, color: styles.borderLeftColor, width: styles.borderLeftWidth }
                    ];
                    backgroundPaintingArea = calculateBackgroundCurvedPaintingArea(getBackgroundValueForIndex(styles.backgroundClip, 0), paint.curves);
                    if (!(hasBackground || styles.boxShadow.length)) return [3, 2];
                    this.ctx.save();
                    this.path(backgroundPaintingArea);
                    this.ctx.clip();
                    if (!isTransparent(styles.backgroundColor)) {
                      this.ctx.fillStyle = asString(styles.backgroundColor);
                      this.ctx.fill();
                    }
                    return [4, this.renderBackgroundImage(paint.container)];
                  case 1:
                    _a.sent();
                    this.ctx.restore();
                    styles.boxShadow.slice(0).reverse().forEach(function(shadow) {
                      _this.ctx.save();
                      var borderBoxArea = calculateBorderBoxPath(paint.curves);
                      var maskOffset = shadow.inset ? 0 : MASK_OFFSET;
                      var shadowPaintingArea = transformPath(borderBoxArea, -maskOffset + (shadow.inset ? 1 : -1) * shadow.spread.number, (shadow.inset ? 1 : -1) * shadow.spread.number, shadow.spread.number * (shadow.inset ? -2 : 2), shadow.spread.number * (shadow.inset ? -2 : 2));
                      if (shadow.inset) {
                        _this.path(borderBoxArea);
                        _this.ctx.clip();
                        _this.mask(shadowPaintingArea);
                      } else {
                        _this.mask(borderBoxArea);
                        _this.ctx.clip();
                        _this.path(shadowPaintingArea);
                      }
                      _this.ctx.shadowOffsetX = shadow.offsetX.number + maskOffset;
                      _this.ctx.shadowOffsetY = shadow.offsetY.number;
                      _this.ctx.shadowColor = asString(shadow.color);
                      _this.ctx.shadowBlur = shadow.blur.number;
                      _this.ctx.fillStyle = shadow.inset ? asString(shadow.color) : "rgba(0,0,0,1)";
                      _this.ctx.fill();
                      _this.ctx.restore();
                    });
                    _a.label = 2;
                  case 2:
                    side = 0;
                    _i = 0, borders_1 = borders;
                    _a.label = 3;
                  case 3:
                    if (!(_i < borders_1.length)) return [3, 13];
                    border = borders_1[_i];
                    if (!(border.style !== 0 && !isTransparent(border.color) && border.width > 0)) return [3, 11];
                    if (!(border.style === 2)) return [3, 5];
                    return [4, this.renderDashedDottedBorder(
                      border.color,
                      border.width,
                      side,
                      paint.curves,
                      2
                      /* DASHED */
                    )];
                  case 4:
                    _a.sent();
                    return [3, 11];
                  case 5:
                    if (!(border.style === 3)) return [3, 7];
                    return [4, this.renderDashedDottedBorder(
                      border.color,
                      border.width,
                      side,
                      paint.curves,
                      3
                      /* DOTTED */
                    )];
                  case 6:
                    _a.sent();
                    return [3, 11];
                  case 7:
                    if (!(border.style === 4)) return [3, 9];
                    return [4, this.renderDoubleBorder(border.color, border.width, side, paint.curves)];
                  case 8:
                    _a.sent();
                    return [3, 11];
                  case 9:
                    return [4, this.renderSolidBorder(border.color, side, paint.curves)];
                  case 10:
                    _a.sent();
                    _a.label = 11;
                  case 11:
                    side++;
                    _a.label = 12;
                  case 12:
                    _i++;
                    return [3, 3];
                  case 13:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            });
          };
          CanvasRenderer2.prototype.renderDashedDottedBorder = function(color2, width, side, curvePoints, style) {
            return __awaiter(this, void 0, void 0, function() {
              var strokePaths, boxPaths, startX, startY, endX, endY, length, dashLength, spaceLength, useLineDash, multiplier, numberOfDashes, minSpace, maxSpace, path1, path2, path1, path2;
              return __generator(this, function(_a) {
                this.ctx.save();
                strokePaths = parsePathForBorderStroke(curvePoints, side);
                boxPaths = parsePathForBorder(curvePoints, side);
                if (style === 2) {
                  this.path(boxPaths);
                  this.ctx.clip();
                }
                if (isBezierCurve(boxPaths[0])) {
                  startX = boxPaths[0].start.x;
                  startY = boxPaths[0].start.y;
                } else {
                  startX = boxPaths[0].x;
                  startY = boxPaths[0].y;
                }
                if (isBezierCurve(boxPaths[1])) {
                  endX = boxPaths[1].end.x;
                  endY = boxPaths[1].end.y;
                } else {
                  endX = boxPaths[1].x;
                  endY = boxPaths[1].y;
                }
                if (side === 0 || side === 2) {
                  length = Math.abs(startX - endX);
                } else {
                  length = Math.abs(startY - endY);
                }
                this.ctx.beginPath();
                if (style === 3) {
                  this.formatPath(strokePaths);
                } else {
                  this.formatPath(boxPaths.slice(0, 2));
                }
                dashLength = width < 3 ? width * 3 : width * 2;
                spaceLength = width < 3 ? width * 2 : width;
                if (style === 3) {
                  dashLength = width;
                  spaceLength = width;
                }
                useLineDash = true;
                if (length <= dashLength * 2) {
                  useLineDash = false;
                } else if (length <= dashLength * 2 + spaceLength) {
                  multiplier = length / (2 * dashLength + spaceLength);
                  dashLength *= multiplier;
                  spaceLength *= multiplier;
                } else {
                  numberOfDashes = Math.floor((length + spaceLength) / (dashLength + spaceLength));
                  minSpace = (length - numberOfDashes * dashLength) / (numberOfDashes - 1);
                  maxSpace = (length - (numberOfDashes + 1) * dashLength) / numberOfDashes;
                  spaceLength = maxSpace <= 0 || Math.abs(spaceLength - minSpace) < Math.abs(spaceLength - maxSpace) ? minSpace : maxSpace;
                }
                if (useLineDash) {
                  if (style === 3) {
                    this.ctx.setLineDash([0, dashLength + spaceLength]);
                  } else {
                    this.ctx.setLineDash([dashLength, spaceLength]);
                  }
                }
                if (style === 3) {
                  this.ctx.lineCap = "round";
                  this.ctx.lineWidth = width;
                } else {
                  this.ctx.lineWidth = width * 2 + 1.1;
                }
                this.ctx.strokeStyle = asString(color2);
                this.ctx.stroke();
                this.ctx.setLineDash([]);
                if (style === 2) {
                  if (isBezierCurve(boxPaths[0])) {
                    path1 = boxPaths[3];
                    path2 = boxPaths[0];
                    this.ctx.beginPath();
                    this.formatPath([new Vector(path1.end.x, path1.end.y), new Vector(path2.start.x, path2.start.y)]);
                    this.ctx.stroke();
                  }
                  if (isBezierCurve(boxPaths[1])) {
                    path1 = boxPaths[1];
                    path2 = boxPaths[2];
                    this.ctx.beginPath();
                    this.formatPath([new Vector(path1.end.x, path1.end.y), new Vector(path2.start.x, path2.start.y)]);
                    this.ctx.stroke();
                  }
                }
                this.ctx.restore();
                return [
                  2
                  /*return*/
                ];
              });
            });
          };
          CanvasRenderer2.prototype.render = function(element) {
            return __awaiter(this, void 0, void 0, function() {
              var stack;
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    if (this.options.backgroundColor) {
                      this.ctx.fillStyle = asString(this.options.backgroundColor);
                      this.ctx.fillRect(this.options.x, this.options.y, this.options.width, this.options.height);
                    }
                    stack = parseStackingContexts(element);
                    return [4, this.renderStack(stack)];
                  case 1:
                    _a.sent();
                    this.applyEffects([]);
                    return [2, this.canvas];
                }
              });
            });
          };
          return CanvasRenderer2;
        }(Renderer)
      );
      var isTextInputElement = function(container) {
        if (container instanceof TextareaElementContainer) {
          return true;
        } else if (container instanceof SelectElementContainer) {
          return true;
        } else if (container instanceof InputElementContainer && container.type !== RADIO && container.type !== CHECKBOX) {
          return true;
        }
        return false;
      };
      var calculateBackgroundCurvedPaintingArea = function(clip, curves) {
        switch (clip) {
          case 0:
            return calculateBorderBoxPath(curves);
          case 2:
            return calculateContentBoxPath(curves);
          case 1:
          default:
            return calculatePaddingBoxPath(curves);
        }
      };
      var canvasTextAlign = function(textAlign2) {
        switch (textAlign2) {
          case 1:
            return "center";
          case 2:
            return "right";
          case 0:
          default:
            return "left";
        }
      };
      var iOSBrokenFonts = ["-apple-system", "system-ui"];
      var fixIOSSystemFonts = function(fontFamilies) {
        return /iPhone OS 15_(0|1)/.test(window.navigator.userAgent) ? fontFamilies.filter(function(fontFamily2) {
          return iOSBrokenFonts.indexOf(fontFamily2) === -1;
        }) : fontFamilies;
      };
      var ForeignObjectRenderer = (
        /** @class */
        function(_super) {
          __extends(ForeignObjectRenderer2, _super);
          function ForeignObjectRenderer2(context, options) {
            var _this = _super.call(this, context, options) || this;
            _this.canvas = options.canvas ? options.canvas : document.createElement("canvas");
            _this.ctx = _this.canvas.getContext("2d");
            _this.options = options;
            _this.canvas.width = Math.floor(options.width * options.scale);
            _this.canvas.height = Math.floor(options.height * options.scale);
            _this.canvas.style.width = options.width + "px";
            _this.canvas.style.height = options.height + "px";
            _this.ctx.scale(_this.options.scale, _this.options.scale);
            _this.ctx.translate(-options.x, -options.y);
            _this.context.logger.debug("EXPERIMENTAL ForeignObject renderer initialized (" + options.width + "x" + options.height + " at " + options.x + "," + options.y + ") with scale " + options.scale);
            return _this;
          }
          ForeignObjectRenderer2.prototype.render = function(element) {
            return __awaiter(this, void 0, void 0, function() {
              var svg, img;
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    svg = createForeignObjectSVG(this.options.width * this.options.scale, this.options.height * this.options.scale, this.options.scale, this.options.scale, element);
                    return [4, loadSerializedSVG(svg)];
                  case 1:
                    img = _a.sent();
                    if (this.options.backgroundColor) {
                      this.ctx.fillStyle = asString(this.options.backgroundColor);
                      this.ctx.fillRect(0, 0, this.options.width * this.options.scale, this.options.height * this.options.scale);
                    }
                    this.ctx.drawImage(img, -this.options.x * this.options.scale, -this.options.y * this.options.scale);
                    return [2, this.canvas];
                }
              });
            });
          };
          return ForeignObjectRenderer2;
        }(Renderer)
      );
      var loadSerializedSVG = function(svg) {
        return new Promise(function(resolve, reject) {
          var img = new Image();
          img.onload = function() {
            resolve(img);
          };
          img.onerror = reject;
          img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
        });
      };
      var Logger = (
        /** @class */
        function() {
          function Logger2(_a) {
            var id = _a.id, enabled = _a.enabled;
            this.id = id;
            this.enabled = enabled;
            this.start = Date.now();
          }
          Logger2.prototype.debug = function() {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            if (this.enabled) {
              if (typeof window !== "undefined" && window.console && typeof console.debug === "function") {
                console.debug.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
              } else {
                this.info.apply(this, args);
              }
            }
          };
          Logger2.prototype.getTime = function() {
            return Date.now() - this.start;
          };
          Logger2.prototype.info = function() {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            if (this.enabled) {
              if (typeof window !== "undefined" && window.console && typeof console.info === "function") {
                console.info.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
              }
            }
          };
          Logger2.prototype.warn = function() {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            if (this.enabled) {
              if (typeof window !== "undefined" && window.console && typeof console.warn === "function") {
                console.warn.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
              } else {
                this.info.apply(this, args);
              }
            }
          };
          Logger2.prototype.error = function() {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            if (this.enabled) {
              if (typeof window !== "undefined" && window.console && typeof console.error === "function") {
                console.error.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
              } else {
                this.info.apply(this, args);
              }
            }
          };
          Logger2.instances = {};
          return Logger2;
        }()
      );
      var Context = (
        /** @class */
        function() {
          function Context2(options, windowBounds) {
            var _a;
            this.windowBounds = windowBounds;
            this.instanceName = "#" + Context2.instanceCount++;
            this.logger = new Logger({ id: this.instanceName, enabled: options.logging });
            this.cache = (_a = options.cache) !== null && _a !== void 0 ? _a : new Cache(this, options);
          }
          Context2.instanceCount = 1;
          return Context2;
        }()
      );
      var html2canvas2 = function(element, options) {
        if (options === void 0) {
          options = {};
        }
        return renderElement(element, options);
      };
      if (typeof window !== "undefined") {
        CacheStorage.setContext(window);
      }
      var renderElement = function(element, opts) {
        return __awaiter(void 0, void 0, void 0, function() {
          var ownerDocument, defaultView, resourceOptions, contextOptions, windowOptions, windowBounds, context, foreignObjectRendering, cloneOptions, documentCloner, clonedElement, container, _a, width, height, left, top, backgroundColor2, renderOptions, canvas, renderer, root, renderer;
          var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
          return __generator(this, function(_u) {
            switch (_u.label) {
              case 0:
                if (!element || typeof element !== "object") {
                  return [2, Promise.reject("Invalid element provided as first argument")];
                }
                ownerDocument = element.ownerDocument;
                if (!ownerDocument) {
                  throw new Error("Element is not attached to a Document");
                }
                defaultView = ownerDocument.defaultView;
                if (!defaultView) {
                  throw new Error("Document is not attached to a Window");
                }
                resourceOptions = {
                  allowTaint: (_b = opts.allowTaint) !== null && _b !== void 0 ? _b : false,
                  imageTimeout: (_c = opts.imageTimeout) !== null && _c !== void 0 ? _c : 15e3,
                  proxy: opts.proxy,
                  useCORS: (_d = opts.useCORS) !== null && _d !== void 0 ? _d : false
                };
                contextOptions = __assign({ logging: (_e = opts.logging) !== null && _e !== void 0 ? _e : true, cache: opts.cache }, resourceOptions);
                windowOptions = {
                  windowWidth: (_f = opts.windowWidth) !== null && _f !== void 0 ? _f : defaultView.innerWidth,
                  windowHeight: (_g = opts.windowHeight) !== null && _g !== void 0 ? _g : defaultView.innerHeight,
                  scrollX: (_h = opts.scrollX) !== null && _h !== void 0 ? _h : defaultView.pageXOffset,
                  scrollY: (_j = opts.scrollY) !== null && _j !== void 0 ? _j : defaultView.pageYOffset
                };
                windowBounds = new Bounds(windowOptions.scrollX, windowOptions.scrollY, windowOptions.windowWidth, windowOptions.windowHeight);
                context = new Context(contextOptions, windowBounds);
                foreignObjectRendering = (_k = opts.foreignObjectRendering) !== null && _k !== void 0 ? _k : false;
                cloneOptions = {
                  allowTaint: (_l = opts.allowTaint) !== null && _l !== void 0 ? _l : false,
                  onclone: opts.onclone,
                  ignoreElements: opts.ignoreElements,
                  inlineImages: foreignObjectRendering,
                  copyStyles: foreignObjectRendering
                };
                context.logger.debug("Starting document clone with size " + windowBounds.width + "x" + windowBounds.height + " scrolled to " + -windowBounds.left + "," + -windowBounds.top);
                documentCloner = new DocumentCloner(context, element, cloneOptions);
                clonedElement = documentCloner.clonedReferenceElement;
                if (!clonedElement) {
                  return [2, Promise.reject("Unable to find element in cloned iframe")];
                }
                return [4, documentCloner.toIFrame(ownerDocument, windowBounds)];
              case 1:
                container = _u.sent();
                _a = isBodyElement(clonedElement) || isHTMLElement(clonedElement) ? parseDocumentSize(clonedElement.ownerDocument) : parseBounds(context, clonedElement), width = _a.width, height = _a.height, left = _a.left, top = _a.top;
                backgroundColor2 = parseBackgroundColor(context, clonedElement, opts.backgroundColor);
                renderOptions = {
                  canvas: opts.canvas,
                  backgroundColor: backgroundColor2,
                  scale: (_o = (_m = opts.scale) !== null && _m !== void 0 ? _m : defaultView.devicePixelRatio) !== null && _o !== void 0 ? _o : 1,
                  x: ((_p = opts.x) !== null && _p !== void 0 ? _p : 0) + left,
                  y: ((_q = opts.y) !== null && _q !== void 0 ? _q : 0) + top,
                  width: (_r = opts.width) !== null && _r !== void 0 ? _r : Math.ceil(width),
                  height: (_s = opts.height) !== null && _s !== void 0 ? _s : Math.ceil(height)
                };
                if (!foreignObjectRendering) return [3, 3];
                context.logger.debug("Document cloned, using foreign object rendering");
                renderer = new ForeignObjectRenderer(context, renderOptions);
                return [4, renderer.render(clonedElement)];
              case 2:
                canvas = _u.sent();
                return [3, 5];
              case 3:
                context.logger.debug("Document cloned, element located at " + left + "," + top + " with size " + width + "x" + height + " using computed rendering");
                context.logger.debug("Starting DOM parsing");
                root = parseTree(context, clonedElement);
                if (backgroundColor2 === root.styles.backgroundColor) {
                  root.styles.backgroundColor = COLORS.TRANSPARENT;
                }
                context.logger.debug("Starting renderer for element at " + renderOptions.x + "," + renderOptions.y + " with size " + renderOptions.width + "x" + renderOptions.height);
                renderer = new CanvasRenderer(context, renderOptions);
                return [4, renderer.render(root)];
              case 4:
                canvas = _u.sent();
                _u.label = 5;
              case 5:
                if ((_t = opts.removeContainer) !== null && _t !== void 0 ? _t : true) {
                  if (!DocumentCloner.destroy(container)) {
                    context.logger.error("Cannot detach cloned iframe as it is not in the DOM anymore");
                  }
                }
                context.logger.debug("Finished rendering");
                return [2, canvas];
            }
          });
        });
      };
      var parseBackgroundColor = function(context, element, backgroundColorOverride) {
        var ownerDocument = element.ownerDocument;
        var documentBackgroundColor = ownerDocument.documentElement ? parseColor(context, getComputedStyle(ownerDocument.documentElement).backgroundColor) : COLORS.TRANSPARENT;
        var bodyBackgroundColor = ownerDocument.body ? parseColor(context, getComputedStyle(ownerDocument.body).backgroundColor) : COLORS.TRANSPARENT;
        var defaultBackgroundColor = typeof backgroundColorOverride === "string" ? parseColor(context, backgroundColorOverride) : backgroundColorOverride === null ? COLORS.TRANSPARENT : 4294967295;
        return element === ownerDocument.documentElement ? isTransparent(documentBackgroundColor) ? isTransparent(bodyBackgroundColor) ? defaultBackgroundColor : bodyBackgroundColor : documentBackgroundColor : defaultBackgroundColor;
      };
      return html2canvas2;
    });
  }
});

// node_modules/react/cjs/react-jsx-runtime.production.min.js
var require_react_jsx_runtime_production_min = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports2) {
    "use strict";
    var f = require_react();
    var k2 = Symbol.for("react.element");
    var l = Symbol.for("react.fragment");
    var m = Object.prototype.hasOwnProperty;
    var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
    var p = { key: true, ref: true, __self: true, __source: true };
    function q(c2, a, g) {
      var b, d = {}, e = null, h = null;
      void 0 !== g && (e = "" + g);
      void 0 !== a.key && (e = "" + a.key);
      void 0 !== a.ref && (h = a.ref);
      for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
      if (c2 && c2.defaultProps) for (b in a = c2.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
      return { $$typeof: k2, type: c2, key: e, ref: h, props: d, _owner: n.current };
    }
    exports2.Fragment = l;
    exports2.jsx = q;
    exports2.jsxs = q;
  }
});

// node_modules/react/cjs/react-jsx-runtime.development.js
var require_react_jsx_runtime_development = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.development.js"(exports2) {
    "use strict";
    if (process.env.NODE_ENV !== "production") {
      (function() {
        "use strict";
        var React2 = require_react();
        var REACT_ELEMENT_TYPE = Symbol.for("react.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_PROVIDER_TYPE = Symbol.for("react.provider");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var REACT_OFFSCREEN_TYPE = Symbol.for("react.offscreen");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = "@@iterator";
        function getIteratorFn(maybeIterable) {
          if (maybeIterable === null || typeof maybeIterable !== "object") {
            return null;
          }
          var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
          if (typeof maybeIterator === "function") {
            return maybeIterator;
          }
          return null;
        }
        var ReactSharedInternals = React2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        function error(format) {
          {
            {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }
              printWarning("error", format, args);
            }
          }
        }
        function printWarning(level, format, args) {
          {
            var ReactDebugCurrentFrame2 = ReactSharedInternals.ReactDebugCurrentFrame;
            var stack = ReactDebugCurrentFrame2.getStackAddendum();
            if (stack !== "") {
              format += "%s";
              args = args.concat([stack]);
            }
            var argsWithFormat = args.map(function(item) {
              return String(item);
            });
            argsWithFormat.unshift("Warning: " + format);
            Function.prototype.apply.call(console[level], console, argsWithFormat);
          }
        }
        var enableScopeAPI = false;
        var enableCacheElement = false;
        var enableTransitionTracing = false;
        var enableLegacyHidden = false;
        var enableDebugTracing = false;
        var REACT_MODULE_REFERENCE;
        {
          REACT_MODULE_REFERENCE = Symbol.for("react.module.reference");
        }
        function isValidElementType(type) {
          if (typeof type === "string" || typeof type === "function") {
            return true;
          }
          if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
            return true;
          }
          if (typeof type === "object" && type !== null) {
            if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
            // types supported by any Flight configuration anywhere since
            // we don't know which Flight build this will end up being used
            // with.
            type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== void 0) {
              return true;
            }
          }
          return false;
        }
        function getWrappedName(outerType, innerType, wrapperName) {
          var displayName = outerType.displayName;
          if (displayName) {
            return displayName;
          }
          var functionName = innerType.displayName || innerType.name || "";
          return functionName !== "" ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
          return type.displayName || "Context";
        }
        function getComponentNameFromType(type) {
          if (type == null) {
            return null;
          }
          {
            if (typeof type.tag === "number") {
              error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
          }
          if (typeof type === "function") {
            return type.displayName || type.name || null;
          }
          if (typeof type === "string") {
            return type;
          }
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                var context = type;
                return getContextName(context) + ".Consumer";
              case REACT_PROVIDER_TYPE:
                var provider = type;
                return getContextName(provider._context) + ".Provider";
              case REACT_FORWARD_REF_TYPE:
                return getWrappedName(type, type.render, "ForwardRef");
              case REACT_MEMO_TYPE:
                var outerName = type.displayName || null;
                if (outerName !== null) {
                  return outerName;
                }
                return getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return getComponentNameFromType(init(payload));
                } catch (x) {
                  return null;
                }
              }
            }
          }
          return null;
        }
        var assign = Object.assign;
        var disabledDepth = 0;
        var prevLog;
        var prevInfo;
        var prevWarn;
        var prevError;
        var prevGroup;
        var prevGroupCollapsed;
        var prevGroupEnd;
        function disabledLog() {
        }
        disabledLog.__reactDisabledLog = true;
        function disableLogs() {
          {
            if (disabledDepth === 0) {
              prevLog = console.log;
              prevInfo = console.info;
              prevWarn = console.warn;
              prevError = console.error;
              prevGroup = console.group;
              prevGroupCollapsed = console.groupCollapsed;
              prevGroupEnd = console.groupEnd;
              var props = {
                configurable: true,
                enumerable: true,
                value: disabledLog,
                writable: true
              };
              Object.defineProperties(console, {
                info: props,
                log: props,
                warn: props,
                error: props,
                group: props,
                groupCollapsed: props,
                groupEnd: props
              });
            }
            disabledDepth++;
          }
        }
        function reenableLogs() {
          {
            disabledDepth--;
            if (disabledDepth === 0) {
              var props = {
                configurable: true,
                enumerable: true,
                writable: true
              };
              Object.defineProperties(console, {
                log: assign({}, props, {
                  value: prevLog
                }),
                info: assign({}, props, {
                  value: prevInfo
                }),
                warn: assign({}, props, {
                  value: prevWarn
                }),
                error: assign({}, props, {
                  value: prevError
                }),
                group: assign({}, props, {
                  value: prevGroup
                }),
                groupCollapsed: assign({}, props, {
                  value: prevGroupCollapsed
                }),
                groupEnd: assign({}, props, {
                  value: prevGroupEnd
                })
              });
            }
            if (disabledDepth < 0) {
              error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
            }
          }
        }
        var ReactCurrentDispatcher = ReactSharedInternals.ReactCurrentDispatcher;
        var prefix;
        function describeBuiltInComponentFrame(name, source, ownerFn) {
          {
            if (prefix === void 0) {
              try {
                throw Error();
              } catch (x) {
                var match = x.stack.trim().match(/\n( *(at )?)/);
                prefix = match && match[1] || "";
              }
            }
            return "\n" + prefix + name;
          }
        }
        var reentry = false;
        var componentFrameCache;
        {
          var PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
          componentFrameCache = new PossiblyWeakMap();
        }
        function describeNativeComponentFrame(fn, construct) {
          if (!fn || reentry) {
            return "";
          }
          {
            var frame = componentFrameCache.get(fn);
            if (frame !== void 0) {
              return frame;
            }
          }
          var control;
          reentry = true;
          var previousPrepareStackTrace = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          var previousDispatcher;
          {
            previousDispatcher = ReactCurrentDispatcher.current;
            ReactCurrentDispatcher.current = null;
            disableLogs();
          }
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if (typeof Reflect === "object" && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x) {
                  control = x;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                control = x;
              }
              fn();
            }
          } catch (sample) {
            if (sample && control && typeof sample.stack === "string") {
              var sampleLines = sample.stack.split("\n");
              var controlLines = control.stack.split("\n");
              var s = sampleLines.length - 1;
              var c2 = controlLines.length - 1;
              while (s >= 1 && c2 >= 0 && sampleLines[s] !== controlLines[c2]) {
                c2--;
              }
              for (; s >= 1 && c2 >= 0; s--, c2--) {
                if (sampleLines[s] !== controlLines[c2]) {
                  if (s !== 1 || c2 !== 1) {
                    do {
                      s--;
                      c2--;
                      if (c2 < 0 || sampleLines[s] !== controlLines[c2]) {
                        var _frame = "\n" + sampleLines[s].replace(" at new ", " at ");
                        if (fn.displayName && _frame.includes("<anonymous>")) {
                          _frame = _frame.replace("<anonymous>", fn.displayName);
                        }
                        {
                          if (typeof fn === "function") {
                            componentFrameCache.set(fn, _frame);
                          }
                        }
                        return _frame;
                      }
                    } while (s >= 1 && c2 >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            reentry = false;
            {
              ReactCurrentDispatcher.current = previousDispatcher;
              reenableLogs();
            }
            Error.prepareStackTrace = previousPrepareStackTrace;
          }
          var name = fn ? fn.displayName || fn.name : "";
          var syntheticFrame = name ? describeBuiltInComponentFrame(name) : "";
          {
            if (typeof fn === "function") {
              componentFrameCache.set(fn, syntheticFrame);
            }
          }
          return syntheticFrame;
        }
        function describeFunctionComponentFrame(fn, source, ownerFn) {
          {
            return describeNativeComponentFrame(fn, false);
          }
        }
        function shouldConstruct(Component) {
          var prototype = Component.prototype;
          return !!(prototype && prototype.isReactComponent);
        }
        function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
          if (type == null) {
            return "";
          }
          if (typeof type === "function") {
            {
              return describeNativeComponentFrame(type, shouldConstruct(type));
            }
          }
          if (typeof type === "string") {
            return describeBuiltInComponentFrame(type);
          }
          switch (type) {
            case REACT_SUSPENSE_TYPE:
              return describeBuiltInComponentFrame("Suspense");
            case REACT_SUSPENSE_LIST_TYPE:
              return describeBuiltInComponentFrame("SuspenseList");
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);
              case REACT_MEMO_TYPE:
                return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return describeUnknownElementTypeFrameInDEV(init(payload), source, ownerFn);
                } catch (x) {
                }
              }
            }
          }
          return "";
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var loggedTypeFailures = {};
        var ReactDebugCurrentFrame = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame.setExtraStackFrame(null);
            }
          }
        }
        function checkPropTypes(typeSpecs, values, location, componentName, element) {
          {
            var has = Function.call.bind(hasOwnProperty);
            for (var typeSpecName in typeSpecs) {
              if (has(typeSpecs, typeSpecName)) {
                var error$1 = void 0;
                try {
                  if (typeof typeSpecs[typeSpecName] !== "function") {
                    var err = Error((componentName || "React class") + ": " + location + " type `" + typeSpecName + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof typeSpecs[typeSpecName] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                    err.name = "Invariant Violation";
                    throw err;
                  }
                  error$1 = typeSpecs[typeSpecName](values, typeSpecName, componentName, location, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
                } catch (ex) {
                  error$1 = ex;
                }
                if (error$1 && !(error$1 instanceof Error)) {
                  setCurrentlyValidatingElement(element);
                  error("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", componentName || "React class", location, typeSpecName, typeof error$1);
                  setCurrentlyValidatingElement(null);
                }
                if (error$1 instanceof Error && !(error$1.message in loggedTypeFailures)) {
                  loggedTypeFailures[error$1.message] = true;
                  setCurrentlyValidatingElement(element);
                  error("Failed %s type: %s", location, error$1.message);
                  setCurrentlyValidatingElement(null);
                }
              }
            }
          }
        }
        var isArrayImpl = Array.isArray;
        function isArray(a) {
          return isArrayImpl(a);
        }
        function typeName(value) {
          {
            var hasToStringTag = typeof Symbol === "function" && Symbol.toStringTag;
            var type = hasToStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            return type;
          }
        }
        function willCoercionThrow(value) {
          {
            try {
              testStringCoercion(value);
              return false;
            } catch (e) {
              return true;
            }
          }
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          {
            if (willCoercionThrow(value)) {
              error("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", typeName(value));
              return testStringCoercion(value);
            }
          }
        }
        var ReactCurrentOwner = ReactSharedInternals.ReactCurrentOwner;
        var RESERVED_PROPS = {
          key: true,
          ref: true,
          __self: true,
          __source: true
        };
        var specialPropKeyWarningShown;
        var specialPropRefWarningShown;
        var didWarnAboutStringRefs;
        {
          didWarnAboutStringRefs = {};
        }
        function hasValidRef(config) {
          {
            if (hasOwnProperty.call(config, "ref")) {
              var getter = Object.getOwnPropertyDescriptor(config, "ref").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.ref !== void 0;
        }
        function hasValidKey(config) {
          {
            if (hasOwnProperty.call(config, "key")) {
              var getter = Object.getOwnPropertyDescriptor(config, "key").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.key !== void 0;
        }
        function warnIfStringRefCannotBeAutoConverted(config, self2) {
          {
            if (typeof config.ref === "string" && ReactCurrentOwner.current && self2 && ReactCurrentOwner.current.stateNode !== self2) {
              var componentName = getComponentNameFromType(ReactCurrentOwner.current.type);
              if (!didWarnAboutStringRefs[componentName]) {
                error('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', getComponentNameFromType(ReactCurrentOwner.current.type), config.ref);
                didWarnAboutStringRefs[componentName] = true;
              }
            }
          }
        }
        function defineKeyPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingKey = function() {
              if (!specialPropKeyWarningShown) {
                specialPropKeyWarningShown = true;
                error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingKey.isReactWarning = true;
            Object.defineProperty(props, "key", {
              get: warnAboutAccessingKey,
              configurable: true
            });
          }
        }
        function defineRefPropWarningGetter(props, displayName) {
          {
            var warnAboutAccessingRef = function() {
              if (!specialPropRefWarningShown) {
                specialPropRefWarningShown = true;
                error("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            };
            warnAboutAccessingRef.isReactWarning = true;
            Object.defineProperty(props, "ref", {
              get: warnAboutAccessingRef,
              configurable: true
            });
          }
        }
        var ReactElement = function(type, key, ref, self2, source, owner, props) {
          var element = {
            // This tag allows us to uniquely identify this as a React Element
            $$typeof: REACT_ELEMENT_TYPE,
            // Built-in properties that belong on the element
            type,
            key,
            ref,
            props,
            // Record the component responsible for creating this element.
            _owner: owner
          };
          {
            element._store = {};
            Object.defineProperty(element._store, "validated", {
              configurable: false,
              enumerable: false,
              writable: true,
              value: false
            });
            Object.defineProperty(element, "_self", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: self2
            });
            Object.defineProperty(element, "_source", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: source
            });
            if (Object.freeze) {
              Object.freeze(element.props);
              Object.freeze(element);
            }
          }
          return element;
        };
        function jsxDEV(type, config, maybeKey, source, self2) {
          {
            var propName;
            var props = {};
            var key = null;
            var ref = null;
            if (maybeKey !== void 0) {
              {
                checkKeyStringCoercion(maybeKey);
              }
              key = "" + maybeKey;
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            if (hasValidRef(config)) {
              ref = config.ref;
              warnIfStringRefCannotBeAutoConverted(config, self2);
            }
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                props[propName] = config[propName];
              }
            }
            if (type && type.defaultProps) {
              var defaultProps = type.defaultProps;
              for (propName in defaultProps) {
                if (props[propName] === void 0) {
                  props[propName] = defaultProps[propName];
                }
              }
            }
            if (key || ref) {
              var displayName = typeof type === "function" ? type.displayName || type.name || "Unknown" : type;
              if (key) {
                defineKeyPropWarningGetter(props, displayName);
              }
              if (ref) {
                defineRefPropWarningGetter(props, displayName);
              }
            }
            return ReactElement(type, key, ref, self2, source, ReactCurrentOwner.current, props);
          }
        }
        var ReactCurrentOwner$1 = ReactSharedInternals.ReactCurrentOwner;
        var ReactDebugCurrentFrame$1 = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement$1(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame$1.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame$1.setExtraStackFrame(null);
            }
          }
        }
        var propTypesMisspellWarningShown;
        {
          propTypesMisspellWarningShown = false;
        }
        function isValidElement(object) {
          {
            return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
          }
        }
        function getDeclarationErrorAddendum() {
          {
            if (ReactCurrentOwner$1.current) {
              var name = getComponentNameFromType(ReactCurrentOwner$1.current.type);
              if (name) {
                return "\n\nCheck the render method of `" + name + "`.";
              }
            }
            return "";
          }
        }
        function getSourceInfoErrorAddendum(source) {
          {
            if (source !== void 0) {
              var fileName = source.fileName.replace(/^.*[\\\/]/, "");
              var lineNumber = source.lineNumber;
              return "\n\nCheck your code at " + fileName + ":" + lineNumber + ".";
            }
            return "";
          }
        }
        var ownerHasKeyUseWarning = {};
        function getCurrentComponentErrorInfo(parentType) {
          {
            var info = getDeclarationErrorAddendum();
            if (!info) {
              var parentName = typeof parentType === "string" ? parentType : parentType.displayName || parentType.name;
              if (parentName) {
                info = "\n\nCheck the top-level render call using <" + parentName + ">.";
              }
            }
            return info;
          }
        }
        function validateExplicitKey(element, parentType) {
          {
            if (!element._store || element._store.validated || element.key != null) {
              return;
            }
            element._store.validated = true;
            var currentComponentErrorInfo = getCurrentComponentErrorInfo(parentType);
            if (ownerHasKeyUseWarning[currentComponentErrorInfo]) {
              return;
            }
            ownerHasKeyUseWarning[currentComponentErrorInfo] = true;
            var childOwner = "";
            if (element && element._owner && element._owner !== ReactCurrentOwner$1.current) {
              childOwner = " It was passed a child from " + getComponentNameFromType(element._owner.type) + ".";
            }
            setCurrentlyValidatingElement$1(element);
            error('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', currentComponentErrorInfo, childOwner);
            setCurrentlyValidatingElement$1(null);
          }
        }
        function validateChildKeys(node, parentType) {
          {
            if (typeof node !== "object") {
              return;
            }
            if (isArray(node)) {
              for (var i = 0; i < node.length; i++) {
                var child = node[i];
                if (isValidElement(child)) {
                  validateExplicitKey(child, parentType);
                }
              }
            } else if (isValidElement(node)) {
              if (node._store) {
                node._store.validated = true;
              }
            } else if (node) {
              var iteratorFn = getIteratorFn(node);
              if (typeof iteratorFn === "function") {
                if (iteratorFn !== node.entries) {
                  var iterator = iteratorFn.call(node);
                  var step;
                  while (!(step = iterator.next()).done) {
                    if (isValidElement(step.value)) {
                      validateExplicitKey(step.value, parentType);
                    }
                  }
                }
              }
            }
          }
        }
        function validatePropTypes(element) {
          {
            var type = element.type;
            if (type === null || type === void 0 || typeof type === "string") {
              return;
            }
            var propTypes;
            if (typeof type === "function") {
              propTypes = type.propTypes;
            } else if (typeof type === "object" && (type.$$typeof === REACT_FORWARD_REF_TYPE || // Note: Memo only checks outer props here.
            // Inner props are checked in the reconciler.
            type.$$typeof === REACT_MEMO_TYPE)) {
              propTypes = type.propTypes;
            } else {
              return;
            }
            if (propTypes) {
              var name = getComponentNameFromType(type);
              checkPropTypes(propTypes, element.props, "prop", name, element);
            } else if (type.PropTypes !== void 0 && !propTypesMisspellWarningShown) {
              propTypesMisspellWarningShown = true;
              var _name = getComponentNameFromType(type);
              error("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", _name || "Unknown");
            }
            if (typeof type.getDefaultProps === "function" && !type.getDefaultProps.isReactClassApproved) {
              error("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
            }
          }
        }
        function validateFragmentProps(fragment) {
          {
            var keys = Object.keys(fragment.props);
            for (var i = 0; i < keys.length; i++) {
              var key = keys[i];
              if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);
                error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", key);
                setCurrentlyValidatingElement$1(null);
                break;
              }
            }
            if (fragment.ref !== null) {
              setCurrentlyValidatingElement$1(fragment);
              error("Invalid attribute `ref` supplied to `React.Fragment`.");
              setCurrentlyValidatingElement$1(null);
            }
          }
        }
        var didWarnAboutKeySpread = {};
        function jsxWithValidation(type, props, key, isStaticChildren, source, self2) {
          {
            var validType = isValidElementType(type);
            if (!validType) {
              var info = "";
              if (type === void 0 || typeof type === "object" && type !== null && Object.keys(type).length === 0) {
                info += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
              }
              var sourceInfo = getSourceInfoErrorAddendum(source);
              if (sourceInfo) {
                info += sourceInfo;
              } else {
                info += getDeclarationErrorAddendum();
              }
              var typeString;
              if (type === null) {
                typeString = "null";
              } else if (isArray(type)) {
                typeString = "array";
              } else if (type !== void 0 && type.$$typeof === REACT_ELEMENT_TYPE) {
                typeString = "<" + (getComponentNameFromType(type.type) || "Unknown") + " />";
                info = " Did you accidentally export a JSX literal instead of a component?";
              } else {
                typeString = typeof type;
              }
              error("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", typeString, info);
            }
            var element = jsxDEV(type, props, key, source, self2);
            if (element == null) {
              return element;
            }
            if (validType) {
              var children = props.children;
              if (children !== void 0) {
                if (isStaticChildren) {
                  if (isArray(children)) {
                    for (var i = 0; i < children.length; i++) {
                      validateChildKeys(children[i], type);
                    }
                    if (Object.freeze) {
                      Object.freeze(children);
                    }
                  } else {
                    error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
                  }
                } else {
                  validateChildKeys(children, type);
                }
              }
            }
            {
              if (hasOwnProperty.call(props, "key")) {
                var componentName = getComponentNameFromType(type);
                var keys = Object.keys(props).filter(function(k2) {
                  return k2 !== "key";
                });
                var beforeExample = keys.length > 0 ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
                if (!didWarnAboutKeySpread[componentName + beforeExample]) {
                  var afterExample = keys.length > 0 ? "{" + keys.join(": ..., ") + ": ...}" : "{}";
                  error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', beforeExample, componentName, afterExample, componentName);
                  didWarnAboutKeySpread[componentName + beforeExample] = true;
                }
              }
            }
            if (type === REACT_FRAGMENT_TYPE) {
              validateFragmentProps(element);
            } else {
              validatePropTypes(element);
            }
            return element;
          }
        }
        function jsxWithValidationStatic(type, props, key) {
          {
            return jsxWithValidation(type, props, key, true);
          }
        }
        function jsxWithValidationDynamic(type, props, key) {
          {
            return jsxWithValidation(type, props, key, false);
          }
        }
        var jsx2 = jsxWithValidationDynamic;
        var jsxs2 = jsxWithValidationStatic;
        exports2.Fragment = REACT_FRAGMENT_TYPE;
        exports2.jsx = jsx2;
        exports2.jsxs = jsxs2;
      })();
    }
  }
});

// node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/react/jsx-runtime.js"(exports2, module2) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module2.exports = require_react_jsx_runtime_production_min();
    } else {
      module2.exports = require_react_jsx_runtime_development();
    }
  }
});

// src/UnivCompare.tsx
var import_react = __toESM(require_react());
var import_html2canvas = __toESM(require_html2canvas());
var import_jsx_runtime = __toESM(require_jsx_runtime());
var UNIVERSITY_DATA = [
  {
    "id": "tokyo-bun1",
    "univ": "\u6771\u4EAC\u5927\u5B66",
    "univShort": "\u6771\u5927",
    "faculty": "\u6587\u79D1\u4E00\u985E",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u79D1\u985E\u5225\u52DF\u96C6\uFF08\u524D\u671F\uFF09",
    "quota": 387,
    "quotaNote": "\u5165\u5B66\u5F8C2\u5E74\u9593\u306F\u6559\u990A\u5B66\u90E8\u30013\u5E74\u6B21\u304B\u3089\u9032\u5B66\u9078\u629E\u3067\u5B66\u90E8\u3078",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u6570200 \u7406100 \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192110\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u56FD120\u30FB\u657080\u30FB\u5730\u6B74120(2\u79D1\u76EE)\u30FB\u5916120",
    "nijiNote": "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 325.01,
        "avg": 352.7684
      },
      {
        "year": 2025,
        "min": 336.29,
        "avg": 359.7405
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u8A18\u8FF0\uFF08\u56FD\u30FB\u5730\u6B74\u30FB\u82F1\uFF09\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5730\u6B742\u79D1\u76EE\u3092\u6DF1\u304F\u8AD6\u8FF0\u3067\u304D\u308B\u4EBA",
      "\u5171\u30C6\u306E\u6BD4\u91CD\u304C\u5C0F\u3055\u3044\u65B9\u304C\u826F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D042.5\u500D\u306B\u9054\u3057\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD\uFF08\u5927\u5B66\u516C\u8868\u306E\u4E88\u5B9A\u500D\u7387\uFF09",
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u63DB\u7B97\uFF08\u5727\u7E2E\u914D\u70B9\uFF09\u3057\u30012\u6B21440\u70B9\u3068\u5408\u7B97\u3057\u3066550\u70B9\u6E80\u70B9\u3067\u5224\u5B9A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\uFF08\u4EE4\u548C9\u5E74\u5EA6\u52DF\u96C6\u8981\u9805 \u5225\u7D19\uFF09\u306E550\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9",
      "2027\u5E74\u5EA6\u306F\u52DF\u96C6\u4EBA\u54E1\u304C387\u4EBA\uFF082026\u5E74\u5EA6\u306F401\u4EBA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-bun2",
    "univ": "\u6771\u4EAC\u5927\u5B66",
    "univShort": "\u6771\u5927",
    "faculty": "\u6587\u79D1\u4E8C\u985E",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u79D1\u985E\u5225\u52DF\u96C6\uFF08\u524D\u671F\uFF09",
    "quota": 341,
    "quotaNote": "\u5165\u5B66\u5F8C2\u5E74\u9593\u306F\u6559\u990A\u5B66\u90E8\u30013\u5E74\u6B21\u304B\u3089\u9032\u5B66\u9078\u629E\u3067\u5B66\u90E8\u3078",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u6570200 \u7406100 \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192110\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u56FD120\u30FB\u657080\u30FB\u5730\u6B74120(2\u79D1\u76EE)\u30FB\u5916120",
    "nijiNote": "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 330.47,
        "avg": 353.9396
      },
      {
        "year": 2025,
        "min": 332.24,
        "avg": 355.8092
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u8A18\u8FF0\uFF08\u56FD\u30FB\u5730\u6B74\u30FB\u82F1\uFF09\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5730\u6B742\u79D1\u76EE\u3092\u6DF1\u304F\u8AD6\u8FF0\u3067\u304D\u308B\u4EBA",
      "\u5171\u30C6\u306E\u6BD4\u91CD\u304C\u5C0F\u3055\u3044\u65B9\u304C\u826F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D042.5\u500D\u306B\u9054\u3057\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD\uFF08\u5927\u5B66\u516C\u8868\u306E\u4E88\u5B9A\u500D\u7387\uFF09",
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u63DB\u7B97\uFF08\u5727\u7E2E\u914D\u70B9\uFF09\u3057\u30012\u6B21440\u70B9\u3068\u5408\u7B97\u3057\u3066550\u70B9\u6E80\u70B9\u3067\u5224\u5B9A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\uFF08\u4EE4\u548C9\u5E74\u5EA6\u52DF\u96C6\u8981\u9805 \u5225\u7D19\uFF09\u306E550\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9",
      "2027\u5E74\u5EA6\u306F\u52DF\u96C6\u4EBA\u54E1\u304C341\u4EBA\uFF082026\u5E74\u5EA6\u306F353\u4EBA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-bun3",
    "univ": "\u6771\u4EAC\u5927\u5B66",
    "univShort": "\u6771\u5927",
    "faculty": "\u6587\u79D1\u4E09\u985E",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u79D1\u985E\u5225\u52DF\u96C6\uFF08\u524D\u671F\uFF09",
    "quota": 453,
    "quotaNote": "\u5165\u5B66\u5F8C2\u5E74\u9593\u306F\u6559\u990A\u5B66\u90E8\u30013\u5E74\u6B21\u304B\u3089\u9032\u5B66\u9078\u629E\u3067\u5B66\u90E8\u3078",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u6570200 \u7406100 \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192110\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u56FD120\u30FB\u657080\u30FB\u5730\u6B74120(2\u79D1\u76EE)\u30FB\u5916120",
    "nijiNote": "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 316.32,
        "avg": 339.1589
      },
      {
        "year": 2025,
        "min": 321.93,
        "avg": 344.1164
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u8A18\u8FF0\uFF08\u56FD\u30FB\u5730\u6B74\u30FB\u82F1\uFF09\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5730\u6B742\u79D1\u76EE\u3092\u6DF1\u304F\u8AD6\u8FF0\u3067\u304D\u308B\u4EBA",
      "\u5171\u30C6\u306E\u6BD4\u91CD\u304C\u5C0F\u3055\u3044\u65B9\u304C\u826F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D042.5\u500D\u306B\u9054\u3057\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD\uFF08\u5927\u5B66\u516C\u8868\u306E\u4E88\u5B9A\u500D\u7387\uFF09",
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u63DB\u7B97\uFF08\u5727\u7E2E\u914D\u70B9\uFF09\u3057\u30012\u6B21440\u70B9\u3068\u5408\u7B97\u3057\u3066550\u70B9\u6E80\u70B9\u3067\u5224\u5B9A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\uFF08\u4EE4\u548C9\u5E74\u5EA6\u52DF\u96C6\u8981\u9805 \u5225\u7D19\uFF09\u306E550\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9",
      "2027\u5E74\u5EA6\u306F\u52DF\u96C6\u4EBA\u54E1\u304C453\u4EBA\uFF082026\u5E74\u5EA6\u306F469\u4EBA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-ri1",
    "univ": "\u6771\u4EAC\u5927\u5B66",
    "univShort": "\u6771\u5927",
    "faculty": "\u7406\u79D1\u4E00\u985E",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u79D1\u985E\u5225\u52DF\u96C6\uFF08\u524D\u671F\uFF09",
    "quota": 1071,
    "quotaNote": "\u5165\u5B66\u5F8C2\u5E74\u9593\u306F\u6559\u990A\u5B66\u90E8\u30013\u5E74\u6B21\u304B\u3089\u9032\u5B66\u9078\u629E\u3067\u5B66\u90E8\u3078",
    "hensachi": 67.5,
    "kyoteRate": 87,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200 \u7406200(2\u79D1\u76EE) \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192110\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u56FD80\u30FB\u6570120\u30FB\u7406120(2\u79D1\u76EE)\u30FB\u5916120",
    "nijiNote": "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 303.39,
        "avg": 332.1105
      },
      {
        "year": 2025,
        "min": 321,
        "avg": 348.8619
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u30FB\u7406\u30FB\u82F1\u3067\u5F97\u70B9\u3092\u7A4D\u3081\u308B\u4EBA",
      "\u56FD\u8A9E\u8A18\u8FF0\u306B\u3082\u5BFE\u5FDC\u3067\u304D\u308B\u7406\u7CFB",
      "\u5171\u30C6\u306E\u6BD4\u91CD\u304C\u5C0F\u3055\u3044\u65B9\u304C\u826F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D042.3\u500D\u306B\u9054\u3057\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD\uFF08\u5927\u5B66\u516C\u8868\u306E\u4E88\u5B9A\u500D\u7387\uFF09",
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u63DB\u7B97\uFF08\u5727\u7E2E\u914D\u70B9\uFF09\u3057\u30012\u6B21440\u70B9\u3068\u5408\u7B97\u3057\u3066550\u70B9\u6E80\u70B9\u3067\u5224\u5B9A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\uFF08\u4EE4\u548C9\u5E74\u5EA6\u52DF\u96C6\u8981\u9805 \u5225\u7D19\uFF09\u306E550\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9",
      "2027\u5E74\u5EA6\u306F\u52DF\u96C6\u4EBA\u54E1\u304C1071\u4EBA\uFF082026\u5E74\u5EA6\u306F1108\u4EBA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-ri2",
    "univ": "\u6771\u4EAC\u5927\u5B66",
    "univShort": "\u6771\u5927",
    "faculty": "\u7406\u79D1\u4E8C\u985E",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u79D1\u985E\u5225\u52DF\u96C6\uFF08\u524D\u671F\uFF09",
    "quota": 514,
    "quotaNote": "\u5165\u5B66\u5F8C2\u5E74\u9593\u306F\u6559\u990A\u5B66\u90E8\u30013\u5E74\u6B21\u304B\u3089\u9032\u5B66\u9078\u629E\u3067\u5B66\u90E8\u3078",
    "hensachi": 67.5,
    "kyoteRate": 87,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200 \u7406200(2\u79D1\u76EE) \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192110\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u56FD80\u30FB\u6570120\u30FB\u7406120(2\u79D1\u76EE)\u30FB\u5916120",
    "nijiNote": "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 305,
        "avg": 326.4965
      },
      {
        "year": 2025,
        "min": 313.15,
        "avg": 333.2541
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u30FB\u7406\u30FB\u82F1\u3067\u5F97\u70B9\u3092\u7A4D\u3081\u308B\u4EBA",
      "\u56FD\u8A9E\u8A18\u8FF0\u306B\u3082\u5BFE\u5FDC\u3067\u304D\u308B\u7406\u7CFB",
      "\u5171\u30C6\u306E\u6BD4\u91CD\u304C\u5C0F\u3055\u3044\u65B9\u304C\u826F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043.0\u500D\u306B\u9054\u3057\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD\uFF08\u5927\u5B66\u516C\u8868\u306E\u4E88\u5B9A\u500D\u7387\uFF09",
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u63DB\u7B97\uFF08\u5727\u7E2E\u914D\u70B9\uFF09\u3057\u30012\u6B21440\u70B9\u3068\u5408\u7B97\u3057\u3066550\u70B9\u6E80\u70B9\u3067\u5224\u5B9A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\uFF08\u4EE4\u548C9\u5E74\u5EA6\u52DF\u96C6\u8981\u9805 \u5225\u7D19\uFF09\u306E550\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9",
      "2027\u5E74\u5EA6\u306F\u52DF\u96C6\u4EBA\u54E1\u304C514\u4EBA\uFF082026\u5E74\u5EA6\u306F532\u4EBA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-ri3",
    "univ": "\u6771\u4EAC\u5927\u5B66",
    "univShort": "\u6771\u5927",
    "faculty": "\u7406\u79D1\u4E09\u985E",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u79D1\u985E\u5225\u52DF\u96C6\uFF08\u524D\u671F\uFF09",
    "quota": 92,
    "quotaNote": "\u7406\u79D1\u4E09\u985E\uFF08\u4E3B\u306B\u533B\u5B66\u90E8\u533B\u5B66\u79D1\u3078\u9032\u5B66\uFF09",
    "hensachi": 72.5,
    "kyoteRate": 90,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200 \u7406200(2\u79D1\u76EE) \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192110\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u56FD80\u30FB\u6570120\u30FB\u7406120(2\u79D1\u76EE)\u30FB\u5916120",
    "nijiNote": "\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\u30FB\u7DCF\u5408\u5224\u5B9A\uFF09\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 346.09,
        "avg": 377.7881
      },
      {
        "year": 2025,
        "min": 368.67,
        "avg": 395.2677
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u7406\u82F1\u3067\u9AD8\u5F97\u70B9\u3092\u5B89\u5B9A\u3055\u305B\u3089\u308C\u308B\u4EBA",
      "\u9762\u63A5\u3067\u533B\u5B66\u3078\u306E\u9069\u6027\u3092\u793A\u305B\u308B\u4EBA",
      "\u5171\u30C6\u3088\u308A\u8A18\u8FF0\u529B\u3067\u5DEE\u3092\u3064\u3051\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D042.8\u500D\u306B\u9054\u3057\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD\uFF08\u5927\u5B66\u516C\u8868\u306E\u4E88\u5B9A\u500D\u7387\uFF09",
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u6E80\u70B9\u3092110\u70B9\u306B\u63DB\u7B97\uFF08\u5727\u7E2E\u914D\u70B9\uFF09\u3057\u30012\u6B21440\u70B9\u3068\u5408\u7B97\u3057\u3066550\u70B9\u6E80\u70B9\u3067\u5224\u5B9A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\uFF08\u4EE4\u548C9\u5E74\u5EA6\u52DF\u96C6\u8981\u9805 \u5225\u7D19\uFF09\u306E550\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9",
      "\u9762\u63A5\uFF08\u914D\u70B9\u306A\u3057\uFF09\u3092\u542B\u3081\u3066\u7DCF\u5408\u5224\u5B9A\u3002\u9762\u63A5\u306E\u7D50\u679C\u306B\u3088\u308A\u5B66\u529B\u8A66\u9A13\u306E\u5F97\u70B9\u306B\u304B\u304B\u308F\u3089\u305A\u4E0D\u5408\u683C\u3068\u306A\u308A\u3046\u308B\u3002\u9762\u63A5\u8A55\u4FA1\u306F\u975E\u958B\u793A",
      "2027\u5E74\u5EA6\u306F\u52DF\u96C6\u4EBA\u54E1\u304C92\u4EBA\uFF082026\u5E74\u5EA6\u306F97\u4EBA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "kyoto-let",
    "univ": "\u4EAC\u90FD\u5927\u5B66",
    "univShort": "\u4EAC\u5927",
    "faculty": "\u6587\u5B66\u90E8 \u4EBA\u6587\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 210,
    "quotaNote": "",
    "hensachi": 67.5,
    "kyoteRate": 84,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 250,
    "nijiMax": 500,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C1150 \u657050 \u740650 \u591650 \u60C5\u583115\uFF08\u8A08265\u2192250\u63DB\u7B97\uFF09",
    "kyoteNote": "265\u70B9\u6E80\u70B9\u3092250\u70B9\u306B\u63DB\u7B97",
    "nijiBreakdown": "\u56FD150\u30FB\u6570100\u30FB\u5730\u6B74100\u30FB\u5916150",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u30FB\u5730\u6B74\u8AD6\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 488.25,
        "avg": 518.97
      },
      {
        "year": 2025,
        "min": 497.79,
        "avg": 522.69
      }
    ],
    "suitedFor": [
      "\u56FD\u8A9E\u30FB\u82F1\u8A9E\u306E\u8A18\u8FF0\u529B\u306B\u81EA\u4FE1\u304C\u3042\u308B\u4EBA",
      "\u5730\u6B74\u306E\u8AD6\u8FF0\u3067\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "\u6570\u5B66\u306F\u6A19\u6E96\u30EC\u30D9\u30EB\u3067\u6226\u3044\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u52DF\u96C6\u4EBA\u54E1\u306E\u7D043.5\u500D\u3092\u8D85\u3048\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u5024\uFF08\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\u306E\u8EE2\u8F09\uFF09\u3002\u914D\u70B9\u3068\u540C\u3058\u6E80\u70B9\u30D9\u30FC\u30B9"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-law",
    "univ": "\u4EAC\u90FD\u5927\u5B66",
    "univShort": "\u4EAC\u5927",
    "faculty": "\u6CD5\u5B66\u90E8",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 310,
    "quotaNote": "\u5916\u56FD\u5B66\u6821\u51FA\u8EAB\u8005\u306E\u9078\u8003\uFF0810\u4EBA\u4EE5\u5185\uFF09\u3092\u542B\u3080",
    "hensachi": 67.5,
    "kyoteRate": 84,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 885,
    "kyoteMax": 285,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200 \u6570200 \u7406100 \u5916200 \u60C5\u583150\uFF08\u8A08950\u2192285\u63DB\u7B97\uFF09",
    "kyoteNote": "950\u70B9\u6E80\u70B9\u3092285\u70B9\u306B\u63DB\u7B97",
    "nijiBreakdown": "\u56FD150\u30FB\u6570150\u30FB\u5730\u6B74100\u30FB\u5916200",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 558.08,
        "avg": 601.63
      },
      {
        "year": 2025,
        "min": 568.38,
        "avg": 605.65
      }
    ],
    "suitedFor": [
      "\u82F1\u8A9E\u306E\u914D\u70B9\u304C\u5927\u304D\u3044\u8A66\u9A13\u304C\u5F97\u610F\u306A\u4EBA",
      "\u6570\u5B66\u3082150\u70B9\u5206\u3057\u3063\u304B\u308A\u53D6\u308C\u308B\u6587\u7CFB",
      "\u5171\u30C6\u5168\u6559\u79D1\u3092\u9AD8\u6C34\u6E96\u3067\u63C3\u3048\u3089\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u52DF\u96C6\u4EBA\u54E1\u306E\u7D043.5\u500D\u3092\u8D85\u3048\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\uFF08950\u70B9\u6E80\u70B9\uFF09\u3067\u5B9F\u65BD",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u5024\uFF08\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\u306E\u8EE2\u8F09\uFF09\u3002\u914D\u70B9\u3068\u540C\u3058\u6E80\u70B9\u30D9\u30FC\u30B9",
      "\u5FD7\u9858\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5FD7\u9858\u8005\u6570837\u4EBA\xF7\u52DF\u96C6\u4EBA\u54E1300\u4EBA\u3067\u7B97\u51FA"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-econ-bun",
    "univ": "\u4EAC\u90FD\u5927\u5B66",
    "univShort": "\u4EAC\u5927",
    "faculty": "\u7D4C\u6E08\u5B66\u90E8\uFF08\u6587\u7CFB\uFF09",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 190,
    "quotaNote": "\u7D4C\u6E08\u7D4C\u55B6\u5B66\u79D1 \u6587\u7CFB\u578B\u3002\u5916\u56FD\u5B66\u6821\u51FA\u8EAB\u8005\u306E\u9078\u8003\uFF0810\u4EBA\u4EE5\u5185\uFF09\u3092\u542B\u3080",
    "hensachi": 67.5,
    "kyoteRate": 84,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 850,
    "kyoteMax": 300,
    "nijiMax": 550,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C1150 \u657050 \u740650 \u591650 \u60C5\u583150\uFF08\u8A08300\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F300\u70B9\u6E80\u70B9",
    "nijiBreakdown": "\u56FD150\u30FB\u6570150\u30FB\u5730\u6B74100\u30FB\u5916150",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 555.75,
        "avg": 594.27
      },
      {
        "year": 2025,
        "min": 552.75,
        "avg": 586.5
      }
    ],
    "suitedFor": [
      "\u6570\u5B66150\u70B9\u5206\u3067\u5DEE\u3092\u3064\u3051\u305F\u3044\u6587\u7CFB",
      "\u82F1\u30FB\u56FD\u30FB\u6570\u3092\u30D0\u30E9\u30F3\u30B9\u826F\u304F\u66F8\u3051\u308B\u4EBA",
      "\u5171\u30C66\u6559\u79D1\u3092\u5747\u7B49\u306B\u56FA\u3081\u305F\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u52DF\u96C6\u4EBA\u54E1\u306E\u7D043.5\u500D\u3092\u8D85\u3048\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u5024\uFF08\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\u306E\u8EE2\u8F09\uFF09\u3002\u914D\u70B9\u3068\u540C\u3058\u6E80\u70B9\u30D9\u30FC\u30B9",
      "\u5FD7\u9858\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5FD7\u9858\u8005\u6570543\u4EBA\xF7\u52DF\u96C6\u4EBA\u54E1180\u4EBA\u3067\u7B97\u51FA"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-sci",
    "univ": "\u4EAC\u90FD\u5927\u5B66",
    "univShort": "\u4EAC\u5927",
    "faculty": "\u7406\u5B66\u90E8 \u7406\u5B66\u79D1",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 274,
    "quotaNote": "\u7406\u5B66\u79D1\u4E00\u62EC\u52DF\u96C6",
    "hensachi": 65,
    "kyoteRate": 85,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1225,
    "kyoteMax": 250,
    "nijiMax": 975,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C1125 \u657050 \u740650 \u591650 \u60C5\u583125\uFF08\u8A08250\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F250\u70B9\u6E80\u70B9\uFF082\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\uFF09",
    "nijiBreakdown": "\u56FD150\u30FB\u6570300\u30FB\u7406300(2\u79D1\u76EE)\u30FB\u5916225",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u6570\u5B66\u30FB\u7406\u79D1\u306E\u914D\u70B9\u304C\u5927\u304D\u3044",
    "results": [
      {
        "year": 2026,
        "min": 730.25,
        "avg": 800.41
      },
      {
        "year": 2025,
        "min": 776.12,
        "avg": 844.25
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7406\u79D1300\u70B9\u305A\u3064\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5171\u30C6\u3088\u308A2\u6B21\u306E\u8A18\u8FF0\u3067\u5DEE\u3092\u3064\u3051\u305F\u3044\u4EBA",
      "\u5206\u91CE\u3092\u6C7A\u3081\u305A\u306B\u7406\u5B66\u3092\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u52DF\u96C6\u4EBA\u54E1\u306E\u7D043.0\u500D\u3092\u8D85\u3048\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u5024\uFF08\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\u306E\u8EE2\u8F09\uFF09\u3002\u914D\u70B9\u3068\u540C\u3058\u6E80\u70B9\u30D9\u30FC\u30B9"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-eng-info",
    "univ": "\u4EAC\u90FD\u5927\u5B66",
    "univShort": "\u4EAC\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u60C5\u5831\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u5B66\u79D1\u5225\u52DF\u96C6\uFF08\u5DE5\u5B66\u90E8\u4E00\u62EC\u306E\u53D7\u5165\u76EE\u5B89\uFF09",
    "quota": 94,
    "quotaNote": "\u5DE5\u5B66\u90E8\u306F\u5B66\u90E8\u4E00\u62EC\u306E\u52DF\u96C6\u4EBA\u54E1\uFF08914\u4EBA\uFF09\u3067\u3001\u60C5\u5831\u5B66\u79D1\u306F\u53D7\u5165\u5B66\u751F\u6570\u306E\u76EE\u5B8994\u4EBA",
    "hensachi": 65,
    "kyoteRate": 86,
    "bairitsu": 4.1,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 225,
    "nijiMax": 800,
    "kyoteBreakdown": "\u56FD25 \u5730\u6B74\u516C\u6C1150 \u657025 \u740625(\u7269\u7406\u5FC5\u9808) \u591650 \u60C5\u583150\uFF08\u8A08225\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F225\u70B9\u6E80\u70B9\uFF08\u5DE5\u5B66\u90E8\u5171\u901A\uFF09",
    "nijiBreakdown": "\u56FD100\u30FB\u6570250\u30FB\u7406250(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u5916200",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\uFF08100\u70B9\uFF09\u3002\u7406\u79D1\u306F\u7269\u7406\u30FB\u5316\u5B66\u6307\u5B9A",
    "results": [
      {
        "year": 2026,
        "min": 645.49,
        "avg": 694.29
      },
      {
        "year": 2025,
        "min": 707.52,
        "avg": 748.86
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7269\u7406\u5316\u5B66\u306E\u8A18\u8FF0\u3067\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "\u5171\u30C6\u60C5\u5831\u2160\u30FB\u5730\u6B74\u516C\u6C11\u3082\u53D6\u308A\u3053\u307C\u3055\u306A\u3044\u4EBA",
      "2\u6B21\u6BD4\u7387\u306E\u9AD8\u3044\u8A66\u9A13\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5DE5\u5B66\u90E8\u5168\u4F53\u306E\u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043.0\u500D\u3092\u8D85\u3048\u305F\u5834\u5408\u306B\u5B9F\u65BD",
      "\u5171\u901A\u30C6\u30B9\u30C8\u306E\u7406\u79D1\u306F\u7269\u7406\u306E\u9078\u629E\u304C\u5FC5\u9808",
      "\u5171\u30C6\u79D1\u76EE\u5225\u914D\u70B9\u306F\u6CB3\u5408\u587E\u63B2\u8F09\u5024\u3068\u5927\u5B66\u8981\u9805PDF\uFF08\u8868\u306E\u6587\u5B57\u5217\uFF09\u304B\u3089\u78BA\u8A8D\u3002\u8981\u9805\u539F\u672C\u3067\u8981\u78BA\u8A8D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u5024\uFF08\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\u306E\u8EE2\u8F09\uFF09\u3002\u914D\u70B9\u3068\u540C\u3058\u6E80\u70B9\u30D9\u30FC\u30B9",
      "\u5FD7\u9858\u500D\u7387\u306F2026\u5E74\u5EA6\u5FD7\u9858\u8005\u6570400\u4EBA\xF72026\u5E74\u5EA6\u53D7\u5165\u76EE\u5B8997\u4EBA\uFF08\u5927\u5B66\u516C\u8868\uFF09\u3067\u7B97\u51FA"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-med",
    "univ": "\u4EAC\u90FD\u5927\u5B66",
    "univShort": "\u4EAC\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 100,
    "quotaNote": "\u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u3067\u306F100\u4EBA\uFF08\u5165\u5B66\u5B9A\u54E1\u5897\u54E1\u3092\u7533\u8ACB\u4E2D\u3067\u3001\u8A8D\u53EF\u6642\u306F\u5909\u66F4\uFF09\u3002\u6CB3\u5408\u587E\u306F103\u4EBA\u3068\u8868\u793A",
    "hensachi": 70,
    "kyoteRate": 89,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1275,
    "kyoteMax": 275,
    "nijiMax": 1e3,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C1150 \u657050 \u740650 \u591650 \u60C5\u583125\uFF08\u8A08275\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F275\u70B9\u6E80\u70B9",
    "nijiBreakdown": "\u56FD150\u30FB\u6570250\u30FB\u7406300(2\u79D1\u76EE)\u30FB\u5916300 \uFF0B\u9762\u63A5\u30FB\u672C\u4EBA\u8A18\u8F09\u66F8\u985E",
    "nijiNote": "\u9762\u63A5\u30FB\u66F8\u985E\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 876.62,
        "avg": 940.75
      },
      {
        "year": 2025,
        "min": 942.5,
        "avg": 992.65
      }
    ],
    "suitedFor": [
      "\u82F1\u8A9E\u30FB\u7406\u79D1300\u70B9\u305A\u3064\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u56FD\u8A9E\u8A18\u8FF0\u307E\u3067\u542B\u3081\u5168\u79D1\u76EE\u9699\u304C\u306A\u3044\u4EBA",
      "\u9762\u63A5\u3067\u533B\u5E2B\u5FD7\u671B\u306E\u7D4C\u7DEF\u3092\u8A9E\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5171\u901A\u30C6\u30B9\u30C8\uFF081000\u70B9\u6E80\u70B9\u63DB\u7B97\uFF09700\u70B9\u4EE5\u4E0A\u306E\u8005\u304B\u3089\u3001\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043\u500D\u307E\u3067\u3092\u9078\u629C",
      "\u9762\u63A5\u30FB\u672C\u4EBA\u8A18\u8F09\u66F8\u985E\uFF08\u53D7\u9A13\u306B\u81F3\u308B\u307E\u3067\u306E\u7D4C\u7DEF\u30FB\u5FD7\u671B\u7406\u7531\uFF09\u306F\u914D\u70B9\u306A\u3057",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u5024\uFF08\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\u306E\u8EE2\u8F09\uFF09\u3002\u914D\u70B9\u3068\u540C\u3058\u6E80\u70B9\u30D9\u30FC\u30B9",
      "\u5FD7\u9858\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5FD7\u9858\u8005\u6570267\u4EBA\xF7\u52DF\u96C6\u4EBA\u54E1103\u4EBA\u3067\u7B97\u51FA"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-pharm",
    "univ": "\u4EAC\u90FD\u5927\u5B66",
    "univShort": "\u4EAC\u5927",
    "faculty": "\u85AC\u5B66\u90E8",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 74,
    "quotaNote": "\u85AC\u79D1\u5B66\u79D1(4\u5E74)\u30FB\u85AC\u5B66\u79D1(6\u5E74)\u3092\u4E00\u62EC\u52DF\u96C6\u3001\u5165\u5B66\u5F8C\u306B\u5206\u5C5E",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 920,
    "kyoteMax": 220,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD40 \u5730\u6B74\u516C\u6C1140 \u657040 \u740640 \u591640 \u60C5\u583120\uFF08\u8A08220\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F220\u70B9\u6E80\u70B9",
    "nijiBreakdown": "\u56FD100\u30FB\u6570200\u30FB\u7406200(2\u79D1\u76EE)\u30FB\u5916200",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 512.06,
        "avg": 566.09
      },
      {
        "year": 2025,
        "min": 551.23,
        "avg": 604.62
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u30FB\u7406\u30FB\u82F1\u3067\u5F97\u70B9\u3092\u7A3C\u3052\u308B\u4EBA",
      "\u5171\u30C6\u3088\u308A\u8A18\u8FF0\u529B\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5275\u85AC\u7814\u7A76\u3068\u85AC\u5264\u5E2B\u306E\u4E21\u65B9\u306B\u95A2\u5FC3\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u52DF\u96C6\u4EBA\u54E1\u306E\u7D043.5\u500D\u3092\u8D85\u3048\u305F\u5834\u5408\u3001\u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u5B9F\u65BD",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u5024\uFF08\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\u306E\u8EE2\u8F09\uFF09\u3002\u914D\u70B9\u3068\u540C\u3058\u6E80\u70B9\u30D9\u30FC\u30B9"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "osaka-lit",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u6587\u5B66\u90E8 \u4EBA\u6587\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4EBA\u6587\u5B66\u79D1",
    "quota": 135,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 660,
    "kyoteMax": 260,
    "nijiMax": 400,
    "kyoteBreakdown": "\u56FD50 \u657050 \u740640(\u57FA\u790E2) \u591650(R:L=3:1) \u60C5\u583110 \u5730\u6B74\u30FB\u516C\u6C1160(2\u79D1\u76EE)",
    "kyoteNote": "\u5408\u8A08260\u70B9\uFF08\u5171\u30C6\u6BD4\u738739.4%\uFF09",
    "nijiBreakdown": "\u56FD150\u30FB\u82F1150\u30FB\u6570or\u5730\u6B74100",
    "nijiNote": "2\u6B21\u56FD\u8A9E\uFF08\u8A18\u8FF0\uFF09\u3042\u308A\u30FB\u6570\u5B66/\u5730\u6B74\u306F\u9078\u629E",
    "results": [
      {
        "year": 2026,
        "min": 442.17,
        "avg": 469.21
      },
      {
        "year": 2025,
        "min": 440.2,
        "avg": 464.3
      }
    ],
    "suitedFor": [
      "\u56FD\u8A9E\u30FB\u82F1\u8A9E\u306E\u8A18\u8FF0\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "2\u6B21\u91CD\u8996\uFF08\u7D046\u5272\uFF09\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA",
      "\u6570\u5B66\u304B\u5730\u6B74\u304B\u5F97\u610F\u306A\u65B9\u3092\u9078\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF08\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u5171\u30C6\u7406\u79D1\u306F\u57FA\u790E2\u5206\u91CE\uFF08\u767A\u5C552\u79D1\u76EE\u3067\u3082\u53EF\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-law",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u5B66\u79D1",
    "quota": 153,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 600,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD120 \u6570120 \u7406\u57FA80 \u5916120(R90 L30) \u5730\u6B74\u30FB\u516C\u6C11120(2\u79D1\u76EE) \u60C5\u583140",
    "kyoteNote": "\u5408\u8A08600\u70B9\uFF08\u5171\u30C6:2\u6B21\uFF1D1:1\uFF09",
    "nijiBreakdown": "\u82F1200\u30FB\u6570200\u30FB\u56FD200",
    "nijiNote": "2\u6B21\u3067\u56FD\u8A9E\u30FB\u6570\u5B66\u3068\u3082\u5FC5\u9808",
    "results": [
      {
        "year": 2026,
        "min": 855.93,
        "avg": 904.58
      },
      {
        "year": 2025,
        "min": 802.1,
        "avg": 851.2
      }
    ],
    "suitedFor": [
      "\u6587\u7CFB\u3067\u3082\u6570\u5B66\u30922\u6B21\u3067\u4F7F\u3048\u308B\u4EBA",
      "\u5171\u30C6\u30682\u6B21\u3092\u30D0\u30E9\u30F3\u30B9\u3088\u304F\u53D6\u308C\u308B\u4EBA",
      "\u82F1\u30FB\u6570\u30FB\u56FD\u306E3\u6559\u79D1\u578B\u304C\u5F97\u610F\u306A\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF08\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=020",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-sci-phys",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u7406\u5B66\u90E8 \u7269\u7406\u5B66\u79D1",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7269\u7406\u5B66\u79D1",
    "quota": 66,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 79,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1010,
    "kyoteMax": 310,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD100 \u657050 \u740650(2\u79D1\u76EE) \u591650 \u60C5\u583110 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08310\u70B9\uFF08\u56FD\u8A9E\u306E\u6BD4\u91CD\u304C\u76F8\u5BFE\u7684\u306B\u9AD8\u3044\uFF09",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(\u7269\u7406\u5FC5\u9808\uFF0B\u5316/\u751F)\u30FB\u82F1200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 641.42,
        "avg": 680.49
      },
      {
        "year": 2025,
        "min": 590.2,
        "avg": 635.5
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7269\u7406\u306E\u8A18\u8FF0\u529B\u306B\u81EA\u4FE1\u304C\u3042\u308B\u4EBA",
      "2\u6B21\u6BD4\u7387\u7D047\u5272\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA",
      "\u5171\u30C6\u3088\u308A2\u6B21\u3067\u5DEE\u3092\u3064\u3051\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF08\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u5408\u683C\u8005\u306F\u7B2C1\uFF5E3\u6B21\u5224\u5B9A\u306E\u3044\u305A\u308C\u304B\u3067\u6C7A\u5B9A\uFF08\u8A73\u7D30\u306F\u8981\u9805\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=030",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-med",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u79D1",
    "quota": 93,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 70,
    "kyoteRate": 87,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2e3,
    "kyoteMax": 500,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u7406100(2\u79D1\u76EE) \u5916100(L25) \u60C5\u583125 \u5730\u6B74\u30FB\u516C\u6C1175",
    "kyoteNote": "\u5408\u8A08500\u70B9\uFF08\u5171\u30C6\u6BD4\u738725%\uFF09",
    "nijiBreakdown": "\u6570500\u30FB\u7406500(2\u79D1\u76EE)\u30FB\u82F1500\u30FB\u9762\u63A5",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1532,
        "avg": 1630.9
      },
      {
        "year": 2025,
        "min": 1475.8,
        "avg": 1565.2
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u30FB\u7406\u30FB\u82F1\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u5171\u30C6\u6BD4\u7387\u304C\u4F4E\u3044\u914D\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u6700\u96E3\u95A2\u533B\u5B66\u79D1\u3092\u76EE\u6307\u3059\u6700\u4E0A\u4F4D\u5C64"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF08\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u9762\u63A5\u3067\u533B\u5E2B\u30FB\u7814\u7A76\u8005\u3068\u3057\u3066\u306E\u9069\u6027\u306B\u6B20\u3051\u308B\u3068\u5224\u65AD\u3055\u308C\u305F\u5834\u5408\u306F\u7B46\u8A18\u306E\u5F97\u70B9\u306B\u95A2\u308F\u3089\u305A\u4E0D\u5408\u683C",
      "2\u6BB5\u968E\u9078\u629C\u306E\u5BFE\u8C61\uFF08\u57FA\u6E96\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=035",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-dent",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u6B6F\u5B66\u90E8 \u6B6F\u5B66\u79D1",
    "category": "\u6B6F",
    "isMedical": false,
    "quotaLabel": "\u6B6F\u5B66\u79D1",
    "quota": 45,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1670,
    "kyoteMax": 470,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u7406100(2\u79D1\u76EE) \u5916100(L25) \u60C5\u583120 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08470\u70B9",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(2\u79D1\u76EE)\u30FB\u82F1300\u30FB\u9762\u63A5300",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u9762\u63A5\u306B300\u70B9\u306E\u914D\u70B9",
    "results": [
      {
        "year": 2026,
        "min": 1016,
        "avg": 1092.72
      },
      {
        "year": 2025,
        "min": 1031.5,
        "avg": 1119.6
      }
    ],
    "suitedFor": [
      "\u9762\u63A5\u3067\u4EBA\u67C4\u30FB\u610F\u6B32\u3092\u4F1D\u3048\u3089\u308C\u308B\u4EBA",
      "2\u6B21\u306E\u6570\u30FB\u7406\u30FB\u82F1\u3092\u5747\u7B49\u306B\u53D6\u308C\u308B\u4EBA",
      "2\u6B21\u6BD4\u73877\u5272\u8D85\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF08\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u9762\u63A5\u306F300\u70B9\u306E\u914D\u70B9\u3042\u308A"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=040",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-pharm",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u85AC\u5B66\u90E8 \u85AC\u5B66\u79D1",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u85AC\u5B66\u79D1",
    "quota": 65,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1125,
    "kyoteMax": 425,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u7406100(2\u79D1\u76EE) \u591650(L12.5) \u60C5\u583125 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08425\u70B9",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(2\u79D1\u76EE)\u30FB\u82F1150\u30FB\u5C0F\u8AD6\u658750\u30FB\u9762\u63A5",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u5C0F\u8AD6\u6587\u3042\u308A\u30FB\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 693.5,
        "avg": 756.58
      },
      {
        "year": 2025,
        "min": 697.15,
        "avg": 753.38
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7406\u79D1\u306E2\u6B21\u8A18\u8FF0\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u82F1\u8A9E\u3088\u308A\u7406\u6570\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306B\u3082\u5BFE\u5FDC\u3067\u304D\u308B\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF082026\u5E74\u5EA6\u306F\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30E6\u30FC\u30B6\u30FC\u63D0\u4F9B\u5024\uFF08\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024697.2/753.4\u3068\u4E00\u81F4\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u9762\u63A5\u306E\u7D50\u679C\u3001\u85AC\u5264\u5E2B\u30FB\u85AC\u5B66\u7814\u7A76\u8005\u306B\u306A\u308B\u9069\u6027\u306B\u6B20\u3051\u308B\u3068\u5224\u65AD\u3055\u308C\u305F\u5834\u5408\u306F\u7B46\u8A18\u306E\u5F97\u70B9\u306B\u95A2\u308F\u3089\u305A\u4E0D\u5408\u683C",
      "2\u6BB5\u968E\u9078\u629C\u306E\u5BFE\u8C61\uFF08\u57FA\u6E96\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=045",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-eng-ei",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u96FB\u5B50\u60C5\u5831\u5DE5\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u96FB\u5B50\u60C5\u5831\u5DE5\u5B66\u79D1",
    "quota": 173,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD75 \u657075 \u740650(2\u79D1\u76EE) \u591650(L12.5) \u60C5\u583125 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08325\u70B9",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(\u7269\u7406\u5FC5\u9808\uFF0B\u5316/\u751F)\u30FB\u82F1200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 628.61,
        "avg": 680.46
      },
      {
        "year": 2025,
        "min": 609.7,
        "avg": 671.9
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7269\u7406\u3067\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "2\u6B21\u6BD4\u7387\u7D047\u5272\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA",
      "\u96FB\u6C17\u30FB\u60C5\u5831\u7CFB\u3092\u5E45\u5E83\u304F\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF08\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-es-info",
    "univ": "\u5927\u962A\u5927\u5B66",
    "univShort": "\u962A\u5927",
    "faculty": "\u57FA\u790E\u5DE5\u5B66\u90E8 \u60C5\u5831\u79D1\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u60C5\u5831\u79D1\u5B66\u79D1",
    "quota": 88,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD75 \u657075 \u740650(2\u79D1\u76EE) \u591650(L12.5) \u60C5\u583125 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08325\u70B9",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(\u7269\u7406\u5FC5\u9808\uFF0B\u5316/\u751F)\u30FB\u82F1200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 655.97,
        "avg": 705.26
      },
      {
        "year": 2025,
        "min": 645.7,
        "avg": 703
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u306E\u8A18\u8FF0\u529B\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u60C5\u5831\u79D1\u5B66\u3092\u7406\u8AD6\u304B\u3089\u5B66\u3073\u305F\u3044\u4EBA",
      "2\u6B21\u6BD4\u7387\u7D047\u5272\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5171\u30C6\uFF0B\u500B\u5225\u306E\u7DCF\u5408\u70B9\uFF08\u5927\u5B66\u516C\u8868\u306E\u7D50\u679C\u4E00\u89A7\u8868\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=055",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "nagoya-lit",
    "univ": "\u540D\u53E4\u5C4B\u5927\u5B66",
    "univShort": "\u540D\u5927",
    "faculty": "\u6587\u5B66\u90E8 \u4EBA\u6587\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4EBA\u6587\u5B66\u79D1",
    "quota": 110,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2150,
    "kyoteMax": 950,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u7406100(\u57FA\u790E2) \u5916200(L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11200(2\u79D1\u76EE)",
    "kyoteNote": "\u5408\u8A08950\u70B9",
    "nijiBreakdown": "\u56FD400\u30FB\u82F1400\u30FB\u6570200\u30FB\u5730\u6B74200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\uFF08\u8A18\u8FF0\uFF09\u3042\u308A\u30FB4\u6559\u79D1",
    "results": [
      {
        "year": 2026,
        "min": 1451,
        "avg": 1520.46
      },
      {
        "year": 2025,
        "min": 1491,
        "avg": 1578.74
      }
    ],
    "suitedFor": [
      "\u56FD\u8A9E\u30FB\u82F1\u8A9E\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u6587\u7CFB\u3067\u3082\u6570\u5B66\u30922\u6B21\u3067\u4F7F\u3048\u308B\u4EBA",
      "4\u6559\u79D1\u3092\u30D0\u30E9\u30F3\u30B9\u3088\u304F\u52C9\u5F37\u3067\u304D\u308B\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u30C6\uFF0B\u500B\u5225\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u500B\u5225\u6570\u5B66\u306F\u8A66\u9A13\u5BA4\u3067\u516C\u5F0F\u96C6\u3092\u914D\u4ED8"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=005",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-law",
    "univ": "\u540D\u53E4\u5C4B\u5927\u5B66",
    "univShort": "\u540D\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5F8B\u30FB\u653F\u6CBB\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u5F8B\u30FB\u653F\u6CBB\u5B66\u79D1",
    "quota": 105,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1550,
    "kyoteMax": 950,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u7406100(\u57FA\u790E2) \u5916200(L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11200(2\u79D1\u76EE)",
    "kyoteNote": "\u5408\u8A08950\u70B9\uFF08\u5171\u30C6\u6BD4\u738761%\uFF09",
    "nijiBreakdown": "\u6570200\u30FB\u82F1200\u30FB\u5C0F\u8AD6\u6587200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u5C0F\u8AD6\u6587\u3042\u308A\uFF08\u5730\u6B74\u516C\u6C11\u306E\u5B66\u7FD2\u304C\u524D\u63D0\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1068,
        "avg": 1117.99
      },
      {
        "year": 2025,
        "min": 1099,
        "avg": 1150.67
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u3067\u9AD8\u5F97\u70B9\u3092\u5B89\u5B9A\u3057\u3066\u53D6\u308C\u308B\u4EBA",
      "\u5C0F\u8AD6\u6587\u3067\u8AD6\u7406\u7684\u306B\u66F8\u3051\u308B\u4EBA",
      "\u56FD\u8A9E\u3088\u308A\u6570\u5B66\u30FB\u82F1\u8A9E\u304C\u5F97\u610F\u306A\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u30C6\uFF0B\u500B\u5225\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u500B\u5225\u6570\u5B66\u306F\u8A66\u9A13\u5BA4\u3067\u516C\u5F0F\u96C6\u3092\u914D\u4ED8"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=015",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-econ",
    "univ": "\u540D\u53E4\u5C4B\u5927\u5B66",
    "univShort": "\u540D\u5927",
    "faculty": "\u7D4C\u6E08\u5B66\u90E8",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7D4C\u6E08\u5B66\u90E8\uFF08\u5B66\u90E8\u4E00\u62EC\uFF09",
    "quota": 165,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u7406100(\u57FA\u790E2) \u5916200(L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11200(2\u79D1\u76EE)",
    "kyoteNote": "\u5408\u8A08950\u70B9",
    "nijiBreakdown": "\u56FD500\u30FB\u6570500\u30FB\u82F1500",
    "nijiNote": "2\u6B21\u56FD\u8A9E\uFF08\u8A18\u8FF0\uFF09\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 1615,
        "avg": 1711.34
      },
      {
        "year": 2025,
        "min": 1672,
        "avg": 1764.13
      }
    ],
    "suitedFor": [
      "\u56FD\u30FB\u6570\u30FB\u82F1\u3092\u5747\u7B49\u306B\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "\u6587\u7CFB\u6570\u5B66\u306B\u81EA\u4FE1\u304C\u3042\u308B\u4EBA",
      "2\u6B21\u6BD4\u7387\u7D046\u5272\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u30C6\uFF0B\u500B\u5225\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u500B\u5225\u6570\u5B66\u306F\u8A66\u9A13\u5BA4\u3067\u516C\u5F0F\u96C6\u3092\u914D\u4ED8"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=020",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-info-cs",
    "univ": "\u540D\u53E4\u5C4B\u5927\u5B66",
    "univShort": "\u540D\u5927",
    "faculty": "\u60C5\u5831\u5B66\u90E8 \u30B3\u30F3\u30D4\u30E5\u30FC\u30BF\u79D1\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u30B3\u30F3\u30D4\u30E5\u30FC\u30BF\u79D1\u5B66\u79D1",
    "quota": 57,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u7406200(\u7269\u7406\u5FC5\u9808\uFF0B1) \u5916200(L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11100",
    "kyoteNote": "\u5408\u8A08950\u70B9",
    "nijiBreakdown": "\u6570500\u30FB\u7406500(\u7269\u7406\u5FC5\u9808\uFF0B1)\u30FB\u82F1300",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1521,
        "avg": 1668.31
      },
      {
        "year": 2025,
        "min": 1668,
        "avg": 1772.12
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7269\u7406\u306E\u8A18\u8FF0\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u5171\u30C6\u30FB2\u6B21\u3068\u3082\u7406\u6570\u4E2D\u5FC3\u3067\u6226\u3046\u4EBA",
      "CS\u3092\u672C\u683C\u7684\u306B\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u30C6\uFF0B\u500B\u5225\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u500B\u5225\u6570\u5B66\u306F\u8A66\u9A13\u5BA4\u3067\u516C\u5F0F\u96C6\u3092\u914D\u4ED8"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=025",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-sci",
    "univ": "\u540D\u53E4\u5C4B\u5927\u5B66",
    "univShort": "\u540D\u5927",
    "faculty": "\u7406\u5B66\u90E8\uFF08\u5B66\u90E8\u4E00\u62EC\uFF09",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7406\u5B66\u90E8\uFF08\u5B66\u79D1\u306F\u5165\u5B66\u5F8C\u306B\u9078\u629E\uFF09",
    "quota": 215,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 900,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD300 \u6570100 \u7406100(2\u79D1\u76EE) \u5916250(R:L=3:1) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11100",
    "kyoteNote": "\u5408\u8A08900\u70B9\uFF08\u5171\u30C6\u56FD\u8A9E300\u70B9\uFF09",
    "nijiBreakdown": "\u6570600\u30FB\u7406600(2\u79D1\u76EE)\u30FB\u82F1300",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1524,
        "avg": 1663.96
      },
      {
        "year": 2025,
        "min": 1615,
        "avg": 1757.75
      }
    ],
    "suitedFor": [
      "\u5165\u5B66\u5F8C\u306B\u5C02\u653B\u3092\u6C7A\u3081\u305F\u3044\u4EBA",
      "2\u6B21\u306E\u6570\u5B66\u30FB\u7406\u79D1\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u5171\u30C6\u56FD\u8A9E\u30FB\u82F1\u8A9E\u3082\u5F97\u70B9\u6E90\u306E\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u30C6\uFF0B\u500B\u5225\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u500B\u5225\u6570\u5B66\u306F\u8A66\u9A13\u5BA4\u3067\u516C\u5F0F\u96C6\u3092\u914D\u4ED8",
      "\u5171\u30C6\u914D\u70B9\uFF08\u56FD300\u30FB\u6570100\uFF09\u306F\u30D1\u30B9\u30CA\u30D3\u30FBKei-Net\u306E\u8868\u793A\u306B\u3088\u308B"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=030",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-med",
    "univ": "\u540D\u53E4\u5C4B\u5927\u5B66",
    "univShort": "\u540D\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u79D1\uFF08\u4E00\u822C\u67A0\uFF09",
    "quota": 86,
    "quotaNote": "2026\u5E74\u5EA6\u4E00\u822C\u67A0\u306E\u52DF\u96C6\u4EBA\u54E1\u3002\u5225\u306B\u5730\u57DF\u67A05\u540D",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 950,
    "nijiMax": 1800,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u7406200(2\u79D1\u76EE) \u5916200(L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11100",
    "kyoteNote": "\u5408\u8A08950\u70B9",
    "nijiBreakdown": "\u6570600\u30FB\u7406600(2\u79D1\u76EE)\u30FB\u82F1600\u30FB\u9762\u63A5\u30FB\u5FD7\u9858\u7406\u7531\u66F8",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 2058,
        "avg": 2232.81
      },
      {
        "year": 2025,
        "min": 2160,
        "avg": 2309.83
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u30FB\u7406\u30FB\u82F1\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u5171\u30C6\u3067\u30829\u5272\u8FD1\u304F\u53D6\u308C\u308B\u4EBA",
      "\u9762\u63A5\u30FB\u5FD7\u9858\u7406\u7531\u66F8\u306B\u5BFE\u5FDC\u3067\u304D\u308B\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u30C6\uFF0B\u500B\u5225\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u500B\u5225\u6570\u5B66\u306F\u8A66\u9A13\u5BA4\u3067\u516C\u5F0F\u96C6\u3092\u914D\u4ED8",
      "2\u6BB5\u968E\u9078\u629C\u3042\u308A\uFF08Kei-Net\u8868\u793A 650/950\u3001\u8A73\u7D30\u306F\u8981\u9805\uFF09",
      "\u5408\u683C\u8005\u6210\u7E3E\u306F\u4E00\u822C\u67A0\u30FB\u5730\u57DF\u67A0\u306E\u5168\u5408\u683C\u8005\u306B\u57FA\u3065\u304F"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=035",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-eei",
    "univ": "\u540D\u53E4\u5C4B\u5927\u5B66",
    "univShort": "\u540D\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u96FB\u6C17\u96FB\u5B50\u60C5\u5831\u5DE5\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u96FB\u6C17\u96FB\u5B50\u60C5\u5831\u5DE5\u5B66\u79D1",
    "quota": 116,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "\u56FD200 \u6570100 \u7406100(\u7269\u30FB\u5316) \u5916100(L25) \u60C5\u583135 \u5730\u6B74\u30FB\u516C\u6C11100",
    "kyoteNote": "\u5408\u8A08635\u70B9",
    "nijiBreakdown": "\u6570500\u30FB\u7406500(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u82F1300",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1266,
        "avg": 1351.72
      },
      {
        "year": 2025,
        "min": 1368,
        "avg": 1451.96
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7269\u7406\u30FB\u5316\u5B66\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "2\u6B21\u6BD4\u7387\u7D0467%\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA",
      "\u96FB\u6C17\u30FB\u60C5\u5831\u7CFB\u3092\u5E45\u5E83\u304F\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u30C6\uFF0B\u500B\u5225\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u500B\u5225\u6570\u5B66\u306F\u8A66\u9A13\u5BA4\u3067\u516C\u5F0F\u96C6\u3092\u914D\u4ED8",
      "\u52DF\u96C6\u4EBA\u54E1\u306E\u540410%\u3092\u9650\u5EA6\u306B\u5171\u30C6\u306E\u307F\u30FB\u500B\u5225\u306E\u307F\u306E\u9AD8\u5F97\u70B9\u8005\u9078\u629C\u3042\u308A\uFF08\u7B2C1\u5FD7\u671B\u5B66\u79D1\u306B\u9650\u308B\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F\u9AD8\u5F97\u70B9\u8005\u9078\u629C\u3092\u9664\u304F\u5408\u683C\u8005\u306E\u6700\u4F4E\u70B9"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=040",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "tohoku-let",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u6587\u5B66\u90E8 \u4EBA\u6587\u793E\u4F1A\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC\uFF08\u4EBA\u6587\u793E\u4F1A\u5B66\u79D1\uFF09",
    "quota": 139,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09\u30022026\u5E74\u5EA6\u8981\u9805\u3067\u306F147",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 2e3,
    "kyoteMax": 700,
    "nijiMax": 1300,
    "kyoteBreakdown": "\u56FD100 \u5730\u6B74\u516C\u6C11250(2\u79D1\u76EE) \u6570100(IA\u30FB\u2161BC) \u7406100 \u82F1100(R75\u30FBL25\u63DB\u7B97) \u60C5\u583150",
    "kyoteNote": "\u82F1\u8A9E\u306FR150+L50\u3092\u63DB\u7B97",
    "nijiBreakdown": "\u82F1500\u30FB\u6570300\u30FB\u56FD500",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u6570\u5B66\u306F\u6587\u7CFB\u7BC4\u56F2",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1308.62
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u82F1\u8A9E\u30FB\u56FD\u8A9E\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5730\u6B74\u516C\u6C112\u79D1\u76EE\u304C\u5F97\u610F\u306A\u4EBA",
      "\u5171\u30C6\u3088\u308A\u8A18\u8FF0\u529B\u306B\u81EA\u4FE1\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D043.5\u500D",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-law",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC",
    "quota": 112,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2900,
    "kyoteMax": 950,
    "nijiMax": 1950,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406100 \u82F1200(R150\u30FBL50) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1650\u30FB\u6570650\u30FB\u56FD650",
    "nijiNote": "3\u6559\u79D1\u5747\u7B49\u914D\u70B9\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1871.08
      }
    ],
    "suitedFor": [
      "\u82F1\u6570\u56FD\u3092\u30D0\u30E9\u30F3\u30B9\u3088\u304F\u66F8\u3051\u308B\u4EBA",
      "2\u6B21\u6BD4\u7387\u306E\u9AD8\u3044\u8A66\u9A13\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA",
      "\u6570\u5B66\u3082\u5F97\u70B9\u6E90\u306B\u3067\u304D\u308B\u6587\u7CFB"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-econ",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u7D4C\u6E08\u5B66\u90E8\uFF08\u6587\u7CFB\uFF09",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6587\u7CFB\u5165\u8A66",
    "quota": 145,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09\u3002\u7406\u7CFB\u5165\u8A66\u306F\u5225\u67A0",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 2900,
    "kyoteMax": 1100,
    "nijiMax": 1800,
    "kyoteBreakdown": "\u56FD150 \u5730\u6B74\u516C\u6C11450(2\u79D1\u76EE) \u6570150(IA\u30FB\u2161BC) \u7406150 \u82F1150(R:L=3:1) \u60C5\u583150",
    "kyoteNote": "\u5730\u6B74\u516C\u6C11\u306E\u6BD4\u91CD\u304C\u5927\u304D\u3044",
    "nijiBreakdown": "\u82F1600\u30FB\u6570600\u30FB\u56FD600",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1908.01
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u5730\u6B74\u516C\u6C11\u3067\u9AD8\u5F97\u70B9\u3092\u72D9\u3048\u308B\u4EBA",
      "\u82F1\u6570\u56FD3\u6559\u79D1\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA",
      "\u6570\u5B66\u3092\u907F\u3051\u305A\u306B\u6226\u3048\u308B\u6587\u7CFB"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D043.5\u500D",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-sci-phys",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u7406\u5B66\u90E8 \u7269\u7406\u7CFB",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7CFB\u5225\u52DF\u96C6\uFF08\u7269\u7406\u7CFB\uFF09",
    "quota": 74,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 750,
    "nijiMax": 1600,
    "kyoteBreakdown": "\u56FD150 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570150(IA\u30FB\u2161BC) \u7406150(2\u79D1\u76EE) \u82F1150(R:L=3:1) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570600\u30FB\u7406600(\u7269\u5316\u751F\u5730\u304B\u30892)\u30FB\u82F1400",
    "nijiNote": "\u6570\u5B66\u30FB\u7406\u79D1\u306E\u6BD4\u91CD\u304C\u5927\u304D\u3044",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1608.74
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7406\u79D1\u306E\u8A18\u8FF0\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u82F1\u8A9E\u3088\u308A\u7406\u6570\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u7269\u7406\u3092\u6DF1\u304F\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u7406\u5B66\u90E8\u5168\u4F53\uFF08\u7CFB\u5225\u3067\u306F\u306A\u3044\uFF09\u306E\u5024",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-eng-eip",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u96FB\u6C17\u60C5\u5831\u7269\u7406\u5DE5\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u5B66\u79D1\u5225\u52DF\u96C6",
    "quota": 158,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09\u30022026\u5E74\u5EA6\u8981\u9805\u3067\u306F184",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2950,
    "kyoteMax": 950,
    "nijiMax": 2e3,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R150\u30FBL50) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570750\u30FB\u7406750(\u7269\u7406\u30FB\u5316\u5B66\u5FC5\u9808)\u30FB\u82F1500",
    "nijiNote": "\u7406\u79D1\u306F\u7269\u7406\u30FB\u5316\u5B66\u6307\u5B9A",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1958.49
      }
    ],
    "suitedFor": [
      "\u7269\u7406\u30FB\u5316\u5B66\u304C\u305D\u308D\u3063\u3066\u5F97\u610F\u306A\u4EBA",
      "\u6570\u5B66\u306E\u8A18\u8FF0\u3067\u5DEE\u3092\u3064\u3051\u305F\u3044\u4EBA",
      "\u96FB\u6C17\u30FB\u60C5\u5831\u3092\u5E45\u5E83\u304F\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D043\u500D\uFF08\u5DE5\u5B66\u90E8\uFF09",
      "\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u5DE5\u5B66\u90E8\u5168\u4F53\uFF08\u5B66\u79D1\u5225\u3067\u306F\u306A\u3044\uFF09\u306E\u5024",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-med",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u67A0",
    "quota": 78,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09\u30022026\u5E74\u5EA6\u306F\u81E8\u6642\u58973\u540D\u3092\u542B\u308078",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 550,
    "nijiMax": 2200,
    "kyoteBreakdown": "\u56FD100 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570100(IA\u30FB\u2161BC) \u7406100(2\u79D1\u76EE) \u82F1100(R75\u30FBL25\u63DB\u7B97) \u60C5\u583150",
    "kyoteNote": "\u5171\u30C6\u306E\u6BD4\u91CD\u304C\u5C0F\u3055\u3044\uFF08\u5727\u7E2E\uFF09",
    "nijiBreakdown": "\u6570600\u30FB\u7406600(2\u79D1\u76EE)\u30FB\u82F1600\u30FB\u9762\u63A5400",
    "nijiNote": "\u9762\u63A5\u306F\u5C0F\u4F5C\u6587\u3092\u542B\u3080\uFF08\u5C0F\u4F5C\u6587\u30FB\u51FA\u9858\u66F8\u985E\u306F\u9762\u63A5\u306E\u53C2\u8003\u8CC7\u6599\uFF09",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 2163.66
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u8A18\u8FF0\u529B\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA",
      "\u9762\u63A5\uFF08\u5C0F\u4F5C\u6587\u3042\u308A\uFF09\u306B\u5099\u3048\u3089\u308C\u308B\u4EBA",
      "\u5171\u30C6\u306E\u5931\u70B9\u30922\u6B21\u3067\u53D6\u308A\u8FD4\u305B\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D043.5\u500D",
      "\u9762\u63A5400\u70B9\uFF08\u5C0F\u4F5C\u6587\u3092\u542B\u3080\uFF09",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-dent",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u6B6F\u5B66\u90E8 \u6B6F\u5B66\u79D1",
    "category": "\u6B6F",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC",
    "quota": 37,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 950,
    "nijiMax": 1800,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R150\u30FBL50) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570500\u30FB\u7406500(2\u79D1\u76EE)\u30FB\u82F1500\u30FB\u9762\u63A5300",
    "nijiNote": "\u9762\u63A5\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1741.3
      }
    ],
    "suitedFor": [
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA",
      "\u9762\u63A5\u3067\u610F\u6B32\u3092\u4F1D\u3048\u3089\u308C\u308B\u4EBA",
      "\u5171\u30C6\u30682\u6B21\u306E\u4E21\u65B9\u3067\u5B89\u5B9A\u3059\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "\u9762\u63A5300\u70B9",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-pharm",
    "univ": "\u6771\u5317\u5927\u5B66",
    "univShort": "\u6771\u5317\u5927",
    "faculty": "\u85AC\u5B66\u90E8",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC\uFF08\u5275\u85AC\u79D1\u5B66\u30FB\u85AC\u5B66\uFF09",
    "quota": 50,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08Kei-Net\uFF09\u30022026\u5E74\u5EA6\u8981\u9805\u3067\u306F52",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 3300,
    "kyoteMax": 950,
    "nijiMax": 2350,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R150\u30FBL50) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570850\u30FB\u7406850(\u7269\u7406\u30FB\u5316\u5B66\u5FC5\u9808)\u30FB\u82F1650",
    "nijiNote": "\u7406\u79D1\u306F\u7269\u7406\u30FB\u5316\u5B66\u6307\u5B9A\u30022\u6B21\u6BD4\u7387\u304C\u9AD8\u3044",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 2108.34
      }
    ],
    "suitedFor": [
      "\u7269\u7406\u30FB\u5316\u5B66\u306E\u4E21\u65B9\u304C\u5F97\u610F\u306A\u4EBA",
      "\u6570\u5B66\u3067\u5927\u304D\u304F\u7A3C\u3052\u308B\u4EBA",
      "2\u6B21\u91CD\u8996\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "\u914D\u70B9\u306F\u6771\u5317\u5927\u5B662026\u5E74\u5EA6\u4E00\u822C\u9078\u629C\u8981\u9805\u3067\u78BA\u8A8D\uFF08Kei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u914D\u70B9\u3068\u540C\u4E00\uFF09",
      "\u6771\u5317\u5927\u5B66\u306F\u5408\u683C\u6700\u4F4E\u70B9\u3092\u516C\u8868\u3057\u3066\u304A\u3089\u305A\u3001\u5408\u683C\u8005\u5E73\u5747\u70B9\u306E\u307F\uFF08Kei-Net\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5024\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u5B9A\u54E1\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "kyushu-let",
    "univ": "\u4E5D\u5DDE\u5927\u5B66",
    "univShort": "\u4E5D\u5927",
    "faculty": "\u6587\u5B66\u90E8 \u4EBA\u6587\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC",
    "quota": 109,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 775,
    "kyoteMax": 275,
    "nijiMax": 500,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C1150(2\u79D1\u76EE) \u657050(IA\u30FB\u2161BC) \u740650(\u57FA\u790E2or\u767A\u5C552) \u82F150(R25\u30FBL25) \u60C5\u583125",
    "kyoteNote": "\u5171\u30C6\u306F\u5727\u7E2E\u914D\u70B9",
    "nijiBreakdown": "\u56FD150\u30FB\u5730\u6B74100(1\u79D1\u76EE)\u30FB\u6570100\u30FB\u82F1150",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u30022\u6B21\u306B\u5730\u6B74\u3092\u8AB2\u3059",
    "results": [
      {
        "year": 2026,
        "min": 509.75,
        "avg": 542.31
      },
      {
        "year": 2025,
        "min": 478.5,
        "avg": 512.9
      }
    ],
    "suitedFor": [
      "2\u6B21\u3067\u5730\u6B74\u306E\u8AD6\u8FF0\u3082\u3053\u306A\u305B\u308B\u4EBA",
      "\u82F1\u8A9E\u30FB\u56FD\u8A9E\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "2\u6B21\u6BD4\u7387\u306E\u9AD8\u3044\u8A66\u9A13\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "2\u6B21\u914D\u70B9\u306F\u4E5D\u5DDE\u5927\u5B66 \u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u306E\u6982\u8981\u3067\u78BA\u8A8D\u3002\u5171\u30C6\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u5024",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=005"
    ]
  },
  {
    "id": "kyushu-law",
    "univ": "\u4E5D\u5DDE\u5927\u5B66",
    "univShort": "\u4E5D\u5927",
    "faculty": "\u6CD5\u5B66\u90E8",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC",
    "quota": 146,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 950,
    "kyoteMax": 350,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C11100(2\u79D1\u76EE) \u657050(IA\u30FB\u2161BC) \u740650(\u57FA\u790E2or\u767A\u5C552) \u82F150(R25\u30FBL25) \u60C5\u583150",
    "kyoteNote": "\u5171\u30C6\u306F\u5727\u7E2E\u914D\u70B9",
    "nijiBreakdown": "\u56FD200\u30FB\u6570200\u30FB\u82F1200",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 614.25,
        "avg": 650.35
      },
      {
        "year": 2025,
        "min": 597.75,
        "avg": 639.24
      }
    ],
    "suitedFor": [
      "\u82F1\u6570\u56FD\u3092\u5747\u7B49\u306B\u66F8\u3051\u308B\u4EBA",
      "2\u6B21\u91CD\u8996\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA",
      "\u6570\u5B66\u3092\u5F97\u70B9\u6E90\u306B\u3067\u304D\u308B\u6587\u7CFB"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "2\u6B21\u914D\u70B9\u306F\u4E5D\u5DDE\u5927\u5B66 \u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u306E\u6982\u8981\u3067\u78BA\u8A8D\u3002\u5171\u30C6\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u5024",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=015"
    ]
  },
  {
    "id": "kyushu-econ",
    "univ": "\u4E5D\u5DDE\u5927\u5B66",
    "univShort": "\u4E5D\u5927",
    "faculty": "\u7D4C\u6E08\u5B66\u90E8 \u7D4C\u6E08\u30FB\u7D4C\u55B6\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u79D1\u5225",
    "quota": 93,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u657050(IA\u30FB\u2161BC) \u740650(\u57FA\u790E2or\u767A\u5C552) \u82F1100(R50\u30FBL50) \u60C5\u583125",
    "kyoteNote": "\u5171\u30C6\u5730\u6B74\u516C\u6C11\u30FB\u82F1\u8A9E\u306E\u6BD4\u91CD\u304C\u5927\u304D\u3044",
    "nijiBreakdown": "\u56FD200\u30FB\u6570200\u30FB\u82F1200",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 737.25,
        "avg": 775.12
      },
      {
        "year": 2025,
        "min": 697.5,
        "avg": 743.99
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u5730\u6B74\u516C\u6C11\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u82F1\u6570\u56FD\u3092\u5747\u7B49\u306B\u66F8\u3051\u308B\u4EBA",
      "\u5171\u30C68\u5272\u3092\u5B89\u5B9A\u3057\u3066\u53D6\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "2\u6B21\u914D\u70B9\u306F\u4E5D\u5DDE\u5927\u5B66 \u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u306E\u6982\u8981\u3067\u78BA\u8A8D\u3002\u5171\u30C6\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u5024",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=020"
    ]
  },
  {
    "id": "kyushu-eng-1",
    "univ": "\u4E5D\u5DDE\u5927\u5B66",
    "univShort": "\u4E5D\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u2160\u7FA4\uFF08\u96FB\u6C17\u60C5\u5831\u5DE5\u5B66\u79D1\uFF09",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u5B66\u79D1\u7FA4\uFF08\u2160\u7FA4\uFF09",
    "quota": 118,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 520,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD100 \u5730\u6B74\u516C\u6C1150(1\u79D1\u76EE) \u6570100(IA\u30FB\u2161BC) \u7406100(\u7269\u7406\u30FB\u5316\u5B66) \u82F1100(R50\u30FBL50) \u60C5\u583170",
    "kyoteNote": "\u5171\u30C6\u60C5\u5831\u306E\u914D\u70B9\u304C\u3084\u3084\u5927\u304D\u3044",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u82F1200",
    "nijiNote": "\u7406\u79D1\u306F\u7269\u7406\u30FB\u5316\u5B66\u6307\u5B9A",
    "results": [
      {
        "year": 2026,
        "min": 719.4,
        "avg": 796.62
      },
      {
        "year": 2025,
        "min": 885.2,
        "avg": 943.07
      }
    ],
    "suitedFor": [
      "\u96FB\u6C17\u30FB\u60C5\u5831\u7CFB\u3092\u5B66\u3073\u305F\u3044\u4EBA",
      "\u7269\u7406\u30FB\u5316\u5B66\u304C\u305D\u308D\u3063\u3066\u5F97\u610F\u306A\u4EBA",
      "\u5171\u30C6\u60C5\u5831\u2160\u3067\u3082\u7A3C\u3052\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D\uFF08\u5DE5\u5B66\u90E8\u2160\uFF5E\u2165\u7FA4\uFF09",
      "2026\u5E74\u5EA6\u306F\u500D\u73871.4\u500D\u30FB\u6700\u4F4E\u70B9\u304C\u524D\u5E74\u304B\u3089\u5927\u304D\u304F\u4F4E\u4E0B\uFF08\u5E74\u5EA6\u5DEE\u306B\u6CE8\u610F\uFF09",
      "2\u6B21\u914D\u70B9\u306F\u4E5D\u5DDE\u5927\u5B66 \u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u306E\u6982\u8981\u3067\u78BA\u8A8D\u3002\u5171\u30C6\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u5024",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf"
    ]
  },
  {
    "id": "kyushu-med",
    "univ": "\u4E5D\u5DDE\u5927\u5B66",
    "univShort": "\u4E5D\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u67A0",
    "quota": 105,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD100 \u5730\u6B74\u516C\u6C1150(1\u79D1\u76EE) \u6570100(IA\u30FB\u2161BC) \u7406100(\u7269\u5316\u751F\u304B\u30892) \u82F1100(L50\u542B\u3080) \u60C5\u583125",
    "kyoteNote": "\u7406\u79D1\u306F\u767A\u5C552\u79D1\u76EE",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(2\u79D1\u76EE)\u30FB\u82F1200\u30FB\u9762\u63A5(\u70B9\u6570\u306A\u3057)",
    "nijiNote": "\u9762\u63A5\u306F\u7DCF\u5408\u5224\u5B9A\u306E\u5224\u65AD\u8CC7\u6599\uFF08\u914D\u70B9\u306A\u3057\uFF09\u30022\u6B21\u7406\u79D1\u306F\u30D1\u30B9\u30CA\u30D3\u3067\u7269\u7406\u30FB\u5316\u5B66\u3068\u8868\u8A18\uFF08\u8981\u78BA\u8A8D\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 853.75,
        "avg": 927.79
      },
      {
        "year": 2025,
        "min": 978.75,
        "avg": 1013.54
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7406\u79D1\u306E\u8A18\u8FF0\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u5171\u30C685%\u4EE5\u4E0A\u3092\u5B89\u5B9A\u3055\u305B\u3089\u308C\u308B\u4EBA",
      "\u9762\u63A5\u3067\u9069\u6027\u3092\u793A\u305B\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D042.5\u500D",
      "\u9762\u63A5\u306F\u70B9\u6570\u5316\u305B\u305A\u7DCF\u5408\u5224\u5B9A\u306E\u8CC7\u6599",
      "2\u6B21\u914D\u70B9\u306F\u4E5D\u5DDE\u5927\u5B66 \u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u306E\u6982\u8981\u3067\u78BA\u8A8D\u3002\u5171\u30C6\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u5024",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=030"
    ]
  },
  {
    "id": "kyushu-dent",
    "univ": "\u4E5D\u5DDE\u5927\u5B66",
    "univShort": "\u4E5D\u5927",
    "faculty": "\u6B6F\u5B66\u90E8 \u6B6F\u5B66\u79D1",
    "category": "\u6B6F",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC",
    "quota": 37,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD100 \u5730\u6B74\u516C\u6C1150(1\u79D1\u76EE) \u6570100(IA\u30FB\u2161BC) \u7406100(\u7269\u5316\u751F\u304B\u30892) \u82F1100(L50\u542B\u3080) \u60C5\u583125",
    "kyoteNote": "\u7406\u79D1\u306F\u767A\u5C552\u79D1\u76EE",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(\u7269\u5316\u751F\u304B\u30892)\u30FB\u82F1200\u30FB\u9762\u63A5(\u70B9\u6570\u306A\u3057)",
    "nijiNote": "\u9762\u63A5\u306F\u7DCF\u5408\u5224\u5B9A\u306E\u5224\u65AD\u8CC7\u6599",
    "results": [
      {
        "year": 2026,
        "min": 584.25,
        "avg": 683.13
      },
      {
        "year": 2025,
        "min": 767,
        "avg": 826.71
      }
    ],
    "suitedFor": [
      "\u6B6F\u79D1\u533B\u5E2B\u3092\u76EE\u6307\u3059\u4EBA",
      "\u6570\u5B66\u30FB\u7406\u79D1\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u9762\u63A5\u3067\u610F\u6B32\u3092\u4F1D\u3048\u3089\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D046\u500D",
      "\u9762\u63A5\u306F\u70B9\u6570\u5316\u305B\u305A\u7DCF\u5408\u5224\u5B9A\u306E\u8CC7\u6599",
      "2\u6B21\u914D\u70B9\u306F\u4E5D\u5DDE\u5927\u5B66 \u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u306E\u6982\u8981\u3067\u78BA\u8A8D\u3002\u5171\u30C6\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u5024",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=035"
    ]
  },
  {
    "id": "kyushu-pharm-clin",
    "univ": "\u4E5D\u5DDE\u5927\u5B66",
    "univShort": "\u4E5D\u5927",
    "faculty": "\u85AC\u5B66\u90E8 \u81E8\u5E8A\u85AC\u5B66\u79D1",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u5B66\u79D1\u5225",
    "quota": null,
    "quotaNote": "\u524D\u671F\u52DF\u96C6\u4EBA\u54E1\u306F\u672A\u78BA\u8A8D\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 82,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 500,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD100 \u5730\u6B74\u516C\u6C1150(1\u79D1\u76EE) \u6570100(IA\u30FB\u2161BC) \u7406100(\u5316\u5B66\u5FC5\u9808\uFF0B\u7269or\u751F) \u82F1100(L50\u542B\u3080) \u60C5\u583150",
    "kyoteNote": "\u7406\u79D1\u306F\u767A\u5C552\u79D1\u76EE",
    "nijiBreakdown": "\u6570250\u30FB\u7406250(\u7269\u5316\u751F\u304B\u30892)\u30FB\u82F1200\u30FB\u9762\u63A5(\u70B9\u6570\u306A\u3057)",
    "nijiNote": "\u9762\u63A5\u306F\u7DCF\u5408\u5224\u5B9A\u306E\u5224\u65AD\u8CC7\u6599",
    "results": [
      {
        "year": 2026,
        "min": 743,
        "avg": 803.29
      },
      {
        "year": 2025,
        "min": 859.5,
        "avg": 921.34
      }
    ],
    "suitedFor": [
      "\u85AC\u5264\u5E2B\u3092\u76EE\u6307\u3059\u4EBA",
      "\u5316\u5B66\u304C\u5F97\u610F\u306A\u4EBA",
      "\u9762\u63A5\u3067\u5FD7\u671B\u52D5\u6A5F\u3092\u8A9E\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D043\u500D",
      "2\u6B21\u914D\u70B9\u306F\u4E5D\u5DDE\u5927\u5B66 \u4EE4\u548C9\u5E74\u5EA6\u9078\u629C\u8981\u9805\u306E\u6982\u8981\u3067\u78BA\u8A8D\u3002\u5171\u30C6\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u5024",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=040"
    ]
  },
  {
    "id": "hokudai-sogo-bun",
    "univ": "\u5317\u6D77\u9053\u5927\u5B66",
    "univShort": "\u5317\u5927",
    "faculty": "\u7DCF\u5408\u5165\u8A66\u6587\u7CFB",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7DCF\u5408\u5165\u8A66\uFF081\u5E74\u6B21\u5F8C\u306B\u5B66\u90E8\u79FB\u884C\uFF09",
    "quota": 95,
    "quotaNote": "2027\u5E74\u5EA6\uFF08\u56FD\u969B\u7DCF\u5408\u5165\u8A665\u540D\u306F\u5225\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "\u56FD60 \u5730\u6B74\u516C\u6C1180(2\u79D1\u76EE) \u657060(IA\u30FB\u2161BC) \u740640 \u82F160(R30\u30FBL30) \u60C5\u583115",
    "kyoteNote": "\u7406\u79D1\u306F\u57FA\u790E2\u79D1\u76EE\u307E\u305F\u306F\u767A\u5C551\u79D1\u76EE",
    "nijiBreakdown": "\u82F1150\u30FB\u56FD150\u30FB\u6570\u307E\u305F\u306F\u5730\u6B74\u516C\u6C11150",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u6570\u5B66\u3068\u5730\u6B74\u516C\u6C11\u304B\u3089\u9078\u629E",
    "results": [
      {
        "year": 2026,
        "min": 556.75,
        "avg": 582.68
      }
    ],
    "suitedFor": [
      "\u5165\u5B66\u5F8C\u306B\u5B66\u90E8\u3092\u9078\u3073\u305F\u3044\u4EBA",
      "\u6570\u5B66\u304B\u5730\u6B74\u3092\u9078\u3093\u3067\u6226\u3044\u305F\u3044\u4EBA",
      "2\u6B21\u306E\u82F1\u56FD\u3067\u7A3C\u3052\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "2025\u5E74\u5EA6\u306E\u5408\u683C\u8005\u6210\u7E3E\u306F\u7DCF\u70B9750\u70B9\uFF08\u533B\u30FB\u6B6F825\u70B9\uFF09\u6E80\u70B9\u3067\u914D\u70B9\u304C\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024\uFF082026\u5E74\u5EA6\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-law",
    "univ": "\u5317\u6D77\u9053\u5927\u5B66",
    "univShort": "\u5317\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5B66\u8AB2\u7A0B",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u5225\u5165\u8A66",
    "quota": 140,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "\u56FD60 \u5730\u6B74\u516C\u6C1180(2\u79D1\u76EE) \u657060(IA\u30FB\u2161BC) \u740640 \u82F160(R30\u30FBL30) \u60C5\u583115",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1150\u30FB\u6570150\u30FB\u56FD150",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 570.95,
        "avg": 598.97
      }
    ],
    "suitedFor": [
      "\u6700\u521D\u304B\u3089\u6CD5\u5B66\u3092\u5B66\u3073\u305F\u3044\u4EBA",
      "\u82F1\u6570\u56FD\u3092\u5747\u7B49\u306B\u66F8\u3051\u308B\u4EBA",
      "\u5171\u30C6\u6587\u7CFB\u79D1\u76EE\u304C\u5B89\u5B9A\u3059\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "2025\u5E74\u5EA6\u306E\u5408\u683C\u8005\u6210\u7E3E\u306F\u7DCF\u70B9750\u70B9\uFF08\u533B\u30FB\u6B6F825\u70B9\uFF09\u6E80\u70B9\u3067\u914D\u70B9\u304C\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024\uFF082026\u5E74\u5EA6\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-ri-math",
    "univ": "\u5317\u6D77\u9053\u5927\u5B66",
    "univShort": "\u5317\u5927",
    "faculty": "\u7DCF\u5408\u5165\u8A66\u7406\u7CFB\uFF08\u6570\u5B66\u91CD\u70B9\u9078\u629C\u7FA4\uFF09",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7DCF\u5408\u5165\u8A66\u30FB\u6570\u5B66\u91CD\u70B9",
    "quota": 133,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "\u56FD80 \u5730\u6B74\u516C\u6C1140(1\u79D1\u76EE) \u657060(IA\u30FB\u2161BC) \u740660(2\u79D1\u76EE) \u82F160(R30\u30FBL30) \u60C5\u583115",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570200\u30FB\u7406100(2\u79D1\u76EE)\u30FB\u82F1150",
    "nijiNote": "\u6570\u5B66\u91CD\u70B9\u914D\u70B9",
    "results": [
      {
        "year": 2026,
        "min": 525.07,
        "avg": 557.41
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u304C\u6700\u5927\u306E\u5F97\u70B9\u6E90\u306E\u4EBA",
      "\u5165\u5B66\u5F8C\u306B\u5B66\u90E8\u3092\u9078\u3073\u305F\u3044\u4EBA",
      "\u7406\u79D1\u3088\u308A\u6570\u5B66\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "2025\u5E74\u5EA6\u306E\u5408\u683C\u8005\u6210\u7E3E\u306F\u7DCF\u70B9750\u70B9\uFF08\u533B\u30FB\u6B6F825\u70B9\uFF09\u6E80\u70B9\u3067\u914D\u70B9\u304C\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024\uFF082026\u5E74\u5EA6\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-ri-phys",
    "univ": "\u5317\u6D77\u9053\u5927\u5B66",
    "univShort": "\u5317\u5927",
    "faculty": "\u7DCF\u5408\u5165\u8A66\u7406\u7CFB\uFF08\u7269\u7406\u91CD\u70B9\u9078\u629C\u7FA4\uFF09",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7DCF\u5408\u5165\u8A66\u30FB\u7269\u7406\u91CD\u70B9",
    "quota": 239,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "\u56FD80 \u5730\u6B74\u516C\u6C1140(1\u79D1\u76EE) \u657060(IA\u30FB\u2161BC) \u740660(2\u79D1\u76EE) \u82F160(R30\u30FBL30) \u60C5\u583115",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570150\u30FB\u7406150(\u7269\u7406100\uFF0B\u4ED61\u79D1\u76EE50)\u30FB\u82F1150",
    "nijiNote": "\u7269\u7406\u5FC5\u9808\u30FB\u7269\u7406\u91CD\u70B9\u914D\u70B9",
    "results": [
      {
        "year": 2026,
        "min": 533.6,
        "avg": 565
      }
    ],
    "suitedFor": [
      "\u7269\u7406\u304C\u5F97\u610F\u306A\u7406\u7CFB",
      "\u5DE5\u5B66\u7CFB\u3078\u306E\u79FB\u884C\u3092\u8003\u3048\u308B\u4EBA",
      "\u82F1\u6570\u7406\u3092\u30D0\u30E9\u30F3\u30B9\u3088\u304F\u53D6\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D",
      "2025\u5E74\u5EA6\u306E\u5408\u683C\u8005\u6210\u7E3E\u306F\u7DCF\u70B9750\u70B9\uFF08\u533B\u30FB\u6B6F825\u70B9\uFF09\u6E80\u70B9\u3067\u914D\u70B9\u304C\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024\uFF082026\u5E74\u5EA6\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-vet",
    "univ": "\u5317\u6D77\u9053\u5927\u5B66",
    "univShort": "\u5317\u5927",
    "faculty": "\u7363\u533B\u5B66\u90E8 \u5171\u540C\u7363\u533B\u5B66\u8AB2\u7A0B",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u5225\u5165\u8A66",
    "quota": 20,
    "quotaNote": "2027\u5E74\u5EA6",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 4.5,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "\u56FD80 \u5730\u6B74\u516C\u6C1140(1\u79D1\u76EE) \u657060(IA\u30FB\u2161BC) \u740660(2\u79D1\u76EE) \u82F160(R30\u30FBL30) \u60C5\u583115",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570150\u30FB\u7406150(2\u79D1\u76EE)\u30FB\u82F1150",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 636.1,
        "avg": 655.29
      }
    ],
    "suitedFor": [
      "\u7363\u533B\u5E2B\u3092\u76EE\u6307\u3059\u4EBA",
      "\u5171\u30C6\u30679\u5272\u8FD1\u304F\u53D6\u308C\u308B\u4EBA",
      "\u5C11\u4EBA\u6570\u306E\u9AD8\u500D\u7387\u306B\u6311\u3081\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D046\u500D",
      "2025\u5E74\u5EA6\u306E\u5408\u683C\u8005\u6210\u7E3E\u306F\u7DCF\u70B9750\u70B9\uFF08\u533B\u30FB\u6B6F825\u70B9\uFF09\u6E80\u70B9\u3067\u914D\u70B9\u304C\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024\uFF082026\u5E74\u5EA6\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf",
      "https://passnavi.obunsha.co.jp/univ/0010/border/?facultyID=045"
    ]
  },
  {
    "id": "hokudai-med",
    "univ": "\u5317\u6D77\u9053\u5927\u5B66",
    "univShort": "\u5317\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u67A0",
    "quota": 85,
    "quotaNote": "2027\u5E74\u5EA6\uFF08\u30D5\u30ED\u30F3\u30C6\u30A3\u30A2\u5165\u8A665\u540D\u306F\u5225\uFF09",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 840,
    "kyoteMax": 315,
    "nijiMax": 525,
    "kyoteBreakdown": "\u56FD80 \u5730\u6B74\u516C\u6C1140(1\u79D1\u76EE) \u657060(IA\u30FB\u2161BC) \u740660(\u7269\u7406\u5FC5\u9808\uFF0B\u5316\u5B66or\u751F\u7269) \u82F160(R30\u30FBL30) \u60C5\u583115",
    "kyoteNote": "\u5171\u30C6\u7406\u79D1\u306F\u7269\u7406\u5FC5\u9808\uFF082027\u5E74\u5EA6\u8981\u9805\uFF09",
    "nijiBreakdown": "\u6570150\u30FB\u7406150(\u7269\u5316\u751F\u304B\u30892)\u30FB\u82F1150\u30FB\u9762\u63A575",
    "nijiNote": "\u9762\u63A5\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 684.25,
        "avg": 714.62
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u3067\u7269\u7406\u3092\u9078\u629E\u3067\u304D\u308B\u4EBA",
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA",
      "\u9762\u63A5\u306B\u5099\u3048\u3089\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D043.5\u500D",
      "\u9762\u63A575\u70B9",
      "Kei-Net\u306F2\u6B21\u7406\u79D1\u3092\u7269\u7406\u5FC5\u9808\u3068\u8868\u8A18\u3002\u5927\u5B66\u8981\u9805\u3067\u306F\u5171\u30C6\u7406\u79D1\u304C\u7269\u7406\u5FC5\u9808\u30FB2\u6B21\u306F\u7269\u5316\u751F\u304B\u30892\uFF08\u8981\u78BA\u8A8D\uFF09",
      "2025\u5E74\u5EA6\u306E\u5408\u683C\u8005\u6210\u7E3E\u306F\u7DCF\u70B9750\u70B9\uFF08\u533B\u30FB\u6B6F825\u70B9\uFF09\u6E80\u70B9\u3067\u914D\u70B9\u304C\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024\uFF082026\u5E74\u5EA6\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-dent",
    "univ": "\u5317\u6D77\u9053\u5927\u5B66",
    "univShort": "\u5317\u5927",
    "faculty": "\u6B6F\u5B66\u90E8 \u6B6F\u5B66\u79D1",
    "category": "\u6B6F",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u67A0",
    "quota": 38,
    "quotaNote": "2027\u5E74\u5EA6\uFF08\u30D5\u30ED\u30F3\u30C6\u30A3\u30A2\u5165\u8A665\u540D\u306F\u5225\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 840,
    "kyoteMax": 315,
    "nijiMax": 525,
    "kyoteBreakdown": "\u56FD80 \u5730\u6B74\u516C\u6C1140(1\u79D1\u76EE) \u657060(IA\u30FB\u2161BC) \u740660(2\u79D1\u76EE) \u82F160(R30\u30FBL30) \u60C5\u583115",
    "kyoteNote": "\u7406\u79D1\u306F\u767A\u5C552\u79D1\u76EE\uFF08\u57FA\u790E\u4E0D\u53EF\uFF09",
    "nijiBreakdown": "\u6570150\u30FB\u7406150(\u7269\u5316\u751F\u304B\u30892)\u30FB\u82F1150\u30FB\u9762\u63A575",
    "nijiNote": "\u9762\u63A5\u306F\u8ABF\u67FB\u66F8\u7B49\u3092\u53C2\u8003\u8CC7\u6599\u306B\u5B9F\u65BD",
    "results": [
      {
        "year": 2026,
        "min": 543.5,
        "avg": 581.58
      }
    ],
    "suitedFor": [
      "\u6B6F\u79D1\u533B\u5E2B\u3092\u76EE\u6307\u3059\u4EBA",
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA",
      "\u9762\u63A5\u3067\u5FD7\u671B\u7406\u7531\u3092\u8A9E\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D046\u500D",
      "\u9762\u63A575\u70B9",
      "2025\u5E74\u5EA6\u306E\u5408\u683C\u8005\u6210\u7E3E\u306F\u7DCF\u70B9750\u70B9\uFF08\u533B\u30FB\u6B6F825\u70B9\uFF09\u6E80\u70B9\u3067\u914D\u70B9\u304C\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024\uFF082026\u5E74\u5EA6\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf",
      "https://passnavi.obunsha.co.jp/univ/0010/subject/?facultyID=035"
    ]
  },
  {
    "id": "sciencetokyo-sci",
    "univ": "\u6771\u4EAC\u79D1\u5B66\u5927\u5B66",
    "univShort": "\u79D1\u5B66\u5927",
    "faculty": "\u7406\u5B66\u9662",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u9662\u5225\u52DF\u96C6\uFF08\u524D\u671F\u30FB\u7406\u5DE5\u5B66\u7CFB\uFF09",
    "quota": 128,
    "quotaNote": "\u5165\u5B66\u5F8C1\u5E74\u76EE\u306F\u5B66\u9662\u5358\u4F4D\u3067\u5B66\u3073\u30012\u5E74\u76EE\u306B\u7CFB\u3078\u6240\u5C5E\uFF082027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u306F\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09",
    "hensachi": 65,
    "kyoteRate": 80,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "\u56FD \u5730\u6B74\u516C\u6C11(1) \u6570(IA\u30FBIIBC) \u7406(2\u79D1\u76EE) \u5916 \u60C5\u5831\uFF08\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u4F7F\u7528\uFF09",
    "kyoteNote": "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\uFF08\u5408\u5426\u5224\u5B9A\u306E\u5F97\u70B9\u306B\u306F\u542B\u307E\u306A\u3044\uFF09",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u5916150",
    "nijiNote": "\u56FD\u8A9E\u306A\u3057\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 406,
        "avg": null
      },
      {
        "year": 2025,
        "min": 479,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u6570\u5B66300\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u7269\u7406\u30FB\u5316\u5B66\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u56FD\u8A9E\u306E2\u6B21\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u7406\u7CFB"
    ],
    "footnotes": [
      "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\u3057\u3001\u5408\u5426\u306F2\u6B21750\u70B9\u3067\u5224\u5B9A\uFF08kyoteMax=0\uFF09",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D043.5\u500D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F2\u6B21750\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF08\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057",
      "\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5B9F\u8CEA\u500D\u7387\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09\u3002\u5B66\u9662\u5225\u306E2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u304C\u672A\u63B2\u8F09\u306E\u305F\u3081\u5FD7\u9858\u500D\u7387\u306F\u7B97\u51FA\u305B\u305A"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-eng",
    "univ": "\u6771\u4EAC\u79D1\u5B66\u5927\u5B66",
    "univShort": "\u79D1\u5B66\u5927",
    "faculty": "\u5DE5\u5B66\u9662",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u9662\u5225\u52DF\u96C6\uFF08\u524D\u671F\u30FB\u7406\u5DE5\u5B66\u7CFB\uFF09",
    "quota": 261,
    "quotaNote": "\u5165\u5B66\u5F8C1\u5E74\u76EE\u306F\u5B66\u9662\u5358\u4F4D\u3067\u5B66\u3073\u30012\u5E74\u76EE\u306B\u7CFB\u3078\u6240\u5C5E\uFF082027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u306F\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09",
    "hensachi": 65,
    "kyoteRate": 81,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "\u56FD \u5730\u6B74\u516C\u6C11(1) \u6570(IA\u30FBIIBC) \u7406(2\u79D1\u76EE) \u5916 \u60C5\u5831\uFF08\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u4F7F\u7528\uFF09",
    "kyoteNote": "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\uFF08\u5408\u5426\u5224\u5B9A\u306E\u5F97\u70B9\u306B\u306F\u542B\u307E\u306A\u3044\uFF09",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u5916150",
    "nijiNote": "\u56FD\u8A9E\u306A\u3057\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 393,
        "avg": null
      },
      {
        "year": 2025,
        "min": 451,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u6570\u5B66300\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u7269\u7406\u30FB\u5316\u5B66\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u56FD\u8A9E\u306E2\u6B21\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u7406\u7CFB"
    ],
    "footnotes": [
      "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\u3057\u3001\u5408\u5426\u306F2\u6B21750\u70B9\u3067\u5224\u5B9A\uFF08kyoteMax=0\uFF09",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D043.5\u500D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F2\u6B21750\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF08\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057",
      "\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5B9F\u8CEA\u500D\u7387\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09\u3002\u5B66\u9662\u5225\u306E2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u304C\u672A\u63B2\u8F09\u306E\u305F\u3081\u5FD7\u9858\u500D\u7387\u306F\u7B97\u51FA\u305B\u305A"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-mat",
    "univ": "\u6771\u4EAC\u79D1\u5B66\u5927\u5B66",
    "univShort": "\u79D1\u5B66\u5927",
    "faculty": "\u7269\u8CEA\u7406\u5DE5\u5B66\u9662",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u9662\u5225\u52DF\u96C6\uFF08\u524D\u671F\u30FB\u7406\u5DE5\u5B66\u7CFB\uFF09",
    "quota": 133,
    "quotaNote": "\u5165\u5B66\u5F8C1\u5E74\u76EE\u306F\u5B66\u9662\u5358\u4F4D\u3067\u5B66\u3073\u30012\u5E74\u76EE\u306B\u7CFB\u3078\u6240\u5C5E\uFF082027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u306F\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09",
    "hensachi": 65,
    "kyoteRate": 79,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "\u56FD \u5730\u6B74\u516C\u6C11(1) \u6570(IA\u30FBIIBC) \u7406(2\u79D1\u76EE) \u5916 \u60C5\u5831\uFF08\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u4F7F\u7528\uFF09",
    "kyoteNote": "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\uFF08\u5408\u5426\u5224\u5B9A\u306E\u5F97\u70B9\u306B\u306F\u542B\u307E\u306A\u3044\uFF09",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u5916150",
    "nijiNote": "\u56FD\u8A9E\u306A\u3057\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 380,
        "avg": null
      },
      {
        "year": 2025,
        "min": 440,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u5316\u5B66\u30FB\u6750\u6599\u306B\u95A2\u5FC3\u304C\u3042\u308B\u7406\u7CFB",
      "\u6570\u5B66300\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u56FD\u8A9E\u306E2\u6B21\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u7406\u7CFB"
    ],
    "footnotes": [
      "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\u3057\u3001\u5408\u5426\u306F2\u6B21750\u70B9\u3067\u5224\u5B9A\uFF08kyoteMax=0\uFF09",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D043.5\u500D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F2\u6B21750\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF08\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057",
      "\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5B9F\u8CEA\u500D\u7387\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09\u3002\u5B66\u9662\u5225\u306E2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u304C\u672A\u63B2\u8F09\u306E\u305F\u3081\u5FD7\u9858\u500D\u7387\u306F\u7B97\u51FA\u305B\u305A"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-info",
    "univ": "\u6771\u4EAC\u79D1\u5B66\u5927\u5B66",
    "univShort": "\u79D1\u5B66\u5927",
    "faculty": "\u60C5\u5831\u7406\u5DE5\u5B66\u9662",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u5B66\u9662\u5225\u52DF\u96C6\uFF08\u524D\u671F\u30FB\u7406\u5DE5\u5B66\u7CFB\uFF09",
    "quota": 106,
    "quotaNote": "\u5165\u5B66\u5F8C1\u5E74\u76EE\u306F\u5B66\u9662\u5358\u4F4D\u3067\u5B66\u3073\u30012\u5E74\u76EE\u306B\u7CFB\u3078\u6240\u5C5E\uFF082027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u306F\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 4.4,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "\u56FD \u5730\u6B74\u516C\u6C11(1) \u6570(IA\u30FBIIBC) \u7406(2\u79D1\u76EE) \u5916 \u60C5\u5831\uFF08\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u4F7F\u7528\uFF09",
    "kyoteNote": "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\uFF08\u5408\u5426\u5224\u5B9A\u306E\u5F97\u70B9\u306B\u306F\u542B\u307E\u306A\u3044\uFF09",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u5916150",
    "nijiNote": "\u56FD\u8A9E\u306A\u3057\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 422,
        "avg": null
      },
      {
        "year": 2025,
        "min": 480,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u6570\u5B66300\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u60C5\u5831\u30FB\u8A08\u7B97\u6A5F\u79D1\u5B66\u306B\u9032\u307F\u305F\u3044\u4EBA",
      "\u56FD\u8A9E\u306E2\u6B21\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u7406\u7CFB"
    ],
    "footnotes": [
      "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\u3057\u3001\u5408\u5426\u306F2\u6B21750\u70B9\u3067\u5224\u5B9A\uFF08kyoteMax=0\uFF09",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D043.5\u500D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F2\u6B21750\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF08\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057",
      "\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5B9F\u8CEA\u500D\u7387\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09\u3002\u5B66\u9662\u5225\u306E2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u304C\u672A\u63B2\u8F09\u306E\u305F\u3081\u5FD7\u9858\u500D\u7387\u306F\u7B97\u51FA\u305B\u305A"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-life",
    "univ": "\u6771\u4EAC\u79D1\u5B66\u5927\u5B66",
    "univShort": "\u79D1\u5B66\u5927",
    "faculty": "\u751F\u547D\u7406\u5DE5\u5B66\u9662",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u9662\u5225\u52DF\u96C6\uFF08\u524D\u671F\u30FB\u7406\u5DE5\u5B66\u7CFB\uFF09",
    "quota": 105,
    "quotaNote": "\u5165\u5B66\u5F8C1\u5E74\u76EE\u306F\u5B66\u9662\u5358\u4F4D\u3067\u5B66\u3073\u30012\u5E74\u76EE\u306B\u7CFB\u3078\u6240\u5C5E\uFF082027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u306F\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09",
    "hensachi": 65,
    "kyoteRate": 79,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "\u56FD \u5730\u6B74\u516C\u6C11(1) \u6570(IA\u30FBIIBC) \u7406(2\u79D1\u76EE) \u5916 \u60C5\u5831\uFF08\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u4F7F\u7528\uFF09",
    "kyoteNote": "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\uFF08\u5408\u5426\u5224\u5B9A\u306E\u5F97\u70B9\u306B\u306F\u542B\u307E\u306A\u3044\uFF09",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u5916150",
    "nijiNote": "\u56FD\u8A9E\u306A\u3057\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 371,
        "avg": null
      },
      {
        "year": 2025,
        "min": 430,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u751F\u547D\u79D1\u5B66\u3092\u7269\u7406\u30FB\u5316\u5B66\u304B\u3089\u5B66\u3073\u305F\u3044\u4EBA",
      "\u6570\u5B66300\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u56FD\u8A9E\u306E2\u6B21\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u7406\u7CFB"
    ],
    "footnotes": [
      "\u5171\u901A\u30C6\u30B9\u30C8\u306F\u7B2C1\u6BB5\u968E\u9078\u629C\u306E\u307F\u306B\u5229\u7528\u3057\u3001\u5408\u5426\u306F2\u6B21750\u70B9\u3067\u5224\u5B9A\uFF08kyoteMax=0\uFF09",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D043.5\u500D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F2\u6B21750\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF08\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057",
      "\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5B9F\u8CEA\u500D\u7387\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09\u3002\u5B66\u9662\u5225\u306E2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u304C\u672A\u63B2\u8F09\u306E\u305F\u3081\u5FD7\u9858\u500D\u7387\u306F\u7B97\u51FA\u305B\u305A"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-med",
    "univ": "\u6771\u4EAC\u79D1\u5B66\u5927\u5B66",
    "univShort": "\u79D1\u5B66\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 69,
    "quotaNote": "",
    "hensachi": 70,
    "kyoteRate": 89,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 540,
    "kyoteMax": 180,
    "nijiMax": 360,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200 \u7406200(2\u79D1\u76EE) \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192180\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092180\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u6570120\u30FB\u7406120(2\u79D1\u76EE)\u30FB\u5916120 \uFF0B\u9762\u63A5",
    "nijiNote": "\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09\u3002\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 375.56,
        "avg": 404.39
      },
      {
        "year": 2025,
        "min": 393.3,
        "avg": 408.53
      }
    ],
    "suitedFor": [
      "\u6570\u30FB\u7406\u30FB\u82F1\u306E3\u6559\u79D1\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u56FD\u8A9E\u306E2\u6B21\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u4EBA",
      "\u5171\u30C6\u306E\u6BD4\u91CD\u304C\u5C0F\u3055\u3044\u65B9\u304C\u826F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u3092180\u70B9\u306B\u63DB\u7B97\u3057\u30012\u6B21360\u70B9\u3068\u5408\u308F\u305B\u3066540\u70B9\u6E80\u70B9",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D044\u500D",
      "\u9762\u63A5\u306F\u914D\u70B9\u306A\u3057\uFF08\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F540\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF082026\u5E74\u5EA6\u306F\u6CB3\u5408\u587E\u30012025\u5E74\u5EA6\u306F\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-dent",
    "univ": "\u6771\u4EAC\u79D1\u5B66\u5927\u5B66",
    "univShort": "\u79D1\u5B66\u5927",
    "faculty": "\u6B6F\u5B66\u90E8 \u6B6F\u5B66\u79D1",
    "category": "\u6B6F",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 33,
    "quotaNote": "",
    "hensachi": 60,
    "kyoteRate": 74,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 540,
    "kyoteMax": 180,
    "nijiMax": 360,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200 \u7406200(2\u79D1\u76EE) \u5916200 \u60C5\u5831100\uFF08\u8A081000\u2192180\u63DB\u7B97\uFF09",
    "kyoteNote": "1000\u70B9\u6E80\u70B9\u3092180\u70B9\u306B\u5727\u7E2E",
    "nijiBreakdown": "\u6570120\u30FB\u7406120(2\u79D1\u76EE)\u30FB\u5916120 \uFF0B\u9762\u63A5",
    "nijiNote": "\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09\u3002\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 271.56,
        "avg": 297.49
      },
      {
        "year": 2025,
        "min": 310.36,
        "avg": 331.29
      }
    ],
    "suitedFor": [
      "\u6570\u30FB\u7406\u30FB\u82F1\u306E3\u6559\u79D1\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u56FD\u8A9E\u306E2\u6B21\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u4EBA",
      "\u9762\u63A5\u3067\u6B6F\u79D1\u3078\u306E\u5FD7\u671B\u3092\u8A9E\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u5171\u901A\u30C6\u30B9\u30C81000\u70B9\u3092180\u70B9\u306B\u63DB\u7B97\u3057\u30012\u6B21360\u70B9\u3068\u5408\u308F\u305B\u3066540\u70B9\u6E80\u70B9",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D044\u500D",
      "\u9762\u63A5\u306F\u914D\u70B9\u306A\u3057\uFF08\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F540\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF082026\u5E74\u5EA6\u306F\u6CB3\u5408\u587E\u30012025\u5E74\u5EA6\u306F\u6CB3\u5408\u587E\u30FB\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "hitotsubashi-com",
    "univ": "\u4E00\u6A4B\u5927\u5B66",
    "univShort": "\u4E00\u6A4B",
    "faculty": "\u5546\u5B66\u90E8",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 238,
    "quotaNote": "\u6CB3\u5408\u587E\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08\u5916\u56FD\u5B66\u6821\u51FA\u8EAB\u8005\u9078\u629C\u5206\u306E\u6271\u3044\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 300,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD50 \u5730\u6B74\u516C\u6C1150(2\u79D1\u76EE) \u657050 \u740650 \u591650 \u60C5\u583150\uFF08\u8A08300\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F300\u70B9\u6E80\u70B9\uFF08\u7D20\u70B9\u30D9\u30FC\u30B9\uFF09",
    "nijiBreakdown": "\u56FD110\u30FB\u6570230\u30FB\u5730\u6B74125\u30FB\u5916235",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 585,
        "avg": null
      },
      {
        "year": 2025,
        "min": 554,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u6570\u5B66230\u70B9\u3067\u5DEE\u3092\u3064\u3051\u3089\u308C\u308B\u6587\u7CFB",
      "\u82F1\u8A9E\u306E\u9577\u6587\u30FB\u82F1\u4F5C\u6587\u304C\u5F97\u610F\u306A\u4EBA",
      "\u5171\u30C66\u6559\u79D1\u3092\u5747\u7B49\u306B\u53D6\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043\u500D\uFF08\u6CB3\u5408\u587E\u30FB\u5927\u5B66\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u901A\u30C6\u30B9\u30C8\uFF0B2\u6B21\u30011000\u70B9\u6E80\u70B9\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-econ",
    "univ": "\u4E00\u6A4B\u5927\u5B66",
    "univShort": "\u4E00\u6A4B",
    "faculty": "\u7D4C\u6E08\u5B66\u90E8",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 180,
    "quotaNote": "\u6CB3\u5408\u587E\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08\u5916\u56FD\u5B66\u6821\u51FA\u8EAB\u8005\u9078\u629C\u5206\u306E\u6271\u3044\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 4.2,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 210,
    "nijiMax": 790,
    "kyoteBreakdown": "\u56FD35 \u5730\u6B74\u516C\u6C1135(2\u79D1\u76EE) \u657035 \u740635 \u591635 \u60C5\u583135\uFF08\u8A08210\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F210\u70B9\u6E80\u70B9\uFF08\u7D20\u70B9\u30D9\u30FC\u30B9\uFF09",
    "nijiBreakdown": "\u56FD110\u30FB\u6570260\u30FB\u5730\u6B74160\u30FB\u5916260",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u6570\u5B66\u30FB\u82F1\u8A9E\u306E\u914D\u70B9\u304C\u5927\u304D\u3044",
    "results": [
      {
        "year": 2026,
        "min": 569,
        "avg": null
      },
      {
        "year": 2025,
        "min": 529,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u6570\u5B66260\u70B9\u3067\u52DD\u8CA0\u3067\u304D\u308B\u6587\u7CFB",
      "\u82F1\u8A9E\u3067\u3082\u9AD8\u5F97\u70B9\u3092\u72D9\u3048\u308B\u4EBA",
      "\u5171\u30C6\u3088\u308A2\u6B21\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043\u500D\uFF08\u6CB3\u5408\u587E\u30FB\u5927\u5B66\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u901A\u30C6\u30B9\u30C8\uFF0B2\u6B21\u30011000\u70B9\u6E80\u70B9\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-law",
    "univ": "\u4E00\u6A4B\u5927\u5B66",
    "univShort": "\u4E00\u6A4B",
    "faculty": "\u6CD5\u5B66\u90E8",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 144,
    "quotaNote": "\u6CB3\u5408\u587E\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08\u5916\u56FD\u5B66\u6821\u51FA\u8EAB\u8005\u9078\u629C\u5206\u306E\u6271\u3044\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 250,
    "nijiMax": 750,
    "kyoteBreakdown": "\u56FD40 \u5730\u6B74\u516C\u6C1150(2\u79D1\u76EE) \u657050 \u740640 \u591640 \u60C5\u583130\uFF08\u8A08250\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F250\u70B9\u6E80\u70B9\uFF08\u7D20\u70B9\u30D9\u30FC\u30B9\uFF09",
    "nijiBreakdown": "\u56FD120\u30FB\u6570180\u30FB\u5730\u6B74170\u30FB\u5916280",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u82F1\u8A9E\u306E\u914D\u70B9\u304C\u6700\u5927",
    "results": [
      {
        "year": 2026,
        "min": 582,
        "avg": null
      },
      {
        "year": 2025,
        "min": 567,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u82F1\u8A9E280\u70B9\u3092\u6B66\u5668\u306B\u3067\u304D\u308B\u4EBA",
      "\u5730\u6B74\u306E\u8AD6\u8FF0\u3067\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "\u6570\u5B66\u3082\u4E00\u5B9A\u70B9\u3092\u53D6\u308C\u308B\u6587\u7CFB"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043\u500D\uFF08\u6CB3\u5408\u587E\u30FB\u5927\u5B66\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u901A\u30C6\u30B9\u30C8\uFF0B2\u6B21\u30011000\u70B9\u6E80\u70B9\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-soc",
    "univ": "\u4E00\u6A4B\u5927\u5B66",
    "univShort": "\u4E00\u6A4B",
    "faculty": "\u793E\u4F1A\u5B66\u90E8",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 205,
    "quotaNote": "\u6CB3\u5408\u587E\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08\u5916\u56FD\u5B66\u6821\u51FA\u8EAB\u8005\u9078\u629C\u5206\u306E\u6271\u3044\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 180,
    "nijiMax": 820,
    "kyoteBreakdown": "\u56FD20 \u5730\u6B74\u516C\u6C1120(2\u79D1\u76EE) \u657020 \u740690 \u591620 \u60C5\u583110\uFF08\u8A08180\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F180\u70B9\u6E80\u70B9\uFF08\u7D20\u70B9\u30D9\u30FC\u30B9\uFF09",
    "nijiBreakdown": "\u56FD180\u30FB\u6570130\u30FB\u5730\u6B74230\u30FB\u5916280",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u5730\u6B74\u30FB\u82F1\u8A9E\u306E\u914D\u70B9\u304C\u5927\u304D\u3044",
    "results": [
      {
        "year": 2026,
        "min": 585,
        "avg": null
      },
      {
        "year": 2025,
        "min": 563,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u5730\u6B74230\u70B9\u306E\u8AD6\u8FF0\u3067\u52DD\u8CA0\u3067\u304D\u308B\u4EBA",
      "\u56FD\u8A9E\u30FB\u82F1\u8A9E\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "2\u6B218\u5272\u8D85\u306E\u914D\u70B9\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043\u500D\uFF08\u6CB3\u5408\u587E\u30FB\u5927\u5B66\u8981\u9805\uFF09",
      "\u5171\u30C6\u306E\u7406\u79D190\u70B9\u306F\u6CB3\u5408\u587E\u30FB\u30D1\u30B9\u30CA\u30D3\u306E2\u3064\u306E\u63B2\u8F09\u3067\u4E00\u81F4\u3057\u3066\u3044\u308B\u304C\u3001\u79D1\u76EE\u5225\u914D\u70B9\u306F\u8981\u9805\u539F\u672C\u3067\u8981\u78BA\u8A8D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u901A\u30C6\u30B9\u30C8\uFF0B2\u6B21\u30011000\u70B9\u6E80\u70B9\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=020",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-sds",
    "univ": "\u4E00\u6A4B\u5927\u5B66",
    "univShort": "\u4E00\u6A4B",
    "faculty": "\u30BD\u30FC\u30B7\u30E3\u30EB\u30FB\u30C7\u30FC\u30BF\u30B5\u30A4\u30A8\u30F3\u30B9\u5B66\u90E8",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 30,
    "quotaNote": "\u6CB3\u5408\u587E\u63B2\u8F09\u306E2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08\u5916\u56FD\u5B66\u6821\u51FA\u8EAB\u8005\u9078\u629C\u5206\u306E\u6271\u3044\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 250,
    "nijiMax": 750,
    "kyoteBreakdown": "\u56FD40 \u657040 \u591640 \u60C5\u583140 \uFF0B\u5730\u6B74\u30FB\u516C\u6C11\u30FB\u7406\u79D1\u304B\u30893\u79D1\u76EE \u540430\uFF08\u8A08250\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F250\u70B9\u6E80\u70B9\uFF08\u7D20\u70B9\u30D9\u30FC\u30B9\uFF09",
    "nijiBreakdown": "\u56FD100\u30FB\u6570330\u30FB\u5916230\u30FB\u7DCF\u5408\u554F\u984C90",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u6570\u5B66330\u70B9\uFF0B\u7DCF\u5408\u554F\u984C",
    "results": [
      {
        "year": 2026,
        "min": 601,
        "avg": null
      },
      {
        "year": 2025,
        "min": 603,
        "avg": null
      }
    ],
    "suitedFor": [
      "\u6570\u5B66330\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u30C7\u30FC\u30BF\u5206\u6790\u30FB\u793E\u4F1A\u8AB2\u984C\u306B\u95A2\u5FC3\u304C\u3042\u308B\u4EBA",
      "\u5171\u30C6\u60C5\u5831\u2160\u3082\u5F97\u70B9\u6E90\u306B\u3067\u304D\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5171\u901A\u30C6\u30B9\u30C8\u306E\u6210\u7E3E\u3067\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043\u500D\uFF08\u6CB3\u5408\u587E\u30FB\u5927\u5B66\u8981\u9805\uFF09",
      "\u5171\u30C6\u306E\u5730\u6B74\u30FB\u516C\u6C11\u30FB\u7406\u79D1\u306F\u9078\u629E\u306B\u3088\u308A\u914D\u70B9\u304C\u5909\u308F\u308B\uFF0830\u301C60\u70B9\u3001\u6CB3\u5408\u587E\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\uFF09\u3002\u8981\u9805\u3067\u8981\u78BA\u8A8D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u7DCF\u5408\u70B9\uFF08\u5171\u901A\u30C6\u30B9\u30C8\uFF0B2\u6B21\u30011000\u70B9\u6E80\u70B9\uFF09\u3002\u5408\u683C\u8005\u5E73\u5747\u70B9\u306F\u63B2\u8F09\u306A\u3057"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=025",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "kobe-lit",
    "univ": "\u795E\u6238\u5927\u5B66",
    "univShort": "\u795E\u5927",
    "faculty": "\u6587\u5B66\u90E8 \u4EBA\u6587\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4EBA\u6587\u5B66\u79D1",
    "quota": 77,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 79,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 800,
    "kyoteMax": 450,
    "nijiMax": 350,
    "kyoteBreakdown": "\u56FD100 \u657065 \u740665 \u5916100(L20) \u60C5\u583120 \u5730\u6B74\u30FB\u516C\u6C11100(2\u79D1\u76EE)",
    "kyoteNote": "\u5408\u8A08450\u70B9\uFF08\u5171\u30C6\u6BD4\u738756%\uFF09",
    "nijiBreakdown": "\u56FD150\u30FB\u657075\u30FB\u82F1125",
    "nijiNote": "2\u6B21\u56FD\u8A9E\uFF08\u8A18\u8FF0\uFF09\u3042\u308A\u30FB\u6570\u5B66\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 549.2,
        "avg": 576.126
      },
      {
        "year": 2025,
        "min": 567.7,
        "avg": 589.9
      }
    ],
    "suitedFor": [
      "\u56FD\u8A9E\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u5171\u30C6\u3067\u5B89\u5B9A\u3057\u3066\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u6587\u7CFB\u6570\u5B66\u3082\u6700\u4F4E\u9650\u5BFE\u5FDC\u3067\u304D\u308B\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5408\u683C\u8005\u6210\u7E3E\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-law",
    "univ": "\u795E\u6238\u5927\u5B66",
    "univShort": "\u795E\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5F8B\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u5F8B\u5B66\u79D1",
    "quota": 117,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 850,
    "kyoteMax": 475,
    "nijiMax": 375,
    "kyoteBreakdown": "\u56FD100 \u657075 \u740650 \u5916100(L20) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11100(2\u79D1\u76EE)",
    "kyoteNote": "\u5408\u8A08475\u70B9\uFF08\u5171\u30C6\u6BD4\u738756%\uFF09",
    "nijiBreakdown": "\u56FD150\u30FB\u657075\u30FB\u82F1150",
    "nijiNote": "2\u6B21\u56FD\u8A9E\uFF08\u8A18\u8FF0\uFF09\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 584.05,
        "avg": 607.803
      },
      {
        "year": 2025,
        "min": 598.2,
        "avg": 621.9
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u91CD\u8996\u306E\u914D\u70B9\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u56FD\u8A9E\u30FB\u82F1\u8A9E\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u6570\u5B66\u306F\u5B88\u308A\u5207\u308C\u308C\u3070\u3088\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5408\u683C\u8005\u6210\u7E3E\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-sci-phys",
    "univ": "\u795E\u6238\u5927\u5B66",
    "univShort": "\u795E\u5927",
    "faculty": "\u7406\u5B66\u90E8 \u7269\u7406\u5B66\u79D1",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7269\u7406\u5B66\u79D1",
    "quota": 25,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 855,
    "kyoteMax": 430,
    "nijiMax": 425,
    "kyoteBreakdown": "\u56FD75 \u6570100 \u7406100(\u7269\u7406\u5FC5\u9808\uFF0B1) \u5916100(L20) \u60C5\u58315 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08430\u70B9\uFF08\u5171\u30C6:2\u6B21 \u307B\u307C1:1\uFF09",
    "nijiBreakdown": "\u6570150\u30FB\u7406150\u30FB\u82F1125",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 556.45,
        "avg": 588.132
      },
      {
        "year": 2025,
        "min": 577.6,
        "avg": 622.4
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u30682\u6B21\u3092\u540C\u7A0B\u5EA6\u306B\u53D6\u308C\u308B\u4EBA",
      "\u7269\u7406\u30FB\u6570\u5B66\u304C\u597D\u304D\u306A\u4EBA",
      "\u5C11\u4EBA\u6570\u306E\u5B66\u79D1\u3067\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5408\u683C\u8005\u6210\u7E3E\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-med",
    "univ": "\u795E\u6238\u5927\u5B66",
    "univShort": "\u795E\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u79D1",
    "quota": 93,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 860,
    "kyoteMax": 380,
    "nijiMax": 480,
    "kyoteBreakdown": "\u56FD80 \u657080 \u740680(2\u79D1\u76EE) \u591680(L16) \u60C5\u583120 \u5730\u6B74\u30FB\u516C\u6C1140",
    "kyoteNote": "\u5408\u8A08380\u70B9",
    "nijiBreakdown": "\u6570160\u30FB\u7406160(2\u79D1\u76EE)\u30FB\u82F1160\u30FB\u9762\u63A5",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 656.173,
        "avg": 688.031
      },
      {
        "year": 2025,
        "min": 687,
        "avg": 717.6
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u30FB2\u6B21\u3068\u3082\u306B\u9AD8\u6C34\u6E96\u3067\u63C3\u3046\u4EBA",
      "\u6570\u30FB\u7406\u30FB\u82F1\u3092\u5747\u7B49\u306B\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "\u9762\u63A5\u3067\u9069\u6027\u3092\u793A\u305B\u308B\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5408\u683C\u8005\u6210\u7E3E\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u9762\u63A5\u306E\u7D50\u679C\u3001\u533B\u5E2B\u30FB\u533B\u5B66\u7814\u7A76\u8005\u306E\u9069\u6027\u306B\u5927\u304D\u304F\u6B20\u3051\u308B\u3068\u5224\u65AD\u3055\u308C\u305F\u5834\u5408\u306F\u7B46\u8A18\u306E\u5F97\u70B9\u306B\u95A2\u308F\u3089\u305A\u4E0D\u5408\u683C"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=040",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-eng-ee",
    "univ": "\u795E\u6238\u5927\u5B66",
    "univShort": "\u795E\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u96FB\u6C17\u96FB\u5B50\u5DE5\u5B66\u79D1",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u96FB\u6C17\u96FB\u5B50\u5DE5\u5B66\u79D1",
    "quota": 60,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 350,
    "nijiMax": 650,
    "kyoteBreakdown": "\u56FD100 \u657050 \u740650(\u7269\u30FB\u5316) \u591650(L10) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08350\u70B9",
    "nijiBreakdown": "\u6570300\u30FB\u7406200\u30FB\u82F1150",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u6570\u5B66\u306E\u6BD4\u91CD\u5927",
    "results": [
      {
        "year": 2026,
        "min": 579.633,
        "avg": 619.719
      },
      {
        "year": 2025,
        "min": 658.8,
        "avg": 698.6
      }
    ],
    "suitedFor": [
      "2\u6B21\u6570\u5B66\uFF08300\u70B9\uFF09\u3067\u7A3C\u3052\u308B\u4EBA",
      "2\u6B21\u6BD4\u738765%\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA",
      "\u96FB\u6C17\u30FB\u96FB\u5B50\u5206\u91CE\u306B\u8208\u5473\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5408\u683C\u8005\u6210\u7E3E\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=045",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-si",
    "univ": "\u795E\u6238\u5927\u5B66",
    "univShort": "\u795E\u5927",
    "faculty": "\u30B7\u30B9\u30C6\u30E0\u60C5\u5831\u5B66\u90E8 \u30B7\u30B9\u30C6\u30E0\u60C5\u5831\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u30B7\u30B9\u30C6\u30E0\u60C5\u5831\u5B66\u79D1",
    "quota": 110,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 300,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD50 \u657050 \u740650(\u7269\u30FB\u5316) \u591650(L10) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08300\u70B9\uFF08\u5171\u30C6\u6BD4\u738730%\uFF09",
    "nijiBreakdown": "\u6570250\u30FB\u7406250\u30FB\u82F1200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 599.533,
        "avg": 649.819
      },
      {
        "year": 2025,
        "min": 646.1,
        "avg": 697.8
      }
    ],
    "suitedFor": [
      "2\u6B21\u6BD4\u73877\u5272\u3067\u9006\u8EE2\u3092\u72D9\u3046\u4EBA",
      "\u6570\u5B66\u30FB\u7406\u79D1\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u60C5\u5831\u7CFB\u3092\u5DE5\u5B66\u5BC4\u308A\u306B\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5408\u683C\u8005\u6210\u7E3E\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "tsukuba-sogo-bun",
    "univ": "\u7B51\u6CE2\u5927\u5B66",
    "univShort": "\u7B51\u6CE2\u5927",
    "faculty": "\u7DCF\u5408\u9078\u629C \u6587\u7CFB",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7DCF\u5408\u9078\u629C\uFF082\u5E74\u6B21\u306B\u5B66\u985E\u6C7A\u5B9A\uFF09",
    "quota": 125,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406100(1\u79D1\u76EE) \u82F1200(R160\u30FBL40) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u56FD500\u30FB\u82F1500\u30FB\u6570\u307E\u305F\u306F\u5730\u6B74\u516C\u6C11500",
    "nijiNote": "\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A\u3002\u6570\u5B66\u3068\u5730\u6B74\u516C\u6C11\u304B\u3089\u9078\u629E",
    "results": [
      {
        "year": 2026,
        "min": 1602,
        "avg": 1721.1
      },
      {
        "year": 2025,
        "min": 1616,
        "avg": 1722.8
      }
    ],
    "suitedFor": [
      "\u5165\u5B66\u5F8C\u306B\u5C02\u653B\u3092\u6C7A\u3081\u305F\u3044\u4EBA",
      "\u6570\u5B66\u304B\u5730\u6B74\u3092\u9078\u3093\u3067\u6226\u3044\u305F\u3044\u4EBA",
      "\u82F1\u8A9E\u30FB\u56FD\u8A9E\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D045\u500D\uFF08Kei-Net\uFF09",
      "\u5171\u30C6\u60C5\u5831\u306F25\u70B9\uFF0B\u5F97\u70B9\xD70.75\u3067\u63DB\u7B97\u3057\u305F\u5F8C\u3001\u5404\u5B66\u985E\u306E\u914D\u70B9\u306B\u63DB\u7B97",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=010"
    ]
  },
  {
    "id": "tsukuba-sogo-ri1",
    "univ": "\u7B51\u6CE2\u5927\u5B66",
    "univShort": "\u7B51\u6CE2\u5927",
    "faculty": "\u7DCF\u5408\u9078\u629C \u7406\u7CFB\u2160",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7DCF\u5408\u9078\u629C\uFF082\u5E74\u6B21\u306B\u5B66\u985E\u6C7A\u5B9A\uFF09",
    "quota": 145,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R160\u30FBL40) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570500\u30FB\u7406500(\u7269\u7406\u5FC5\u9808\uFF0B\u5316\u751F\u5730\u304B\u30891)\u30FB\u82F1500",
    "nijiNote": "\u7269\u7406\u5FC5\u9808",
    "results": [
      {
        "year": 2026,
        "min": 1587,
        "avg": 1695.5
      },
      {
        "year": 2025,
        "min": 1599,
        "avg": 1689.1
      }
    ],
    "suitedFor": [
      "\u7269\u7406\u304C\u5F97\u610F\u3067\u9032\u8DEF\u3092\u5E83\u304F\u6B8B\u3057\u305F\u3044\u4EBA",
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA",
      "\u7406\u5DE5\u30FB\u60C5\u5831\u7CFB\u3092\u5E45\u5E83\u304F\u691C\u8A0E\u4E2D\u306E\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D044\u500D\uFF08Kei-Net\uFF09",
      "\u5171\u30C6\u60C5\u5831\u306F25\u70B9\uFF0B\u5F97\u70B9\xD70.75\u3067\u63DB\u7B97\u3057\u305F\u5F8C\u3001\u5404\u5B66\u985E\u306E\u914D\u70B9\u306B\u63DB\u7B97",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=010"
    ]
  },
  {
    "id": "tsukuba-social",
    "univ": "\u7B51\u6CE2\u5927\u5B66",
    "univShort": "\u7B51\u6CE2\u5927",
    "faculty": "\u793E\u4F1A\u30FB\u56FD\u969B\u5B66\u7FA4 \u793E\u4F1A\u5B66\u985E",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u985E\u5225",
    "quota": 40,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 4.4,
    "bairitsuYear": 2026,
    "totalMax": 2550,
    "kyoteMax": 950,
    "nijiMax": 1600,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(1\u79D1\u76EE) \u6570200(1\u79D1\u76EE) \u7406100(\u57FA\u790E2or\u767A\u5C551) \u82F1200(R160\u30FBL40) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1800\u30FB\u56FD/\u6570/\u5730\u6B74\u304B\u30891\u79D1\u76EE800",
    "nijiNote": "2\u79D1\u76EE\u578B\u3002\u82F1\u8A9E\u306E\u6BD4\u91CD\u304C\u975E\u5E38\u306B\u5927\u304D\u3044\uFF08\u56FD\u8A9E\u9078\u629E\u3082\u53EF\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1850,
        "avg": 1973.3
      },
      {
        "year": 2025,
        "min": 1833,
        "avg": 1926.9
      }
    ],
    "suitedFor": [
      "\u82F1\u8A9E\u304C\u6700\u5927\u306E\u6B66\u5668\u306E\u4EBA",
      "\u5F97\u610F\u306A1\u79D1\u76EE\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5171\u30C6\u30678\u5272\u8D85\u3092\u53D6\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D047\u500D\uFF08Kei-Net\uFF09",
      "\u5171\u30C6\u60C5\u5831\u306F25\u70B9\uFF0B\u5F97\u70B9\xD70.75\u3067\u63DB\u7B97\u3057\u305F\u5F8C\u3001\u5404\u5B66\u985E\u306E\u914D\u70B9\u306B\u63DB\u7B97",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=010"
    ]
  },
  {
    "id": "tsukuba-esys",
    "univ": "\u7B51\u6CE2\u5927\u5B66",
    "univShort": "\u7B51\u6CE2\u5927",
    "faculty": "\u7406\u5DE5\u5B66\u7FA4 \u5DE5\u5B66\u30B7\u30B9\u30C6\u30E0\u5B66\u985E",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u985E\u5225",
    "quota": 56,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R160\u30FBL40) \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570500\u30FB\u7406500(\u7269\u7406\u5FC5\u9808\uFF0B\u5316\u751F\u5730\u304B\u30891)\u30FB\u82F1500",
    "nijiNote": "\u7269\u7406\u5FC5\u9808",
    "results": [
      {
        "year": 2026,
        "min": 1664,
        "avg": 1756.3
      },
      {
        "year": 2025,
        "min": 1597,
        "avg": 1733
      }
    ],
    "suitedFor": [
      "\u6A5F\u68B0\u30FB\u30A8\u30CD\u30EB\u30AE\u30FC\u7CFB\u306B\u8208\u5473\u304C\u3042\u308B\u4EBA",
      "\u7269\u7406\u304C\u5F97\u610F\u306A\u4EBA",
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u7D045\u500D\uFF08Kei-Net\uFF09",
      "\u5171\u30C6\u60C5\u5831\u306F25\u70B9\uFF0B\u5F97\u70B9\xD70.75\u3067\u63DB\u7B97\u3057\u305F\u5F8C\u3001\u5404\u5B66\u985E\u306E\u914D\u70B9\u306B\u63DB\u7B97",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result"
    ]
  },
  {
    "id": "tsukuba-coins",
    "univ": "\u7B51\u6CE2\u5927\u5B66",
    "univShort": "\u7B51\u6CE2\u5927",
    "faculty": "\u60C5\u5831\u5B66\u7FA4 \u60C5\u5831\u79D1\u5B66\u985E",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u5B66\u985E\u5225",
    "quota": null,
    "quotaNote": "\u524D\u671F\u52DF\u96C6\u4EBA\u54E1\u306F\u672A\u78BA\u8A8D\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 1e3,
    "nijiMax": 1600,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R160\u30FBL40) \u60C5\u5831100",
    "kyoteNote": "\u5171\u30C6\u60C5\u5831\u306E\u914D\u70B9\u304C\u5927\u304D\u3044",
    "nijiBreakdown": "\u6570700\u30FB\u7406500(2\u79D1\u76EE)\u30FB\u82F1400",
    "nijiNote": "\u6570\u5B66\u306E\u6BD4\u91CD\u304C\u6700\u5927",
    "results": [
      {
        "year": 2026,
        "min": 1799,
        "avg": 1890.9
      },
      {
        "year": 2025,
        "min": 1760,
        "avg": 1878.2
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u304C\u6700\u5927\u306E\u5F97\u70B9\u6E90\u306E\u4EBA",
      "\u60C5\u5831\u79D1\u5B66\u3092\u5C02\u9580\u7684\u306B\u5B66\u3073\u305F\u3044\u4EBA",
      "\u5171\u30C6\u60C5\u5831\u2160\u3067\u3082\u7A3C\u3052\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u500D\u7387\u306F\u8981\u9805\u3067\u8981\u78BA\u8A8D",
      "\u5171\u30C6\u60C5\u5831\u306F25\u70B9\uFF0B\u5F97\u70B9\xD70.75\u3067\u63DB\u7B97\u3057\u305F\u5F8C\u3001\u5404\u5B66\u985E\u306E\u914D\u70B9\u306B\u63DB\u7B97",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=030"
    ]
  },
  {
    "id": "tsukuba-med",
    "univ": "\u7B51\u6CE2\u5927\u5B66",
    "univShort": "\u7B51\u6CE2\u5927",
    "faculty": "\u533B\u5B66\u7FA4 \u533B\u5B66\u985E\uFF08\u4E00\u822C\u67A0\uFF09",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u67A0\uFF08\u5730\u57DF\u67A0\u306F\u5225\uFF09",
    "quota": null,
    "quotaNote": "\u524D\u671F\u4E00\u822C\u67A0\u306E\u52DF\u96C6\u4EBA\u54E1\u306F\u672A\u78BA\u8A8D\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
    "hensachi": 65,
    "kyoteRate": 85,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 950,
    "nijiMax": 1400,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(\u7269\u5316\u751F\u304B\u30892) \u82F1200(R160\u30FBL40) \u60C5\u583150",
    "kyoteNote": "\u7406\u79D1\u306F\u767A\u5C552\u79D1\u76EE",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(2\u79D1\u76EE)\u30FB\u82F1300\u30FB\u9069\u6027\u8A66\u9A13(\u7B46\u8A18)300\u30FB\u9069\u6027\u8A66\u9A13(\u9762\u63A5)200",
    "nijiNote": "\u9069\u6027\u8A66\u9A13\uFF08\u7B46\u8A18\u30FB\u9762\u63A5\uFF09\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 1820,
        "avg": 1881.5
      },
      {
        "year": 2025,
        "min": 1779,
        "avg": 1870.5
      }
    ],
    "suitedFor": [
      "\u9069\u6027\u8A66\u9A13\uFF08\u7B46\u8A18\u30FB\u9762\u63A5\uFF09\u306B\u5099\u3048\u3089\u308C\u308B\u4EBA",
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA",
      "\u5171\u30C685%\u4EE5\u4E0A\u3092\u5B89\u5B9A\u3055\u305B\u3089\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u9069\u6027\u8A66\u9A13(1)\u7B46\u8A18300\u70B9\u30FB\u9069\u6027\u8A66\u9A13(2)\u9762\u63A5200\u70B9\uFF08\u30D1\u30B9\u30CA\u30D3\uFF09",
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u500D\u7387\u306F\u8981\u9805\u3067\u8981\u78BA\u8A8D",
      "\u5171\u30C6\u60C5\u5831\u306F25\u70B9\uFF0B\u5F97\u70B9\xD70.75\u3067\u63DB\u7B97\u3057\u305F\u5F8C\u3001\u5404\u5B66\u985E\u306E\u914D\u70B9\u306B\u63DB\u7B97",
      "\u914D\u70B9\u306FKei-Net\u30FB\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u5408\u5426\u6210\u7E3E\u306FKei-Net\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=035"
    ]
  },
  {
    "id": "ynu-econ",
    "univ": "\u6A2A\u6D5C\u56FD\u7ACB\u5927\u5B66",
    "univShort": "\u6A2A\u56FD\u5927",
    "faculty": "\u7D4C\u6E08\u5B66\u90E8 \u7D4C\u6E08\u5B66\u79D1\uFF08\u7D4C\u6E08\u4E00\u822C\uFF09",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7D4C\u6E08\u5B66\u79D1 \u524D\u671F\uFF08\u4E00\u822C\u30D7\u30ED\u30B0\u30E9\u30E0\uFF09",
    "quota": 125,
    "quotaNote": "\u524D\u671F\u306F\u4E00\u822C/DSEP/LBEEP\u304B\u30891\u3064\u9078\u3093\u3067\u51FA\u9858\u3002\u5B9A\u54E1125\u306F\u4E00\u822C\u30D7\u30ED\u30B0\u30E9\u30E0\uFF08Kei-Net\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1e3,
    "nijiMax": 800,
    "kyoteBreakdown": "\u82F1200\uFF08R160/L40\uFF09 \u6570200 \u56FD200 \u7406\u30FB\u5730\u516C\u304B\u30893\u79D1\u76EE300 \u60C5\u5831100",
    "kyoteNote": "\u74062\u30FB\u5730\u516C2\u304B\u30893\u79D1\u76EE\uFF08\u5404100\uFF09\u3002\u7406\u79D1\u57FA\u790E\u306F\u5730\u516C2\u79D1\u76EE\u9078\u629E\u8005\u306E\u307F",
    "nijiBreakdown": "\u82F1\u8A9E400\u30FB\u6570\u5B66400",
    "nijiNote": "\u81EA\u5DF1\u63A8\u85A6\u66F8\u306E\u63D0\u51FA\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1121.2,
        "avg": 1212.77
      },
      {
        "year": 2025,
        "min": 1135.8,
        "avg": 1197.44
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u82F1\u8A9E\u3068\u6570\u5B66\u304C\u540C\u914D\u70B9\u3067\u5F97\u610F\u306A\u4EBA",
      "\u6570\u5B66\u3082\u4F7F\u3048\u308B\u6587\u7CFB\u5FD7\u671B\u306E\u4EBA",
      "\u5171\u30C6\u3067\u5E45\u5E83\u304F\u5F97\u70B9\u3067\u304D\u308B\u4EBA"
    ],
    "footnotes": [
      "\u4E00\u822C\u9078\u629C\u3067\u306F2\u6BB5\u968E\u9078\u629C\uFF08\u8DB3\u5207\u308A\uFF09\u3092\u5B9F\u65BD\u3057\u306A\u3044\uFF082027\u5E74\u5EA6\u9078\u629C\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u7D4C\u6E08\u4E00\u822C\u30FBDSEP\u30FBLBEEP\u306E\u5408\u7B97\u533A\u5206\u306E\u5024"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-business",
    "univ": "\u6A2A\u6D5C\u56FD\u7ACB\u5927\u5B66",
    "univShort": "\u6A2A\u56FD\u5927",
    "faculty": "\u7D4C\u55B6\u5B66\u90E8 \u7D4C\u55B6\u5B66\u79D1\uFF08\u7D4C\u55B6\u4E00\u822C\uFF09",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7D4C\u55B6\u5B66\u79D1 \u524D\u671F\uFF08\u4E00\u822C\u30D7\u30ED\u30B0\u30E9\u30E0\uFF09",
    "quota": 148,
    "quotaNote": "\u524D\u671F\u306F\u4E00\u822C/DSEP\u304B\u30891\u3064\u9078\u3093\u3067\u51FA\u9858\uFF08Kei-Net\uFF09",
    "hensachi": 65,
    "kyoteRate": 79,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 900,
    "nijiMax": 450,
    "kyoteBreakdown": "\u82F1200\uFF08R160/L40\uFF09 \u6570200 \u56FD200 \u7406100 \u5730\u516C100 \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1\u8A9E\u307E\u305F\u306F\u6570\u5B66\uFF081\u79D1\u76EE\u9078\u629E\uFF09450",
    "nijiNote": "\u82F1\u30FB\u6570\u304B\u30891\u79D1\u76EE\u3002\u81EA\u5DF1\u63A8\u85A6\u66F8\u306E\u63D0\u51FA\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 860,
        "avg": 984.28
      },
      {
        "year": 2025,
        "min": 859.7,
        "avg": 1010.5
      }
    ],
    "suitedFor": [
      "2\u6B21\u306F\u82F1\u8A9E\u304B\u6570\u5B66\u306E1\u79D1\u76EE\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5F97\u610F1\u79D1\u76EE\u3067\u7A81\u304D\u629C\u3051\u3089\u308C\u308B\u4EBA",
      "\u5171\u30C66\u6559\u79D1\u3067\u5B89\u5B9A\u3057\u3066\u53D6\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u4E00\u822C\u9078\u629C\u3067\u306F2\u6BB5\u968E\u9078\u629C\uFF08\u8DB3\u5207\u308A\uFF09\u3092\u5B9F\u65BD\u3057\u306A\u3044\uFF082027\u5E74\u5EA6\u9078\u629C\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u7D4C\u55B6\u4E00\u822C\u30FBDSEP\u306E\u5408\u7B97\u533A\u5206\u306E\u5024"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://search.keinet.ne.jp/1170/general/exam_subject"
    ]
  },
  {
    "id": "ynu-arch",
    "univ": "\u6A2A\u6D5C\u56FD\u7ACB\u5927\u5B66",
    "univShort": "\u6A2A\u56FD\u5927",
    "faculty": "\u90FD\u5E02\u79D1\u5B66\u90E8 \u5EFA\u7BC9\u5B66\u79D1",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5EFA\u7BC9\u5B66\u79D1 \u524D\u671F",
    "quota": 40,
    "quotaNote": "Kei-Net 2027\u5E74\u5EA6\u5165\u8A66\u79D1\u76EE",
    "hensachi": 60,
    "kyoteRate": 81,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1e3,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u82F1200\uFF08R160/L40\uFF09 \u6570200 \u56FD200 \u7406200\uFF082\u79D1\u76EE\uFF09 \u5730\u516C100 \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1\u8A9E300\u30FB\u6570\u5B66450\u30FB\u7406\u79D1450\uFF082\u79D1\u76EE\uFF09",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1522.4,
        "avg": 1602.48
      },
      {
        "year": 2025,
        "min": 1642.4,
        "avg": 1702.03
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u30FB\u7406\u79D1\u306E\u8A18\u8FF0\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u5171\u30C68\u5272\u8D85\u3092\u5B89\u5B9A\u3057\u3066\u53D6\u308C\u308B\u4EBA",
      "\u5EFA\u7BC9\u30FB\u30C7\u30B6\u30A4\u30F3\u306B\u95A2\u5FC3\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "\u4E00\u822C\u9078\u629C\u3067\u306F2\u6BB5\u968E\u9078\u629C\uFF08\u8DB3\u5207\u308A\uFF09\u3092\u5B9F\u65BD\u3057\u306A\u3044\uFF082027\u5E74\u5EA6\u9078\u629C\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result"
    ]
  },
  {
    "id": "ynu-mech",
    "univ": "\u6A2A\u6D5C\u56FD\u7ACB\u5927\u5B66",
    "univShort": "\u6A2A\u56FD\u5927",
    "faculty": "\u7406\u5DE5\u5B66\u90E8 \u6A5F\u68B0\u30FB\u6750\u6599\u30FB\u6D77\u6D0B\u7CFB\u5B66\u79D1\uFF08\u6A5F\u68B0\u5DE5\u5B66EP\uFF09",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6A5F\u68B0\u5DE5\u5B66\u6559\u80B2\u30D7\u30ED\u30B0\u30E9\u30E0 \u524D\u671F",
    "quota": 56,
    "quotaNote": "Kei-Net\u30FB\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1e3,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u82F1200\uFF08R160/L40\uFF09 \u6570200 \u56FD200 \u7406200\uFF08\u7269\u30FB\u5316\uFF09 \u5730\u516C100 \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1\u8A9E300\u30FB\u6570\u5B66450\uFF08\u2160\u301C\u2162\u30FBA\u301CC\uFF09\u30FB\u7406\u79D1450\uFF08\u7269\u7406\u30FB\u5316\u5B66\uFF09",
    "nijiNote": "\u81EA\u5DF1\u63A8\u85A6\u66F8\u306E\u63D0\u51FA\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1395,
        "avg": 1483.16
      },
      {
        "year": 2025,
        "min": 1477.8,
        "avg": 1557.23
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u5B66\u30FB\u7269\u7406\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "2\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\u5165\u8A66\u304C\u5F97\u610F\u306A\u4EBA",
      "\u3082\u306E\u3065\u304F\u308A\u30FB\u6A5F\u68B0\u306B\u8208\u5473\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "\u4E00\u822C\u9078\u629C\u3067\u306F2\u6BB5\u968E\u9078\u629C\uFF08\u8DB3\u5207\u308A\uFF09\u3092\u5B9F\u65BD\u3057\u306A\u3044\uFF082027\u5E74\u5EA6\u9078\u629C\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/"
    ]
  },
  {
    "id": "ynu-info",
    "univ": "\u6A2A\u6D5C\u56FD\u7ACB\u5927\u5B66",
    "univShort": "\u6A2A\u56FD\u5927",
    "faculty": "\u7406\u5DE5\u5B66\u90E8 \u6570\u7269\u30FB\u96FB\u5B50\u60C5\u5831\u7CFB\u5B66\u79D1\uFF08\u60C5\u5831\u5DE5\u5B66EP\uFF09",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u60C5\u5831\u5DE5\u5B66\u6559\u80B2\u30D7\u30ED\u30B0\u30E9\u30E0 \u524D\u671F",
    "quota": 45,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1e3,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u82F1200\uFF08R160/L40\uFF09 \u6570200 \u56FD200 \u7406200\uFF08\u7269\u30FB\u5316\uFF09 \u5730\u516C100 \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1\u8A9E300\u30FB\u6570\u5B66450\uFF08\u2160\u301C\u2162\u30FBA\u301CC\uFF09\u30FB\u7406\u79D1450\uFF08\u7269\u7406\u30FB\u5316\u5B66\uFF09",
    "nijiNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3\u63B2\u8F09\uFF08\u6A5F\u68B0\u5DE5\u5B66EP\u3068\u540C\u4E00\u914D\u70B9\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1514,
        "avg": 1579.17
      },
      {
        "year": 2025,
        "min": 1572.6,
        "avg": 1653.01
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u5B66\u30FB\u7269\u7406\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u60C5\u5831\u5DE5\u5B66\u30FBCS\u3092\u5B66\u3073\u305F\u3044\u4EBA",
      "\u5171\u30C6\u3067\u30828\u5272\u8FD1\u304F\u53D6\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u4E00\u822C\u9078\u629C\u3067\u306F2\u6BB5\u968E\u9078\u629C\uFF08\u8DB3\u5207\u308A\uFF09\u3092\u5B9F\u65BD\u3057\u306A\u3044\uFF082027\u5E74\u5EA6\u9078\u629C\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306F\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09",
      "2\u6B21\u914D\u70B9\u306F\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3\uFF082027\u5E74\u5EA6\uFF09\u306B\u3088\u308B\u3002Kei-Net\u5165\u8A66\u79D1\u76EE\u30DA\u30FC\u30B8\u3067\u306F\u672A\u78BA\u8A8D"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/"
    ]
  },
  {
    "id": "chiba-law",
    "univ": "\u5343\u8449\u5927\u5B66",
    "univShort": "\u5343\u8449\u5927",
    "faculty": "\u6CD5\u653F\u7D4C\u5B66\u90E8 \u6CD5\u653F\u7D4C\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u653F\u7D4C\u5B66\u79D1 \u524D\u671F",
    "quota": 290,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C100 \u740650 \u60C5\u583125",
    "kyoteNote": "\u7406\u306F\u57FA\u790E2\u79D1\u76EE\u307E\u305F\u306F\u5C02\u95801\u79D1\u76EE",
    "nijiBreakdown": "\u56FD\u8A9E300\u30FB\u6570\u5B66300\u30FB\u82F1\u8A9E300",
    "nijiNote": "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306B\u3088\u308B\u52A0\u70B9\u3042\u308A\uFF08\u6700\u592710\u70B9\u3001\u4EFB\u610F\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 775,
        "avg": 838
      },
      {
        "year": 2025,
        "min": 727,
        "avg": 789
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u56FD\u6570\u82F13\u6559\u79D1\u304C\u30D0\u30E9\u30F3\u30B9\u826F\u3044\u4EBA",
      "2\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\u5165\u8A66\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA",
      "\u6CD5\u30FB\u653F\u6CBB\u30FB\u7D4C\u6E08\u3092\u6A2A\u65AD\u3057\u3066\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u4E88\u544A\u500D\u7387 \u7D043.5\u500D\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "2\u6B21\uFF08\u56FD\u6570\u82F1\uFF09\u304C\u7DCF\u5408\u306E\u7D0465%\u3092\u5360\u3081\u308B",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/houseikei/"
    ]
  },
  {
    "id": "chiba-ds",
    "univ": "\u5343\u8449\u5927\u5B66",
    "univShort": "\u5343\u8449\u5927",
    "faculty": "\u60C5\u5831\u30FB\u30C7\u30FC\u30BF\u30B5\u30A4\u30A8\u30F3\u30B9\u5B66\u90E8 \u60C5\u5831\u30FB\u30C7\u30FC\u30BF\u30B5\u30A4\u30A8\u30F3\u30B9\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u60C5\u5831\u30FB\u30C7\u30FC\u30BF\u30B5\u30A4\u30A8\u30F3\u30B9\u5B66\u79D1 \u524D\u671F",
    "quota": 70,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C50 \u7406100\uFF08\u7269\u30FB\u5316\uFF09 \u60C5\u583125",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570\u5B66300\u30FB\u82F1\u8A9E300\u30FB\u7406\u79D1300\uFF08\u7269\u7406200\u30FB\u5316\u5B66100\uFF09",
    "nijiNote": "\u82F1\u8A9E\u8CC7\u683C\u306E\u6D3B\u7528\u53EF",
    "results": [
      {
        "year": 2026,
        "min": 792,
        "avg": 868
      },
      {
        "year": 2025,
        "min": 697,
        "avg": 756
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u5B66\u3068\u7269\u7406\u304C\u5F97\u610F\u306A\u4EBA",
      "2\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\u5165\u8A66\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA",
      "\u60C5\u5831\u30FB\u30C7\u30FC\u30BF\u79D1\u5B66\u3092\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u500B\u5225\u5B66\u529B\u691C\u67FB\u3067\u53D7\u9A13\u8005\u5E73\u5747\u70B9\u306B\u6E80\u305F\u306A\u3044\u6559\u79D1\u304C\u3042\u308B\u3068\u4E0D\u5408\u683C\u3068\u306A\u308B\u5834\u5408\u3042\u308A\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/jouhoude-/"
    ]
  },
  {
    "id": "chiba-med",
    "univ": "\u5343\u8449\u5927\u5B66",
    "univShort": "\u5343\u8449\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1\uFF08\u4E00\u822C\u67A0\uFF09",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u79D1 \u524D\u671F \u4E00\u822C\u67A0",
    "quota": 82,
    "quotaNote": "\u5225\u306B\u5343\u8449\u770C\u5730\u57DF\u67A010\u540D\uFF08\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6\uFF09",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1e3,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C50 \u7406100\uFF082\u79D1\u76EE\uFF09 \u60C5\u583125",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570\u5B66300\u30FB\u82F1\u8A9E300\u30FB\u7406\u79D1300\uFF08\u7269\u30FB\u5316\u30FB\u751F\u304B\u30892\uFF09\u30FB\u9762\u63A5100",
    "nijiNote": "\u9762\u63A5100\u70B9",
    "results": [
      {
        "year": 2026,
        "min": 1039,
        "avg": 1094
      },
      {
        "year": 2025,
        "min": 990,
        "avg": 1041
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u82F1\u7406\u3067\u9AD8\u5F97\u70B9\u3092\u72D9\u3048\u308B\u4EBA",
      "\u5171\u30C6\u5727\u7E2E\u914D\u70B9\u30672\u6B21\u91CD\u8996\u304C\u5408\u3046\u4EBA",
      "\u9762\u63A5\u5BFE\u7B56\u3082\u4E01\u5BE7\u306B\u6E96\u5099\u3067\u304D\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u4E88\u544A\u500D\u7387 \u7D043\u500D\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "\u500B\u5225\u5B66\u529B\u691C\u67FB\u3067\u53D7\u9A13\u8005\u5E73\u5747\u70B9\u306B\u6E80\u305F\u306A\u3044\u6559\u79D1\u304C\u3042\u308B\u3068\u4E0D\u5408\u683C\u3068\u306A\u308B\u5834\u5408\u3042\u308A",
      "2\u6B21\u7406\u79D1\u306E\u79D1\u76EE\u6307\u5B9A\u306F\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF08\u8981\u9805PDF\u306E\u62BD\u51FA\u7D50\u679C\u304C\u4E0D\u660E\u77AD\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/i/",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/heikin/i/"
    ]
  },
  {
    "id": "chiba-pharm",
    "univ": "\u5343\u8449\u5927\u5B66",
    "univShort": "\u5343\u8449\u5927",
    "faculty": "\u85AC\u5B66\u90E8\uFF08\u85AC\u5B66\u79D1\u30FB\u85AC\u79D1\u5B66\u79D1\u4E00\u62EC\uFF09",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u85AC\u5B66\u90E8 \u524D\u671F\uFF08\u4E00\u62EC\u52DF\u96C6\uFF09",
    "quota": 70,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 62.5,
    "kyoteRate": 79,
    "bairitsu": 5.1,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C50 \u7406100\uFF082\u79D1\u76EE\uFF09 \u60C5\u583125",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570\u5B66300\u30FB\u82F1\u8A9E300\u30FB\u7406\u79D1300\uFF08\u5316\u5B66\u5FC5\u9808\uFF0B\u7269\u7406/\u751F\u7269\uFF09",
    "nijiNote": "\u82F1\u8A9E\u8CC7\u683C\u306B\u3088\u308B\u52A0\u70B9\u3042\u308A\uFF08\u4EFB\u610F\uFF09\u3002\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 862,
        "avg": 930
      },
      {
        "year": 2025,
        "min": 772,
        "avg": 842
      }
    ],
    "suitedFor": [
      "\u5316\u5B66\u3092\u8EF8\u306B2\u6B21\u3067\u7A3C\u3052\u308B\u4EBA",
      "2\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\u5165\u8A66\u304C\u5F97\u610F\u306A\u4EBA",
      "\u85AC\u5B66\u79D1\u304B\u85AC\u79D1\u5B66\u79D1\u304B\u5165\u5B66\u5F8C\u306B\u9078\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u5B66\u79D1\u306F\u4E00\u62EC\u52DF\u96C6",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/yaku/"
    ]
  },
  {
    "id": "chiba-nurs",
    "univ": "\u5343\u8449\u5927\u5B66",
    "univShort": "\u5343\u8449\u5927",
    "faculty": "\u770B\u8B77\u5B66\u90E8 \u770B\u8B77\u5B66\u79D1",
    "category": "\u770B\u8B77\u30FB\u4FDD\u5065",
    "isMedical": false,
    "quotaLabel": "\u770B\u8B77\u5B66\u79D1 \u524D\u671F",
    "quota": 56,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 52.5,
    "kyoteRate": 64,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C50 \u7406100\uFF082\u79D1\u76EE\uFF09 \u60C5\u583125",
    "kyoteNote": "",
    "nijiBreakdown": "\u82F1\u8A9E300\u30FB\u7406\u79D1500\u30FB\u9762\u63A5100\uFF082027\u5E74\u5EA6\u30FB\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3\uFF09",
    "nijiNote": "\u4EE4\u548C8\u5E74\u5EA6\u8981\u9805\u3067\u306F\u6570\u5B66250\u30FB\u7406\u79D1250\u30FB\u82F1\u8A9E300\u30FB\u9762\u63A5100\u30022027\u5E74\u5EA6\u306E\u5185\u8A33\u306F\u8981\u78BA\u8A8D",
    "results": [
      {
        "year": 2026,
        "min": 823,
        "avg": 888
      },
      {
        "year": 2025,
        "min": 723,
        "avg": 804
      }
    ],
    "suitedFor": [
      "\u82F1\u8A9E\u3068\u7406\u79D1\u30672\u6B21\u3092\u6226\u3048\u308B\u4EBA",
      "\u9762\u63A5\u3067\u770B\u8B77\u3078\u306E\u601D\u3044\u3092\u8A9E\u308C\u308B\u4EBA",
      "\u56FD\u7ACB\u306E\u770B\u8B77\u5358\u79D1\u5B66\u90E8\u3067\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2\u6B21\u306E\u79D1\u76EE\u5185\u8A33\u304C\u4EE4\u548C8\u5E74\u5EA6\u8981\u9805\u3068\u30DE\u30CA\u30D3\u30B8\u30E7\u30F32027\u5E74\u5EA6\u63B2\u8F09\u3067\u7570\u306A\u308B\uFF08\u5408\u8A08900\u306F\u540C\u3058\uFF09",
      "\u500B\u5225\u5B66\u529B\u691C\u67FB\u3067\u53D7\u9A13\u8005\u5E73\u5747\u70B9\u306B\u6E80\u305F\u306A\u3044\u6559\u79D1\u304C\u3042\u308B\u3068\u4E0D\u5408\u683C\u3068\u306A\u308B\u5834\u5408\u3042\u308A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u306E\u5927\u5B66\u516C\u8868\u30C7\u30FC\u30BF\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kango/"
    ]
  },
  {
    "id": "hiroshima-let",
    "univ": "\u5E83\u5CF6\u5927\u5B66",
    "univShort": "\u5E83\u5CF6\u5927",
    "faculty": "\u6587\u5B66\u90E8 \u4EBA\u6587\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5B66\u90E8\u4E00\u62EC",
    "quota": 90,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 1.3,
    "bairitsuYear": 2026,
    "totalMax": 2e3,
    "kyoteMax": 1200,
    "nijiMax": 800,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11400(2\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406100(1\u79D1\u76EE) \u82F1200(R100\u30FBL100) \u60C5\u5831100",
    "kyoteNote": "\u5171\u30C6\u6BD4\u7387\u304C\u9AD8\u3044\uFF0860%\uFF09",
    "nijiBreakdown": "\u82F1400\u30FB\u56FD400",
    "nijiNote": "2\u6559\u79D1\u578B\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 1320,
        "avg": 1410.8
      },
      {
        "year": 2025,
        "min": 1343,
        "avg": 1399.9
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u578B\u3067\u5730\u6B74\u516C\u6C11\u304C\u5F97\u610F\u306A\u4EBA",
      "2\u6B21\u306F\u82F1\u8A9E\u30FB\u56FD\u8A9E\u306B\u7D5E\u308A\u305F\u3044\u4EBA",
      "\u6570\u5B66\u306E2\u6B21\u3092\u907F\u3051\u305F\u3044\u6587\u7CFB"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u306A\u3057",
      "2026\u5E74\u5EA6\u6210\u7E3E\u306F\u5927\u5B66\u516C\u8868\u8CC7\u6599\uFF08R08\u5165\u8A66\u7D50\u679C\uFF09\u3068Kei-Net\u3067\u4E00\u81F4",
      "\u914D\u70B9\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306E\u30B9\u30B3\u30A2\u3092\u5171\u30C6\u82F1\u8A9E\u306E\u5F97\u70B9\u306B\u63DB\u7B97\u3057\u3066\u5229\u7528\u3067\u304D\u308B\u5236\u5EA6\u3042\u308A\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://www.hiroshima-u.ac.jp/system/files/290712/R08_kekkajoho.pdf"
    ]
  },
  {
    "id": "hiroshima-law",
    "univ": "\u5E83\u5CF6\u5927\u5B66",
    "univShort": "\u5E83\u5CF6\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5B66\u79D1\uFF08\u663C\u9593\u30B3\u30FC\u30B9\uFF09",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u663C\u9593\u30B3\u30FC\u30B9",
    "quota": 130,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 900,
    "nijiMax": 400,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u6570100(IA or \u2161BC\u304B\u30891) \u7406100(1\u79D1\u76EE) \u82F1200(R100\u30FBL100) \u60C5\u5831100",
    "kyoteNote": "\u5171\u30C6\u6BD4\u7387\u304C\u9AD8\u3044\uFF08\u7D0469%\uFF09",
    "nijiBreakdown": "\u82F1200\u30FB\u56FD200",
    "nijiNote": "2\u6559\u79D1\u578B\u3002\u56FD\u8A9E\u8A18\u8FF0\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 919,
        "avg": 964.9
      },
      {
        "year": 2025,
        "min": 926,
        "avg": 957.6
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u3067\u5B89\u5B9A\u3057\u3066\u7A3C\u3052\u308B\u4EBA",
      "2\u6B21\u306F\u82F1\u8A9E\u30FB\u56FD\u8A9E\u306B\u7D5E\u308A\u305F\u3044\u4EBA",
      "\u5171\u30C6\u91CD\u8996\u3067\u9003\u3052\u5207\u308A\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u306A\u3057",
      "\u914D\u70B9\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306E\u30B9\u30B3\u30A2\u3092\u5171\u30C6\u82F1\u8A9E\u306E\u5F97\u70B9\u306B\u63DB\u7B97\u3057\u3066\u5229\u7528\u3067\u304D\u308B\u5236\u5EA6\u3042\u308A\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-eng-2",
    "univ": "\u5E83\u5CF6\u5927\u5B66",
    "univShort": "\u5E83\u5CF6\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u7B2C\u4E8C\u985E\uFF08\u534A\u5C0E\u4F53\u30FB\u96FB\u6C17\u30B7\u30B9\u30C6\u30E0\u60C5\u5831\u7CFB\uFF09",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u985E\u5225\u52DF\u96C6",
    "quota": 80,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 50,
    "kyoteRate": 65,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2500,
    "kyoteMax": 1e3,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R100\u30FBL100) \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570500\u30FB\u7406500(\u7269\u7406\u30FB\u5316\u5B66)\u30FB\u82F1500",
    "nijiNote": "\u7406\u79D1\u306F\u7269\u7406\u30FB\u5316\u5B66\u6307\u5B9A",
    "results": [
      {
        "year": 2026,
        "min": 1462,
        "avg": 1589.1
      },
      {
        "year": 2025,
        "min": 1373,
        "avg": 1520.7
      }
    ],
    "suitedFor": [
      "\u534A\u5C0E\u4F53\u30FB\u96FB\u6C17\u5206\u91CE\u306B\u95A2\u5FC3\u304C\u3042\u308B\u4EBA",
      "\u7269\u7406\u30FB\u5316\u5B66\u304C\u305D\u308D\u3063\u3066\u5F97\u610F\u306A\u4EBA",
      "2\u6B21\u306E\u8A18\u8FF0\u3067\u633D\u56DE\u3057\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u306A\u3057",
      "\u914D\u70B9\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306E\u30B9\u30B3\u30A2\u3092\u5171\u30C6\u82F1\u8A9E\u306E\u5F97\u70B9\u306B\u63DB\u7B97\u3057\u3066\u5229\u7528\u3067\u304D\u308B\u5236\u5EA6\u3042\u308A\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-info-a",
    "univ": "\u5E83\u5CF6\u5927\u5B66",
    "univShort": "\u5E83\u5CF6\u5927",
    "faculty": "\u60C5\u5831\u79D1\u5B66\u90E8 \u60C5\u5831\u79D1\u5B66\u79D1\uFF08A\u578B\uFF09",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "A\u578B\uFF08\u6570\u5B66\u30FB\u82F1\u8A9E\u578B\uFF09",
    "quota": null,
    "quotaNote": "A\u578B\u30FBB\u578B\u306E\u5185\u8A33\u306F\u672A\u78BA\u8A8D\u3002\u5408\u5426\u306FA\u578B\u30FBB\u578B\u306E\u533A\u5225\u306A\u304F\u7DCF\u5408\u70B9\u3067\u5224\u5B9A",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1e3,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11200(2\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406100(1\u79D1\u76EE) \u82F1200(R100\u30FBL100) \u60C5\u5831100",
    "kyoteNote": "A\u578B\u306F\u7406\u79D11\u79D1\u76EE\u30FB\u5730\u6B74\u516C\u6C112\u79D1\u76EE",
    "nijiBreakdown": "\u6570800\u30FB\u82F1400",
    "nijiNote": "\u7406\u79D1\u306A\u3057\u3002\u6570\u5B66\u306E\u6BD4\u91CD\u304C\u975E\u5E38\u306B\u5927\u304D\u3044",
    "results": [
      {
        "year": 2026,
        "min": 1297,
        "avg": 1454.8
      },
      {
        "year": 2025,
        "min": 1243,
        "avg": 1342.7
      }
    ],
    "suitedFor": [
      "\u6570\u5B66\u304C\u5727\u5012\u7684\u306B\u5F97\u610F\u306A\u4EBA",
      "2\u6B21\u3067\u7406\u79D1\u3092\u4F7F\u3044\u305F\u304F\u306A\u3044\u4EBA",
      "\u6587\u7CFB\u5BC4\u308A\u304B\u3089\u60C5\u5831\u306B\u9032\u307F\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u306A\u3057",
      "B\u578B\uFF08\u7406\u79D12\u79D1\u76EE\u578B\uFF09\u306F\u5225\u533A\u5206",
      "\u914D\u70B9\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306E\u30B9\u30B3\u30A2\u3092\u5171\u30C6\u82F1\u8A9E\u306E\u5F97\u70B9\u306B\u63DB\u7B97\u3057\u3066\u5229\u7528\u3067\u304D\u308B\u5236\u5EA6\u3042\u308A\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-med",
    "univ": "\u5E83\u5CF6\u5927\u5B66",
    "univShort": "\u5E83\u5CF6\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u67A0\uFF08B\u914D\u70B9\uFF1D\u4E00\u822C\u578B\u3067\u8868\u793A\uFF09",
    "quota": 90,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 3e3,
    "kyoteMax": 1e3,
    "nijiMax": 2e3,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R100\u30FBL100) \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570600\u30FB\u7406600(2\u79D1\u76EE)\u30FB\u82F1600\u30FB\u9762\u63A5200\uFF08B\u914D\u70B9\uFF09",
    "nijiNote": "A\u914D\u70B9\uFF08\u7406\u79D1\u91CD\u8996\uFF1A\u82F1300\u30FB\u6570300\u30FB\u74061200\uFF0F\u82F1\u6570\u91CD\u8996\uFF1A\u82F1800\u30FB\u6570800\u30FB\u7406200\u3001\u5404\u9762\u63A5200\uFF09\u3067\u3082\u5224\u5B9A\u3002\u53D7\u9A13\u8005\u304C\u578B\u3092\u9078\u3076\u65B9\u5F0F\u3067\u306F\u306A\u3044",
    "results": [],
    "suitedFor": [
      "\u82F1\u6570\u7406\u306E\u3069\u308C\u304B\u304C\u7A81\u51FA\u3057\u3066\u3044\u308B\u4EBA",
      "\u9762\u63A5\u306B\u5099\u3048\u3089\u308C\u308B\u4EBA",
      "\u5171\u30C68\u5272\u53F0\u5F8C\u534A\u3092\u72D9\u3048\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u5FD7\u9858\u8005\u304C\u52DF\u96C6\u4EBA\u54E1\u306E\u7D043\u500D\u3092\u8D85\u3048\u305F\u5834\u5408",
      "\u9762\u63A5200\u70B9\uFF08\u5927\u5B66\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
      "2026\u5E74\u5EA6\u6210\u7E3E\u306F\u7DCF\u70B92800\u70B9\u6E80\u70B9\u30672027\u5E74\u5EA6\u914D\u70B9\uFF083000\u70B9\uFF09\u3068\u7570\u306A\u308B\u305F\u3081\u975E\u63B2\u8F09\uFF08\u53C2\u8003: 2026 B\u914D\u70B9 \u6700\u4F4E2161\u30FB\u5E73\u57472204.7\uFF0F2800\uFF09",
      "\u914D\u70B9\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306E\u30B9\u30B3\u30A2\u3092\u5171\u30C6\u82F1\u8A9E\u306E\u5F97\u70B9\u306B\u63DB\u7B97\u3057\u3066\u5229\u7528\u3067\u304D\u308B\u5236\u5EA6\u3042\u308A\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://www.hiroshima-u.ac.jp/index.php/system/files/297499/09_senbatsu_youkou.pdf"
    ]
  },
  {
    "id": "hiroshima-dent",
    "univ": "\u5E83\u5CF6\u5927\u5B66",
    "univShort": "\u5E83\u5CF6\u5927",
    "faculty": "\u6B6F\u5B66\u90E8 \u6B6F\u5B66\u79D1",
    "category": "\u6B6F",
    "isMedical": false,
    "quotaLabel": "\u5B66\u79D1\u5225",
    "quota": 33,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1e3,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(2\u79D1\u76EE) \u82F1200(R100\u30FBL100) \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570400\u30FB\u7406400(2\u79D1\u76EE)\u30FB\u82F1400\u30FB\u9762\u63A5(\u70B9\u6570\u8A18\u8F09\u306A\u3057)",
    "nijiNote": "\u9762\u63A5\u5FC5\u9808\uFF08\u914D\u70B9\u306FKei-Net\u306B\u8A18\u8F09\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1439,
        "avg": 1528.8
      },
      {
        "year": 2025,
        "min": 1393,
        "avg": 1478.6
      }
    ],
    "suitedFor": [
      "\u6B6F\u79D1\u533B\u5E2B\u3092\u76EE\u6307\u3059\u4EBA",
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA",
      "\u9762\u63A5\u3067\u610F\u6B32\u3092\u4F1D\u3048\u3089\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u306A\u3057",
      "\u914D\u70B9\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306E\u30B9\u30B3\u30A2\u3092\u5171\u30C6\u82F1\u8A9E\u306E\u5F97\u70B9\u306B\u63DB\u7B97\u3057\u3066\u5229\u7528\u3067\u304D\u308B\u5236\u5EA6\u3042\u308A\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-pharm",
    "univ": "\u5E83\u5CF6\u5927\u5B66",
    "univShort": "\u5E83\u5CF6\u5927",
    "faculty": "\u85AC\u5B66\u90E8 \u85AC\u5B66\u79D1",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u5B66\u79D1\u5225",
    "quota": 33,
    "quotaNote": "2027\u5E74\u5EA6\uFF08Kei-Net\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1e3,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200(IA\u30FB\u2161BC) \u7406200(\u5316\u5B66\u5FC5\u9808\uFF0B1) \u82F1200(R100\u30FBL100) \u60C5\u5831100",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570400\u30FB\u7406400(\u5316\u5B66\u5FC5\u9808\uFF0B1)\u30FB\u82F1400",
    "nijiNote": "\u7406\u79D1\u306F\u5316\u5B66\u5FC5\u9808",
    "results": [
      {
        "year": 2026,
        "min": 1513,
        "avg": 1618.6
      },
      {
        "year": 2025,
        "min": 1523,
        "avg": 1611.4
      }
    ],
    "suitedFor": [
      "\u85AC\u5264\u5E2B\u3092\u76EE\u6307\u3059\u4EBA",
      "\u5316\u5B66\u304C\u5F97\u610F\u306A\u4EBA",
      "\u82F1\u6570\u7406\u3092\u5747\u7B49\u306B\u4ED5\u4E0A\u3052\u305F\u4EBA"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u306A\u3057",
      "\u914D\u70B9\u306FKei-Net\u63B2\u8F09\u306E2027\u5E74\u5EA6\u5024\uFF08\u5927\u5B66\u8981\u9805\u306E\u8868\u306F\u672A\u78BA\u8A8D\uFF09",
      "\u82F1\u8A9E\u8CC7\u683C\u30FB\u691C\u5B9A\u8A66\u9A13\u306E\u30B9\u30B3\u30A2\u3092\u5171\u30C6\u82F1\u8A9E\u306E\u5F97\u70B9\u306B\u63DB\u7B97\u3057\u3066\u5229\u7528\u3067\u304D\u308B\u5236\u5EA6\u3042\u308A\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "\u500D\u7387\u306F\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF08Kei-Net\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "okayama-law",
    "univ": "\u5CA1\u5C71\u5927\u5B66",
    "univShort": "\u5CA1\u5C71\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u5B66\u79D1 \u524D\u671F",
    "quota": 153,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1725,
    "kyoteMax": 925,
    "nijiMax": 800,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u82F1200\uFF08R160/L40\uFF09 \u5730\u516C200\uFF082\u79D1\u76EE\uFF09 \u7406100 \u60C5\u583125",
    "kyoteNote": "CEFR C1\u4EE5\u4E0A\u306F\u5171\u30C6\u82F1\u8A9E\u3092\u6E80\u70B9\u6271\u3044",
    "nijiBreakdown": "\u56FD\u8A9E400\u30FB\u82F1\u8A9E400",
    "nijiNote": "\u6570\u5B66\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1155.2,
        "avg": 1213.25
      },
      {
        "year": 2025,
        "min": 1124.8,
        "avg": 1185.52
      }
    ],
    "suitedFor": [
      "2\u6B21\u306F\u56FD\u8A9E\u3068\u82F1\u8A9E\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u6570\u5B66\u30922\u6B21\u3067\u4F7F\u3044\u305F\u304F\u306A\u3044\u6587\u7CFB",
      "\u5171\u30C6\u5730\u516C2\u79D1\u76EE\u304C\u5F97\u610F\u306A\u4EBA"
    ],
    "footnotes": [
      "\u500D\u7387\u306F\u5927\u5B66\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF2027\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5FD7\u9858\u500D\u7387\uFF08\u5FD7\u9858\u8005\xF7\u52DF\u96C6\u4EBA\u54E1\uFF09\u3002\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306FKei-Net\u63B2\u8F09\u5024",
      "2026\u5E74\u5EA6\u5B9F\u8CEA\u500D\u73872.3\uFF08\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/hou/"
    ]
  },
  {
    "id": "okayama-eng-info",
    "univ": "\u5CA1\u5C71\u5927\u5B66",
    "univShort": "\u5CA1\u5C71\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u5DE5\u5B66\u79D1\uFF08\u60C5\u5831\u30FB\u96FB\u6C17\u30FB\u6570\u7406\u30C7\u30FC\u30BF\u30B5\u30A4\u30A8\u30F3\u30B9\u7CFB\uFF09",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u60C5\u5831\u30FB\u96FB\u6C17\u30FB\u6570\u7406DS\u7CFB \u524D\u671F",
    "quota": 143,
    "quotaNote": "\u7D04143\u4EBA\uFF08\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6\uFF09",
    "hensachi": 52.5,
    "kyoteRate": 69,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u82F1200\uFF08R160/L40\uFF09 \u5730\u516C100 \u7406200\uFF082\u79D1\u76EE\uFF09 \u60C5\u583150",
    "kyoteNote": "CEFR C1\u4EE5\u4E0A\u306F\u5171\u30C6\u82F1\u8A9E\u3092\u6E80\u70B9\u6271\u3044",
    "nijiBreakdown": "\u6570\u5B66500\uFF08\u2160\u301C\u2162\u30FBA\u301CC\uFF09\u30FB\u82F1\u8A9E300\u30FB\u7406\u79D1500\uFF082\u79D1\u76EE\uFF09",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1336.2,
        "avg": 1438.86
      },
      {
        "year": 2025,
        "min": 1309.3,
        "avg": 1444.4
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u5B66\u30FB\u7406\u79D1\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA",
      "2\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\u5165\u8A66\u304C\u5F97\u610F\u306A\u4EBA",
      "\u60C5\u5831\u30FB\u96FB\u6C17\u7CFB\u3092\u5E45\u5E83\u304F\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u500D\u7387\u306F\u5927\u5B66\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF2027\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5FD7\u9858\u500D\u7387\uFF08\u5FD7\u9858\u8005\xF7\u52DF\u96C6\u4EBA\u54E1\uFF09\u3002\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306FKei-Net\u63B2\u8F09\u5024",
      "\u5FD7\u9858\u500D\u7387\u306F\u5DE5\u5B66\u90E8\u5404\u7CFB\u306E\u52DF\u96C6\u4EBA\u54E1\u76EE\u5B89\u304B\u3089\u7B97\u51FA\u3057\u305F\u76EE\u5B89\u5024",
      "2026\u5E74\u5EA6\u5B9F\u8CEA\u500D\u73872.0\uFF08\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kou/"
    ]
  },
  {
    "id": "okayama-med",
    "univ": "\u5CA1\u5C71\u5927\u5B66",
    "univShort": "\u5CA1\u5C71\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u79D1 \u524D\u671F",
    "quota": 94,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1650,
    "kyoteMax": 550,
    "nijiMax": 1100,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C100 \u7406100\uFF082\u79D1\u76EE\uFF09 \u60C5\u583150",
    "kyoteNote": "CEFR C1\u4EE5\u4E0A\u306F\u5171\u30C6\u82F1\u8A9E\u3092\u6E80\u70B9\u6271\u3044",
    "nijiBreakdown": "\u6570\u5B66400\u30FB\u82F1\u8A9E400\u30FB\u7406\u79D1300\uFF082\u79D1\u76EE\uFF09\u30FB\u9762\u63A5\uFF08\u914D\u70B9\u8A18\u8F09\u306A\u3057\uFF09",
    "nijiNote": "\u9762\u63A5\u306F\u5FC5\u9808\u3060\u304C\u914D\u70B9\u306E\u63B2\u8F09\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1292.5,
        "avg": 1342.99
      },
      {
        "year": 2025,
        "min": 1298.8,
        "avg": 1374.18
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u5B66\u30FB\u82F1\u8A9E\u3067\u9AD8\u5F97\u70B9\u3092\u72D9\u3048\u308B\u4EBA",
      "\u5171\u30C6\u5727\u7E2E\u914D\u70B9\u30672\u6B21\u91CD\u8996\u304C\u5408\u3046\u4EBA",
      "\u9762\u63A5\u306B\u3082\u8AA0\u5B9F\u306B\u5099\u3048\u3089\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u3042\u308A\uFF08\u57FA\u6E96\u306F\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "2\u6B21\u304C\u7DCF\u5408\u306E\u7D043\u5206\u306E2\u3092\u5360\u3081\u308B",
      "\u500D\u7387\u306F\u5927\u5B66\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF2027\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5FD7\u9858\u500D\u7387\uFF08\u5FD7\u9858\u8005\xF7\u52DF\u96C6\u4EBA\u54E1\uFF09\u3002\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306FKei-Net\u63B2\u8F09\u5024",
      "2026\u5E74\u5EA6\u5B9F\u8CEA\u500D\u73872.7\uFF08\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/i/"
    ]
  },
  {
    "id": "okayama-dent",
    "univ": "\u5CA1\u5C71\u5927\u5B66",
    "univShort": "\u5CA1\u5C71\u5927",
    "faculty": "\u6B6F\u5B66\u90E8 \u6B6F\u5B66\u79D1",
    "category": "\u6B6F",
    "isMedical": false,
    "quotaLabel": "\u6B6F\u5B66\u79D1 \u524D\u671F",
    "quota": 32,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 950,
    "nijiMax": 800,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u82F1200\uFF08R160/L40\uFF09 \u5730\u516C\u30FB\u7406\u304B\u30893\u79D1\u76EE300 \u60C5\u583150",
    "kyoteNote": "CEFR C1\u4EE5\u4E0A\u306F\u5171\u30C6\u82F1\u8A9E\u3092\u6E80\u70B9\u6271\u3044",
    "nijiBreakdown": "\u6570\u5B66200\u30FB\u82F1\u8A9E200\u30FB\u7406\u79D1200\uFF082\u79D1\u76EE\uFF09\u30FB\u9762\u63A5200",
    "nijiNote": "\u9762\u63A5200\u70B9",
    "results": [
      {
        "year": 2026,
        "min": 1230.7,
        "avg": 1278.97
      },
      {
        "year": 2025,
        "min": 1211.6,
        "avg": 1268.08
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u3067\u5E45\u5E83\u304F\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u9762\u63A5\u3067\u306E\u914D\u70B9\u3082\u6D3B\u304B\u3057\u305F\u3044\u4EBA",
      "\u6B6F\u79D1\u533B\u7642\u306B\u660E\u78BA\u306A\u5FD7\u671B\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u6E80\u70B91730\uFF08\u5171\u30C6930\uFF0B2\u6B21800\uFF09\u306E\u65E7\u914D\u70B9\u30B9\u30B1\u30FC\u30EB\u30022027\u5E74\u5EA6\u306F\u5171\u30C6950\u3067\u6E80\u70B91750\u306E\u305F\u3081\u76F4\u63A5\u6BD4\u8F03\u306F\u53C2\u8003\u7A0B\u5EA6",
      "\u500D\u7387\u306F\u5927\u5B66\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF2027\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5FD7\u9858\u500D\u7387\uFF08\u5FD7\u9858\u8005\xF7\u52DF\u96C6\u4EBA\u54E1\uFF09\u3002\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306FKei-Net\u63B2\u8F09\u5024",
      "2026\u5E74\u5EA6\u5B9F\u8CEA\u500D\u73873.0\uFF08\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "unverified"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/shi/"
    ]
  },
  {
    "id": "okayama-pharm",
    "univ": "\u5CA1\u5C71\u5927\u5B66",
    "univShort": "\u5CA1\u5C71\u5927",
    "faculty": "\u85AC\u5B66\u90E8 \u85AC\u5B66\u79D1\uFF086\u5E74\u5236\uFF09",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u85AC\u5B66\u79D1 \u524D\u671F",
    "quota": 28,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 950,
    "nijiMax": 800,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u82F1200\uFF08R160/L40\uFF09 \u5730\u516C100 \u7406200\uFF08\u5316\u5B66\u5FC5\u9808\uFF0B1\uFF09 \u60C5\u583150",
    "kyoteNote": "CEFR C1\u4EE5\u4E0A\u306F\u5171\u30C6\u82F1\u8A9E\u3092\u6E80\u70B9\u6271\u3044",
    "nijiBreakdown": "\u6570\u5B66200\u30FB\u82F1\u8A9E200\u30FB\u7406\u79D1400\uFF08\u5316\u5B66\u5FC5\u9808\uFF0B1\u79D1\u76EE\uFF09\u30FB\u9762\u63A5",
    "nijiNote": "\u9762\u63A5\u306F\u5FC5\u9808\u3060\u304C\u914D\u70B9\u306E\u63B2\u8F09\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1253.3,
        "avg": 1313.4
      },
      {
        "year": 2025,
        "min": 1260.7,
        "avg": 1333
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u7406\u79D1\uFF08\u5316\u5B66\uFF09\u304C\u5F97\u610F\u306A\u4EBA",
      "\u5171\u30C6\u3067\u3082\u9AD8\u5F97\u70B9\u3092\u5B89\u5B9A\u3055\u305B\u3089\u308C\u308B\u4EBA",
      "\u81E8\u5E8A\u85AC\u5264\u5E2B\u3092\u76EE\u6307\u3059\u4EBA"
    ],
    "footnotes": [
      "\u500D\u7387\u306F\u5927\u5B66\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF2027\u63B2\u8F09\u306E2026\u5E74\u5EA6\u5FD7\u9858\u500D\u7387\uFF08\u5FD7\u9858\u8005\xF7\u52DF\u96C6\u4EBA\u54E1\uFF09\u3002\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306FKei-Net\u63B2\u8F09\u5024",
      "2026\u5E74\u5EA6\u5B9F\u8CEA\u500D\u73872.7\uFF08\u30C7\u30FC\u30BF\u30D6\u30C3\u30AF\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/yaku/"
    ]
  },
  {
    "id": "kanazawa-law",
    "univ": "\u91D1\u6CA2\u5927\u5B66",
    "univShort": "\u91D1\u6CA2\u5927",
    "faculty": "\u4EBA\u9593\u793E\u4F1A\u5B66\u57DF \u6CD5\u5B66\u985E",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u5B66\u985E \u524D\u671F\uFF08\u5B66\u985E\u5225\uFF09",
    "quota": 125,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 52.5,
    "kyoteRate": 66,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u82F1200 \u5730\u516C200\uFF082\u79D1\u76EE\uFF09 \u7406100 \u60C5\u583150",
    "kyoteNote": "\u82F1\u8A9E\u8CC7\u683C\u306E\u6D3B\u7528\u53EF",
    "nijiBreakdown": "\u56FD\u8A9E500\u30FB\u6570\u5B66500\u30FB\u82F1\u8A9E500",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1582.3,
        "avg": 1697.3
      },
      {
        "year": 2025,
        "min": 1556.7,
        "avg": 1674.6
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u56FD\u6570\u82F13\u6559\u79D1\u3067\u52DD\u8CA0\u3067\u304D\u308B\u4EBA",
      "2\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\u5165\u8A66\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA",
      "\u6570\u5B66\u3082\u5F97\u610F\u306A\u6587\u7CFB\u306E\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u300C\u4EE4\u548C8\u5E74\u5EA6\u5165\u8A66\u6210\u7E3E\uFF08\u524D\u671F\uFF09\u300D\u30012025\u5E74\u5EA6\u306FKei-Net\u63B2\u8F09\u5024\u3002\u500D\u7387\u306FKei-Net\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/"
    ]
  },
  {
    "id": "kanazawa-econ",
    "univ": "\u91D1\u6CA2\u5927\u5B66",
    "univShort": "\u91D1\u6CA2\u5927",
    "faculty": "\u4EBA\u9593\u793E\u4F1A\u5B66\u57DF \u7D4C\u6E08\u5B66\u985E",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7D4C\u6E08\u5B66\u985E \u524D\u671F\uFF08\u5B66\u985E\u5225\uFF09",
    "quota": 101,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 700,
    "nijiMax": 1050,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100 \u5730\u516C200\uFF082\u79D1\u76EE\uFF09 \u7406100 \u60C5\u5831100",
    "kyoteNote": "\u82F1\u8A9E\u8CC7\u683C\u306E\u6D3B\u7528\u53EF",
    "nijiBreakdown": "\u56FD\u8A9E350\u30FB\u6570\u5B66350\u30FB\u82F1\u8A9E350",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1100.3,
        "avg": 1196.4
      },
      {
        "year": 2025,
        "min": 1130.3,
        "avg": 1217.9
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u56FD\u6570\u82F1\u304C\u5747\u7B49\u306B\u5F97\u610F\u306A\u4EBA",
      "2\u6B21\u3067\u633D\u56DE\u3057\u305F\u3044\u5171\u30C6\u82E6\u624B\u306A\u4EBA",
      "\u7D4C\u6E08\u3092\u6570\u5B66\u7684\u306B\u3082\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u300C\u4EE4\u548C8\u5E74\u5EA6\u5165\u8A66\u6210\u7E3E\uFF08\u524D\u671F\uFF09\u300D\u30012025\u5E74\u5EA6\u306FKei-Net\u63B2\u8F09\u5024\u3002\u500D\u7387\u306FKei-Net\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/"
    ]
  },
  {
    "id": "kanazawa-eic",
    "univ": "\u91D1\u6CA2\u5927\u5B66",
    "univShort": "\u91D1\u6CA2\u5927",
    "faculty": "\u7406\u5DE5\u5B66\u57DF \u96FB\u5B50\u60C5\u5831\u901A\u4FE1\u5B66\u985E",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u96FB\u5B50\u60C5\u5831\u901A\u4FE1\u5B66\u985E \u524D\u671F\uFF08\u5B66\u985E\u5225\uFF09",
    "quota": 61,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 50,
    "kyoteRate": 63,
    "bairitsu": null,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u82F1200 \u5730\u516C100 \u7406200\uFF08\u7269\u30FB\u5316\uFF09 \u60C5\u583150",
    "kyoteNote": "\u82F1\u8A9E\u8CC7\u683C\u306E\u6D3B\u7528\u53EF",
    "nijiBreakdown": "\u6570\u5B66600\uFF08\u2160\u301C\u2162\u30FBA\u301CC\uFF09\u30FB\u82F1\u8A9E450\u30FB\u7269\u7406450",
    "nijiNote": "\u7406\u79D1\u306F\u7269\u7406\u306E\u307F",
    "results": [
      {
        "year": 2026,
        "min": 1493.3,
        "avg": 1627.4
      },
      {
        "year": 2025,
        "min": 1556.2,
        "avg": 1704.5
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u5B66\u3068\u7269\u7406\u304C\u5F97\u610F\u306A\u4EBA",
      "2\u6B21\u6BD4\u7387\u304C\u9AD8\u3044\u5165\u8A66\u3067\u9006\u8EE2\u3057\u305F\u3044\u4EBA",
      "\u96FB\u5B50\u30FB\u60C5\u5831\u30FB\u901A\u4FE1\u3092\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u300C\u4EE4\u548C8\u5E74\u5EA6\u5165\u8A66\u6210\u7E3E\uFF08\u524D\u671F\uFF09\u300D\u30012025\u5E74\u5EA6\u306FKei-Net\u63B2\u8F09\u5024\u3002\u500D\u7387\u306FKei-Net\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09",
      "\u500D\u7387\u306FKei-Net\u3067\u6A5F\u68B0\u5DE5\u5B66\u30FB\u30D5\u30ED\u30F3\u30C6\u30A3\u30A2\u5DE5\u5B66\u30FB\u96FB\u5B50\u60C5\u5831\u901A\u4FE1\u306E\u5408\u540C\u533A\u5206\u306E\u307F\u63B2\u8F09\uFF082026\u5E74\u5EA6 1.7\uFF09\u306E\u305F\u3081\u5358\u72EC\u5024\u306A\u3057"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/"
    ]
  },
  {
    "id": "kanazawa-med",
    "univ": "\u91D1\u6CA2\u5927\u5B66",
    "univShort": "\u91D1\u6CA2\u5927",
    "faculty": "\u533B\u85AC\u4FDD\u5065\u5B66\u57DF \u533B\u5B66\u985E",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u985E \u524D\u671F",
    "quota": 77,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 3050,
    "kyoteMax": 950,
    "nijiMax": 2100,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u82F1200 \u5730\u516C100 \u7406200\uFF082\u79D1\u76EE\uFF09 \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570\u5B66600\u30FB\u82F1\u8A9E600\u30FB\u7406\u79D1600\uFF08\u7269\u7406\u30FB\u5316\u5B66\uFF09\u30FB\u9762\u63A5300",
    "nijiNote": "\u9762\u63A5300\u70B9",
    "results": [
      {
        "year": 2026,
        "min": 2311.5,
        "avg": 2406.7
      },
      {
        "year": 2025,
        "min": 2375,
        "avg": 2511.4
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u82F1\u7406\u3067\u9AD8\u5F97\u70B9\u3092\u72D9\u3048\u308B\u4EBA",
      "2\u6B21\u6BD4\u7387\u7D047\u5272\u306E\u5165\u8A66\u304C\u5408\u3046\u4EBA",
      "\u9762\u63A5\uFF08300\u70B9\uFF09\u306B\u3082\u5099\u3048\u3089\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "2\u6BB5\u968E\u9078\u629C\u3042\u308A\uFF08\u57FA\u6E96\u306F\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "2\u6B21\u7406\u79D1\u306E\u79D1\u76EE\u6307\u5B9A\u306F\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3\u63B2\u8F09\u306B\u57FA\u3065\u304F\uFF08\u8981\u9805\u3067\u8981\u78BA\u8A8D\uFF09",
      "2026\u5E74\u5EA6\u306E\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u300C\u4EE4\u548C8\u5E74\u5EA6\u5165\u8A66\u6210\u7E3E\uFF08\u524D\u671F\uFF09\u300D\u30012025\u5E74\u5EA6\u306FKei-Net\u63B2\u8F09\u5024\u3002\u500D\u7387\u306FKei-Net\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/"
    ]
  },
  {
    "id": "kanazawa-pharm",
    "univ": "\u91D1\u6CA2\u5927\u5B66",
    "univShort": "\u91D1\u6CA2\u5927",
    "faculty": "\u533B\u85AC\u4FDD\u5065\u5B66\u57DF \u85AC\u5B66\u985E",
    "category": "\u85AC",
    "isMedical": false,
    "quotaLabel": "\u85AC\u5B66\u985E \u524D\u671F",
    "quota": 53,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 2e3,
    "kyoteMax": 800,
    "nijiMax": 1200,
    "kyoteBreakdown": "\u56FD100 \u6570200 \u82F1200 \u5730\u516C50 \u7406200\uFF08\u7269\u30FB\u5316\uFF09 \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570\u5B66300\u30FB\u82F1\u8A9E300\u30FB\u7406\u79D1600\uFF08\u7269\u7406\u30FB\u5316\u5B66\uFF09",
    "nijiNote": "\u7406\u79D1\u306E\u914D\u70B9\u304C\u5927\u304D\u3044\u3002\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1315,
        "avg": 1412.1
      },
      {
        "year": 2025,
        "min": 1416.5,
        "avg": 1489.3
      }
    ],
    "suitedFor": [
      "\u7269\u7406\u30FB\u5316\u5B66\u306E2\u6B21\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u56FD\u8A9E\u306E\u914D\u70B9\u304C\u5C0F\u3055\u3044\u65B9\u304C\u6709\u5229\u306A\u4EBA",
      "\u85AC\u5B66\u7814\u7A76\u30FB\u81E8\u5E8A\u306B\u95A2\u5FC3\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u300C\u4EE4\u548C8\u5E74\u5EA6\u5165\u8A66\u6210\u7E3E\uFF08\u524D\u671F\uFF09\u300D\u30012025\u5E74\u5EA6\u306FKei-Net\u63B2\u8F09\u5024\u3002\u500D\u7387\u306FKei-Net\uFF08\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/"
    ]
  },
  {
    "id": "omu-gs-kis",
    "univ": "\u5927\u962A\u516C\u7ACB\u5927\u5B66",
    "univShort": "\u5927\u516C\u5927",
    "faculty": "\u73FE\u4EE3\u30B7\u30B9\u30C6\u30E0\u79D1\u5B66\u57DF \u77E5\u8B58\u60C5\u5831\u30B7\u30B9\u30C6\u30E0\u5B66\u985E",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u77E5\u8B58\u60C5\u5831\u30B7\u30B9\u30C6\u30E0\u5B66\u985E",
    "quota": 40,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 52.5,
    "kyoteRate": 72,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 950,
    "kyoteMax": 500,
    "nijiMax": 450,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u7406100(2\u79D1\u76EE) \u5916100(L25) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08500\u70B9",
    "nijiBreakdown": "\u6570250\u30FB\u82F1200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u30FB\u7406\u79D1\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 583.25,
        "avg": 628.66
      },
      {
        "year": 2025,
        "min": 592,
        "avg": 617.5
      }
    ],
    "suitedFor": [
      "2\u6B21\u306F\u6570\u5B66\u30FB\u82F1\u8A9E\u306E2\u6559\u79D1\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5171\u30C6\u3067\u5E45\u5E83\u304F\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "\u60C5\u5831\u3092\u6587\u7406\u878D\u5408\u3067\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5165\u8A66\u7D50\u679C\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-law",
    "univ": "\u5927\u962A\u516C\u7ACB\u5927\u5B66",
    "univShort": "\u5927\u516C\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u5B66\u79D1",
    "quota": 155,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1550,
    "kyoteMax": 950,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u7406100 \u5916200(L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11200(2\u79D1\u76EE\u30FB\u5730\u6B741\u5FC5\u9808)",
    "kyoteNote": "\u5408\u8A08950\u70B9\uFF08\u5171\u30C6\u6BD4\u738761%\uFF09",
    "nijiBreakdown": "\u56FD300\u30FB\u82F1300",
    "nijiNote": "2\u6B21\u56FD\u8A9E\uFF08\u8A18\u8FF0\uFF09\u3042\u308A\u30FB2\u6B21\u6570\u5B66\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1097.5,
        "avg": 1140.02
      },
      {
        "year": 2025,
        "min": 1068.5,
        "avg": 1108.9
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "2\u6B21\u306F\u56FD\u8A9E\u30FB\u82F1\u8A9E\u306E2\u6559\u79D1\u3067\u6226\u3044\u305F\u3044\u4EBA",
      "\u6570\u5B66\u30922\u6B21\u3067\u4F7F\u3044\u305F\u304F\u306A\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5165\u8A66\u7D50\u679C\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-com",
    "univ": "\u5927\u962A\u516C\u7ACB\u5927\u5B66",
    "univShort": "\u5927\u516C\u5927",
    "faculty": "\u5546\u5B66\u90E8 \u5546\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u5546\u5B66\u90E8\uFF08\u4E00\u822C\u65B9\u5F0F\uFF09",
    "quota": 198,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u30022027\u5E74\u5EA6\u306F\u5225\u306B\u300C\u5C02\u9580\u30FB\u7DCF\u5408\u300D\u65B9\u5F0F\u306E\u63B2\u8F09\u3042\u308A\uFF08\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 525,
    "nijiMax": 500,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u740650 \u5916150(L37.5) \u60C5\u583125 \u5730\u6B74\u30FB\u516C\u6C11100(2\u79D1\u76EE\u30FB\u5730\u6B741\u5FC5\u9808)",
    "kyoteNote": "\u5408\u8A08525\u70B9",
    "nijiBreakdown": "\u56FD160\u30FB\u6570170\u30FB\u82F1170",
    "nijiNote": "2\u6B21\u56FD\u8A9E\uFF08\u8A18\u8FF0\uFF09\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 702.9,
        "avg": 730.62
      },
      {
        "year": 2025,
        "min": 645.9,
        "avg": 682.4
      }
    ],
    "suitedFor": [
      "\u82F1\u8A9E\u304C\u5F97\u610F\u3067\u5171\u30C6\u3067\u3082\u7A3C\u3052\u308B\u4EBA",
      "\u56FD\u30FB\u6570\u30FB\u82F1\u3092\u5747\u7B49\u306B\u53D6\u308C\u308B\u4EBA",
      "\u5171\u30C6\u30682\u6B21\u304C\u307B\u307C\u534A\u3005\u306E\u914D\u70B9\u304C\u5408\u3046\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5165\u8A66\u7D50\u679C\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=025",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-eng-info",
    "univ": "\u5927\u962A\u516C\u7ACB\u5927\u5B66",
    "univShort": "\u5927\u516C\u5927",
    "faculty": "\u5DE5\u5B66\u90E8 \u60C5\u5831\u5DE5\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u60C5\u5831\u5DE5\u5B66\u79D1",
    "quota": 24,
    "quotaNote": "2026\u5E74\u5EA6\u524D\u671F\u306E\u52DF\u96C6\u4EBA\u54E1\uFF08\u5DE5\u5B66\u90E8\u306F\u4E2D\u671F\u65E5\u7A0B\u3082\u3042\u308A\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 5.6,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD140 \u6570130 \u7406130(2\u79D1\u76EE) \u5916140(L35) \u60C5\u583120 \u5730\u6B74\u30FB\u516C\u6C1160",
    "kyoteNote": "\u5408\u8A08620\u70B9",
    "nijiBreakdown": "\u6570250\u30FB\u7406200(\u7269\u7406or\u5316\u5B66)\u30FB\u82F1150",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 833.55,
        "avg": 874.41
      },
      {
        "year": 2025,
        "min": 803.4,
        "avg": 836.4
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u5171\u30C6\u30682\u6B21\u304C\u307B\u307C\u534A\u3005\u306E\u914D\u70B9\u304C\u5408\u3046\u4EBA",
      "\u5C11\u4EBA\u6570\u30FB\u9AD8\u500D\u7387\u3067\u3082\u6311\u6226\u3057\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5165\u8A66\u7D50\u679C\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u524D\u671F\u306E\u52DF\u96C6\u4EBA\u54E1\u304C\u5C11\u306A\u304F\u500D\u7387\u304C\u9AD8\u3081"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=035",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-vet",
    "univ": "\u5927\u962A\u516C\u7ACB\u5927\u5B66",
    "univShort": "\u5927\u516C\u5927",
    "faculty": "\u7363\u533B\u5B66\u90E8 \u7363\u533B\u5B66\u79D1",
    "category": "\u7406\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7363\u533B\u5B66\u79D1",
    "quota": 35,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF082027\u5E74\u5EA6\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
    "hensachi": 62.5,
    "kyoteRate": 81,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1550,
    "kyoteMax": 850,
    "nijiMax": 700,
    "kyoteBreakdown": "\u56FD200 \u6570200 \u7406100(2\u79D1\u76EE) \u5916200(L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11100",
    "kyoteNote": "\u5408\u8A08850\u70B9\uFF08\u5171\u30C6\u6BD4\u738755%\uFF09",
    "nijiBreakdown": "\u6570200\u30FB\u7406300(2\u79D1\u76EE)\u30FB\u82F1200",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u9762\u63A5\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 1102,
        "avg": 1153.46
      },
      {
        "year": 2025,
        "min": 1087.5,
        "avg": 1142.3
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u30678\u5272\u8D85\u3092\u5B89\u5B9A\u3057\u3066\u53D6\u308C\u308B\u4EBA",
      "2\u6B21\u7406\u79D1\uFF08300\u70B9\uFF09\u304C\u5F97\u610F\u306A\u4EBA",
      "\u7363\u533B\u5E2B\u3092\u76EE\u6307\u3059\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5165\u8A66\u7D50\u679C\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=045",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-med",
    "univ": "\u5927\u962A\u516C\u7ACB\u5927\u5B66",
    "univShort": "\u5927\u516C\u5927",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u79D1\uFF08\u4E00\u822C\u67A0\uFF09",
    "quota": 76,
    "quotaNote": "2026\u5E74\u5EA6\u524D\u671F\u306E\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u8868\u793A\uFF09",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1575,
    "kyoteMax": 675,
    "nijiMax": 900,
    "kyoteBreakdown": "\u56FD100 \u6570200 \u7406200(2\u79D1\u76EE) \u5916100(L25) \u60C5\u583125 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08675\u70B9\uFF08\u6570\u30FB\u7406\u306E\u6BD4\u91CD\u5927\uFF09",
    "nijiBreakdown": "\u6570300\u30FB\u7406300(2\u79D1\u76EE)\u30FB\u82F1300\u30FB\u9762\u63A5",
    "nijiNote": "2\u6B21\u56FD\u8A9E\u306A\u3057\u30FB\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 1202.75,
        "avg": 1264.86
      },
      {
        "year": 2025,
        "min": 1142.5,
        "avg": 1210.8
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u306E\u6570\u5B66\u30FB\u7406\u79D1\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "2\u6B21\u306E\u6570\u30FB\u7406\u30FB\u82F1\u3092\u5747\u7B49\u306B\u53D6\u308C\u308B\u4EBA",
      "\u9762\u63A5\u3067\u9069\u6027\u3092\u793A\u305B\u308B\u4EBA"
    ],
    "footnotes": [
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u306E\u5165\u8A66\u7D50\u679C\uFF08\u7DCF\u5408\u70B9\uFF09",
      "2025\u5E74\u5EA6\u306E\u5024\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024\uFF08\u5C0F\u65701\u6841\uFF09",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09",
      "\u5408\u683C\u8005\u6210\u7E3E\u306F\u5927\u962A\u5E9C\u6307\u5B9A\u533B\u7642\u67A0\u3092\u9664\u3044\u305F\u70B9\u6570",
      "\u9762\u63A5\u3067\u533B\u5E2B\u30FB\u7814\u7A76\u8005\u3068\u3057\u3066\u306E\u9069\u6027\u3092\u5224\u65AD\u3057\u3001\u5B66\u529B\u691C\u67FB\u306E\u6210\u7E3E\u306B\u304B\u304B\u308F\u3089\u305A\u4E0D\u5408\u683C\u3068\u306A\u308B\u3053\u3068\u304C\u3042\u308B",
      "2\u6BB5\u968E\u9078\u629C\u3042\u308A\uFF08\u30D1\u30B9\u30CA\u30D3\u8868\u8A18\u300C\u4E8C\u6BB5\u968E\u300D\u3001\u57FA\u6E96\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "tmu-law",
    "univ": "\u6771\u4EAC\u90FD\u7ACB\u5927\u5B66",
    "univShort": "\u90FD\u7ACB\u5927",
    "faculty": "\u6CD5\u5B66\u90E8 \u6CD5\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u6CD5\u5B66\u79D1 \u524D\u671F",
    "quota": 150,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 60,
    "kyoteRate": 81,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1060,
    "kyoteMax": 600,
    "nijiMax": 460,
    "kyoteBreakdown": "\u56FD200 \u6570200\uFF08\u2160A/\u2161BC\u304B\u30891\uFF09 \u82F1200\uFF08R160/L40\uFF09 \u5730\u516C200\uFF081\u79D1\u76EE\uFF09",
    "kyoteNote": "3\u6559\u79D1\u578B\uFF08\u7406\u79D1\u30FB\u60C5\u5831\u306A\u3057\uFF09",
    "nijiBreakdown": "\u56FD\u8A9E150\u30FB\u82F1\u8A9E150\u30FB\u6570\u5B66\u307E\u305F\u306F\u5730\u6B74150\u30FB\u8ABF\u67FB\u66F8\u7B4910",
    "nijiNote": "\u6570\u5B66\u3068\u5730\u6B74\u304B\u30891\u3064\u9078\u629E",
    "results": [
      {
        "year": 2026,
        "min": 771.9,
        "avg": 814.62
      },
      {
        "year": 2025,
        "min": 779,
        "avg": 821.39
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u5C11\u79D1\u76EE\u578B\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "2\u6B21\u3067\u5730\u6B74\u304B\u6570\u5B66\u3092\u9078\u3073\u305F\u3044\u4EBA",
      "\u90FD\u5185\u3067\u6CD5\u5B66\u3092\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u4E88\u544A\u500D\u7387 \u7D046\u500D\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "2\u6B21\u6E80\u70B9\u306B\u306F\u8ABF\u67FB\u66F8\u7B4910\u70B9\u3092\u542B\u3080\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u5024\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09",
      "2026\u5E74\u5EA6\u306F\u5FD7\u9858\u80051196\u30FB\u53D7\u9A13\u8005626"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/hou/index.html"
    ]
  },
  {
    "id": "tmu-hum",
    "univ": "\u6771\u4EAC\u90FD\u7ACB\u5927\u5B66",
    "univShort": "\u90FD\u7ACB\u5927",
    "faculty": "\u4EBA\u6587\u793E\u4F1A\u5B66\u90E8 \u4EBA\u6587\u5B66\u79D1",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u4EBA\u6587\u5B66\u79D1 \u524D\u671F",
    "quota": 48,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1310,
    "kyoteMax": 850,
    "nijiMax": 460,
    "kyoteBreakdown": "\u56FD100 \u82F1300\uFF08R240/L60\uFF09 \u5730\u516C\u30FB\u6570\u304B\u30893\u79D1\u76EE300 \u7406100 \u60C5\u583150",
    "kyoteNote": "\u82F1\u8A9E\u306E\u6BD4\u91CD\u304C\u5927\u304D\u3044",
    "nijiBreakdown": "\u56FD\u8A9E150\u30FB\u6570\u5B66\u307E\u305F\u306F\u5730\u6B74200\u30FB\u5C0F\u8AD6\u6587100\u30FB\u8ABF\u67FB\u66F8\u7B4910",
    "nijiNote": "\u5C0F\u8AD6\u6587\u3042\u308A",
    "results": [
      {
        "year": 2026,
        "min": 946.6,
        "avg": 985.76
      },
      {
        "year": 2025,
        "min": 968,
        "avg": 1006.3
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u82F1\u8A9E\u3067\u9AD8\u5F97\u70B9\u3092\u53D6\u308C\u308B\u4EBA",
      "\u5C0F\u8AD6\u6587\u30FB\u56FD\u8A9E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u5171\u30C6\u91CD\u8996\u578B\u306E\u5165\u8A66\u304C\u5408\u3046\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u4E88\u544A\u500D\u7387 \u7D046\u500D\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "2\u6B21\u6E80\u70B9\u306B\u306F\u8ABF\u67FB\u66F8\u7B4910\u70B9\u3092\u542B\u3080\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u5024\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/jinbunshakai/index.html"
    ]
  },
  {
    "id": "tmu-econ",
    "univ": "\u6771\u4EAC\u90FD\u7ACB\u5927\u5B66",
    "univShort": "\u90FD\u7ACB\u5927",
    "faculty": "\u7D4C\u6E08\u7D4C\u55B6\u5B66\u90E8 \u7D4C\u6E08\u7D4C\u55B6\u5B66\u79D1\uFF08\u4E00\u822C\u533A\u5206\uFF09",
    "category": "\u6587\u7CFB",
    "isMedical": false,
    "quotaLabel": "\u7D4C\u6E08\u7D4C\u55B6\u5B66\u79D1 \u524D\u671F \u4E00\u822C\u533A\u5206",
    "quota": 100,
    "quotaNote": "\u5225\u306B\u6570\u7406\u533A\u5206\u3042\u308A\uFF08\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6\uFF09",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 910,
    "kyoteMax": 500,
    "nijiMax": 410,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C100\uFF082\u79D1\u76EE\uFF09 \u740650 \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u56FD\u8A9E150\u30FB\u82F1\u8A9E100\u30FB\u6570\u5B66\u307E\u305F\u306F\u5730\u6B74150\u30FB\u8ABF\u67FB\u66F8\u7B4910",
    "nijiNote": "\u6570\u5B66\u3068\u5730\u6B74\u304B\u30891\u3064\u9078\u629E",
    "results": [
      {
        "year": 2026,
        "min": 624,
        "avg": 651.28
      },
      {
        "year": 2025,
        "min": 627.15,
        "avg": 654.68
      }
    ],
    "suitedFor": [
      "\u56FD\u8A9E\u8A18\u8FF0\u3067\u5F97\u70B9\u3067\u304D\u308B\u4EBA",
      "2\u6B21\u3067\u5730\u6B74\u304B\u6570\u5B66\u3092\u9078\u3073\u305F\u3044\u4EBA",
      "\u5171\u30C66\u6559\u79D1\u3067\u5B89\u5B9A\u3057\u3066\u53D6\u308C\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u4E88\u544A\u500D\u7387 \u7D046\u500D\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "2\u6B21\u6E80\u70B9\u306B\u306F\u8ABF\u67FB\u66F8\u7B4910\u70B9\u3092\u542B\u3080\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u5024\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/keizaikeiei/index.html"
    ]
  },
  {
    "id": "tmu-cs",
    "univ": "\u6771\u4EAC\u90FD\u7ACB\u5927\u5B66",
    "univShort": "\u90FD\u7ACB\u5927",
    "faculty": "\u30B7\u30B9\u30C6\u30E0\u30C7\u30B6\u30A4\u30F3\u5B66\u90E8 \u60C5\u5831\u79D1\u5B66\u79D1",
    "category": "\u60C5\u5831",
    "isMedical": false,
    "quotaLabel": "\u60C5\u5831\u79D1\u5B66\u79D1 \u524D\u671F",
    "quota": 40,
    "quotaNote": "\u30DE\u30CA\u30D3\u30B8\u30E7\u30F3 2027\u5E74\u5EA6",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1060,
    "kyoteMax": 450,
    "nijiMax": 610,
    "kyoteBreakdown": "\u56FD100 \u6570100 \u82F1100\uFF08R80/L20\uFF09 \u5730\u516C50 \u740650\uFF081\u79D1\u76EE\uFF09 \u60C5\u583150",
    "kyoteNote": "",
    "nijiBreakdown": "\u6570\u5B66200\u30FB\u82F1\u8A9E200\uFF08\u500B\u5225100\uFF0B\u5171\u30C6\u82F1\u8A9E\u63DB\u7B97\u307E\u305F\u306F\u5916\u90E8\u82F1\u8A9E\u691C\u5B9A100\uFF09\u30FB\u7406\u79D1200\u30FB\u8ABF\u67FB\u66F8\u7B4910",
    "nijiNote": "\u82F1\u8A9E\u306E\u3046\u3061100\u70B9\u306F\u5171\u30C6\u82F1\u8A9E\u307E\u305F\u306F\u5927\u5B66\u6307\u5B9A\u306E\u82F1\u8A9E\u8CC7\u683C\u3092\u9078\u629E",
    "results": [
      {
        "year": 2026,
        "min": 755.7,
        "avg": 802.3
      },
      {
        "year": 2025,
        "min": 789.9,
        "avg": 831.02
      }
    ],
    "suitedFor": [
      "2\u6B21\u306E\u6570\u5B66\u30FB\u7406\u79D1\u3067\u7A3C\u3052\u308B\u4EBA",
      "\u82F1\u8A9E\u8CC7\u683C\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA",
      "\u60C5\u5831\u79D1\u5B66\u3092\u90FD\u5185\u3067\u5B66\u3073\u305F\u3044\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u4E88\u544A\u500D\u7387 \u7D046\u500D\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "2\u6B21\u6E80\u70B9\u306B\u306F\u8ABF\u67FB\u66F8\u7B4910\u70B9\u3092\u542B\u3080\uFF08\u4EE4\u548C8\u5E74\u5EA6\u52DF\u96C6\u8981\u9805\uFF09",
      "2\u6B21610\u70B9\u306B\u306F\u82F1\u8A9E\u306E\u9078\u629E\u67A0100\u70B9\uFF08\u5171\u30C6\u82F1\u8A9E\u307E\u305F\u306F\u5916\u90E8\u691C\u5B9A\uFF09\u3092\u542B\u3081\u3066\u8A08\u4E0A",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u30FB\u500D\u7387\u306FKei-Net\u63B2\u8F09\u5024\uFF08\u500D\u7387\uFF1D\u53D7\u9A13\u8005\xF7\u5408\u683C\u8005\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/shisutemu/"
    ]
  },
  {
    "id": "kpum-med",
    "univ": "\u4EAC\u90FD\u5E9C\u7ACB\u533B\u79D1\u5927\u5B66",
    "univShort": "\u4EAC\u5E9C\u533B",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 92,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08\u6CB3\u5408\u587E\u63B2\u8F09\uFF09",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1100,
    "kyoteMax": 500,
    "nijiMax": 600,
    "kyoteBreakdown": "\u56FD100 \u5730\u6B74\u516C\u6C1150(1\u79D1\u76EE) \u6570100 \u7406100(2\u79D1\u76EE) \u5916100 \u60C5\u583150\uFF08\u8A08500\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F500\u70B9\u6E80\u70B9",
    "nijiBreakdown": "\u6570200\u30FB\u7406200(2\u79D1\u76EE)\u30FB\u5916200 \uFF0B\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5",
    "nijiNote": "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09\u3002\u56FD\u8A9E\u306A\u3057",
    "results": [
      {
        "year": 2026,
        "min": 750,
        "avg": 797.8
      },
      {
        "year": 2025,
        "min": 703,
        "avg": 763.4
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u30682\u6B21\u3092\u30D0\u30E9\u30F3\u30B9\u826F\u304F\u53D6\u308C\u308B\u4EBA",
      "\u6570\u30FB\u7406\u30FB\u82F1\u306E\u8A18\u8FF0\u304C\u5F97\u610F\u306A\u4EBA",
      "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u3067\u9069\u6027\u3092\u793A\u305B\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D043\u500D\uFF082026\u5E74\u5EA6\u306F\u5B9F\u65BD\u30012025\u5E74\u5EA6\u306F\u5B9F\u65BD\u305B\u305A\uFF09",
      "\u5C0F\u8AD6\u6587\u306F\u9762\u63A5\u306E\u8CC7\u6599\u3068\u3057\u3066\u8ABF\u67FB\u66F8\u7B49\u3068\u4F75\u305B\u3066\u7528\u3044\u308B\u3002\u9762\u63A5\u306E\u7D50\u679C\u306B\u3088\u308A\u3001\u5B66\u529B\u8A66\u9A13\u306E\u6210\u7E3E\u306B\u304B\u304B\u308F\u3089\u305A\u4E0D\u5408\u683C\u3068\u306A\u308B\u3053\u3068\u304C\u3042\u308B\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u8981\u9805\u8A18\u8F09\uFF09",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F1100\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF08\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u3001\u7B2C2\u6BB5\u968E\u9078\u629C\u5408\u683C\u8005\uFF09",
      "\u5FD7\u9858\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5FD7\u9858\u8005\u6570309\u4EBA\xF7\u52DF\u96C6\u4EBA\u54E193\u4EBA\u3067\u7B97\u51FA"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1600/general/border_rate",
      "https://search.keinet.ne.jp/1600/general/exam_subject",
      "https://search.keinet.ne.jp/1600/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1180/subject/?facultyID=005"
    ]
  },
  {
    "id": "kpum-nurs",
    "univ": "\u4EAC\u90FD\u5E9C\u7ACB\u533B\u79D1\u5927\u5B66",
    "univShort": "\u4EAC\u5E9C\u533B",
    "faculty": "\u533B\u5B66\u90E8 \u770B\u8B77\u5B66\u79D1",
    "category": "\u770B\u8B77\u30FB\u4FDD\u5065",
    "isMedical": false,
    "quotaLabel": "\u4E00\u822C\u9078\u629C \u524D\u671F\u65E5\u7A0B",
    "quota": 45,
    "quotaNote": "2027\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\uFF08\u6CB3\u5408\u587E\u63B2\u8F09\uFF09",
    "hensachi": 50,
    "kyoteRate": 63,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 1e3,
    "nijiMax": 300,
    "kyoteBreakdown": "\u56FD200 \u5730\u6B74\u516C\u6C11100(1\u79D1\u76EE) \u6570200 \u7406200 \u5916200 \u60C5\u5831100\uFF08\u8A081000\uFF09",
    "kyoteNote": "\u5171\u30C6\u306F1000\u70B9\u6E80\u70B9\uFF08\u5171\u30C6\u6BD4\u7387\u304C\u9AD8\u3044\uFF09",
    "nijiBreakdown": "\u5916150\u30FB\u7DCF\u5408\u554F\u984C150 \uFF0B\u9762\u63A5",
    "nijiNote": "\u9762\u63A5\u3042\u308A\uFF08\u914D\u70B9\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 813,
        "avg": 900.6
      },
      {
        "year": 2025,
        "min": 892,
        "avg": 948.6
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u3067\u9AD8\u5F97\u70B9\u3092\u5B89\u5B9A\u3057\u3066\u53D6\u308C\u308B\u4EBA",
      "\u82F1\u8A9E\u3068\u7DCF\u5408\u554F\u984C\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u770B\u8B77\u8077\u3092\u5FD7\u671B\u3057\u3066\u3044\u308B\u4EBA"
    ],
    "footnotes": [
      "\u7B2C1\u6BB5\u968E\u9078\u629C: \u6CB3\u5408\u587E\u63B2\u8F09\u3067\u306F\u7D043\u500D",
      "\u5171\u30C6\u79D1\u76EE\u5225\u914D\u70B9\u306F\u6CB3\u5408\u587E\u63B2\u8F09\u306E\u307F\u3067\u78BA\u8A8D\u3002\u8981\u9805\u539F\u672C\u3067\u8981\u78BA\u8A8D",
      "\u5408\u683C\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F1300\u70B9\u6E80\u70B9\u30D9\u30FC\u30B9\uFF08\u6CB3\u5408\u587EKei-Net\u63B2\u8F09\u3001\u7B2C2\u6BB5\u968E\u9078\u629C\u5408\u683C\u8005\uFF09",
      "\u5FD7\u9858\u500D\u7387\u306F2026\u5E74\u5EA6\u306E\u5FD7\u9858\u8005\u657054\u4EBA\xF7\u52DF\u96C6\u4EBA\u54E145\u4EBA\u3067\u7B97\u51FA"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1600/general/border_rate",
      "https://search.keinet.ne.jp/1600/general/exam_subject",
      "https://search.keinet.ne.jp/1600/general/exam_result"
    ]
  },
  {
    "id": "naramed-med",
    "univ": "\u5948\u826F\u770C\u7ACB\u533B\u79D1\u5927\u5B66",
    "univShort": "\u5948\u826F\u533B",
    "faculty": "\u533B\u5B66\u90E8 \u533B\u5B66\u79D1\uFF08\u524D\u671F\uFF09",
    "category": "\u533B",
    "isMedical": true,
    "quotaLabel": "\u533B\u5B66\u79D1 \u524D\u671F\u65E5\u7A0B",
    "quota": 22,
    "quotaNote": "2026\u5E74\u5EA6\u524D\u671F\u306E\u52DF\u96C6\u4EBA\u54E1\uFF08\u5F8C\u671F\u65E5\u7A0B\u306F53\u540D\uFF09",
    "hensachi": null,
    "kyoteRate": 86,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1e3,
    "kyoteMax": 900,
    "nijiMax": 100,
    "kyoteBreakdown": "\u56FD100 \u6570200 \u7406300(2\u79D1\u76EE) \u5916200(R150 L50) \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C1150",
    "kyoteNote": "\u5408\u8A08900\u70B9\uFF08\u5171\u30C6\u6BD4\u738790%\uFF09",
    "nijiBreakdown": "\u5C0F\u8AD6\u6587100\u30FB\u9762\u63A5",
    "nijiNote": "2\u6B21\u306F\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306E\u307F\uFF08\u5B66\u79D1\u8A66\u9A13\u306A\u3057\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 835,
        "avg": 855.48
      },
      {
        "year": 2025,
        "min": 817,
        "avg": 859.9
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u30679\u5272\u524D\u5F8C\u3092\u53D6\u308C\u308B\u4EBA",
      "2\u6B21\u306E\u5B66\u79D1\u8A66\u9A13\u3092\u907F\u3051\u305F\u3044\u4EBA",
      "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u306B\u81EA\u4FE1\u304C\u3042\u308B\u4EBA"
    ],
    "footnotes": [
      "2\u6B21\u306B\u5B66\u79D1\u8A66\u9A13\u304C\u306A\u3044\u305F\u3081\u6CB3\u5408\u587E\u30DC\u30FC\u30C0\u30FC\u504F\u5DEE\u5024\u306E\u8A2D\u5B9A\u306A\u3057",
      "\u7B2C1\u6BB5\u968E\u9078\u629C\u3092\u5B9F\u65BD\uFF08Kei-Net\u8868\u793A 730/900\u30FB15\u500D\u3001\u57FA\u6E96\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u30012025\u5E74\u5EA6\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1250/difficulty/",
      "https://search.keinet.ne.jp/1635/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/1250/border/",
      "https://passnavi.obunsha.co.jp/univ/1250/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2220/nyushi/heikin/",
      "https://www.naramed-u.ac.jp/university/nyushijoho/igakuka/documents/20260427_ippansenbatukekka.pdf"
    ]
  },
  {
    "id": "naramed-nurs",
    "univ": "\u5948\u826F\u770C\u7ACB\u533B\u79D1\u5927\u5B66",
    "univShort": "\u5948\u826F\u533B",
    "faculty": "\u533B\u5B66\u90E8 \u770B\u8B77\u5B66\u79D1\uFF08\u4E00\u822C\u67A0\uFF09",
    "category": "\u770B\u8B77\u30FB\u4FDD\u5065",
    "isMedical": false,
    "quotaLabel": "\u770B\u8B77\u5B66\u79D1 \u524D\u671F \u4E00\u822C\u67A0",
    "quota": 40,
    "quotaNote": "2026\u5E74\u5EA6\u52DF\u96C6\u4EBA\u54E1\u3002\u5225\u306B\u5730\u57DF\u67A010\u540D\uFF082\u6B21\u914D\u70B9\u304C\u7570\u306A\u308B\uFF09",
    "hensachi": null,
    "kyoteRate": 60,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 950,
    "kyoteMax": 750,
    "nijiMax": 200,
    "kyoteBreakdown": "\u56FD200 \u6570100(1\u79D1\u76EE) \u7406100(1\u79D1\u76EE) \u5916200 \u60C5\u583150 \u5730\u6B74\u30FB\u516C\u6C11100",
    "kyoteNote": "\u5408\u8A08750\u70B9\uFF08\u5171\u30C6\u6BD4\u738779%\uFF09",
    "nijiBreakdown": "\u5C0F\u8AD6\u6587100\u30FB\u9762\u63A5100",
    "nijiNote": "2\u6B21\u306F\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\uFF08\u9762\u63A5\u306B\u914D\u70B9\u3042\u308A\uFF09",
    "results": [
      {
        "year": 2026,
        "min": 613.5,
        "avg": 651.5
      },
      {
        "year": 2025,
        "min": 635,
        "avg": 676.3
      }
    ],
    "suitedFor": [
      "\u5171\u30C6\u4E2D\u5FC3\u3067\u52DD\u8CA0\u3057\u305F\u3044\u4EBA",
      "\u5C0F\u8AD6\u6587\u30FB\u9762\u63A5\u3067\u610F\u6B32\u3092\u4F1D\u3048\u3089\u308C\u308B\u4EBA",
      "\u770B\u8B77\u8077\u3092\u76EE\u6307\u3059\u4EBA"
    ],
    "footnotes": [
      "2\u6B21\u306B\u5B66\u79D1\u8A66\u9A13\u304C\u306A\u3044\u305F\u3081\u6CB3\u5408\u587E\u30DC\u30FC\u30C0\u30FC\u504F\u5DEE\u5024\u306E\u8A2D\u5B9A\u306A\u3057",
      "2\u6BB5\u968E\u9078\u629C\u306E\u4E88\u544A\u3042\u308A\uFF08Kei-Net\u8868\u793A 5\u500D\u3001\u57FA\u6E96\u306F\u8981\u9805\u3067\u78BA\u8A8D\uFF09",
      "2026\u5E74\u5EA6\u306E\u6700\u4F4E\u70B9\u30FB\u5E73\u5747\u70B9\u306F\u5927\u5B66\u516C\u8868\u30012025\u5E74\u5EA6\u306F\u30D9\u30CD\u30C3\u30BB\u63B2\u8F09\u5024",
      "\u500D\u7387\u306F2026\u5E74\u5EA6 \u5FD7\u9858\u8005\u6570\xF7\u52DF\u96C6\u4EBA\u54E1\uFF08\u30D1\u30B9\u30CA\u30D3\u63B2\u8F09\u306E\u4EBA\u6570\u304B\u3089\u7B97\u51FA\uFF09"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1250/difficulty/",
      "https://search.keinet.ne.jp/1635/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/1250/border/",
      "https://passnavi.obunsha.co.jp/univ/1250/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2220/nyushi/heikin/",
      "https://naramed-u.ac.jp/university/nyushijoho/kangogakka/documents/r8ippankekka.pdf"
    ]
  }
];
var isMed = (e) => e.isMedical || e.category === "\u533B";
function nijiRatio(e) {
  const t = e.kyoteMax + e.nijiMax;
  if (!t) return null;
  return e.nijiMax / t * 100;
}
function latestResult(e) {
  const rs = [...e.results || []].sort((a, b) => b.year - a.year);
  return rs.find((r) => r.min != null) ?? rs[0] ?? null;
}
function requiredNiji(e, ratePct, min) {
  const m = min === void 0 ? latestResult(e)?.min ?? null : min;
  if (m == null || !e.nijiMax) return { status: "noData", points: null, pct: null, shownPoints: null, shownPct: null };
  const points = m - e.kyoteMax * (ratePct / 100);
  const pct2 = points / e.nijiMax * 100;
  let status = e.kyoteMax === 0 ? "noKyote" : "ok";
  if (pct2 <= 0) status = "kyoteOnly";
  else if (pct2 > 100) status = "impossible";
  return {
    status,
    points,
    pct: pct2,
    shownPoints: Math.min(Math.max(points, 0), e.nijiMax),
    shownPct: Math.min(Math.max(pct2, 0), 100)
  };
}
function lossRecovery(e, lossPct = 5) {
  const points = e.kyoteMax * (lossPct / 100);
  return { points, pct: e.nijiMax ? points / e.nijiMax * 100 : null };
}
function requiredRows(a, b, target) {
  const med2 = a && isMed(a) || b && isMed(b);
  const base = med2 ? [90, 85, 80] : [85, 80, 75];
  const set = new Set(base);
  set.add(target);
  return [...set].sort((x, y) => y - x);
}
var sign = (v, d = 1) => (v > 0 ? "+" : v < 0 ? "\u2212" : "\xB1") + Math.abs(v).toFixed(d);
function conclusion(a, b) {
  const nameA = `${a.univShort}${a.faculty.replace(/\s+/g, "")}`;
  const nameB = `${b.univShort}${b.faculty.replace(/\s+/g, "")}`;
  const hd = a.hensachi != null && b.hensachi != null ? a.hensachi - b.hensachi : null;
  const kd = a.kyoteRate != null && b.kyoteRate != null ? a.kyoteRate - b.kyoteRate : null;
  const bd = a.bairitsu != null && b.bairitsu != null ? a.bairitsu - b.bairitsu : null;
  let winner = null;
  if (hd != null && hd !== 0) winner = hd > 0 ? "A" : "B";
  else if (kd != null && kd !== 0) winner = kd > 0 ? "A" : "B";
  const s = winner === "B" ? -1 : 1;
  const absH = hd == null ? null : Math.abs(hd);
  let degree = "\u304C\u4E0A";
  if (absH != null && winner) degree = absH >= 2.5 ? "\u304C\u4E00\u6BB5\u4E0A" : absH > 0 ? "\u304C\u3084\u3084\u4E0A" : "\u304C\u3084\u3084\u4E0A\uFF08\u5171\u30C6\u57FA\u6E96\uFF09";
  const parts = [];
  if (hd != null) parts.push(`\u504F\u5DEE\u5024 ${sign(hd * s)}`);
  if (kd != null) parts.push(`\u5171\u30C6 ${sign(kd * s, 0)}%`);
  if (bd != null) parts.push(`\u500D\u7387 ${sign(bd * s)}`);
  const ra = nijiRatio(a), rb = nijiRatio(b);
  if (ra != null && rb != null) parts.push(`2\u6B21\u6BD4\u7387 ${ra.toFixed(1)}% vs ${rb.toFixed(1)}%`);
  return {
    winner,
    winnerName: winner === "A" ? nameA : winner === "B" ? nameB : null,
    lead: winner ? "\u7DCF\u5408\u96E3\u5EA6\u306F" : hd == null && kd == null ? "\u96E3\u6613\u5EA6\u30C7\u30FC\u30BF\u4E0D\u8DB3\u306E\u305F\u3081\u5224\u5B9A\u4FDD\u7559" : "\u7DCF\u5408\u96E3\u5EA6\u306F\u307B\u307C\u540C\u7B49",
    degree: winner ? degree : "",
    detail: parts.length ? `\uFF08${parts.join(" \uFF0F ")}\uFF09` : ""
  };
}

// test/calc.test.ts
var k = UNIVERSITY_DATA.find((e) => e.id === "kyoto-pharm");
var o = UNIVERSITY_DATA.find((e) => e.id === "osaka-pharm");
var fail = 0;
var eq = (name, got, want) => {
  const ok = got === want;
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FAIL"} ${name}: ${got}${ok ? "" : " (want " + want + ")"}`);
};
var pct = (r) => `${Math.round(r.points)} / ${r.pct.toFixed(1)}%`;
eq("\u4EAC\u5927 85%", pct(requiredNiji(k, 85)), "325 / 46.4%");
eq("\u4EAC\u5927 80%", pct(requiredNiji(k, 80)), "336 / 48.0%");
eq("\u4EAC\u5927 75%", pct(requiredNiji(k, 75)), "347 / 49.6%");
eq("\u962A\u5927 85%", pct(requiredNiji(o, 85)), "332 / 47.5%");
eq("\u962A\u5927 80%", pct(requiredNiji(o, 80)), "354 / 50.5%");
eq("\u962A\u5927 75%", pct(requiredNiji(o, 75)), "375 / 53.5%");
eq("\u4EAC\u5927 2025 80%", requiredNiji(k, 80, 551.23).pct.toFixed(1), "53.6");
eq("\u4EAC\u5927 5%\u5931\u70B9", `${lossRecovery(k).points.toFixed(2)} / ${lossRecovery(k).pct.toFixed(1)}`, "11.00 / 1.6");
eq("\u962A\u5927 5%\u5931\u70B9", `${lossRecovery(o).points.toFixed(2)} / ${lossRecovery(o).pct.toFixed(1)}`, "21.25 / 3.0");
eq("2\u6B21\u6BD4\u7387", `${nijiRatio(k).toFixed(1)} / ${nijiRatio(o).toFixed(1)}`, "76.1 / 62.2");
var c = conclusion(k, o);
eq("\u7D50\u8AD6", c.lead + c.winnerName + c.degree + c.detail, "\u7DCF\u5408\u96E3\u5EA6\u306F\u4EAC\u5927\u85AC\u5B66\u90E8\u304C\u4E00\u6BB5\u4E0A\uFF08\u504F\u5DEE\u5024 +2.5 \uFF0F \u5171\u30C6 +3% \uFF0F \u500D\u7387 +0.9 \uFF0F 2\u6B21\u6BD4\u7387 76.1% vs 62.2%\uFF09");
eq("swap\u7D50\u8AD6", (() => {
  const d = conclusion(o, k);
  return d.winner + d.winnerName;
})(), "B\u4EAC\u5927\u85AC\u5B66\u90E8");
eq("rows \u901A\u5E38+\u76EE\u6A1980", requiredRows(k, o, 80).join(","), "85,80,75");
eq("rows \u76EE\u6A1990\u8FFD\u52A0", requiredRows(k, o, 90).join(","), "90,85,80,75");
var med = { ...k, id: "m", isMedical: true };
eq("rows \u533B\u5B66\u79D1", requiredRows(med, o, 80).join(","), "90,85,80");
eq("\u7570\u5E38:\u5171\u30C6\u306E\u307F", requiredNiji({ ...k, results: [{ year: 2026, min: 150, avg: null }] }, 80).status, "kyoteOnly");
eq("\u7570\u5E38:\u5230\u9054\u4E0D\u53EF", requiredNiji({ ...k, results: [{ year: 2026, min: 950, avg: null }] }, 80).status, "impossible");
eq("\u5171\u30C60", requiredNiji({ ...k, kyoteMax: 0, totalMax: 700, results: [{ year: 2026, min: 400, avg: null }] }, 80).status, "noKyote");
eq("\u6700\u4F4E\u70B9\u306A\u3057", requiredNiji({ ...k, results: [] }, 80).status, "noData");
eq("null\u504F\u5DEE\u5024", conclusion({ ...k, hensachi: null, kyoteRate: null }, o).lead, "\u96E3\u6613\u5EA6\u30C7\u30FC\u30BF\u4E0D\u8DB3\u306E\u305F\u3081\u5224\u5B9A\u4FDD\u7559");
process.exit(fail ? 1 : 0);
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

html2canvas/dist/html2canvas.js:
  (*!
   * html2canvas 1.4.1 <https://html2canvas.hertzen.com>
   * Copyright (c) 2022 Niklas von Hertzen <https://hertzen.com>
   * Released under MIT License
   *)
  (*! *****************************************************************************
      Copyright (c) Microsoft Corporation.
  
      Permission to use, copy, modify, and/or distribute this software for any
      purpose with or without fee is hereby granted.
  
      THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
      REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
      AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
      INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
      LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
      OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
      PERFORMANCE OF THIS SOFTWARE.
      ***************************************************************************** *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/

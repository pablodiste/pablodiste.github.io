/*!
 * mktgtagmanager.js v1.0.3 - 06-06-2025
 * Copyright (c) 2025 PayPal
 */
(function() {
    "use strict";
    function getTimestamp() {
        return new Date().getTime();
    }
    function getNearestInt(num) {
        return Math.round(parseFloat(num)) || 0;
    }
    function clone(obj) {
        if (!obj || obj.constructor !== Object && obj.constructor !== Array) {
            return obj;
        }
        var cloneObject = obj.constructor();
        for (var key in obj) {
            cloneObject[key] = clone(obj[key]);
        }
        return cloneObject;
    }
    function merge(obj1, obj2) {
        obj1 = obj1 || {};
        obj2 = obj2 || {};
        var distObj = clone(obj1);
        for (var p in obj2) {
            try {
                if (obj2[p].constructor === Object && distObj[p] && distObj[p].constructor === Object) {
                    distObj[p] = merge(distObj[p], obj2[p]);
                } else {
                    distObj[p] = obj2[p];
                }
            } catch (e) {
                distObj[p] = obj2[p];
            }
        }
        return distObj;
    }
    function once(fn, context) {
        var result;
        return function() {
            if (fn) {
                result = fn.apply(context || this, arguments);
                fn = null;
            }
            return result;
        };
    }
    var messages = {};
    var lastUid = -1;
    window.PAYPAL = window.PAYPAL || {
        PubSub: {
            subscribe: function subscribe(message, func) {
                if (typeof func !== "function") {
                    return false;
                }
                message = typeof message === "symbol" ? message.toString() : message;
                if (!Object.prototype.hasOwnProperty.call(messages, message)) {
                    messages[message] = {};
                }
                var token = "uid_" + String(++lastUid);
                messages[message][token] = func;
                return token;
            }
        }
    };
    var PubSub = window.PAYPAL.PubSub;
    window.fpti = window.fpti || {};
    var noop = function noop() {};
    var emptyObject = function emptyObject() {
        return {};
    };
    if (typeof JSON === "undefined") {
        JSON = {};
        JSON.stringify = noop;
        JSON.parse = emptyObject;
        window.JSON = JSON;
    }
    var winPerformance = "performance" in window && window.performance || {};
    if (winPerformance && !winPerformance.now) {
        var timing = winPerformance.timing;
        winPerformance.now = function() {
            var now = getTimestamp() - (timing && timing.navigationStart || 0);
            return now > 0 ? now : 0;
        };
    }
    (function() {
        if (!String.prototype.trim) {
            String.prototype.trim = function() {
                return this.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
            };
        }
        if (!Array.prototype.indexOf) {
            Array.prototype.indexOf = function indexOf(member, startFrom) {
                if (this == null) {
                    throw new TypeError("Array.indexOf() - can't convert \"" + this + '" to object');
                }
                var index = isFinite(startFrom) ? Math.floor(startFrom) : 0;
                var that = this instanceof Object ? this : new Object(this);
                var length = isFinite(that.length) ? Math.floor(that.length) : 0;
                if (index >= length) {
                    return -1;
                }
                if (index < 0) {
                    index = Math.max(length + index, 0);
                }
                if (member === undefined) {
                    do {
                        if (index in that && that[index] === undefined) {
                            return index;
                        }
                    } while (++index < length);
                } else {
                    do {
                        if (that[index] === member) {
                            return index;
                        }
                    } while (++index < length);
                }
                return -1;
            };
        }
        if (!Array.prototype.forEach) {
            Array.prototype.forEach = function(callback) {
                var T;
                if (this == null) {
                    throw new TypeError("this is null or not defined");
                }
                var O = Object(this);
                var len = O.length >>> 0;
                if (typeof callback !== "function") {
                    throw new TypeError(callback + " is not a function");
                }
                if (arguments.length > 1) {
                    T = arguments[1];
                }
                var k = 0;
                while (k < len) {
                    if (k in O) {
                        var kValue = O[k];
                        callback.call(T, kValue, k, O);
                    }
                    k++;
                }
            };
        }
        if (!window.document.querySelectorAll) {
            document.querySelectorAll = function querySelectorAllPolyfill(r, c, i, j, a) {
                var d = document;
                var s = d.createStyleSheet();
                a = d.all;
                c = [];
                r = r.replace(/\[for\b/gi, "[htmlFor").split(",");
                for (i = r.length; i--; ) {
                    s.addRule(r[i], "k:v");
                    for (j = a.length; j--; ) {
                        a[j].currentStyle.k && c.push(a[j]);
                    }
                    s.removeRule(0);
                }
                return c;
            };
        }
    })();
    var HOST_NAME = window.location && window.location.hostname || "";
    var URL_PPOBJ = "https://www.paypalobjects.com";
    var ROOT_CN_DOMAIN = /\.cn$/;
    var laDataLayer = window.laDataLayer || {};
    var TENANT_NAME = laDataLayer.tenant_name || "";
    function isCN() {
        return !TENANT_NAME && ROOT_CN_DOMAIN.test(HOST_NAME);
    }
    if (isCN()) {
        URL_PPOBJ = "https://objects.paypal.cn";
    }
    var MKTCONF_JS = URL_PPOBJ + (isCN() ? "/martech/staging/tm/gopay/mktconf.js" : "/martech/staging/tm/paypal/mktconf.js");
    var IS_LOCALHOST = false;
    var MI_ERR = "MI_ERROR";
    var COOKIE_PREFS = "cookie_prefs";
    var COOKIE_ENFORCE_POLICY = "enforce_policy";
    var E = {
        BEACON: "pa.beacon",
        INIT: "pa.init",
        REPLAYBEACON: "pa.replay",
        AFTER_CONSENT_BEACON: "pa.afterConsent",
        REPLAYBEACON_MKT: "pa.replayMkt"
    };
    var COMP = "comp";
    var TENANT = "tenant_name";
    var TENANT_CORP = "corp";
    var CONSENT_MARKETING = "T";
    var SEARCH_PARAMS_ALLOWLIST = [ "locale.x", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "dclid", "gclid", "param", "fbclid", "gclsrc", "activate", "pid", "kid" ];
    var REDACT_REGEX_CHECK = {
        redactedEmail: /([a-z0-9_\-.+]+)@\w+(\.\w+)*/gi,
        redactedUSSSN: /\b\d{3}[ -.]\d{2}[ -.]\d{4}\b/g,
        redactedIPAddress: /(\d{1,3}(\.\d{1,3}){3}|[0-9A-F]{4}(:[0-9A-F]{4}){5}(::|(:0000)+))/gi,
        redactedZipCode: /((postcode=)|(zipcode=)|(zip=))[^&/?]+/gi,
        redactedUserName: /((username=)|(login=)|(userid))[^&/?]+/gi,
        redactedPassword: /((password=)|(passwd=)|(pass=))[^&/?]+/gi,
        redactedCredentials: /(login( cred(ential)?s| info(rmation)?)?|cred(ential)?s) ?:\s*\S+\s+\/?\s*\S+/gi,
        redactedVisaCreditCard: /\b4[0-9]{12}(?:[0-9]{3})?\b/gi,
        redactedDinersCard: /\b3(?:0[0-5]|[68][0-9])[0-9]{11}\b/gi,
        redactedMasterCard: /\b(?:5[1-5][0-9]{2}|222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)[0-9]{12}\b/gi,
        redactedAmexCard: /\b3[47][0-9]{13}\b/gi,
        redactedDiscoverCard: /\b6(?:011|5[0-9]{2})[0-9]{12}\b/gi,
        redactedTelNumber: /((tel=)|(telephone=)|(phone=)|(mobile=)|(mob=))[\d+\s][^&/?]+/gi,
        redactedName: /((firstname=)|(lastname=)|(surname=))[^&/?]+/gi
    };
    var SCRIPT_TAG = "script";
    function fireImagePixel(src) {
        if (!src || !(typeof window !== "undefined" && window.Image)) {
            return;
        }
        var t = new window.Image(0, 0);
        t.referrerPolicy = "no-referrer-when-downgrade";
        t.src = src;
    }
    function loadScript(url, callback, shouldInjectInHead, integrityAttribute, showWarningOnError) {
        if (!url) {
            return;
        }
        var firstScript = document.getElementsByTagName(SCRIPT_TAG)[0];
        var scriptTag = document.createElement(SCRIPT_TAG);
        scriptTag.setAttribute("crossorigin", "anonymous");
        scriptTag.onerror = function(error) {
            if (showWarningOnError) {
                console.warn("fail to load script: " + error.target.src);
            } else {
                throw new URIError("fail to load script: " + error.target.src);
            }
        };
        scriptTag.src = url;
        if (integrityAttribute && typeof integrityAttribute === "string" && integrityAttribute.substring(0, 3) === "sha") {
            scriptTag.setAttribute("integrity", integrityAttribute);
        }
        if (callback) {
            var isLoaded = false;
            scriptTag.onreadystatechange = scriptTag.onload = function() {
                if (!isLoaded) {
                    callback();
                }
                isLoaded = true;
            };
        }
        if (shouldInjectInHead && firstScript) {
            firstScript.parentNode.insertBefore(scriptTag, firstScript);
        } else if (document.body) {
            document.body.appendChild(scriptTag);
        } else {
            onLoadListener(function() {
                document.body.appendChild(scriptTag);
            });
        }
    }
    function onLoadListener(callback) {
        callback = once(callback);
        if (document.readyState === "complete") {
            callback();
        } else {
            addListener(window, "load", callback);
            addListener(window, "DOMContentLoaded", function() {
                setTimeout(callback, 3e3);
            });
        }
    }
    function addListener(element, event, callback) {
        if (element) {
            if (element.addEventListener) {
                element.addEventListener(event, callback, false);
            } else if (element.attachEvent) {
                return element.attachEvent("on" + event, callback);
            }
        }
    }
    function removeListener(event, element, callback) {
        if (element) {
            if (element.removeEventListener) {
                element.removeEventListener(event, callback, false);
            } else if (element.detachEvent) {
                return element.detachEvent("on" + event, callback);
            }
        }
    }
    function getCookie(key) {
        var segments = document.cookie.split(";");
        for (var i = 0; i < segments.length; i++) {
            var segment = segments[i];
            while (segment.charAt(0) === " ") {
                segment = segment.substring(1, segment.length);
            }
            if (segment.indexOf(key + "=") === 0) {
                return segment.substring((key + "=").length, segment.length);
            }
        }
        return null;
    }
    var storages = {
        s: "sessionStorage",
        l: "localStorage"
    };
    function getStorage(s) {
        var store;
        try {
            store = window[storages[s]];
        } catch (e) {
            store = null;
        }
        return store;
    }
    function _getItem(store, key) {
        var value;
        if (store) {
            value = store.getItem(key);
        }
        return value;
    }
    function _setItem(storage, key, item) {
        if (!storage || !item) {
            return;
        }
        try {
            storage.setItem(key, item);
        } catch (e) {}
    }
    function getSessionItem(key) {
        return _getItem(getStorage("s"), key);
    }
    function setSessionItem(key, item) {
        _setItem(getStorage("s"), key, item);
    }
    function hasLocalStorage() {
        return !!getStorage("l");
    }
    function getProp(obj, path, defaultVal) {
        try {
            var separator = ".";
            var value = path.replace("[", separator).replace("]", "").split(separator).reduce(function(obj, prop) {
                var value = obj && obj[prop] ? obj[prop] : defaultVal;
                return value;
            }, obj);
            if (path.indexOf("laDataLayer") === 0) return value;
            return redactPIIObj(value);
        } catch (err) {
            return redactPIIObj(defaultVal);
        }
    }
    function constructUrl() {
        var url = getWindowProp("location.host") + getWindowProp("location.pathname");
        if (url && typeof url === "string") {
            if (url.indexOf("&") !== -1) {
                url = url.substring(0, url.indexOf("&") + 1);
            }
            url = url.replace(/\/$/, "");
        }
        return url;
    }
    function getWindowProp(path) {
        return getProp(window, path);
    }
    function getUrlSearchParams(searchParamAllowlist) {
        searchParamAllowlist = searchParamAllowlist || SEARCH_PARAMS_ALLOWLIST;
        var searchParam = {};
        var searchString = getWindowProp("location.search");
        if (searchString && searchParamAllowlist) {
            var pl = /\+/g;
            var search = /([^&=]+)=?([^&]*)/g;
            var decode = function decode(s) {
                return decodeURIComponent(s.replace(pl, " "));
            };
            var _searchString = searchString.substring(1);
            var match;
            while ((match = search.exec(_searchString)) !== null) {
                if (searchParamAllowlist.indexOf(match[1]) >= 0) {
                    searchParam[decode(match[1])] = decode(match[2]);
                }
            }
        }
        return searchParam;
    }
    function getSanatizedURL() {
        var location = window.location;
        var path = getWindowProp("location.pathname").replace(/\/$/, "") || "";
        var hash = getWindowProp("location.hash") || "";
        var queryString = location.search;
        if (queryString) {
            var searchParam = getUrlSearchParams();
            var filteredQueryString = convertObjectToString(searchParam, "=", "&");
            var search = filteredQueryString ? "?" + filteredQueryString : "";
            return location.protocol + "//" + location.hostname + path + search + hash;
        } else {
            if (path && path.indexOf("&") !== -1) {
                path = path.substr(0, path.indexOf("&"));
            }
            return location.protocol + "//" + location.hostname + path + hash;
        }
    }
    function convertObjectToString(object, coupler, separator) {
        coupler = coupler || "=";
        separator = separator || ",";
        var entries = [];
        for (var key in object) {
            entries.push([ key, object[key] ].join(coupler));
        }
        return entries.join(separator);
    }
    function valueFromMap(path, valueMap) {
        var val = getProp(window, path) || null;
        if (val) {
            val = val.toLowerCase();
            for (var key in valueMap) {
                if (val.indexOf(key) !== -1) {
                    return valueMap ? valueMap[key] : key;
                }
            }
        }
    }
    var redactPIIData = function redactPIIData(value) {
        var mktconf = window.mktconf;
        if (value === undefined || value === null || value === "") return "";
        var _redactRegEx = mktconf && mktconf.loadRedactRegEx ? mktconf.loadRedactRegEx() : REDACT_REGEX_CHECK;
        try {
            if (typeof value === "string") {
                for (var key in _redactRegEx) {
                    value = decodeURIComponent(value).replace(RegExp(_redactRegEx[key]), key);
                }
            } else if (typeof value === "boolean" || typeof value === "number") {
                return value;
            }
        } catch (e) {
            value = "REDACTED";
        }
        return value;
    };
    var redactPIIObj = function redactPIIObj(options) {
        if (typeof options !== "boolean") {
            if (options === null || options === undefined) {
                return "";
            }
            if (typeof options === "object" && !Array.isArray(options) && Object.keys(options).length === 0) {
                return {};
            }
            if (Array.isArray(options) && options.length === 0) {
                return [];
            }
        }
        try {
            if (options.constructor === Object) {
                for (var key in options) {
                    if (typeof options[key] === "object") {
                        options[key] = redactPIIObj(options[key]);
                    } else {
                        options[key] = redactPIIData(options[key]);
                    }
                }
            } else if (options.constructor === Array) {
                for (var i = 0; i < options.length; i++) {
                    options[i] = redactPIIData(options[i]);
                }
            } else if (options.constructor === String || options.constructor === Boolean || options.constructor === Number) {
                options = redactPIIData(options);
            }
        } catch (e) {
            options = "REDACTED";
        }
        return options;
    };
    Number.isInteger = Number.isInteger || function(value) {
        return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
    };
    function getDataField(field) {
        var fpti = window.fpti || {};
        var value;
        switch (field) {
          case "rsta":
          case "locale":
            value = fpti.rsta || fpti.locale;
            break;

          case "ccpg":
            value = getWindowProp("dataLayer.contentCountry") || fpti.ccpg || "";
            value = value.toLowerCase();
            break;

          case "pageType":
            value = getWindowProp("dataLayer.pageType");
            break;

          case "comp":
            value = fpti.comp || fpti.component || "";
            value = value.toLowerCase();
            break;

          case "cust":
            value = fpti.cust || fpti.encr_cust_id || fpti.cust_id || "";
            break;

          default:
            value = fpti[field];
        }
        return redactPIIObj(value) || "";
    }
    function updateDataLayer(key, value) {
        if (typeof key === "undefined") {
            return;
        }
        if (typeof value !== "undefined") {
            window.laDataLayer[key] = value;
        } else if (window.laDataLayer[key]) {
            delete window.laDataLayer[key];
        }
    }
    function enforcePolicy() {
        return !!decodeURIComponent(getCookie(COOKIE_ENFORCE_POLICY) || getWindowProp("fpti.ef_policy"));
    }
    function getConsents() {
        var consents;
        var cookie_prefs = decodeURIComponent(getCookie(COOKIE_PREFS) || getWindowProp("fpti.c_prefs"));
        if (cookie_prefs) {
            consents = {};
            cookie_prefs.split(",").map(function(p) {
                var keyval = p.split("=");
                consents[keyval[0]] = keyval[1];
                return keyval;
            });
        }
        return consents;
    }
    function consentOptOut(category) {
        var haveConsent = false;
        var consents = getConsents();
        if (!category) category = CONSENT_MARKETING;
        if (consents && +consents[category] === 1) {
            haveConsent = true;
        }
        return !haveConsent;
    }
    var LOAD_TIMEOUT = 1e4;
    var mktconf = {};
    var isMKTGConfigLoaded = false;
    var allVendorsInitialized = false;
    var needToFirePageView = false;
    var beaconLogs = [];
    var triggerBeaconAfterConsentFlag = false;
    var beforeConsentBeaconLogs = [];
    var vendorsAlreadyTriggered = {};
    loadScript(MKTCONF_JS, onMKTGConfigLoad, true, "", true);
    PubSub.subscribe(E.BEACON, miBeaconLogger);
    PubSub.subscribe(E.REPLAYBEACON_MKT, miBeaconLogger);
    if (!isExplicitCookieSet()) {
        PubSub.subscribe(E.BEACON, triggerAfterConsent);
    }
    function isExplicitCookieSet() {
        var cookie_prefs = getCookie(COOKIE_PREFS);
        var exp = /explicit/i;
        if (cookie_prefs && exp.test(cookie_prefs)) return true;
        return false;
    }
    function replayBeaconsAfterConsent() {
        beforeConsentBeaconLogs.forEach(function(beacon) {
            PubSub.publish(E.AFTER_CONSENT_BEACON, beacon);
        });
    }
    function triggerAfterConsent(msg, options) {
        if (!options || !options.data) return;
        if (options.data.e === "cl" && options.data.link === "acceptcookies") {
            setTimeout(function() {
                isMKTGConfigLoaded = false;
                allVendorsInitialized = false;
                needToFirePageView = true;
                triggerBeaconAfterConsentFlag = true;
                var consent = consentOptOut();
                updateDataLayer("consentOptOut", consent);
                mktgConfigInit();
            }, 500);
        }
        beforeConsentBeaconLogs.push(options);
    }
    function onMKTGConfigLoad() {
        mktconf = window.mktconf;
        if (mktconf) {
            mktgConfigInit();
            PubSub.subscribe(E.BEACON, initPageView);
            if (!isMKTGConfigLoaded) {
                PubSub.subscribe(E.INIT, mktgConfigInit);
                PubSub.subscribe(E.BEACON, mktgConfigInit);
            }
        }
    }
    function mktgConfigInit() {
        var comp = getDataField(COMP) || mktconf.initCompByURLPath() || TENANT_NAME;
        if (!comp) {
            var retry = 10;
            var retryHandler = setInterval(function() {
                comp = getDataField(COMP);
                if (comp) {
                    clearInterval(retryHandler);
                    mktgConfigInit();
                } else {
                    retry -= 1;
                    if (retry === 0) clearInterval(retryHandler);
                }
            }, 1e3);
        }
        if (comp && !isMKTGConfigLoaded) {
            isMKTGConfigLoaded = true;
            comp = comp.toLowerCase();
            var tags = mktconf.loadTags(comp);
            if (tags && !(HOST_NAME.indexOf("localhost") !== -1) || tags && IS_LOCALHOST) {
                loadVendorJs(comp, function() {
                    mktconf.fireState = mktconf.fireState || {};
                    allVendorsInitialized = true;
                    if (needToFirePageView) firePageView();
                    if (window.laDataLayer && !window.laDataLayer.gacook) {
                        var gaCookValue = window.laDataLayer.gacook || "";
                        updateDataLayer("gacook", gaCookValue);
                    }
                    init(tags);
                });
            }
        }
    }
    function loadVendorJs(comp, done) {
        var _ref = mktconf.loadJs && mktconf.loadJs(comp) || {}, vendors = _ref.vendors, vCount = _ref.vCount;
        function decrementCountAndCheckIfDone() {
            vCount = vCount - 1;
            if (vCount === 0) done();
        }
        vendors.forEach(function(vendor) {
            var vendorDefaultConfig = mktconf.loadVendorDefault && mktconf.loadVendorDefault(vendor) || {};
            vendorDefaultConfig.enforcePolicy = enforcePolicy();
            vendorDefaultConfig.mktConsentOptOut = consentOptOut(CONSENT_MARKETING);
            if (enableVendor(vendorDefaultConfig)) {
                doSetup(vendorDefaultConfig, function() {
                    decrementCountAndCheckIfDone();
                });
            } else {
                decrementCountAndCheckIfDone();
            }
        });
    }
    function doSetup(vendor, onComplete) {
        onComplete = once(onComplete);
        if (vendor && vendor.setup) {
            mktconf.vendorScriptsTracker = mktconf.vendorScriptsTracker || {};
            var preLScript = vendor.setup.preLoadScript || "";
            var scriptSrc = vendor.setup.scriptSrc || "";
            if (scriptSrc && preLScript) {
                preLScript(vendor, function(updatedVendorConfig) {
                    updatedVendorConfig ? setupScript(updatedVendorConfig, onComplete) : setupScript(vendor, onComplete);
                });
            } else {
                setupScript(vendor, onComplete);
            }
        } else {
            onComplete();
        }
        setTimeout(onComplete, LOAD_TIMEOUT);
    }
    function setupScript(vendor, onComplete) {
        var postLScript = vendor.setup.postLoadScript || "";
        var scriptSrc = vendor.setup.scriptSrc || "";
        var shouldInjectInHead = vendor.setup.shouldInjectInHead || false;
        var shouldLoadScriptInSequence = vendor.setup.shouldLoadScriptInSequence || false;
        if (scriptSrc) {
            if (scriptSrc.constructor === Array) {
                if (shouldLoadScriptInSequence) {
                    loadScriptInSequence(scriptSrc, function() {
                        postLScript ? postLScript(vendor, onComplete) : onComplete();
                    }, shouldInjectInHead);
                } else {
                    var scriptCount = scriptSrc.length;
                    scriptSrc.forEach(function(src) {
                        loadScript(src, function() {}, shouldInjectInHead, "", true);
                        scriptCount = scriptCount - 1;
                        if (scriptCount === 0) postLScript ? postLScript(vendor, onComplete) : onComplete();
                    });
                }
            } else {
                if (!mktconf.vendorScriptsTracker[scriptSrc]) {
                    mktconf.vendorScriptsTracker[scriptSrc] = "loading";
                    loadScript(scriptSrc, function() {
                        mktconf.vendorScriptsTracker[scriptSrc] = "loaded";
                        postLScript ? postLScript(vendor, onComplete) : onComplete();
                    }, shouldInjectInHead, "", true);
                } else if (mktconf.vendorScriptsTracker[scriptSrc] === "loading") {
                    var waitInterval = setInterval(function() {
                        if (mktconf.vendorScriptsTracker[scriptSrc] === "loaded") {
                            clearInterval(waitInterval);
                            postLScript ? postLScript(vendor, onComplete) : onComplete();
                        }
                    }, 1e3);
                } else {
                    postLScript ? postLScript(vendor, onComplete) : onComplete();
                }
            }
        } else {
            postLScript ? postLScript(vendor, onComplete) : onComplete();
        }
    }
    function loadScriptInSequence(scriptSrc, cb, shouldInjectInHead) {
        if (scriptSrc.length > 1) {
            loadScript(scriptSrc.shift(), function() {
                loadScriptInSequence(scriptSrc);
            }, shouldInjectInHead, "", true);
        } else {
            loadScript(scriptSrc.shift(), cb, false, "", true);
        }
    }
    function init(tags) {
        var _window;
        var fireState = ((_window = window) === null || _window === void 0 || (_window = _window.mktconf) === null || _window === void 0 ? void 0 : _window.fireState) || {};
        tags.forEach(function(tag) {
            fireState[tag] = tag in fireState ? fireState[tag] : false;
            var tagConfig = mktconf.loadTagConfig && mktconf.loadTagConfig(tag) || {};
            if (enableTag(tagConfig)) {
                var vendors = [];
                var _vendors = tagConfig.vendors ? tagConfig.vendors : [];
                _vendors.forEach(function(vendor) {
                    var defaultConfig = mktconf.loadVendorDefault && mktconf.loadVendorDefault(vendor.name) || {};
                    var vendorConfig = merge(defaultConfig, vendor);
                    if (enableVendor(vendorConfig)) {
                        if (triggerBeaconAfterConsentFlag && vendorsAlreadyTriggered[tag] && vendorsAlreadyTriggered[tag].indexOf(vendorConfig.name) !== -1) {
                            fireState[tag] = false;
                            return;
                        }
                        vendors.push(vendorConfig);
                    }
                });
                if (vendors.length) {
                    triggerTag({
                        id: tag,
                        trigger: tagConfig.trigger,
                        capture: tagConfig.capture,
                        vendors: vendors
                    });
                }
            }
        });
        if (triggerBeaconAfterConsentFlag) {
            replayBeaconsAfterConsent();
        }
        replayBeacons();
    }
    function triggerTag(tag) {
        var logJSError = PAYPAL.analytics.logJSError;
        var type = tag.trigger.type;
        var condition = tag.trigger.condition;
        function triggerTagOnFPTIMatch(msg, options) {
            if (options && options.data) {
                var data = options.data;
                tag.options = options;
                for (var key in condition) {
                    if (condition[key]) {
                        var re = new RegExp(condition[key], "i");
                        if (!re.test(data[key])) {
                            return;
                        }
                    }
                }
                fireImmediate(tag);
            }
        }
        if (!tag.trigger.hasOwnProperty("once")) tag.trigger.once = true;
        if (type === "fn") {
            var name = tag.trigger.name;
            fnMap(name) ? fnMap(name)(tag) : logJSError("Invalid trigger function", tag.trigger, MI_ERR);
        } else if (type === E.BEACON) {
            PubSub.subscribe(E.BEACON, triggerTagOnFPTIMatch);
            PubSub.subscribe(E.REPLAYBEACON, triggerTagOnFPTIMatch);
            if (triggerBeaconAfterConsentFlag) PubSub.subscribe(E.AFTER_CONSENT_BEACON, triggerTagOnFPTIMatch);
        } else if (type === "generic") {
            fireImmediate(tag);
        } else {
            logJSError("Invalid trigger type", tag.trigger, MI_ERR);
        }
    }
    function fireImmediate(tag) {
        var _window2;
        if (!checkSession(tag)) {
            return;
        }
        var tagId = tag.id;
        var fireState = (_window2 = window) === null || _window2 === void 0 || (_window2 = _window2.mktconf) === null || _window2 === void 0 ? void 0 : _window2.fireState;
        if (fireState && !fireState[tagId]) {
            var normalized = normalizeVars(tag);
            vendorsAlreadyTriggered[tagId] = vendorsAlreadyTriggered[tagId] || [];
            var vendorList = [];
            normalized.forEach(function(vendor) {
                if (vendor.triggerEvent) {
                    vendor.triggerEvent(vendor);
                } else {
                    var actionSrc = getImageSrc(vendor);
                    fireImagePixel(actionSrc);
                }
                if (vendorList.indexOf(vendor.name) === -1) vendorList.push(vendor.name);
            });
            vendorsAlreadyTriggered[tagId] = vendorList;
            fireState[tagId] = tag.trigger.once;
            if (/_pgv\b/.test(tagId)) {
                setSessionItem("mi.pageViewSent." + tagId, window.location.href);
            }
        }
    }
    function normalizeVars(tag) {
        var _vendors = clone(tag.vendors);
        _vendors.forEach(function(vendor) {
            var vars = vendor.vars;
            for (var key in vars) {
                if (vars.hasOwnProperty(key)) {
                    vars[key] = getValue(vars[key], tag.options);
                }
            }
        });
        return _vendors;
    }
    function enableTag(config) {
        return enable(config);
    }
    function enableVendor(config) {
        var shouldCheckForCookieConsent = true;
        if (config && config.hasOwnProperty("enableCookieConsent")) {
            shouldCheckForCookieConsent = config.enableCookieConsent;
        }
        if (shouldCheckForCookieConsent) {
            var category;
            if (config && config.consentCategory) {
                category = config.consentCategory;
            }
            if (consentOptOut(category)) {
                return false;
            }
        }
        return enable(config);
    }
    function enableVar(config) {
        return enable(config);
    }
    function enable(config) {
        if (config && !config.hasOwnProperty("enable")) {
            return true;
        }
        if (config && config.hasOwnProperty("enable")) {
            if (typeof config.enable === "boolean") {
                return config.enable;
            }
            var enableConfig = config.enable;
            if (enableConfig.constructor === Array) {
                for (var i = 0; i < enableConfig.length; i++) {
                    if (!testEnableConfig(enableConfig[i])) {
                        return false;
                    }
                }
            } else if (!testEnableConfig(enableConfig)) {
                return false;
            }
            return true;
        }
        return false;
    }
    function testEnableConfig(config) {
        var type = config.type;
        if (type === "fn") {
            var name = config.name;
            var args = config.args || [];
            return name && fnMap(name) ? fnMap(name).apply(null, args) : false;
        } else if (type === "var") {
            var match = config.match || [];
            for (var i = 0; i < match.length; i++) {
                var reText = match[i];
                var extractedValue = getWindowProp(config.key);
                var re = new RegExp(reText, "i");
                if (re.test(extractedValue)) return true;
            }
        }
    }
    function checkSession(tag) {
        var session = getProp(tag, "trigger.session");
        if (!(session && hasLocalStorage())) {
            return true;
        } else {
            var sKey = session.key;
            var sType = session.type;
            if (sKey && sType === "start" && !getSessionItem("mi." + sKey)) {
                setSessionItem("mi." + sKey, true);
                return true;
            } else if (sKey && sType === "end") {
                return !!getSessionItem("mi." + sKey);
            } else if (sKey && sType === "unset") {
                return !getSessionItem("mi." + sKey);
            }
        }
    }
    function initPageView(msg, data) {
        if (!data || !data.data) return;
        if (data.data.e !== "im") return;
        if (allVendorsInitialized) {
            firePageView();
        } else {
            needToFirePageView = true;
        }
    }
    function firePageView() {
        var tags = mktconf.loadPageViews ? mktconf.loadPageViews() : [];
        if (getDataField(TENANT) !== TENANT_CORP) {
            tags.forEach(function(tag) {
                if (getSessionItem("mi.pageViewSent." + tag) !== window.location.href) {
                    init([ tag ]);
                }
            });
        }
    }
    function getImageSrc(config) {
        var seperator = config.seperator || "&";
        var endpoint = config.endpoint;
        var url = "".concat(endpoint.scheme, "://").concat(endpoint.host).concat(endpoint.path);
        var vars = config.vars || {};
        var qs = Object.keys(vars).map(function(key) {
            var value;
            if (vars[key]) {
                value = key + "=" + vars[key];
            }
            return value;
        }).filter(Boolean).join(seperator);
        return url + qs;
    }
    function getValue(value, options) {
        if (!value) return;
        if (!enableVar(value)) return;
        if (typeof value === "string") {
            return value;
        }
        var type = value.type;
        if (type === "fn") {
            var name = value.name, _value$args = value.args, args = _value$args === void 0 ? [] : _value$args;
            return fnMap(name) ? fnMap(name).apply(null, args) : "";
        }
        var _value = getVarValue(value, options);
        if (type === "var") {
            return _value;
        }
        if (type === "int") {
            return getNearestInt(_value);
        }
    }
    function concatVarValue(concat, varVal) {
        if (!concat || typeof concat !== "object") {
            return varVal;
        }
        var append = concat.append || "";
        var prepend = concat.prepend || "";
        return prepend.concat(varVal, append);
    }
    function getVarValue(value, options) {
        var objMap = {
            data: options ? options.data : {}
        };
        var obj = value.obj || window;
        var path = value.path;
        var defaultVal = value.defaultVal || "";
        var concat = value.concat;
        var varVal = defaultVal;
        if (obj === "data") {
            obj = objMap[obj];
        }
        if (path && path.constructor === Array) {
            for (var i = 0; i < path.length; i++) {
                var propVal = getProp(obj, path[i]);
                if (propVal) {
                    varVal = propVal;
                    break;
                }
            }
        } else {
            varVal = getProp(obj, path, defaultVal);
        }
        return concatVarValue(concat, varVal);
    }
    function conditionalValue(condition, valueFn, valueMap) {
        var fnMapValueFn = fnMap(valueFn);
        var value = fnMapValueFn && fnMapValueFn();
        if (value && condition) {
            if (condition.constructor === Object && condition.constructor !== Array) {
                for (var key in condition) {
                    var found = value.match(condition[key]);
                    if (found && found[0]) {
                        return valueMap ? valueMap[key] : found[0];
                    }
                }
            } else if (condition.constructor === String) {
                var _found = value.match(condition);
                return _found ? _found[0] : null;
            } else {
                return null;
            }
        }
    }
    function mapValue(path, valueMap) {
        if (path && valueMap && valueMap.constructor === Object) {
            if (path.constructor === Array) {
                for (var i = 0; i < path.length; i++) {
                    var value = valueFromMap(path[i], valueMap);
                    if (value) {
                        return value;
                    }
                }
            } else if (path.constructor === String) {
                return valueFromMap(path, valueMap) || null;
            } else {
                return null;
            }
        }
    }
    function fireButtonClick(tag) {
        tag.trigger = {
            sel: "button[type=submit], input[type=submit]"
        };
        handleClick(tag);
    }
    function querySelector(selectors) {
        var element = window.document.querySelectorAll(selectors);
        element = element && element[0];
        return element;
    }
    function handleClick(tag) {
        var selector = getProp(tag, "trigger.sel");
        var el = querySelector(selector);
        var suppl = getProp(tag, "trigger.suppl.sel");
        var el_suppl = null;
        if (suppl) {
            for (var i = 0; i < suppl.length; i++) {
                el_suppl = el_suppl || querySelector(suppl[i]);
            }
        }
        if (el && (suppl && el_suppl || !suppl)) {
            var cb = function cb() {
                matchSuppl(tag);
                removeListener("click", el, cb);
            };
            addListener(el, "click", cb);
        } else {
            setTimeout(function() {
                handleClick(tag);
            }, 500);
        }
    }
    function matchSuppl(tag) {
        var selector = getProp(tag, "trigger.suppl.sel");
        if (selector) {
            if (selector.constructor === Array) {
                for (var i = 0; i < selector.length; i++) {
                    var el = querySelector(selector[i]);
                    if (el && el.checked) {
                        fireImmediate(tag);
                        break;
                    }
                }
            }
        } else {
            fireImmediate(tag);
        }
    }
    function eventClick(tag) {
        var selector = getProp(tag, "trigger.sel");
        var el = window.document.querySelectorAll(selector);
        if (el) {
            var _loop = function _loop(i) {
                var cb = function cb(event) {
                    var evnt = event.currentTarget;
                    mktconf.evntData = mktconf.evntData || {};
                    captureEvntAttr(tag, evnt);
                    removeListener("click", el[i], cb);
                };
                addListener(el[i], "click", cb);
            };
            for (var i = 0; i < el.length; i++) {
                _loop(i);
            }
        } else {
            setTimeout(function() {
                eventClick(tag);
            }, 500);
        }
    }
    function captureEvntAttr(tag, event) {
        var capture = getProp(tag, "capture");
        if (event) {
            var evntData = window.mktconf.evntData;
            evntData.hostname = event.hostname || "";
            evntData.pathname = event.pathname || "";
            evntData.href = event.href || "";
            evntData.className = event.className || "";
            evntData.id = event.id || "";
            evntData.textContent = event.textContent || "";
            if (capture && capture.constructor === Array) {
                for (var i = 0; i < capture.length; i++) {
                    evntData[capture[i]] = event.getAttribute(capture[i]) || event.innerHTML;
                }
            } else {
                evntData[capture] = event.getAttribute(capture) || event.innerHTML;
            }
            var email = evntData.href;
            if (email.match("^mailto:")) {
                email = email.split(":")[1].match("([^@]+)")[0];
                if (email) {
                    evntData.href = email;
                }
            }
            fireImmediate(tag);
        }
    }
    function matchPgTxt(tag) {
        var selector = getProp(tag, "trigger.sel");
        var reText = getProp(tag, "trigger.text");
        if (selector && reText) {
            var element = querySelector(selector);
            var statusMsg = element && element.textContent;
            var re = new RegExp(reText, "i");
            if (statusMsg && re.test(statusMsg)) {
                fireImmediate(tag);
            } else {
                setTimeout(function() {
                    matchPgTxt(tag);
                }, 500);
            }
        }
    }
    function matchUrl(tag) {
        var condition = getProp(tag, "trigger.condition");
        if (condition) {
            for (var key in condition) {
                if (condition[key]) {
                    var re = new RegExp(condition[key], "i");
                    if (!re.test(getWindowProp(key))) {
                        return;
                    }
                }
            }
            fireImmediate(tag);
        }
    }
    function fetchCountry() {
        var _getWindowProp;
        return getDataField("ccpg") || ((_getWindowProp = getWindowProp("__GLOBAL__.fptiBase.ccpg")) === null || _getWindowProp === void 0 ? void 0 : _getWindowProp.toLowerCase()) || null;
    }
    function fetchHostname() {
        return HOST_NAME;
    }
    function fetchTenantname() {
        return getDataField(TENANT) || "paypal";
    }
    function miBeaconLogger(msg, options) {
        if (!allVendorsInitialized) {
            if (options) beaconLogs.push(options);
        }
    }
    function replayBeacons() {
        beaconLogs.forEach(function(beacon) {
            PubSub.publish(E.REPLAYBEACON, beacon);
        });
    }
    function mrktConsentOptOut() {
        var consent = consentOptOut();
        return consent ? "1" : "0";
    }
    function isC2ToC3() {
        var cnRT = "https://www.paypal.cn";
        var redirectURI = fetchRedirectUrl();
        return (!!redirectURI && redirectURI.indexOf(cnRT) > -1).toString();
    }
    function isC2() {
        return (fetchCountry() === "c2").toString();
    }
    function fetchRedirectUrl() {
        var searchParam = getUrlSearchParams("redirect_uri");
        var redirectURI = searchParam.redirect_uri;
        if (!redirectURI) {
            redirectURI = getWindowProp("fpti.redirect_uri");
        }
        return redirectURI;
    }
    function fetchSanatizedURL() {
        return getSanatizedURL();
    }
    function fnMap(fnString) {
        return {
            constructUrl: constructUrl,
            fireImmediate: fireImmediate,
            encodeURIComponent: encodeURIComponent,
            fetchCountry: fetchCountry,
            fetchHostname: fetchHostname,
            fetchTenantname: fetchTenantname,
            conditionalValue: conditionalValue,
            mapValue: mapValue,
            mrktConsentOptOut: mrktConsentOptOut,
            fireButtonClick: fireButtonClick,
            matchPgTxt: matchPgTxt,
            matchUrl: matchUrl,
            matchSuppl: matchSuppl,
            handleClick: handleClick,
            eventClick: eventClick,
            isC2ToC3: isC2ToC3,
            isC2: isC2,
            fetchSanatizedURL: fetchSanatizedURL
        }[fnString];
    }
})();
var PAYPAL = window.PAYPAL || {};
(function () {
    'use strict';

    // Global constants
    var constants = {
      FNCLS: 'fnparams-dede7cc5-15fd-4c75-a9f4-36c430ee3a99',
      LS_P1_POST_COUNTS: 'fnp1_ct',
      LS_P2_POST_TIME: 'fnp2_t',
      LS_CORR_ID: 'fncorr_id',
      //page visibility counts
      PVC: 'pvc',
      PKC: 'pkc',
      FN_RELEASE_VERSION: '3.12.0-FP',
      //Beacon URL
      BEACON_BASE_URL: 'https://b.stats.paypal.com/v2/counter.cgi',
      //Iframe Load JS
      JS_URL: 'undefined',
      //External JS URL
      BROWSER_FEATURES_URL: 'https://cdn-latest.static.engineering.dev.paypalinc.com/qaRdaAssets/fraudnet/ext/bf.js',
      DFP_FEATURES_URL: 'https://cdn-latest.static.engineering.dev.paypalinc.com/qaRdaAssets/fraudnet/ext/dfp.js',
      MOUSE_MODEL_URL: 'https://www.paypalobjects.com/rdml/mm/sgmm.min.js',
      //PP API Endpoint
      SERVICE_BASE_URL: 'https://msmaster.qa.paypal.com:26595',
      LOAD_IFRAME_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/i',
      ERROR_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/b/e',
      W_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/b/w',
      POST1_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/b/p1',
      POST2_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/b/p2',
      POSTW_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/b/w',
      SERVICE_BASE_URL_C6: 'https://msmaster.qa.paypal.com:26595',
      POST3_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/b/p3',
      DOMAIN: 'https://msmaster.paypal.com',
      AUDIT_ENDPOINT: 'https://msmaster.qa.paypal.com:26595/v1/r/d/b/pa',
      SID_COOKIE_DOMAIN: '.qa.paypal.com',
      DDI_COOKIE_NAME: 'ddi_qa',
      PAYPAL_IFRAME_DOMAIN: /paypal\.com|cn/,
      PAYPAL_FIRST_PARTY_GEO_PARENT_DOMAIN: /^paypal\.cn$/,

      /* START.PP_NON_PROD_CODE */
      PAYPAL_FIRST_PARTY_TEST_ENV_PARENT_DOMAIN: /paypal\.(com|cn)$/,

      /* END.PP_NON_PROD_CODE */
      URL_PREFIX: 'https://c.',
      C6_URL_PREFIX: 'https://c6.',
      JS_URL_PREFIX: 'https://www.',
      PP_GEO_REGEX: /www\.msgeo\.qa\.paypal\.com|www\.paypal\.cn/,
      PP_FI_DMN_REGEX: /(^id.(xoom|venmo).com$)|(^id.sandbox.(xoom|venmo).com$)/,
      PP_GOPAY_REGEX: /www\.paypal\.cn/,
      INVALD_DMN_REGEX: /\//,
      URL_HTTPS_PREFIX: 'https://',
      PP_TESTENV_REGEX: /^www\.te-.*\.qa\.paypal\.(com|cn)$/,
      PP_TESTENV_FI_REGEX: /(^id\.msmaster\.qa\.(xoom|venmo)\.com$)|(^www\.te-.*\.qa\.(xoom|venmo)\.com$)/,
      FIRST_PARTY_URL_PREFIX: 'https://www.*',

      /* START.PP_NON_PROD_CODE */
      // Only these URL's are needed to be updated in GEO based env's before iframe load
      INITIAL_URL_KEYS: ['LOAD_IFRAME_ENDPOINT', 'SERVICE_BASE_URL', 'POST1_ENDPOINT', 'POST2_ENDPOINT', 'POST3_ENDPOINT', 'W_ENDPOINT', 'ERROR_ENDPOINT', 'AUDIT_ENDPOINT'],

      /* END.PP_NON_PROD_CODE */
      // Following URL's are updated after iframe is loaded so as to save time on iframe loading
      URL_KEYS: ['SERVICE_BASE_URL', 'ERROR_ENDPOINT', 'W_ENDPOINT', 'POST1_ENDPOINT', 'POST2_ENDPOINT', 'POSTW_ENDPOINT', 'POST3_ENDPOINT', 'DOMAIN', 'AUDIT_ENDPOINT']
    }; // cookie variables
    // TODO: rename  'sc-lst' to 'sc' later

    var SC_LOCAL_STORAGE = 'sc-lst';
    var DDI_LOCAL_STORAGE = 'ddi';
    var VID_LOCAL_STORAGE = 'v'; //vf is available on for first party traffic

    var VID_FIRST_PARTY_LOCAL_STORAGE = 'vf';
    var SID_COOKIE = 'rssk'; // risk session key

    var SID_COOKIE_EXPIRATION = 900;
    var DFP_DELAY_TIME = 100; // milliseconds

    var setURL = function setURL(key, value) {
      constants[key] = value;
    }; // Collect feature  Constants

    var CollectKeys;

    (function (CollectKeys) {
      CollectKeys["P1"] = "P1";
      CollectKeys["P2"] = "P2";
      CollectKeys["W_MM"] = "W_MM";
      CollectKeys["W_TD"] = "W_TD";
      CollectKeys["W_TS"] = "W_TS";
      CollectKeys["PA"] = "PA";
    })(CollectKeys || (CollectKeys = {})); // Error Info Constants


    var ErrorLocation;

    (function (ErrorLocation) {
      ErrorLocation["P1"] = "P1";
      ErrorLocation["P2"] = "P2";
      ErrorLocation["PA"] = "PA";
      ErrorLocation["PW"] = "PW";
      ErrorLocation["W"] = "W";
      ErrorLocation["AD"] = "AD";
      ErrorLocation["BC"] = "BC";
      ErrorLocation["FN"] = "FN";
      ErrorLocation["FI_MFA"] = "FI_MFA";
    })(ErrorLocation || (ErrorLocation = {}));

    var ErrorField;

    (function (ErrorField) {
      ErrorField["init"] = "init";
      ErrorField["tmPT"] = "tmPT";
      ErrorField["tmTH"] = "tmTH";
      ErrorField["tmHTE"] = "tmHTE";
      ErrorField["tb"] = "tb";
      ErrorField["ts"] = "ts";
      ErrorField["vm"] = "vm";
      ErrorField["tA"] = "tA";
      ErrorField["tB"] = "tB";
      ErrorField["tP1"] = "tP1";
      ErrorField["tP2"] = "tP2";
      ErrorField["tP1A"] = "tP1A";
      ErrorField["tP2A"] = "tP2A";
      ErrorField["tPA"] = "tPA";
      ErrorField["tPW"] = "tPW";
      ErrorField["gCF"] = "gCF";
      ErrorField["sHA"] = "sHA";
      ErrorField["tWA"] = "tWA";
      ErrorField["rC"] = "rC";
      ErrorField["rCb"] = "rCb";
      ErrorField["hMFPdmn"] = "hMFPdmn";
      ErrorField["hMFP"] = "hMFP";
      ErrorField["cAGD"] = "cAGD";
      ErrorField["bf"] = "bf";
      ErrorField["dfp"] = "dfp";
      ErrorField["sgmm"] = "sgmm";
      ErrorField["cCH"] = "cCH";
      ErrorField["igt"] = "igt";
      ErrorField["TNT"] = "TNT";
      ErrorField["pkc"] = "pkc";
    })(ErrorField || (ErrorField = {})); // Collect feature  Constants


    var TNT;

    (function (TNT) {
      TNT["paypal"] = "PP";
      TNT["xoom"] = "XM";
      TNT["venmo"] = "VN";
    })(TNT || (TNT = {}));

    var DeviceAuthenticatorStates;

    (function (DeviceAuthenticatorStates) {
      DeviceAuthenticatorStates[DeviceAuthenticatorStates["API_UNSUPPORTED"] = 0] = "API_UNSUPPORTED";
      DeviceAuthenticatorStates[DeviceAuthenticatorStates["AVAILABLE"] = 1] = "AVAILABLE";
      DeviceAuthenticatorStates[DeviceAuthenticatorStates["UNAVAILABLE"] = 2] = "UNAVAILABLE";
      DeviceAuthenticatorStates[DeviceAuthenticatorStates["TIMEOUT"] = 3] = "TIMEOUT";
      DeviceAuthenticatorStates[DeviceAuthenticatorStates["ERROR"] = 4] = "ERROR";
    })(DeviceAuthenticatorStates || (DeviceAuthenticatorStates = {}));

    var PromiseStates;

    (function (PromiseStates) {
      PromiseStates[PromiseStates["INIT"] = 0] = "INIT";
      PromiseStates[PromiseStates["STARTED"] = 1] = "STARTED";
      PromiseStates[PromiseStates["COMPLETED"] = 2] = "COMPLETED";
    })(PromiseStates || (PromiseStates = {}));

    var WebIntegrationTypes;

    (function (WebIntegrationTypes) {
      WebIntegrationTypes[WebIntegrationTypes["IFRAME"] = 1] = "IFRAME";
      WebIntegrationTypes[WebIntegrationTypes["WEB_REDIRECT"] = 2] = "WEB_REDIRECT";
    })(WebIntegrationTypes || (WebIntegrationTypes = {}));

    function _typeof(obj) {
      "@babel/helpers - typeof";

      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) {
        return typeof obj;
      } : function (obj) {
        return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
      }, _typeof(obj);
    }

    function _defineProperty(obj, key, value) {
      if (key in obj) {
        Object.defineProperty(obj, key, {
          value: value,
          enumerable: true,
          configurable: true,
          writable: true
        });
      } else {
        obj[key] = value;
      }

      return obj;
    }

    function _extends() {
      _extends = Object.assign || function (target) {
        for (var i = 1; i < arguments.length; i++) {
          var source = arguments[i];

          for (var key in source) {
            if (Object.prototype.hasOwnProperty.call(source, key)) {
              target[key] = source[key];
            }
          }
        }

        return target;
      };

      return _extends.apply(this, arguments);
    }

    function _slicedToArray(arr, i) {
      return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
    }

    function _toConsumableArray(arr) {
      return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
    }

    function _arrayWithoutHoles(arr) {
      if (Array.isArray(arr)) return _arrayLikeToArray(arr);
    }

    function _arrayWithHoles(arr) {
      if (Array.isArray(arr)) return arr;
    }

    function _iterableToArray(iter) {
      if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
    }

    function _iterableToArrayLimit(arr, i) {
      var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];

      if (_i == null) return;
      var _arr = [];
      var _n = true;
      var _d = false;

      var _s, _e;

      try {
        for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
          _arr.push(_s.value);

          if (i && _arr.length === i) break;
        }
      } catch (err) {
        _d = true;
        _e = err;
      } finally {
        try {
          if (!_n && _i["return"] != null) _i["return"]();
        } finally {
          if (_d) throw _e;
        }
      }

      return _arr;
    }

    function _unsupportedIterableToArray(o, minLen) {
      if (!o) return;
      if (typeof o === "string") return _arrayLikeToArray(o, minLen);
      var n = Object.prototype.toString.call(o).slice(8, -1);
      if (n === "Object" && o.constructor) n = o.constructor.name;
      if (n === "Map" || n === "Set") return Array.from(o);
      if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
    }

    function _arrayLikeToArray(arr, len) {
      if (len == null || len > arr.length) len = arr.length;

      for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];

      return arr2;
    }

    function _nonIterableSpread() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }

    function _nonIterableRest() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }

    /**
     * Class: AjaxRequest
     * ******************
     * Convenience wrapper class to handle all ajax requests.  Approximates jQuery's implementation for ease of use.
     * We support cross-domain requests (GET only) via the script tag hack.  Thus, there's a limit to the size, and
     * they must be asynchronous.
     *
     * @param options
     *
     * Options can include any of the following:
     *      type            (defaults to POST)
     *      contentType     (defaults to application/json)
     *      url             (defaults to empty string.)
     *      crossDomain     (whether the destination is same origin. defaults to true, automatically detected.)
     *      data            (payload to send. will be JSON-encoded automatically.)
     *      success         (callback function to call on successful request)
     *      error           (callback function to call on error)
     *      async           (whether to send asynchronously. defaults to true. n/a for crossDomain.)
     *
     * Typical Usage:
     *      new AjaxRequest({
     *          'type': 'POST',
     *          'url': 'http://example.com/',
     *          'data': payload,
     *			'success': function(xhr) {
     *				console.log('success!');
     *			},
     *			'error': function(xhr, err) {
     *				console.log('error on data send ', xhr, err);
     *			}
     *      }).send();
     */

    /*jslint browser:true */

    /*global window */
    //Adding Function.prototype.bind for browsers where it does not exist (older versions of IE)
    //Otherwise, callback will not work properly
    if (!Function.prototype.bind) {
      Function.prototype.bind = function (oThis) {

        if (typeof this !== 'function') {
          // closest thing possible to the ECMAScript 5 internal IsCallable function
          throw new TypeError('Function.prototype.bind - what is trying to be bound is not callable');
        }

        var aArgs = Array.prototype.slice.call(arguments, 1),
            fToBind = this,
            FNOP = function FNOP() {},
            fBound = function fBound() {
          return fToBind.apply(this instanceof FNOP && oThis ? this : oThis, aArgs.concat(Array.prototype.slice.call(arguments)));
        };

        FNOP.prototype = this.prototype;
        fBound.prototype = new FNOP();
        return fBound;
      };
    }

    var AjaxRequest = function AjaxRequest(options) {

      try {
        this.url = options.url || '';
        this.requestType = options.type || 'POST';
        this.contentType = options.contentType || 'application/text';
        this.async = options.hasOwnProperty('async') ? !!options.async : true;
        var currentLocation,
            rurl,
            key,
            parts,
            currentLocParts,
            connector,
            prepData = [],
            data = options.data; // Determine if a cross-domain request is in order (adapted from jQuery)
        // IE may throw an exception when accessing
        // a field from window.location if document.domain has been set

        try {
          currentLocation = location.href;
        } catch (e) {
          // Use the href attribute of an A element
          // since IE will modify it given document.location
          currentLocation = document.createElement('a');
          currentLocation.href = '';
          currentLocation = currentLocation.href;
        }

        rurl = /^([\w\+\.\-]+:)(?:\/\/([\^\/?#:]*)(?::(\d+))?)?/;
        currentLocParts = rurl.exec(currentLocation.toLowerCase()) || [];

        if (options.crossDomain !== undefined) {
          this.crossDomain = !!options.crossDomain;
        } else {
          parts = rurl.exec(this.url.toLowerCase());
          this.crossDomain = !!(parts && (parts[1] !== currentLocParts[1] || parts[2] !== currentLocParts[2] || (parts[3] || (parts[1] === 'http:' ? 80 : 443)) !== (currentLocParts[3] || (currentLocParts[1] === 'http:' ? 80 : 443))));
        }

        if (this.crossDomain) {
          this.requestType = 'GET';
        } // build the payload string if it isn't already a string


        if (_typeof(data) === 'object') {
          for (key in data) {
            if (data.hasOwnProperty(key)) {
              prepData.push(key + '=' + (typeof data[key] === 'string' ? data[key] : JSON.stringify(data[key])));
            }
          }

          data = prepData.join('&');
        }

        if (this.requestType === 'POST') {
          this.data = data;
        } else if (data) {
          connector = this.url.indexOf('?') === -1 ? '?' : '&';
          this.url += connector + data;
        }

        this.callbacks = {};

        if (options.hasOwnProperty('success')) {
          this.callbacks.success = options.success;
        }

        if (options.hasOwnProperty('error')) {
          this.callbacks.error = options.error;
        } // set up the regular XHR if we can; cross-domain requests will be set up in send()


        if (!this.crossDomain) {
          this.req = this.createXHR();

          if (this.req) {
            this.req.open(this.requestType, this.url, this.async);
            this.req.setRequestHeader('Content-Type', this.contentType);
            this.req.onreadystatechange = this.onReadyStateChangeHandler.bind(this);
          } else if (this.callbacks.hasOwnProperty('error')) {
            this.callbacks.error(this, new Error('Error creating XHR! ajax not supported?'));
          }
        }
      } catch (e1) {}

      return this;
    };
    /**
     * Public Interface
     */

    /**
     * Method: Send
     * Sends along the request immediately.
     */

    AjaxRequest.prototype.send = function () {

      return this.crossDomain ? this.sendCrossDomain() : this.sendSameDomain();
    };
    /**
     * Internal Implementation
     */

    /**
     * sendSameDomain
     * Simple wrapper on the XHttpRequest's send(), with our already-set data.
     */


    AjaxRequest.prototype.sendSameDomain = function () {

      try {
        this.req.withCredentials = true;
        this.req.send(this.data);
      } catch (e) {
        if (typeof this.callbacks.error === 'function') {
          this.callbacks.error(this, new Error('Exception on send'));
        }
      }
    };
    /**
     * sendCrossDomain
     * For non-XHR requests only, where we're setting up a script tag to send along data.
     */


    AjaxRequest.prototype.sendCrossDomain = function () {

      try {
        // This transport only deals with cross domain requests
        var script = document.createElement('script'),
            head = document.head || document.getElementsByTagName('head')[0] || document.documentElement;
        script.async = 'async';
        script.src = this.url; // Attach handlers for all browsers

        script.onload = script.onreadystatechange = function (x, isAbort) {
          if (isAbort || !script.readyState || /loaded|complete/.test(script.readyState)) {
            // Handle memory leak in IE
            script.onload = script.onreadystatechange = null; // Remove the script

            if (head && script.parentNode) {
              head.removeChild(script);
            } // Dereference the script


            script = undefined; // Callback if not abort

            if (!isAbort && typeof this.callbacks.success === 'function') {
              this.callbacks.success(this);
            }
          }
        }.bind(this); // Use insertBefore instead of appendChild to circumvent an IE6 bug.
        // This arises when a base node is used (#2709 and #4378).


        head.insertBefore(script, head.firstChild);
      } catch (e) {
        if (typeof this.callbacks.error === 'function') {
          this.callbacks.error(this, new Error('Exception on send'));
        }
      }
    };
    /**
     * getXHR
     * Simple wrapper to return the raw xhr object
     */


    AjaxRequest.prototype.getXHR = function () {

      return this.req;
    };
    /**
     * onReadyStateChangeHandler
     * directs calling of either the success or error callbacks once the readyState has changed to DONE
     */


    AjaxRequest.prototype.onReadyStateChangeHandler = function () {

      if (this.req.readyState === 4) {
        // Error
        if (this.req.error && this.callbacks.hasOwnProperty('error')) {
          this.callbacks.error(this, this.req.error);
        } else if (this.req.status === 0 && this.callbacks.hasOwnProperty('error')) {
          this.callbacks.error(this, new Error('0: Interrupted'));
        } else if (this.req.status === 404 && this.callbacks.hasOwnProperty('error')) {
          this.callbacks.error(this, new Error('404: Not Found'));
        } else if (this.req.status === 200 && this.callbacks.hasOwnProperty('success')) {
          //Adding line below for IE8 and legacy BML flows
          //there is an incompatibility/bug in older IE versions
          if (this.req.response === undefined) {
            try {
              this.req.response = this.req.responseText;
            } catch (err) {//Callback is not supported in IE6
            }
          }

          this.callbacks.success(this);
        }
      }
    }; // Convenience methods to create xhrs
    // Adapted from jQuery


    AjaxRequest.prototype.createXHR = function () {

      return this.standardXHR() || this.activeXHR();
    };

    AjaxRequest.prototype.standardXHR = function () {

      try {
        return new window.XMLHttpRequest();
      } catch (e) {}
    };

    AjaxRequest.prototype.activeXHR = function () {

      try {
        return new window.ActiveXObject('Microsoft.XMLHTTP');
      } catch (e) {}
    };

    /**
     * Entry point for collecing error while script runs
     * @function
     *
     * @param {Error} error
     * @param {Utils} utils
     * @param {string} flow - function name where triggerError was invoked
     */

    var triggerError = function triggerError(error, utils, field, location) {
      console.log('%c-> entering triggerError', 'background: #222; color: #bada55');
      var currentDomain = document.location.protocol + '//' + document.domain;

      if (currentDomain === constants.DOMAIN) {
        // fire POST call
        triggerErrorPOST(error, utils, field, location);
      } else {
        // fire GET call to avoid CSRF exception
        triggerErrorGET(error, utils, field, location);
      }
    };
    /**
     * get URL
     * @function
     *
     * @param {Utils} utils
     * @return {string | undefined} returns url
     */

    var getUrl = function getUrl(utils) {
      var _a, _b;

      var url;
      url = ((_a = utils.configuration) === null || _a === void 0 ? void 0 : _a.u) || ((_b = utils.configuration) === null || _b === void 0 ? void 0 : _b.url) || document.URL;

      if (url) {
        url = url.substring(0, 50);
      }

      return url;
    };
    /**
     * Trigger POST call as there is no CSRF exception
     * @function
     *
     * @param error
     */


    var triggerErrorPOST = function triggerErrorPOST(error, utils, field, location) {
      var _a, _b, _c;

      new AjaxRequest({
        type: 'POST',
        contentType: 'application/json',
        url: constants.ERROR_ENDPOINT,
        data: JSON.stringify({
          appId: (_a = utils.configuration) === null || _a === void 0 ? void 0 : _a.appId,
          correlationID: (_b = utils.configuration) === null || _b === void 0 ? void 0 : _b.correlationId,
          ed: [{
            location: location,
            field: field,
            issue: 'e=' + encodeURIComponent(error === null || error === void 0 ? void 0 : error.message) + '&stack=' + encodeURIComponent(error === null || error === void 0 ? void 0 : error.stack) + '&url=' + getUrl(utils)
          }],
          rvr: constants.FN_RELEASE_VERSION,
          ua: navigator.userAgent,
          wv: (_c = utils.configuration) === null || _c === void 0 ? void 0 : _c.wv
        })
      }).send();
    };
    /**
     * Trigger GET call to avoid CSRF exception
     * @function
     *
     * @param error
     */


    var triggerErrorGET = function triggerErrorGET(error, utils, field, location) {
      var _a, _b, _c;

      var script = document.createElement('script');
      var errorDetail = [{
        location: location,
        field: field,
        issue: 'e=' + (error === null || error === void 0 ? void 0 : error.message) + '&stack=' + (error === null || error === void 0 ? void 0 : error.stack) + '&url=' + getUrl(utils)
      }];
      var src = constants.ERROR_ENDPOINT + '?appId=' + encodeURIComponent((_a = utils.configuration) === null || _a === void 0 ? void 0 : _a.appId) + '&correlationID=' + ((_b = utils.configuration) === null || _b === void 0 ? void 0 : _b.correlationId) + '&ed=' + encodeURIComponent(JSON.stringify(errorDetail)) + '&rvr=' + constants.FN_RELEASE_VERSION + '&ua=' + navigator.userAgent + '&wv=' + ((_c = utils.configuration) === null || _c === void 0 ? void 0 : _c.wv);
      script.src = src;
      document.body.appendChild(script);
    };

    /**
     * Collects navigator userAgentData getHighEntropyValues API.
     * @function
     *
     */

    var collectClientHints = function collectClientHints(utils) {
      var _a;

      if (!window || !window.navigator) {
        return;
      }

      var navigator = window.navigator;

      try {
        if (navigator.userAgentData) {
          var hints = ['architecture', 'bitness', 'mobile', 'model', 'platform', 'platformVersion', 'uaFullVersion', 'fullVersionList'];
          (_a = navigator.userAgentData) === null || _a === void 0 ? void 0 : _a.getHighEntropyValues(hints).then(function (ch) {
            console.log('collectClientHints getHighEntropyValues data ', ch.toString());
            utils.configuration.ch = ch;
          });
        }
      } catch (err) {
        triggerError(err, utils, ErrorField.cCH, ErrorLocation.FN);
      }
    };

    /**
     * MIT License
     *
     * Copyright (c) 2023 Joe Rutkowski
     *
     * Permission is hereby granted, free of charge, to any person obtaining a copy
     * of this software and associated documentation files (the "Software"), to deal
     * in the Software without restriction, including without limitation the rights
     * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
     * copies of the Software, and to permit persons to whom the Software is
     * furnished to do so, subject to the following conditions:
     *
     * The above copyright notice and this permission notice shall be included in all
     * copies or substantial portions of the Software.
     *
     * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
     * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
     * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
     * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
     * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
     * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
     * SOFTWARE.
     * detectIncognito v1.3.0 - (c) 2022 Joe Rutkowski <Joe@dreggle.com> (https://github.com/Joe12387/detectIncognito)
     *
     **/

    /* eslint-disable  @typescript-eslint/no-explicit-any */
    var detectIncognito = function detectIncognito() {
      return new Promise(function (resolve, reject) {
        var browserName = 'Unknown';

        function __callback(isPrivate) {
          resolve({
            isPrivate: isPrivate,
            browserName: browserName
          });
        }

        function identifyChromium() {
          var ua = navigator.userAgent;

          if (ua.match(/Chrome/)) {
            if (navigator.brave !== undefined) {
              return 'Brave';
            } else if (ua.match(/Edg/)) {
              return 'Edge';
            } else if (ua.match(/OPR/)) {
              return 'Opera';
            }

            return 'Chrome';
          } else {
            return 'Chromium';
          }
        }

        function assertEvalToString(value) {
          return value === eval.toString().length;
        }

        function isSafari() {
          var v = navigator.vendor;
          return v !== undefined && v.indexOf('Apple') === 0 && assertEvalToString(37);
        }

        function isChrome() {
          var v = navigator.vendor;
          return v !== undefined && v.indexOf('Google') === 0 && assertEvalToString(33);
        }

        function isFirefox() {
          return document.documentElement !== undefined && document.documentElement.style.MozAppearance !== undefined && assertEvalToString(37);
        }

        function isMSIE() {
          return navigator.msSaveBlob !== undefined && assertEvalToString(39);
        }
        /**
         * Safari (Safari for iOS & macOS)
         **/


        function newSafariTest() {
          var tmp_name = String(Math.random());

          try {
            var db = window.indexedDB.open(tmp_name, 1);

            db.onupgradeneeded = function (i) {
              var _a; //const res = i.target?.result;


              var target = i.target; //<-- This (any) will tell compiler to shut up!

              var res = target === null || target === void 0 ? void 0 : target.result;

              try {
                res.createObjectStore('test', {
                  autoIncrement: true
                }).put(new Blob());

                __callback(false);
              } catch (e) {
                var message = e;

                if (e instanceof Error) {
                  message = (_a = e.message) !== null && _a !== void 0 ? _a : e;
                }

                if (typeof message !== 'string') {
                  return __callback(false);
                }

                var matchesExpectedError = /BlobURLs are not yet supported/.test(message);
                return __callback(matchesExpectedError);
              } finally {
                res.close();
                window.indexedDB.deleteDatabase(tmp_name);
              }
            };
          } catch (e) {
            return __callback(false);
          }
        }

        function oldSafariTest() {
          var openDB = window.openDatabase;
          var storage = window.localStorage;

          try {
            openDB(null, null, null, null);
          } catch (e) {
            return __callback(true);
          }

          try {
            storage.setItem('test', '1');
            storage.removeItem('test');
          } catch (e) {
            return __callback(true);
          }

          return __callback(false);
        }

        function safariPrivateTest() {
          if (navigator.maxTouchPoints !== undefined) {
            newSafariTest();
          } else {
            oldSafariTest();
          }
        }
        /**
         * Chrome
         **/


        function getQuotaLimit() {
          var w = window;

          if (w.performance !== undefined && w.performance.memory !== undefined && w.performance.memory.jsHeapSizeLimit !== undefined) {
            return performance.memory.jsHeapSizeLimit;
          }

          return 1073741824;
        } // >= 76


        function storageQuotaChromePrivateTest() {
          navigator.webkitTemporaryStorage.queryUsageAndQuota(function (_, quota) {
            var quotaInMib = Math.round(quota / (1024 * 1024));
            var quotaLimitInMib = Math.round(getQuotaLimit() / (1024 * 1024)) * 2;

            __callback(quotaInMib < quotaLimitInMib);
          }, function (e) {
            reject(new Error('detectIncognito somehow failed to query storage quota: ' + e.message));
          });
        } // 50 to 75


        function oldChromePrivateTest() {
          var fs = window.webkitRequestFileSystem;

          var success = function success() {
            __callback(false);
          };

          var error = function error() {
            __callback(true);
          };

          fs(0, 1, success, error);
        }

        function chromePrivateTest() {
          if (self.Promise !== undefined && self.Promise.allSettled !== undefined) {
            storageQuotaChromePrivateTest();
          } else {
            oldChromePrivateTest();
          }
        }
        /**
         * Firefox
         **/


        function firefoxPrivateTest() {
          __callback(navigator.serviceWorker === undefined);
        }
        /**
         * MSIE
         **/


        function msiePrivateTest() {
          __callback(window.indexedDB === undefined);
        }

        function main() {
          if (isSafari()) {
            browserName = 'Safari';
            safariPrivateTest();
          } else if (isChrome()) {
            browserName = identifyChromium();
            chromePrivateTest();
          } else if (isFirefox()) {
            browserName = 'Firefox';
            firefoxPrivateTest();
          } else if (isMSIE()) {
            browserName = 'Internet Explorer';
            msiePrivateTest();
          } else {
            reject(new Error('detectIncognito cannot determine the browser'));
          }
        }

        main();
      });
    };

    /**
     * returns the type of integration.
     *
     * @returns {boolean}
     */

    var getWebIntegrationType = function getWebIntegrationType() {
      // Checks if the logic is executed within the iframe itself. https://stackoverflow.com/a/326076
      var iframeState = isWithinIframe();

      if (iframeState) {
        return WebIntegrationTypes.IFRAME;
      } else {
        return WebIntegrationTypes.WEB_REDIRECT;
      }
    };
    /**
     * checks if domain is the iframe
     * @returns {boolean}
     */

    var isWithinIframe = function isWithinIframe() {
      // Checks if the logic is executed within the iframe itself. https://stackoverflow.com/a/326076
      return window.self !== window.top;
    };
    /**
     * Safely returns the boolean value
     * @function
     *
     * @param {any} value
     * @param {boolean} defaultValue
     *
     * @returns {boolean} safeBoolean
     */

    var safelySetBoolean = function safelySetBoolean(value, defaultValue) {
      var safeBoolean = defaultValue;

      if (typeof value !== 'undefined' && value !== 'undefined') {
        if (typeof value === 'string') {
          safeBoolean = value === 'true';
        } else {
          safeBoolean = value;
        }
      }

      return safeBoolean;
    };
    var isLocalStorageEnabled = function isLocalStorageEnabled() {
      try {
        if (typeof window === 'undefined') {
          return false;
        }

        if (window.localStorage) {
          var uid = Date.now().toString();
          window.localStorage.setItem(uid, uid);
          var result = window.localStorage.getItem(uid);
          window.localStorage.removeItem(uid);

          if (uid === result) {
            return true;
          }
        }

        return false;
      } catch (e) {
        return false;
      }
    };
    /**
     * Handles adding an event listener
     * @function
     *
     * @param {FNCustomEventListener} element
     * @param {string} eventName
     * @param {CustomEventCallback} callback
     */

    var customAddEventListener = function customAddEventListener(element, eventName, callback) {
      if (typeof element.addEventListener !== 'undefined') {
        element.addEventListener(eventName, callback, false);
      } else if (typeof element.attachEvent !== 'undefined') {
        element.attachEvent('on' + eventName, callback);
      }
    };
    /**
     * Handles removing an event listener
     * @function
     *
     * @param {FNCustomEventListener} element
     * @param {string} eventName
     * @param {CustomEventCallback} callback
     */

    var customRemoveEventListener = function customRemoveEventListener(element, eventName, callback) {
      if (typeof element.removeEventListener !== 'undefined') {
        element.removeEventListener(eventName, callback, false);
      } else if (typeof element.detachEvent !== 'undefined') {
        element.detachEvent('on' + eventName, callback);
      }
    };
    /**
     * Convert string into 32 bit integer
     * @function
     *
     * @param {string} input
     *
     * @returns {number} hash
     */

    var hash = function hash(input) {
      var hash = 0;

      for (var i = 0; i < input.length; i++) {
        var _char = input.charCodeAt(i);

        hash += _char;
      }

      hash &= hash; // Convert to 32bit integer

      return hash;
    };
    /**
     * Returns an object as follows: { keyName: item }
     * Loosely based on Object.assign(), but not really.
     * This is a light-weight polyfill for our purposes.
     * @function
     *
     * @param {<T>} item - An item to assign to the object.
     * @param {string} keyName - The keyname for the item in the returned object.
     *
     * @returns {KeyedObject<T>}
     */

    var wrapItemAsKey = function wrapItemAsKey(item, keyName) {
      var newObj = {};
      newObj[keyName] = item;
      return newObj;
    };
    /**
     * check if a HTMLElement is an iFrame .
     * @function
     *
     * @param {HTMLElement} input
     */

    var isIFrame = function isIFrame(input) {
      return input !== null && input.tagName === 'IFRAME';
    };
    var getLocation = function getLocation(href) {
      var l = document.createElement('a');
      l.href = href;
      return {
        hostname: l.hostname,
        pathname: l.pathname,
        port: l.port
      };
    };
    var checkDomainPattern = function checkDomainPattern(regEx, dmn) {
      var ppGeoRegex = new RegExp(regEx);
      var ppResult = ppGeoRegex.test(dmn);
      return ppResult;
    }; //In test environments at runtime the endpoints are updated based on domain.
    //for eg. if domain is te*.qa.paypal.com the url's will be updated to c.te*.qa.paypal.com/../../
    //Following method updates the urls based on domain
    //export const ppTestEnvReplaceTestEnvURL = (utils: Utils, keys: string[]): void => {

    var ppTestEnvReplaceTestEnvURL = function ppTestEnvReplaceTestEnvURL(utils, keys) {
      if (utils.configuration.dmn) {
        for (var j = 0; j < keys.length; j++) {
          var urlKey = constants[keys[j]];
          var cnKey = getLocation(urlKey);

          if (cnKey.pathname.length > 1) {
            setURL(keys[j], constants.URL_HTTPS_PREFIX + utils.configuration.dmn + ':26595' + cnKey.pathname);
          } else {
            setURL(keys[j], constants.URL_HTTPS_PREFIX + utils.configuration.dmn + ':26595');
          }
        }
      }
    };
    /**
     * Helper function that generates random number
     * @function
     *
     * @param {number} min
     * @param {number} max
     *
     */

    var getRandomNumber = function getRandomNumber(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }; //Returns true if the input is a pure number or a number in string format

    var isNumber = function isNumber(value) {
      return !isNaN(value) && value !== null && typeof value !== 'boolean';
    };
    /**
     *  Given a cookie name, return its value
     *  @function
     *
     *  @param {string} name
     *  @return {string | undefined} returns found cookie value or undefined
     */

    var getCookieValueByName = function getCookieValueByName(name) {
      var cookieValue;

      if (document.cookie && document.cookie !== '') {
        document.cookie.split(';').find(function (cookie) {
          var _cookie$trim$split = cookie.trim().split('='),
              _cookie$trim$split2 = _slicedToArray(_cookie$trim$split, 2),
              key = _cookie$trim$split2[0],
              value = _cookie$trim$split2[1];

          if (key == name) {
            cookieValue = value;
            return true;
          }

          return false;
        });
      }

      return cookieValue;
    };
    /**
     *  Given an item name, return its value from local storage
     */

    var getItemFromLocalStorage = function getItemFromLocalStorage(utils, itemName) {
      var _a;

      return ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.localStorage) ? window.localStorage.getItem(itemName) : null;
    };
    /**
     *  Set key value to local storage
     */

    var setItemToLocalStorage = function setItemToLocalStorage(utils, itemName, itemValue) {
      var _a;

      if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.localStorage) {
        window.localStorage.setItem(itemName, itemValue);
      }
    };

    /**
     * Hard-coded values for Sandbox environment.
     *
     * Sandbox is enabled via the a Boolean config parameter, `sandbox`.
     *
     * Since this configuration comes much after a script gets built by Grunt,
     * we needed a way to pass in environment configuration. We override few constants
     * defined in the constants.ts file with the ones defined here if `sandbox` is set to true.
     *
     * The values declared in this file are meant to overwrite existing values
     * in the `constants.js` file. That's why we don't have to re-define all of
     * the variables (e.g., Super cookie variables).
     *
     * Sandbox internal paypal url's should be obfuscated, hence commented above plain text url's
     * following are the base64 encoding url's
     */
    var sandboxConfig = {
      BEACON_BASE_URL: 'aHR0cHM6Ly9iLnN0YXRzLnBheXBhbC5jb20vdjEvY291bnRlci5jZ2k=',
      SERVICE_BASE_URL: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbQ==',
      LOAD_IFRAME_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvaQ==',
      ERROR_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi9l',
      W_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi93',
      POST1_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi9wMQ==',
      POST2_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi9wMg==',
      POSTW_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi93',
      SERVICE_BASE_URL_C6: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi9wMg==',
      POST3_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi9wMw==',
      DOMAIN: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbQ==',
      AUDIT_ENDPOINT: 'aHR0cHM6Ly9jLnNhbmRib3gucGF5cGFsLmNvbS92MS9yL2QvYi9wYQ==' // TODO: ADD AUDIT ENDPOINT

    };

    /**
     * Loads config and callback from fncls into utils
     * @function
     *
     * @param utils
     * @param config
     */

    var resolveConfig = function resolveConfig(utils, config) {
      var is_sandbox = safelySetBoolean(config.sandbox, false);
      var domain = getLocation(document.URL);
      var ppGeo = checkDomainPattern(constants.PP_GEO_REGEX, domain.hostname);
      var goPayGEO = checkDomainPattern(constants.PP_GOPAY_REGEX, domain.hostname);
      var ppTestEnv = checkDomainPattern(constants.PP_TESTENV_REGEX, domain.hostname);
      var dmn = domain['hostname'].replace(/^(?:https?:\/\/)?(?:www\.)?/i, '').split('/')[0];
      var is_trt = safelySetBoolean(config.trt, false);
      var is_trtDFP = safelySetBoolean(config.trtDFP, false); // note: if cd is enabled, and we have cache saved in localstorage
      // then we don't need to send P1 and P2.

      utils.configuration = {
        mm: safelySetBoolean(config.mm, true),
        sc: safelySetBoolean(config.sc, true),
        cd: safelySetBoolean(config.cd, false),
        appId: config.s,
        correlationId: config.f,
        fp: config.fp,
        b: config.b,
        ts: config.ts,
        bu: safelySetBoolean(config.bu, true),
        wv: isWebView(window.navigator.userAgent),
        sgmmModel: null,
        sgmmScriptLoadTime: null,
        sgmmCollectedOnce: false,
        localStorage: isLocalStorageEnabled(),
        csv: config.csv,
        sandbox: is_sandbox,
        cb1: config.cb1,
        cb2: config.cb2,
        pvc: 0,
        ppGeo: safelySetBoolean(ppGeo, false),
        goPayGEO: safelySetBoolean(goPayGEO, false),
        dmn: dmn,
        io: safelySetBoolean(config.io, false)
      }; // Defines the feature-ramp config for each flow.
      // Only one feature should be ramped above 0 at a time.
      // This flowConfigGlobal should be used for any feature ramp

      var flowConfigGlobal = [{
        name: 'PayPal Gifts',
        appId: 'paypal-gifts',
        rampPercent: 100
      }]; //DFP ramp up appIds.
      //This flowConfigDFP is specific to DFP feature ramp and shouldn't be used for other features.

      var flowConfigDFP = [{
        name: 'PayPal Gifts',
        appId: 'paypal-gifts',
        rampPercent: 100
      }, {
        name: 'IWC App',
        appId: 'IWC_LOGIN_APP',
        rampPercent: 100
      }, {
        name: 'IWC Login',
        appId: 'IWC_NEXT_CHECKOUT_WEBLLS_LOGIN',
        rampPercent: 100
      }, {
        name: 'IWC Email Page',
        appId: 'IWC_NEXT_CHECKOUT_INPUT_EMAIL',
        rampPercent: 100
      }, {
        name: 'IWC Password Page',
        appId: 'IWC_NEXT_CHECKOUT_INPUT_PASSWORD',
        rampPercent: 100
      }, {
        name: 'p2pnodeweb',
        appId: 'p2pnodeweb',
        rampPercent: 100
      }, {
        name: 'Login App',
        appId: 'UNIFIED_LOGIN_INPUT_EMAIL_TRMT',
        rampPercent: 100
      }, {
        name: 'Checkout Login App',
        appId: 'UL_CHECKOUT_INPUT_EMAIL_TRMT',
        rampPercent: 100
      }, {
        name: 'Checkout Login App',
        appId: 'UL_CONNECT_THIRDPARTY_INPUT_EMAIL_TRMT',
        rampPercent: 100
      }, {
        name: 'Checkout Login App',
        appId: 'UL_CONNECT_THIRDPARTY_INPUT_PASSWORD_TRMT',
        rampPercent: 100
      }, {
        name: 'Checkout Login App',
        appId: 'UL_CONNECT_INPUT_EMAIL_TRMT',
        rampPercent: 100
      }, {
        name: 'ANW OTP UL Login',
        appId: 'ANW_OTP_UL_LOGIN',
        rampPercent: 100
      }, {
        name: 'Billing Node Web App',
        appId: 'BILLINGUINODEWEB_BILLINGWITHOUTPURCHASE_LITE',
        rampPercent: 100
      }, {
        name: 'Money Node Web App',
        appId: 'moneynodeweb',
        rampPercent: 100
      }, {
        name: 'Venmo Login',
        appId: 'venmo_web_webmo_login',
        rampPercent: 100
      }, {
        name: 'ICE Venmo Login',
        appId: 'ICE_VENMO_LOGIN_PUBLIC_PAGE',
        rampPercent: 100
      }, {
        name: 'Honey Website',
        appId: 'Honey Website',
        rampPercent: 100
      }, {
        name: 'medikamente Website',
        appId: 'MedikamentePerKlick_53G7W4P47GKSG_RT',
        rampPercent: 100
      }, {
        name: 'eBay BA Checkout',
        appId: 'EBAY_CHECKOUT_BA',
        rampPercent: 100
      }, {
        name: 'eBay messaging Website',
        appId: 'EBAY_MW',
        rampPercent: 100
      }, {
        name: 'Clip Studio Website',
        appId: 'clip_studio_assets_purchase_material',
        rampPercent: 100
      }];
      collectClientHints(utils);
      detectIncognitoMode(utils);

      if (config.u) {
        if (checkDomainPattern(constants.INVALD_DMN_REGEX, config.u) || config.u.length > 50) {
          triggerError(new Error('U-' + config.u + '-UL-' + config.u.length), utils, ErrorField.rC, ErrorLocation.FN);
        } else {
          utils.configuration.u = config.u;
        }
      }

      if (ppGeo) {
        utils.configuration.bu = false;
        utils.configuration.sandbox = false;
      } else if (ppTestEnv == true) {
        utils.configuration.ppTestEnv = safelySetBoolean(ppTestEnv, false);
        ppTestEnvReplaceTestEnvURL(utils, constants.INITIAL_URL_KEYS);
      } // Sandbox Environment - Overwrite constants with Sandbox url's after decoding


      if (utils.configuration.sandbox) {
        var keys = Object.keys(sandboxConfig);

        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          setURL(key, window.atob(sandboxConfig[key]));
        }
      }

      utils.configuration.trt = _determineTreatmentOrControl(utils, flowConfigGlobal, is_trt);
      utils.configuration.trtDFP = _determineTreatmentOrControl(utils, flowConfigDFP, is_trtDFP);
      utils.audit = {
        instantPayload: [],
        auditPayloads: [],
        auditFeatureList: [],
        finalCheckAuditPayload: false,
        auditFeatureCount: 0
      };
      return utils;
    };
    /**
     * Determines if this appId/sourceId is a valid one,
     * then splits the traffic based on a ramp percentage defined per flow.
     *
     * Return true if:
     * 1) appId/sourceId is in the flowConfigGlobal.
     * 2) The ramp percent for that appId is greater than 0.
     * 3) The last two digits of a 32bit integer hash of the correlationID falls between 0 and the rampPercent.
     *
     * @param {Utils} utils
     * @param {boolean} setTreatmentFlag
     */

    var _determineTreatmentOrControl = function _determineTreatmentOrControl(utils, flowConfig, setTreatmentFlag) {
      if (setTreatmentFlag) {
        return true;
      }

      var currentAppId = utils.configuration.appId;
      var currentCorrelationID = utils.configuration.correlationId;

      for (var i = 0; i < flowConfig.length; i++) {
        if (flowConfig[i].appId === currentAppId) {
          var rampPercent = flowConfig[i].rampPercent || 0;
          var hashedCorrelationID = Math.abs(hash(currentCorrelationID));
          var lastTwoDigits = hashedCorrelationID % 100;
          var isInTreatment = 0 <= lastTwoDigits && lastTwoDigits < rampPercent;
          return isInTreatment;
        }
      }

      return false;
    };
    /**
     *  Given an user agent, determine if the fraudnet script is running on a mobile webview.
     *  @function
     *
     *  @param {string} userAgent
     *  @return {boolean} returns true if running on a mobile webview else false
     */


    var isWebView = function isWebView(userAgent) {
      var devicePattern = /iPod|iPhone|iPad|Android|BlackBerry|BB10|Palm|CriOS|IEMobile|Windows Phone OS|webOS|Symbian|silk|Kindle|Opera Mini|mobile/i;
      var tabletPattern = /ip(a|ro)d|silk|xoom|playbook|tablet|kindle|Nexus 7|GT-P10|SC-01C|SHW-M180S|SM-T320|SGH-T849|SCH-I800|SHW-M180L|SPH-P100|SGH-I987|zt180|HTC( Flyer|_Flyer)|Sprint ATP51|ViewPad7|pandigital(sprnova|nova)|Ideos S7|Dell Streak 7|Advent Vega|A101IT|A70BHT|MID7015|Next2|nook|FOLIO|MB511.*RUTEM|Mac OS.*Silk/i;

      if (devicePattern.test(userAgent) || tabletPattern.test(userAgent)) {
        if (getDevicePlatform(userAgent) === 'Android') {
          // Chromium-based Webview User Agent String
          // https://developer.chrome.com/multidevice/user-agent
          var androidVersion = getAndroidVersion(userAgent);

          if (androidVersion < 4.4) {
            // Old Android Webview UA
            return /Version\/[.0-9]*/i.test(userAgent);
          } else if (androidVersion < 5.0) {
            // WebView UA in Android v4.4 KitKat to Lollipop
            return /Version\/[.0-9]* Chrome\/[.0-9]*/i.test(userAgent);
          } else {
            // WebView UA in Android in Lollipop and above
            return /wv.+Version\/[.0-9]* Chrome\/[.0-9]*/i.test(userAgent);
          }
        }

        return /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)|PLAYSTATION|iPadApp/i.test(userAgent);
      }

      return false;
    };
    /**
     *  Given an user agent, determine the device platform on which the fraudnet script is running.
     *  @function
     *
     *  @param {string} userAgent
     *  @return {string} returns device platform
     */


    var getDevicePlatform = function getDevicePlatform(userAgent) {
      var matched = userAgent.match(/iPod|iPhone|iPad|Android|BlackBerry|Windows Phone OS|webOS|Symbian|mobile/g);

      if (matched && matched.length > 0) {
        return matched[0];
      }
    };
    /**
     * Given an Android user agent, return its version number as a number type.
     * @function
     *
     * @param {string} userAgent
     * @return {number} androidVersion
     */


    var getAndroidVersion = function getAndroidVersion(userAgent) {
      // If a match appears, we can access the version number _X.X_ with [1]
      var androidVersionPattern = /Android ([.0-9]*)/i;
      var matches = userAgent.match(androidVersionPattern);

      if (matches !== null && matches[1]) {
        // Convert string to float - we don't care about versions past the minor number
        var androidVersion = parseFloat(matches[1]);
        return androidVersion;
      }
    };
    /**
     * Detect if fraudnet is running on a browser with incognito mode.
     * @function
     *
     */


    var detectIncognitoMode = function detectIncognitoMode(utils) {
      detectIncognito().then(function (result) {
        console.log('browser incognito - ', result.browserName, result.isPrivate);
        utils.configuration.igt = result.isPrivate;
      })["catch"](function (reason) {
        // Silence any errors from the library code
        console.log(reason);
      });
    };

    /**
     * Inserts FraudNet image URL with Session Key and Source System ID
     * so that FraudNet can build the necessary URL required to initiate
     * the ARS Fraud Beacon IP Analysis.
     * @function
     *
     * @param utils
     */

    var triggerBeacon = function triggerBeacon(utils) {
      console.log('%c-> entering triggerBeacon', 'background: #222; color: #bada55');

      var url = _getURL(utils);

      try {
        console.log('%c-> entering triggerBeacon', 'background: #222; color: #bada55'); //delete existing beacon iframe before add a new one

        var existingpbfIframe = document.getElementById('ppfnfnclspbfiframe');

        if (isIFrame(existingpbfIframe) && existingpbfIframe.contentWindow) {
          document.body.removeChild(existingpbfIframe);
        }

        var iframe = document.createElement('iframe');
        document.body.appendChild(iframe);
        iframe.id = 'ppfnfnclspbfiframe';
        iframe.src = 'about:blank';
        iframe.title = 'pbf';
        iframe.tabIndex = -1;
        iframe.style.width = '0';
        iframe.style.height = '0';
        iframe.style.border = '0';
        iframe.style.position = 'absolute';
        iframe.style.zIndex = '-999';
        iframe.style.top = '-10000px';
        iframe.style.left = '-10000px';
        iframe.setAttribute('aria-hidden', 'true');
        var doc = iframe.contentWindow.document;

        doc.open()._m = function () {
          var img = doc.createElement('img');
          img.src = url;
        };

        customAddEventListener(iframe, 'load', doc._m);
        doc.close();
      } catch (e) {
        triggerError(e, utils, ErrorField.tB, ErrorLocation.BC);
      }
    };
    /**
     * Sets the beacon URL if config is present in Utils else uses
     * the default BeaconURL
     * @function
     *
     * @param {Utils} utils
     *
     * @returns {string} beacon_url
     */

    var _getURL = function _getURL(utils) {
      var b = utils.configuration.b;

      if (b && typeof b !== 'undefined') {
        return b;
      }

      return "".concat(constants.BEACON_BASE_URL, "?p=").concat(utils.configuration.correlationId, "&s=").concat(utils.configuration.appId);
    };

    var isCachingFeatureAvailable = function isCachingFeatureAvailable(utils) {
      console.log('%c-> entering isCachingFeatureAvailable', 'background: #222; color: #bada55');

      if (utils === null || utils === void 0 ? void 0 : utils.configuration.localStorage) {
        var p1PostCounts = parseInt(window.localStorage.getItem(constants.LS_P1_POST_COUNTS), 10) || 0;
        var p2PostTime = parseInt(window.localStorage.getItem(constants.LS_P2_POST_TIME), 10) || 0;
        var lsCorrId = window.localStorage.getItem(constants.LS_CORR_ID) || '';
        utils.configuration.p1PostCounts = p1PostCounts; // expire after 48 hours

        var expiredTime = Date.now() - 48 * 60 * 60 * 1000;

        if (lsCorrId === utils.configuration.correlationId) {
          if (p2PostTime <= expiredTime) {
            // reset the p1 counts
            utils.configuration.p1PostCounts = 0; // purge the values in local storage

            _removeAllCacheLocalStorage(utils);
          } else {
            if (p1PostCounts >= 1) {
              //reset the p1 counts
              utils.configuration.p1PostCounts = 0;
            }

            return true;
          }
        }

        return false;
      }
    };
    /**
     * purge cache data added by isCachingFeatureAvailable in local storage
     * @function
     *
     * @param utils
     */

    var _removeAllCacheLocalStorage = function _removeAllCacheLocalStorage(utils) {
      var _a;

      if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.localStorage) {
        window.localStorage.removeItem(constants.LS_P1_POST_COUNTS);
        window.localStorage.removeItem(constants.LS_P2_POST_TIME);
        window.localStorage.removeItem(constants.LS_CORR_ID);
      }
    };

    var collectNavigatorConnectionFields = function collectNavigatorConnectionFields() {
      if (!window || !window.navigator || !window.navigator['connection'] || typeof window.navigator['connection'] === 'undefined') {
        return undefined;
      }

      var networkFields = ['type', 'effectiveType', 'rtt', 'downlink', 'downlinkMax'];
      var connection = window.navigator['connection'];
      var fields = {};

      for (var k = 0; k < networkFields.length; k++) {
        var connField = connection[networkFields[k]];

        if (connField) {
          fields[networkFields[k]] = String(connField);
        }
      }

      return fields;
    };

    /**
     * Collects navigator data.
     * Updates checksum based on useragent
     * @function
     *
     * @returns {NavigatorFields} navigator
     */
    var collectNavigatorFields = function collectNavigatorFields(utils) {
      if (!window || !window.navigator) {
        return undefined;
      }

      var navigator = window.navigator;
      var fields = {
        appName: navigator.appName,
        appVersion: navigator.appVersion,
        buildID: navigator['buildID'],
        cookieEnabled: navigator.cookieEnabled,
        language: typeof navigator.language === 'undefined' ? navigator['browserLanguage'] : navigator.language,
        onLine: navigator.onLine,
        oscpu: navigator['oscpu'],
        platform: navigator.platform,
        product: navigator.product,
        productSub: navigator.productSub,
        userAgent: navigator.userAgent,
        vendor: navigator.vendor,
        vendorSub: navigator.vendorSub
      };

      if (utils && utils.configuration && typeof utils.configuration.igt !== 'undefined') {
        fields.igt = utils.configuration.igt;
      }

      return fields;
    };

    /**
     * Collects screen data.
     * Updates checksum based on colorDepth and width
     * @function
     *
     * @returns {Screen} fields
     */
    var collectScreenFields = function collectScreenFields() {
      if (!window || !window.screen) {
        return undefined;
      }

      var screen = window.screen;
      var fields = {
        colorDepth: screen.colorDepth,
        pixelDepth: screen.pixelDepth,
        height: screen.height,
        width: screen.width,
        availHeight: screen.availHeight,
        availWidth: screen.availWidth
      };
      return fields;
    };

    /**
     * Collects winow dimestion data.
     * @function
     *
     * @returns {WindowDimension} windowDimension
     */
    var collectWindowDimensionFields = function collectWindowDimensionFields() {
      if (!window) {
        return undefined;
      }

      var fields = {
        outerHeight: window.outerHeight,
        outerWidth: window.outerWidth,
        innerHeight: window.innerHeight,
        innerWidth: window.innerWidth,
        devicePixelRatio: window.devicePixelRatio
      };
      return fields;
    };

    var collectFlashVersion = function collectFlashVersion() {
      var fpMap = {
        SHOCKWAVE_FLASH: 'Shockwave Flash',
        SHOCKWAVE_FLASH_AX: 'ShockwaveFlash.ShockwaveFlash',
        FLASH_MIME_TYPE: 'application/x-shockwave-flash'
      };
      var flashPlayerVersion = [0, 0, 0];

      try {
        if (typeof navigator.plugins !== 'undefined' && _typeof(navigator.plugins[fpMap.SHOCKWAVE_FLASH]) === 'object') {
          var description = navigator.plugins[fpMap.SHOCKWAVE_FLASH].description;

          if (description && !(typeof navigator.mimeTypes !== 'undefined' && navigator.mimeTypes[fpMap.FLASH_MIME_TYPE] && !navigator.mimeTypes[fpMap.FLASH_MIME_TYPE].enabledPlugin)) {
            description = description.replace(/^[\w\W]*\s+(\S+\s+\S+$)/, '$1');
            flashPlayerVersion[0] = parseInt(description.replace(/^([\w\W]*)\.[\w\W]*$/, '$1'), 10);
            flashPlayerVersion[1] = parseInt(description.replace(/^[\w\W]*\.([\w\W]*)\s[\w\W]*$/, '$1'), 10);
            flashPlayerVersion[2] = /[a-zA-Z]/.test(description) ? parseInt(description.replace(/^[\w\W]*[a-zA-Z]+([\w\W]*)$/, '$1'), 10) : 0;
          }
        } else if (typeof window.ActiveXObject !== 'undefined') {
          var ActiveXObject = new window.ActiveXObject(fpMap.SHOCKWAVE_FLASH_AX);

          if (ActiveXObject) {
            var _description = ActiveXObject.GetVariable('$version');

            if (_description) {
              _description = _description.split(' ')[1].split(',');
              flashPlayerVersion[0] = parseInt(_description[0], 10);
              flashPlayerVersion[1] = parseInt(_description[1], 10);
              flashPlayerVersion[2] = parseInt(_description[2], 10);
            }
          }
        }
      } catch (err) {// ignore err
      }

      var fields = {
        major: flashPlayerVersion[0],
        minor: flashPlayerVersion[1],
        release: flashPlayerVersion[2]
      };
      return fields;
    };

    /**
     * NOTE: This version of jstz.js has been customized for FraudNet. Please take care when bumping this file's version.
     */

    /**
     * This script gives you the zone info key representing your device's time zone setting.
     *
     * @name jsTimezoneDetect
     * @version 1.0.6
     * @author Jon Nylander
     * @license MIT License - https://bitbucket.org/pellepim/jstimezonedetect/src/default/LICENCE.txt
     *
     * For usage and examples, visit:
     * http://pellepim.bitbucket.org/jstz/
     *
     * Copyright (c) Jon Nylander
     */

    /**
     * Namespace to hold all the code for timezone detection.
     */
    var jstz = function () {

      var HEMISPHERE_SOUTH = 's',
          consts = {
        DAY: 86400000,
        HOUR: 3600000,
        MINUTE: 60000,
        SECOND: 1000,
        BASELINE_YEAR: 2014,
        MAX_SCORE: 864000000,
        // 10 days
        AMBIGUITIES: {
          'America/Denver': ['America/Mazatlan'],
          'Europe/London': ['Africa/Casablanca'],
          'America/Chicago': ['America/Mexico_City'],
          'America/Asuncion': ['America/Campo_Grande', 'America/Santiago'],
          'America/Montevideo': ['America/Sao_Paulo', 'America/Santiago'],
          // Europe/Minsk should not be in this list... but Windows.
          'Asia/Beirut': ['Asia/Amman', 'Asia/Jerusalem', 'Europe/Helsinki', 'Asia/Damascus', 'Africa/Cairo', 'Asia/Gaza', 'Europe/Minsk'],
          'Pacific/Auckland': ['Pacific/Fiji'],
          'America/Los_Angeles': ['America/Santa_Isabel'],
          'America/New_York': ['America/Havana'],
          'America/Halifax': ['America/Goose_Bay'],
          'America/Godthab': ['America/Miquelon'],
          'Asia/Dubai': ['Asia/Yerevan'],
          'Asia/Jakarta': ['Asia/Krasnoyarsk'],
          'Asia/Shanghai': ['Asia/Irkutsk', 'Australia/Perth'],
          'Australia/Sydney': ['Australia/Lord_Howe'],
          'Asia/Tokyo': ['Asia/Yakutsk'],
          'Asia/Dhaka': ['Asia/Omsk'],
          // In the real world Yerevan is not ambigous for Baku... but Windows.
          'Asia/Baku': ['Asia/Yerevan'],
          'Australia/Brisbane': ['Asia/Vladivostok'],
          'Pacific/Noumea': ['Asia/Vladivostok'],
          'Pacific/Majuro': ['Asia/Kamchatka', 'Pacific/Fiji'],
          'Pacific/Tongatapu': ['Pacific/Apia'],
          'Asia/Baghdad': ['Europe/Minsk', 'Europe/Moscow'],
          'Asia/Karachi': ['Asia/Yekaterinburg'],
          'Africa/Johannesburg': ['Asia/Gaza', 'Africa/Cairo']
        }
      },

      /**
       * Gets the offset in minutes from UTC for a certain date.
       * @param {Date} date
       * @returns {Number}
       */
      get_date_offset = function get_date_offset(date) {
        var offset = -date.getTimezoneOffset();
        return offset !== null ? offset : 0;
      },

      /**
       * This function does some basic calculations to create information about
       * the user's timezone. It uses REFERENCE_YEAR as a solid year for which
       * the script has been tested rather than depend on the year set by the
       * client device.
       *
       * Returns a key that can be used to do lookups in jstz.olson.timezones.
       * eg: "720,1,2".
       *
       * @returns {String}
       */
      lookup_key = function lookup_key() {
        var january_offset = get_date_offset(new Date(consts.BASELINE_YEAR, 0, 2)),
            june_offset = get_date_offset(new Date(consts.BASELINE_YEAR, 5, 2)),
            diff = january_offset - june_offset;

        if (diff < 0) {
          return january_offset + ',1';
        } else if (diff > 0) {
          return june_offset + ',1,' + HEMISPHERE_SOUTH;
        }

        return january_offset + ',0';
      },

      /**
       * Tries to get the time zone key directly from the operating system for those
       * environments that support the ECMAScript Internationalization API.
       */
      get_from_internationalization_api = function get_from_internationalization_api() {
        var format, timezone;

        if (typeof Intl === 'undefined' || Intl.DateTimeFormat === 'undefined' || typeof Intl.DateTimeFormat !== 'function') {
          return;
        }

        format = Intl.DateTimeFormat();

        if (typeof format === 'undefined' || typeof format.resolvedOptions === 'undefined') {
          return;
        }

        timezone = format.resolvedOptions().timeZone;

        if (timezone && (timezone.indexOf('/') > -1 || timezone === 'UTC')) {
          return timezone;
        }
      },

      /**
       * Starting point for getting all the DST rules for a specific year
       * for the current timezone (as described by the client system).
       *
       * Returns an object with start and end attributes, or false if no
       * DST rules were found for the year.
       *
       * @param year
       * @returns {Object} || {Boolean}
       */
      dst_dates = function dst_dates(year) {
        var yearstart = new Date(year, 0, 1, 0, 0, 1, 0).getTime();
        var yearend = new Date(year, 12, 31, 23, 59, 59).getTime();
        var current = yearstart;
        var offset = new Date(current).getTimezoneOffset();
        var dst_start = null;
        var dst_end = null;

        while (current < yearend - 86400000) {
          var dateToCheck = new Date(current);
          var dateToCheckOffset = dateToCheck.getTimezoneOffset();

          if (dateToCheckOffset !== offset) {
            if (dateToCheckOffset < offset) {
              dst_start = dateToCheck;
            }

            if (dateToCheckOffset > offset) {
              dst_end = dateToCheck;
            }

            offset = dateToCheckOffset;
          }

          current += 86400000;
        }

        if (dst_start && dst_end) {
          return {
            s: find_dst_fold(dst_start).getTime(),
            e: find_dst_fold(dst_end).getTime()
          };
        }

        return false;
      },

      /**
       * Probably completely unnecessary function that recursively finds the
       * exact (to the second) time when a DST rule was changed.
       *
       * @param a_date - The candidate Date.
       * @param padding - integer specifying the padding to allow around the candidate
       *                  date for finding the fold.
       * @param iterator - integer specifying how many milliseconds to iterate while
       *                   searching for the fold.
       *
       * @returns {Date}
       */
      find_dst_fold = function find_dst_fold(a_date, padding, iterator) {
        if (typeof padding === 'undefined') {
          padding = consts.DAY;
          iterator = consts.HOUR;
        }

        var date_start = new Date(a_date.getTime() - padding).getTime();
        var date_end = a_date.getTime() + padding;
        var offset = new Date(date_start).getTimezoneOffset();
        var current = date_start;
        var dst_change = null;

        while (current < date_end - iterator) {
          var dateToCheck = new Date(current);
          var dateToCheckOffset = dateToCheck.getTimezoneOffset();

          if (dateToCheckOffset !== offset) {
            dst_change = dateToCheck;
            break;
          }

          current += iterator;
        }

        if (padding === consts.DAY) {
          return find_dst_fold(dst_change, consts.HOUR, consts.MINUTE);
        }

        if (padding === consts.HOUR) {
          return find_dst_fold(dst_change, consts.MINUTE, consts.SECOND);
        }

        return dst_change;
      },
          windows7_adaptations = function windows7_adaptions(rule_list, preliminary_timezone, score, sample) {
        if (score !== 'N/A') {
          return score;
        }

        if (preliminary_timezone === 'Asia/Beirut') {
          if (sample.name === 'Africa/Cairo') {
            if (rule_list[6].s === 1398376800000 && rule_list[6].e === 1411678800000) {
              return 0;
            }
          }

          if (sample.name === 'Asia/Jerusalem') {
            if (rule_list[6].s === 1395964800000 && rule_list[6].e === 1411858800000) {
              return 0;
            }
          }
        } else if (preliminary_timezone === 'America/Santiago') {
          if (sample.name === 'America/Asuncion') {
            if (rule_list[6].s === 1412481600000 && rule_list[6].e === 1397358000000) {
              return 0;
            }
          }

          if (sample.name === 'America/Campo_Grande') {
            if (rule_list[6].s === 1413691200000 && rule_list[6].e === 1392519600000) {
              return 0;
            }
          }
        } else if (preliminary_timezone === 'America/Montevideo') {
          if (sample.name === 'America/Sao_Paulo') {
            if (rule_list[6].s === 1413687600000 && rule_list[6].e === 1392516000000) {
              return 0;
            }
          }
        } else if (preliminary_timezone === 'Pacific/Auckland') {
          if (sample.name === 'Pacific/Fiji') {
            if (rule_list[6].s === 1414245600000 && rule_list[6].e === 1396101600000) {
              return 0;
            }
          }
        }

        return score;
      },

      /**
       * Takes the DST rules for the current timezone, and proceeds to find matches
       * in the jstz.olson.dst_rules.zones array.
       *
       * Compares samples to the current timezone on a scoring basis.
       *
       * Candidates are ruled immediately if either the candidate or the current zone
       * has a DST rule where the other does not.
       *
       * Candidates are ruled out immediately if the current zone has a rule that is
       * outside the DST scope of the candidate.
       *
       * Candidates are included for scoring if the current zones rules fall within the
       * span of the samples rules.
       *
       * Low score is best, the score is calculated by summing up the differences in DST
       * rules and if the consts.MAX_SCORE is overreached the candidate is ruled out.
       *
       * Yah follow? :)
       *
       * @param rule_list
       * @param preliminary_timezone
       * @returns {*}
       */
      best_dst_match = function best_dst_match(rule_list, preliminary_timezone) {
        var score_sample = function score_sample(sample) {
          var score = 0;

          for (var j = 0; j < rule_list.length; j++) {
            // Both sample and current time zone report DST during the year.
            if (!!sample.rules[j] && !!rule_list[j]) {
              // The current time zone's DST rules are inside the sample's. Include.
              if (rule_list[j].s >= sample.rules[j].s && rule_list[j].e <= sample.rules[j].e) {
                score = 0;
                score += Math.abs(rule_list[j].s - sample.rules[j].s);
                score += Math.abs(sample.rules[j].e - rule_list[j].e); // The current time zone's DST rules are outside the sample's. Discard.
              } else {
                score = 'N/A';
                break;
              } // The max score has been reached. Discard.


              if (score > consts.MAX_SCORE) {
                score = 'N/A';
                break;
              }
            }
          }

          score = windows7_adaptations(rule_list, preliminary_timezone, score, sample);
          return score;
        };

        var scoreboard = {};
        var dst_zones = jstz.olson.dst_rules.zones;
        var dst_zones_length = dst_zones.length;
        var ambiguities = consts.AMBIGUITIES[preliminary_timezone];

        for (var i = 0; i < dst_zones_length; i++) {
          var sample = dst_zones[i];
          var score = score_sample(dst_zones[i]);

          if (score !== 'N/A') {
            scoreboard[sample.name] = score;
          }
        }

        for (var tz in scoreboard) {
          if (scoreboard.hasOwnProperty(tz)) {
            for (var j = 0; j < ambiguities.length; j++) {
              if (ambiguities[j] === tz) {
                return tz;
              }
            }
          }
        }

        return preliminary_timezone;
      },

      /**
       * Takes the preliminary_timezone as detected by lookup_key().
       *
       * Builds up the current timezones DST rules for the years defined
       * in the jstz.olson.dst_rules.years array.
       *
       * If there are no DST occurences for those years, immediately returns
       * the preliminary timezone. Otherwise proceeds and tries to solve
       * ambiguities.
       *
       * @param preliminary_timezone
       * @returns {String} timezone_name
       */
      get_by_dst = function get_by_dst(preliminary_timezone) {
        var get_rules = function get_rules() {
          var rule_list = [];

          for (var i = 0; i < jstz.olson.dst_rules.years.length; i++) {
            var year_rules = dst_dates(jstz.olson.dst_rules.years[i]);
            rule_list.push(year_rules);
          }

          return rule_list;
        };

        var check_has_dst = function check_has_dst(rules) {
          for (var i = 0; i < rules.length; i++) {
            if (rules[i] !== false) {
              return true;
            }
          }

          return false;
        };

        var rules = get_rules();
        var has_dst = check_has_dst(rules);

        if (has_dst) {
          return best_dst_match(rules, preliminary_timezone);
        }

        return preliminary_timezone;
      },

      /**
       * Uses get_timezone_info() to formulate a key to use in the olson.timezones dictionary.
       *
       * Returns an object with one function ".name()"
       *
       * @returns Object
       */
      determine = function determine() {
        var preliminary_tz = get_from_internationalization_api();

        if (!preliminary_tz) {
          preliminary_tz = jstz.olson.timezones[lookup_key()];

          if (typeof consts.AMBIGUITIES[preliminary_tz] !== 'undefined') {
            preliminary_tz = get_by_dst(preliminary_tz);
          }
        }

        return {
          name: function name() {
            return preliminary_tz;
          }
        };
      };

      return {
        determine: determine
      };
    }();
    jstz.olson = jstz.olson || {};
    /**
     * The keys in this dictionary are comma separated as such:
     *
     * First the offset compared to UTC time in minutes.
     *
     * Then a flag which is 0 if the timezone does not take daylight savings into account and 1 if it
     * does.
     *
     * Thirdly an optional 's' signifies that the timezone is in the southern hemisphere,
     * only interesting for timezones with DST.
     *
     * The mapped arrays is used for constructing the jstz.TimeZone object from within
     * jstz.determine();
     */

    jstz.olson.timezones = {
      '-720,0': 'Etc/GMT+12',
      '-660,0': 'Pacific/Pago_Pago',
      '-660,1,s': 'Pacific/Apia',
      // Why? Because windows... cry!
      '-600,1': 'America/Adak',
      '-600,0': 'Pacific/Honolulu',
      '-570,0': 'Pacific/Marquesas',
      '-540,0': 'Pacific/Gambier',
      '-540,1': 'America/Anchorage',
      '-480,1': 'America/Los_Angeles',
      '-480,0': 'Pacific/Pitcairn',
      '-420,0': 'America/Phoenix',
      '-420,1': 'America/Denver',
      '-360,0': 'America/Guatemala',
      '-360,1': 'America/Chicago',
      '-360,1,s': 'Pacific/Easter',
      '-300,0': 'America/Bogota',
      '-300,1': 'America/New_York',
      '-270,0': 'America/Caracas',
      '-240,1': 'America/Halifax',
      '-240,0': 'America/Santo_Domingo',
      '-240,1,s': 'America/Asuncion',
      '-210,1': 'America/St_Johns',
      '-180,1': 'America/Godthab',
      '-180,0': 'America/Argentina/Buenos_Aires',
      '-180,1,s': 'America/Montevideo',
      '-120,0': 'America/Noronha',
      '-120,1': 'America/Noronha',
      '-60,1': 'Atlantic/Azores',
      '-60,0': 'Atlantic/Cape_Verde',
      '0,0': 'UTC',
      '0,1': 'Europe/London',
      '60,1': 'Europe/Berlin',
      '60,0': 'Africa/Lagos',
      '60,1,s': 'Africa/Windhoek',
      '120,1': 'Asia/Beirut',
      '120,0': 'Africa/Johannesburg',
      '180,0': 'Asia/Baghdad',
      '180,1': 'Europe/Moscow',
      '210,1': 'Asia/Tehran',
      '240,0': 'Asia/Dubai',
      '240,1': 'Asia/Baku',
      '270,0': 'Asia/Kabul',
      '300,1': 'Asia/Yekaterinburg',
      '300,0': 'Asia/Karachi',
      '330,0': 'Asia/Kolkata',
      '345,0': 'Asia/Kathmandu',
      '360,0': 'Asia/Dhaka',
      '360,1': 'Asia/Omsk',
      '390,0': 'Asia/Rangoon',
      '420,1': 'Asia/Krasnoyarsk',
      '420,0': 'Asia/Jakarta',
      '480,0': 'Asia/Shanghai',
      '480,1': 'Asia/Irkutsk',
      '525,0': 'Australia/Eucla',
      '525,1,s': 'Australia/Eucla',
      '540,1': 'Asia/Yakutsk',
      '540,0': 'Asia/Tokyo',
      '570,0': 'Australia/Darwin',
      '570,1,s': 'Australia/Adelaide',
      '600,0': 'Australia/Brisbane',
      '600,1': 'Asia/Vladivostok',
      '600,1,s': 'Australia/Sydney',
      '630,1,s': 'Australia/Lord_Howe',
      '660,1': 'Asia/Kamchatka',
      '660,0': 'Pacific/Noumea',
      '690,0': 'Pacific/Norfolk',
      '720,1,s': 'Pacific/Auckland',
      '720,0': 'Pacific/Majuro',
      '765,1,s': 'Pacific/Chatham',
      '780,0': 'Pacific/Tongatapu',
      '780,1,s': 'Pacific/Apia',
      '840,0': 'Pacific/Kiritimati'
    };
    /* Build time: 2015-11-02 13:01:00Z Build by invoking python utilities/dst.py generate */

    jstz.olson.dst_rules = {
      years: [2008, 2009, 2010, 2011, 2012, 2013, 2014],
      zones: [{
        name: 'Africa/Cairo',
        rules: [{
          e: 1219957200000,
          s: 1209074400000
        }, {
          e: 1250802000000,
          s: 1240524000000
        }, {
          e: 1285880400000,
          s: 1284069600000
        }, false, false, false, {
          e: 1411678800000,
          s: 1406844000000
        }]
      }, {
        name: 'Africa/Casablanca',
        rules: [{
          e: 1220223600000,
          s: 1212278400000
        }, {
          e: 1250809200000,
          s: 1243814400000
        }, {
          e: 1281222000000,
          s: 1272758400000
        }, {
          e: 1312066800000,
          s: 1301788800000
        }, {
          e: 1348970400000,
          s: 1345428000000
        }, {
          e: 1382839200000,
          s: 1376100000000
        }, {
          e: 1414288800000,
          s: 1406944800000
        }]
      }, {
        name: 'America/Asuncion',
        rules: [{
          e: 1205031600000,
          s: 1224388800000
        }, {
          e: 1236481200000,
          s: 1255838400000
        }, {
          e: 1270954800000,
          s: 1286078400000
        }, {
          e: 1302404400000,
          s: 1317528000000
        }, {
          e: 1333854000000,
          s: 1349582400000
        }, {
          e: 1364094000000,
          s: 1381032000000
        }, {
          e: 1395543600000,
          s: 1412481600000
        }]
      }, {
        name: 'America/Campo_Grande',
        rules: [{
          e: 1203217200000,
          s: 1224388800000
        }, {
          e: 1234666800000,
          s: 1255838400000
        }, {
          e: 1266721200000,
          s: 1287288000000
        }, {
          e: 1298170800000,
          s: 1318737600000
        }, {
          e: 1330225200000,
          s: 1350792000000
        }, {
          e: 1361070000000,
          s: 1382241600000
        }, {
          e: 1392519600000,
          s: 1413691200000
        }]
      }, {
        name: 'America/Goose_Bay',
        rules: [{
          e: 1225594860000,
          s: 1205035260000
        }, {
          e: 1257044460000,
          s: 1236484860000
        }, {
          e: 1289098860000,
          s: 1268539260000
        }, {
          e: 1320555600000,
          s: 1299988860000
        }, {
          e: 1352005200000,
          s: 1331445600000
        }, {
          e: 1383454800000,
          s: 1362895200000
        }, {
          e: 1414904400000,
          s: 1394344800000
        }]
      }, {
        name: 'America/Havana',
        rules: [{
          e: 1224997200000,
          s: 1205643600000
        }, {
          e: 1256446800000,
          s: 1236488400000
        }, {
          e: 1288501200000,
          s: 1268542800000
        }, {
          e: 1321160400000,
          s: 1300597200000
        }, {
          e: 1352005200000,
          s: 1333256400000
        }, {
          e: 1383454800000,
          s: 1362891600000
        }, {
          e: 1414904400000,
          s: 1394341200000
        }]
      }, {
        name: 'America/Mazatlan',
        rules: [{
          e: 1225008000000,
          s: 1207472400000
        }, {
          e: 1256457600000,
          s: 1238922000000
        }, {
          e: 1288512000000,
          s: 1270371600000
        }, {
          e: 1319961600000,
          s: 1301821200000
        }, {
          e: 1351411200000,
          s: 1333270800000
        }, {
          e: 1382860800000,
          s: 1365325200000
        }, {
          e: 1414310400000,
          s: 1396774800000
        }]
      }, {
        name: 'America/Mexico_City',
        rules: [{
          e: 1225004400000,
          s: 1207468800000
        }, {
          e: 1256454000000,
          s: 1238918400000
        }, {
          e: 1288508400000,
          s: 1270368000000
        }, {
          e: 1319958000000,
          s: 1301817600000
        }, {
          e: 1351407600000,
          s: 1333267200000
        }, {
          e: 1382857200000,
          s: 1365321600000
        }, {
          e: 1414306800000,
          s: 1396771200000
        }]
      }, {
        name: 'America/Miquelon',
        rules: [{
          e: 1225598400000,
          s: 1205038800000
        }, {
          e: 1257048000000,
          s: 1236488400000
        }, {
          e: 1289102400000,
          s: 1268542800000
        }, {
          e: 1320552000000,
          s: 1299992400000
        }, {
          e: 1352001600000,
          s: 1331442000000
        }, {
          e: 1383451200000,
          s: 1362891600000
        }, {
          e: 1414900800000,
          s: 1394341200000
        }]
      }, {
        name: 'America/Santa_Isabel',
        rules: [{
          e: 1225011600000,
          s: 1207476000000
        }, {
          e: 1256461200000,
          s: 1238925600000
        }, {
          e: 1288515600000,
          s: 1270375200000
        }, {
          e: 1319965200000,
          s: 1301824800000
        }, {
          e: 1351414800000,
          s: 1333274400000
        }, {
          e: 1382864400000,
          s: 1365328800000
        }, {
          e: 1414314000000,
          s: 1396778400000
        }]
      }, {
        name: 'America/Santiago',
        rules: [{
          e: 1206846000000,
          s: 1223784000000
        }, {
          e: 1237086000000,
          s: 1255233600000
        }, {
          e: 1270350000000,
          s: 1286683200000
        }, {
          e: 1304823600000,
          s: 1313899200000
        }, {
          e: 1335668400000,
          s: 1346558400000
        }, {
          e: 1367118000000,
          s: 1378612800000
        }, {
          e: 1398567600000,
          s: 1410062400000
        }]
      }, {
        name: 'America/Sao_Paulo',
        rules: [{
          e: 1203213600000,
          s: 1224385200000
        }, {
          e: 1234663200000,
          s: 1255834800000
        }, {
          e: 1266717600000,
          s: 1287284400000
        }, {
          e: 1298167200000,
          s: 1318734000000
        }, {
          e: 1330221600000,
          s: 1350788400000
        }, {
          e: 1361066400000,
          s: 1382238000000
        }, {
          e: 1392516000000,
          s: 1413687600000
        }]
      }, {
        name: 'Asia/Amman',
        rules: [{
          e: 1225404000000,
          s: 1206655200000
        }, {
          e: 1256853600000,
          s: 1238104800000
        }, {
          e: 1288303200000,
          s: 1269554400000
        }, {
          e: 1319752800000,
          s: 1301608800000
        }, false, false, {
          e: 1414706400000,
          s: 1395957600000
        }]
      }, {
        name: 'Asia/Damascus',
        rules: [{
          e: 1225486800000,
          s: 1207260000000
        }, {
          e: 1256850000000,
          s: 1238104800000
        }, {
          e: 1288299600000,
          s: 1270159200000
        }, {
          e: 1319749200000,
          s: 1301608800000
        }, {
          e: 1351198800000,
          s: 1333058400000
        }, {
          e: 1382648400000,
          s: 1364508000000
        }, {
          e: 1414702800000,
          s: 1395957600000
        }]
      }, {
        name: 'Asia/Dubai',
        rules: [false, false, false, false, false, false, false]
      }, {
        name: 'Asia/Gaza',
        rules: [{
          e: 1219957200000,
          s: 1206655200000
        }, {
          e: 1252015200000,
          s: 1238104800000
        }, {
          e: 1281474000000,
          s: 1269640860000
        }, {
          e: 1312146000000,
          s: 1301608860000
        }, {
          e: 1348178400000,
          s: 1333058400000
        }, {
          e: 1380229200000,
          s: 1364508000000
        }, {
          e: 1414098000000,
          s: 1395957600000
        }]
      }, {
        name: 'Asia/Irkutsk',
        rules: [{
          e: 1224957600000,
          s: 1206813600000
        }, {
          e: 1256407200000,
          s: 1238263200000
        }, {
          e: 1288461600000,
          s: 1269712800000
        }, false, false, false, false]
      }, {
        name: 'Asia/Jerusalem',
        rules: [{
          e: 1223161200000,
          s: 1206662400000
        }, {
          e: 1254006000000,
          s: 1238112000000
        }, {
          e: 1284246000000,
          s: 1269561600000
        }, {
          e: 1317510000000,
          s: 1301616000000
        }, {
          e: 1348354800000,
          s: 1333065600000
        }, {
          e: 1382828400000,
          s: 1364515200000
        }, {
          e: 1414278000000,
          s: 1395964800000
        }]
      }, {
        name: 'Asia/Kamchatka',
        rules: [{
          e: 1224943200000,
          s: 1206799200000
        }, {
          e: 1256392800000,
          s: 1238248800000
        }, {
          e: 1288450800000,
          s: 1269698400000
        }, false, false, false, false]
      }, {
        name: 'Asia/Krasnoyarsk',
        rules: [{
          e: 1224961200000,
          s: 1206817200000
        }, {
          e: 1256410800000,
          s: 1238266800000
        }, {
          e: 1288465200000,
          s: 1269716400000
        }, false, false, false, false]
      }, {
        name: 'Asia/Omsk',
        rules: [{
          e: 1224964800000,
          s: 1206820800000
        }, {
          e: 1256414400000,
          s: 1238270400000
        }, {
          e: 1288468800000,
          s: 1269720000000
        }, false, false, false, false]
      }, {
        name: 'Asia/Vladivostok',
        rules: [{
          e: 1224950400000,
          s: 1206806400000
        }, {
          e: 1256400000000,
          s: 1238256000000
        }, {
          e: 1288454400000,
          s: 1269705600000
        }, false, false, false, false]
      }, {
        name: 'Asia/Yakutsk',
        rules: [{
          e: 1224954000000,
          s: 1206810000000
        }, {
          e: 1256403600000,
          s: 1238259600000
        }, {
          e: 1288458000000,
          s: 1269709200000
        }, false, false, false, false]
      }, {
        name: 'Asia/Yekaterinburg',
        rules: [{
          e: 1224968400000,
          s: 1206824400000
        }, {
          e: 1256418000000,
          s: 1238274000000
        }, {
          e: 1288472400000,
          s: 1269723600000
        }, false, false, false, false]
      }, {
        name: 'Asia/Yerevan',
        rules: [{
          e: 1224972000000,
          s: 1206828000000
        }, {
          e: 1256421600000,
          s: 1238277600000
        }, {
          e: 1288476000000,
          s: 1269727200000
        }, {
          e: 1319925600000,
          s: 1301176800000
        }, false, false, false]
      }, {
        name: 'Australia/Lord_Howe',
        rules: [{
          e: 1207407600000,
          s: 1223134200000
        }, {
          e: 1238857200000,
          s: 1254583800000
        }, {
          e: 1270306800000,
          s: 1286033400000
        }, {
          e: 1301756400000,
          s: 1317483000000
        }, {
          e: 1333206000000,
          s: 1349537400000
        }, {
          e: 1365260400000,
          s: 1380987000000
        }, {
          e: 1396710000000,
          s: 1412436600000
        }]
      }, {
        name: 'Australia/Perth',
        rules: [{
          e: 1206813600000,
          s: 1224957600000
        }, false, false, false, false, false, false]
      }, {
        name: 'Europe/Helsinki',
        rules: [{
          e: 1224982800000,
          s: 1206838800000
        }, {
          e: 1256432400000,
          s: 1238288400000
        }, {
          e: 1288486800000,
          s: 1269738000000
        }, {
          e: 1319936400000,
          s: 1301187600000
        }, {
          e: 1351386000000,
          s: 1332637200000
        }, {
          e: 1382835600000,
          s: 1364691600000
        }, {
          e: 1414285200000,
          s: 1396141200000
        }]
      }, {
        name: 'Europe/Minsk',
        rules: [{
          e: 1224979200000,
          s: 1206835200000
        }, {
          e: 1256428800000,
          s: 1238284800000
        }, {
          e: 1288483200000,
          s: 1269734400000
        }, false, false, false, false]
      }, {
        name: 'Europe/Moscow',
        rules: [{
          e: 1224975600000,
          s: 1206831600000
        }, {
          e: 1256425200000,
          s: 1238281200000
        }, {
          e: 1288479600000,
          s: 1269730800000
        }, false, false, false, false]
      }, {
        name: 'Pacific/Apia',
        rules: [false, false, false, {
          e: 1301752800000,
          s: 1316872800000
        }, {
          e: 1333202400000,
          s: 1348927200000
        }, {
          e: 1365256800000,
          s: 1380376800000
        }, {
          e: 1396706400000,
          s: 1411826400000
        }]
      }, {
        name: 'Pacific/Fiji',
        rules: [false, false, {
          e: 1269698400000,
          s: 1287842400000
        }, {
          e: 1327154400000,
          s: 1319292000000
        }, {
          e: 1358604000000,
          s: 1350741600000
        }, {
          e: 1390050000000,
          s: 1382796000000
        }, {
          e: 1421503200000,
          s: 1414850400000
        }]
      }, {
        name: 'Europe/London',
        rules: [{
          e: 1224982800000,
          s: 1206838800000
        }, {
          e: 1256432400000,
          s: 1238288400000
        }, {
          e: 1288486800000,
          s: 1269738000000
        }, {
          e: 1319936400000,
          s: 1301187600000
        }, {
          e: 1351386000000,
          s: 1332637200000
        }, {
          e: 1382835600000,
          s: 1364691600000
        }, {
          e: 1414285200000,
          s: 1396141200000
        }]
      }]
    };

    /**
     * Collects timezone details.
     * Updates checksum based on tz
     * @function
     *
     * @returns {Timezone} fields
     * tz - getTimezoneOffset in the Date API (in milliseconds)
     * tzName - jsTimezoneDetect 3rd party library
     * dst - Boolean for daylight's savings. Moving to back-end.
     */

    var collectTimezoneFields = function collectTimezoneFields() {
      var fields = {
        tz: -(new Date().getTimezoneOffset() * 60000),
        tzName: jstz.determine().name(),
        dst: true // TODO: remove this once back-end code is done.

      };
      return fields;
    };

    var generateSpoofFlag = function generateSpoofFlag() {
      var result = [0, 0, 0, 0 // selenium
      ];
      var propEnum = {
        NO: 0,
        YES: 1,
        PHANTOMJS: 2,
        NODEJS: 3,
        COUCHJS: 4,
        RHINO: 5,
        CHROMIUM: 6
      }; // 1st digit - useragent check

      (function () {
        try {
          if (window.navigator.userAgent.toLowerCase().indexOf(decodeURIComponent('%70%68%61%6E%74%6F%6D%6A%73')) > -1) {
            result[0] = propEnum.YES;
          } else {
            result[0] = propEnum.NO;
          }
        } catch (e) {
          result[0] = propEnum.NO;
        }
      })(); // 2nd digit - global properties check


      (function () {
        try {
          if (window['phantom'] && typeof window['phantom']['libraryPath'] == 'string' && typeof window['phantom']['injectJs'] === 'function') {
            //commenting the below as it adds '2' at the end of 'sf' which makes its length 5
            //SF value should be 4 and 2nd digit denotes headless such as phantomJS, couch, rhino etc
            //result = result.concat(propEnum.PHANTOMJS);
            result[1] = propEnum.PHANTOMJS;
            return;
          }

          if (window['Buffer']) {
            result[1] = propEnum.NODEJS;
            return;
          }

          if (window['emit']) {
            result[1] = propEnum.COUCHJS;
            return;
          }

          if (window['spawn']) {
            result[1] = propEnum.RHINO;
            return;
          }

          if (window['doAutomation'] || window['domAutomationController']) {
            result[1] = propEnum.CHROMIUM;
            return;
          }

          result[1] = propEnum.NO;
        } catch (e) {
          result[1] = propEnum.NO;
        }
      })(); // 3rd digit - size check


      (function () {
        try {
          if (window.outerWidth === 0 && window.outerHeight === 0) {
            result[2] = propEnum.YES;
            return;
          }

          result[2] = propEnum.NO;
        } catch (e) {
          result[2] = propEnum.NO;
        }
      })(); // 4th digit - seleniumCheck


      (function () {
        try {
          if (window.document['$cdc_asdjflasutopfhvcZLmcfl_']['cache_']) {
            // chrome selenium properties. we have more enhanced logic at backend to
            // identify chrome selenium.
            result[3] = propEnum.YES;
            return;
          }
        } catch (e) {//empty
        }

        try {
          if (window.document.documentElement.getAttribute(decodeURIComponent('%77%65%62%64%72%69%76%65%72'))) {
            //firefox
            //decoded string = webdriver
            result[3] = propEnum.YES;
            return;
          }
        } catch (e) {//empty
        }

        try {
          if (decodeURIComponent('%5F%53%65%6C%65%6E%69%75%6D%5F%49%44%45%5F%52%65%63%6F%72%64%65%72') in window) {
            // a firefox plugin
            //decoded string "_Selenium_IDE_Recorder"
            result[3] = propEnum.YES;
            return;
          }
        } catch (e) {//empty
        }

        try {
          if (decodeURIComponent('%5F%5F%77%65%62%64%72%69%76%65%72%5F%73%63%72%69%70%74%5F%66%6E') in document) {
            // IE
            //decoded string "__webdriver_script_fn"
            result[3] = propEnum.YES;
            return;
          }
        } catch (e) {//empty
        }

        result[3] = propEnum.NO;
      })();

      return result.join('');
    };

    /**
     * Sets the true browser property in p1
     * @function
     *
     * UNDEFINED      : -1,
     * CHROME         : 1,
     * OPERA          : 2,
     * FIREFOX        : 3,
     * SAFARI         : 4,
     * IE             : 5,
     * EDGE           : 6,
     * MOBILE_CHROME  : 7,
     * MOBILE_SAFARI  : 8,
     * SAFARI_WEBVIEW	: 9,
     * MOBILE_FIREFOX	: 10,
     * EDGE_CHROMIUM  : 11,
     * MOBILE_EDGE_CHROMIUM  : 12,
     * CHROME_WEBVIEW: 13
     */

    var setTrueBrowser = function setTrueBrowser(utils) {
      var _a, _b;

      var safariErrorMessage = "NULL IS NOT AN OBJECT (EVALUATING 'NULL[0]')";
      var chromeErrorMessage = "CANNOT READ PROPERTY '0' OF NULL";
      var chromeNewerV8ErrorMessage = "CANNOT READ PROPERTIES OF NULL (READING '0')";
      var firefoxErrorMessage = 'NULL HAS NO PROPERTIES';
      var edgeErrorMessage = "UNABLE TO GET PROPERTY '0' OF UNDEFINED OR NULL REFERENCE";
      var errorMessage; // following errorMessage is unique for each browser and helps in finding true browser

      try {
        // @ts-expect-error: Object is possibly 'null'.
        null[0]();
      } catch (err) {
        errorMessage = err.message.toUpperCase();
      }

      try {
        // https://stackoverflow.com/questions/9847580/how-to-detect-safari-chrome-ie-firefox-and-opera-browser
        if (window['opr'] && window['opr']['addons'] || window['opera']) {
          return 2;
        }

        if (typeof window['InstallTrigger'] !== 'undefined' || errorMessage === firefoxErrorMessage) {
          if (typeof window['orientation'] !== 'undefined') {
            return 10;
          } else {
            return 3;
          }
        } // IE Browser check


        if (
        /*@cc_on!@*/
        false || typeof document['documentMode'] !== 'undefined') {
          return 5;
        } else if (typeof window['StyleMedia'] !== 'undefined' || errorMessage === edgeErrorMessage) {
          // If !IE && typeof window.StyleMedia !== "undefined"
          return 6;
        }

        var isChrome = window['chrome'];
        var isMobile = typeof window['orientation'] !== 'undefined';

        if (isChrome || errorMessage === chromeErrorMessage || errorMessage === chromeNewerV8ErrorMessage) {
          if (window.clientInformation && window.clientInformation.plugins && window.clientInformation.plugins.length > 0) {
            if (window.location['fragmentDirective'] && ((_a = window.clientInformation.plugins[0].name) === null || _a === void 0 ? void 0 : _a.indexOf('Chrome')) >= 0) {
              if (isMobile) {
                if (checkIfRunningOnChromeWebView()) {
                  return 13;
                }

                return 7;
              }

              return 1;
            } else if (((_b = window.clientInformation.plugins[0].name) === null || _b === void 0 ? void 0 : _b.indexOf('Edge')) >= 0) {
              if (isMobile) {
                return 12;
              }

              return 11;
            }
          }

          if (isMobile) {
            if (checkIfRunningOnChromeWebView()) {
              return 13;
            }

            return 7;
          }

          return 1;
        }

        if (typeof window['__firefox__'] !== 'undefined') {
          return 10;
        }

        if (typeof window['__gCrWeb'] !== 'undefined' || typeof window['__crWeb'] !== 'undefined' || typeof window['FormControlElement'] !== 'undefined') {
          return 7;
        }

        var isSafari = /constructor/i.test(window.HTMLElement.toString()) || typeof document !== 'undefined' && typeof document['onwebkitmouseforcechanged'] !== 'undefined' || typeof window['webkitNotifications'] !== 'undefined' || Object.prototype.toString.call(window.HTMLElement).indexOf('Constructor') > 0;

        if (isSafari || errorMessage === safariErrorMessage) {
          var isMobileS = typeof navigator['standalone'] !== 'undefined' && typeof window.orientation !== 'undefined';

          if (!isMobileS) {
            return 4;
          } else {
            if (!!navigator.mediaDevices || typeof navigator.serviceWorker !== 'undefined' || typeof navigator.mediaDevices !== 'undefined' && typeof navigator.mediaDevices.enumerateDevices !== 'undefined') {
              return 8;
            } else {
              return 9;
            }
          }
        }

        return -1;
      } catch (error) {
        triggerError(error, utils, ErrorField.tb, ErrorLocation.P1);
        return -1;
      }
    };
    /**
     * Function to check if Fraudnet is Running on Chrome Webview.
     * The API checks below will only pass if run on Mobile Chrome Browser or Chrome Custom Tabs.
     * They should fail when running on Chrome WebView
     */

    function checkIfRunningOnChromeWebView() {
      var hasLocalStorageSupport = false;

      try {
        hasLocalStorageSupport = 'localStorage' in window && window.localStorage != null;
      } catch (e) {
        /* If we get a security exception we know the feature exists, but cookies are disabled */
        if (e.name == 'NS_ERROR_DOM_SECURITY_ERR' || e.name == 'SecurityError') {
          hasLocalStorageSupport = true;
        }
      }

      var hasNotificationSupport = 'Notification' in window ? true : 'webkitNotifications' in window ? true : false;
      var hasPushMessagesSupport = 'PushManager' in window && 'PushSubscription' in window;
      return !(hasLocalStorageSupport || hasNotificationSupport || hasPushMessagesSupport);
    }

    /**
     * Sets the P1 timing details.
     * @function
     *
     * @param {Utils} utils
     *
     * @returns {
     *  {number} time
     *  {PT1} pt1
     * }
     *
     * Updates checksum based on preP1PostTime
     */

    var setP1TimingDetails = function setP1TimingDetails(utils) {
      var preP1PostTime = Date.now();
      var pt1 = {
        i: (utils.timing.iframeLoadEnd - utils.timing.iframeLoadStart).toFixed(2),
        pp1: (preP1PostTime - utils.timing.start).toFixed(2),
        cd1: (preP1PostTime - utils.timing.p1Start).toFixed(2),
        tb: setTrueBrowser(utils),
        sf: generateSpoofFlag()
      };
      return {
        time: preP1PostTime,
        pt1: pt1
      };
    };

    /* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

    /* SHA-256 (FIPS 180-4) implementation in JavaScript                  (c) Chris Veness 2002-2019  */

    /*                                                                                   MIT Licence  */

    /* www.movable-type.co.uk/scripts/sha256.html                                                     */

    /* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

    /**
     * SHA-256 hash function reference implementation.
     *
     * This is an annotated direct implementation of FIPS 180-4, without any optimisations. It is
     * intended to aid understanding of the algorithm rather than for production use.
     *
     * While it could be used where performance is not critical, I would recommend using the ‘Web
     * Cryptography API’ (developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) for the browser,
     * or the ‘crypto’ library (nodejs.org/api/crypto.html#crypto_class_hash) in Node.js.
     *
     * See csrc.nist.gov/groups/ST/toolkit/secure_hashing.html
     *     csrc.nist.gov/groups/ST/toolkit/examples.html
     */
    var cryptoChksum = function () {
      /**
       * Generates SHA-256 hash of string.
       *
       * @param   {string} msg - (Unicode) string to be hashed.
       * @param   {Object} [options]
       * @param   {string} [options.msgFormat=string] - Message format: 'string' for JavaScript string
       *   (gets converted to UTF-8 for hashing); 'hex-bytes' for string of hex bytes ('616263' ≡ 'abc') .
       * @param   {string} [options.outFormat=hex] - Output format: 'hex' for string of contiguous
       *   hex bytes; 'hex-w' for grouping hex bytes into groups of (4 byte / 8 character) words.
       * @returns {string} Hash of msg as hex character string.
       *
       * @example
       *   import sha256 from './sha256.js';
       *   const hash = sha256.hash('abc'); // 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
       */
      var hash = function hash(msg, options) {
        var defaults = {
          msgFormat: 'string',
          outFormat: 'hex'
        };

        var opt = _extends(defaults, options); // note use throughout this routine of 'n >>> 0' to coerce Number 'n' to unsigned 32-bit integer


        switch (opt.msgFormat) {
          default: // default is to convert string to UTF-8, as SHA only deals with byte-streams

          case 'string':
            msg = utf8Encode(msg);
            break;

          case 'hex-bytes':
            msg = hexBytesToString(msg);
            break;
          // mostly for running tests
        } // constants [§4.2.2]


        var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]; // initial hash value [§5.3.3]

        var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]; // PREPROCESSING [§6.2.1]

        msg += String.fromCharCode(0x80); // add trailing '1' bit (+ 0's padding) to string [§5.1.1]
        // convert string msg into 512-bit blocks (array of 16 32-bit integers) [§5.2.1]

        var l = msg.length / 4 + 2; // length (in 32-bit integers) of msg + ‘1’ + appended length

        var N = Math.ceil(l / 16); // number of 16-integer (512-bit) blocks required to hold 'l' ints

        var M = new Array(N); // message M is N×16 array of 32-bit integers

        for (var i = 0; i < N; i++) {
          M[i] = new Array(16);

          for (var j = 0; j < 16; j++) {
            // encode 4 chars per integer (64 per block), big-endian encoding
            M[i][j] = msg.charCodeAt(i * 64 + j * 4 + 0) << 24 | msg.charCodeAt(i * 64 + j * 4 + 1) << 16 | msg.charCodeAt(i * 64 + j * 4 + 2) << 8 | msg.charCodeAt(i * 64 + j * 4 + 3) << 0;
          } // note running off the end of msg is ok 'cos bitwise ops on NaN return 0

        } // add length (in bits) into final pair of 32-bit integers (big-endian) [§5.1.1]
        // note: most significant word would be (len-1)*8 >>> 32, but since JS converts
        // bitwise-op args to 32 bits, we need to simulate this by arithmetic operators


        var lenHi = (msg.length - 1) * 8 / Math.pow(2, 32);
        var lenLo = (msg.length - 1) * 8 >>> 0;
        M[N - 1][14] = Math.floor(lenHi);
        M[N - 1][15] = lenLo; // HASH COMPUTATION [§6.2.2]

        for (var i = 0; i < N; i++) {
          var W = new Array(64); // 1 - prepare message schedule 'W'

          for (var t = 0; t < 16; t++) {
            W[t] = M[i][t];
          }

          for (var t = 16; t < 64; t++) {
            W[t] = σ1(W[t - 2]) + W[t - 7] + σ0(W[t - 15]) + W[t - 16] >>> 0;
          } // 2 - initialise working variables a, b, c, d, e, f, g, h with previous hash value


          var a = H[0],
              b = H[1],
              c = H[2],
              d = H[3],
              e = H[4],
              f = H[5],
              g = H[6],
              h = H[7]; // 3 - main loop (note '>>> 0' for 'addition modulo 2^32')

          for (var t = 0; t < 64; t++) {
            var T1 = h + Σ1(e) + Ch(e, f, g) + K[t] + W[t];
            var T2 = Σ0(a) + Maj(a, b, c);
            h = g;
            g = f;
            f = e;
            e = d + T1 >>> 0;
            d = c;
            c = b;
            b = a;
            a = T1 + T2 >>> 0;
          } // 4 - compute the new intermediate hash value (note '>>> 0' for 'addition modulo 2^32')


          H[0] = H[0] + a >>> 0;
          H[1] = H[1] + b >>> 0;
          H[2] = H[2] + c >>> 0;
          H[3] = H[3] + d >>> 0;
          H[4] = H[4] + e >>> 0;
          H[5] = H[5] + f >>> 0;
          H[6] = H[6] + g >>> 0;
          H[7] = H[7] + h >>> 0;
        } // convert H0..H7 to hex strings (with leading zeros)


        for (var h = 0; h < H.length; h++) {
          H[h] = ('00000000' + H[h].toString(16)).slice(-8);
        } // concatenate H0..H7, with separator if required


        var separator = opt.outFormat == 'hex-w' ? ' ' : '';
        return H.join(separator);
        /* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

        function utf8Encode(str) {
          try {
            return new TextEncoder().encode(str, 'utf-8').reduce(xy, '');
          } catch (e) {
            // no TextEncoder available?
            return unescape(encodeURIComponent(str)); // monsur.hossa.in/2012/07/20/utf-8-in-javascript.html
          }

          function xy(prev, curr) {
            return prev + String.fromCharCode(curr);
          }
        }

        function hexBytesToString(hexStr) {
          // convert string of hex numbers to a string of chars (eg '616263' -> 'abc').
          var str = hexStr.replace(' ', ''); // allow space-separated groups

          return str == '' ? '' : str.match(/.{2}/g).map(yz).join('');

          function yz(_byte) {
            return String.fromCharCode(parseInt(_byte, 16));
          }
        }
      };
      /**
       * Rotates right (circular right shift) value x by n positions [§3.2.4].
       * @private
       */


      var ROTR = function ROTR(n, x) {
        return x >>> n | x << 32 - n;
      };
      /**
       * Logical functions [§4.1.2].
       * @private
       */


      var Σ0 = function Σ0(x) {
        return ROTR(2, x) ^ ROTR(13, x) ^ ROTR(22, x);
      };

      var Σ1 = function Σ1(x) {
        return ROTR(6, x) ^ ROTR(11, x) ^ ROTR(25, x);
      };

      var σ0 = function σ0(x) {
        return ROTR(7, x) ^ ROTR(18, x) ^ x >>> 3;
      };

      var σ1 = function σ1(x) {
        return ROTR(17, x) ^ ROTR(19, x) ^ x >>> 10;
      };

      var Ch = function Ch(x, y, z) {
        return x & y ^ ~x & z;
      }; // 'choice'


      var Maj = function Maj(x, y, z) {
        return x & y ^ x & z ^ y & z;
      }; // 'majority'


      return {
        hash: hash
      };
    }();

    /**
     * Generate checksum value based on
     *  - navigator useragent
     *  - screen color Depth
     *  - screen width
     *  - timezone name
     *  - epoch time
     * @function
     *
     * @param {P1Data} p1Payload
     * @param {Utils} utils
     *
     * @returns {
     *  ph1,
     *  asyncNewChecksumString
     * }
     */

    var generateChecksumFields = function generateChecksumFields(p1Payload, utils) {
      console.log('%c-> generateChecksumFields', 'background: #222; color: #bada55');
      var checkSumString = '';
      var asyncNewChecksumString = '';
      var asyncChecksumKeys = [];
      var random; // 1. navigator useragent

      if (p1Payload.navigator && p1Payload.navigator.userAgent) {
        var ua = p1Payload.navigator.userAgent;
        checkSumString = _addToChecksumString(checkSumString, ua);
        random = getRandomNumber(1, 5);
        var randomUA = '';
        var tempUA = ua.substring(0, ua.length <= 100 ? ua.length : 100);

        for (var i = 0; i <= tempUA.length / random; i++) {
          randomUA += tempUA.substring(random * i - 1, random * i);
        }

        var obj = _addToAsyncChecksumString('ua', randomUA, asyncNewChecksumString, asyncChecksumKeys);

        asyncChecksumKeys = obj.asyncChecksumKeys;
        asyncNewChecksumString = obj.asyncNewChecksumString;
      }

      if (p1Payload.screen) {
        var screen = p1Payload.screen; // 2. screen.colorDepth

        if (isNumber(screen.colorDepth)) {
          checkSumString = _addToChecksumString(checkSumString, screen.colorDepth.toString());

          var _obj = _addToAsyncChecksumString('colorDepth', screen.colorDepth.toString(), asyncNewChecksumString, asyncChecksumKeys);

          asyncChecksumKeys = _obj.asyncChecksumKeys;
          asyncNewChecksumString = _obj.asyncNewChecksumString;
        } // 3. screen.width


        if (isNumber(screen.width)) {
          checkSumString = _addToChecksumString(checkSumString, screen.width.toString());

          var _obj2 = _addToAsyncChecksumString('width', screen.width.toString(), asyncNewChecksumString, asyncChecksumKeys);

          asyncChecksumKeys = _obj2.asyncChecksumKeys;
          asyncNewChecksumString = _obj2.asyncNewChecksumString;
        }
      } // 4. timezone


      if (p1Payload.tzName) {
        checkSumString = _addToChecksumString(checkSumString, p1Payload.tzName);

        var _obj3 = _addToAsyncChecksumString('tz', p1Payload.tz.toString(), asyncNewChecksumString, asyncChecksumKeys);

        asyncChecksumKeys = _obj3.asyncChecksumKeys;
        asyncNewChecksumString = _obj3.asyncNewChecksumString;
      } // 5. time


      if (p1Payload.time) {
        checkSumString = _addToChecksumString(checkSumString, p1Payload.time.toString());

        var _obj4 = _addToAsyncChecksumString('time', p1Payload.time.toString(), asyncNewChecksumString, asyncChecksumKeys);

        asyncChecksumKeys = _obj4.asyncChecksumKeys;
        asyncNewChecksumString = _obj4.asyncNewChecksumString;
      }

      console.log('checkSumString: ', checkSumString);
      console.log('ph1: ', _generateChecksum(checkSumString));
      return {
        ph1: _generateChecksum(checkSumString),
        asynchk: _generateAsyncChecksum(utils, asyncChecksumKeys, asyncNewChecksumString, random)
      };
    };
    /**
     * Adds checksum key to the order list
     * Concatenates an element to the async checksum string.
     * @function
     *
     * @param {string} checksumKey
     * @param {string} checksumValue
     * @param {string} asyncNewChecksumString
     * @param {string[]} asyncChecksumKeys
     */

    var _addToAsyncChecksumString = function _addToAsyncChecksumString(checksumKey, checksumValue, asyncNewChecksumString, asyncChecksumKeys) {
      asyncNewChecksumString += checksumValue;
      asyncChecksumKeys.push(checksumKey);
      return {
        asyncNewChecksumString: asyncNewChecksumString,
        asyncChecksumKeys: asyncChecksumKeys
      };
    };
    /**
     * Concatenates an element to the checksum string.
     * @function
     *
     * @param {string} checkSumString
     * @param {string} value
     *
     * @returns {string} checkSumString
     */


    var _addToChecksumString = function _addToChecksumString(checkSumString, value) {
      return checkSumString += value;
    };
    /**
     * Sets Sync checksum to payload
     * Converts the checksumString to a 32-bit integer, to 2 decimal places.
     *
     * Currently a combination of:
     * 1. userAgent,
     * 2. screen's colorDepth & width,
     * 3. timezone name,
     * 4. and epoch timestamp.
     * @function
     *
     * @param {string} str
     *
     * @returns {string} hashed string fixied to 2 decimals
     */


    var _generateChecksum = function _generateChecksum(str) {
      return hash(str).toFixed(2);
    };
    /**
     * Sets Async checksum to payload
     * Converts the checksumString to a Sha256 hash.
     *
     * Currently a combination of checksumString:
     * 1. userAgent's every nth character based on random generated number between 1 and 5,
     * 2. screen's colorDepth & width,
     * 3. timezone name,
     * 4. and epoch timestamp.
     *
     * @param {Utils} utils
     * @param {string[]} asyncChecksumKeys
     * @param {string} asyncNewChecksumString
     * @param {number} random
     *
     * @returns {AsyncChecksum}
     */


    var _generateAsyncChecksum = function _generateAsyncChecksum(utils, asyncChecksumKeys, asyncNewChecksumString, random) {
      var _a, _b;

      if (typeof ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.appId) !== 'undefined') {
        asyncNewChecksumString = asyncNewChecksumString + utils.configuration.appId;
      }

      if (typeof ((_b = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _b === void 0 ? void 0 : _b.correlationId) !== 'undefined') {
        asyncNewChecksumString = asyncNewChecksumString + utils.configuration.correlationId;
      }

      asyncChecksumKeys.push('appId', 'correlationId', random === null || random === void 0 ? void 0 : random.toString());
      console.log('asyncChecksumKeys: ', asyncChecksumKeys);
      console.log('asyncNewChecksumString: ', asyncNewChecksumString);
      console.log('ph2: ', cryptoChksum.hash(asyncNewChecksumString));
      return {
        ph2: cryptoChksum.hash(asyncNewChecksumString),
        o: asyncChecksumKeys
      };
    };

    /**
     * Sets attributes related to HeadLess browser attributes.
     * @function
     *
     * @param {Utils} utils
     *
     * @returns
     */
    var setHeadlessAtttributes = function setHeadlessAtttributes() {
      var hlb = {};

      if (typeof navigator.webdriver !== 'undefined') {
        hlb.wd = navigator.webdriver;
      }

      hlb.chromeWSRT = Boolean(window['chrome'] && (window['chrome']['webstore'] || window['chrome']['runtime'])); // the following is commented for now and will be moved to post audit call in the next release
      // before adding to /pa, need to see availability of this in different browsers
      // and see if its worth adding to /pa.

      /*
      if (typeof navigator.permissions !== 'undefined') {
        const permissionStatus = navigator.permissions.query({ name: 'notifications' });
        if (
          Notification &&
          Notification.permission === 'denied' &&
          permissionStatus &&
          permissionStatus['state'] === 'prompt'
        ) {
          hlb.permissions = false;
        }
      }*/

      if (typeof navigator.plugins !== 'undefined') {
        hlb.plgSize = navigator.plugins.length;
      }

      if (typeof navigator.languages !== 'undefined') {
        hlb.lgSize = navigator.languages.length;
      }

      if (typeof navigator['connection'] !== 'undefined' && navigator['connection']['rtt']) {
        hlb.rtt = String(navigator['connection']['rtt']);
      }

      return hlb;
    };

    /**
     *  saves collected data in window object for submitting later as part of io feature
     */

    var saveDataForIOFeature = function saveDataForIOFeature(endpointType, payloadData) {
      if (endpointType && payloadData && window.PAYPAL.asyncData.d) {
        if (endpointType === CollectKeys.W_TS || endpointType === CollectKeys.PA) {
          var existingData = window.PAYPAL.asyncData.d[endpointType];

          if (existingData === undefined) {
            window.PAYPAL.asyncData.d[endpointType] = [payloadData];
          } else {
            existingData.push(payloadData);
            window.PAYPAL.asyncData.d[endpointType] = existingData;
          }
        } else {
          window.PAYPAL.asyncData.d[endpointType] = payloadData;
        }
      }
    };

    /**
     * Entry point for collecting p1 data.
     * If invoked without payload, it will internally invoke collectP1 to populate data
     * If data is provided, it will use that to fire POST request
     * @function
     *
     * @param {Utils} utils
     * @param {?P1Data} payloadData
     */

    var triggerP1 = function triggerP1(utils, payloadData) {
      var _a, _b, _c;

      console.log('%c-> entering triggerP1', 'background: #222; color: #bada55');

      try {
        utils.timing.p1Start = Date.now();

        if (!payloadData || payloadData == null || typeof payloadData === 'undefined') {
          payloadData = collectP1(utils);

          if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.io) {
            saveDataForIOFeature(CollectKeys.P1, payloadData);
            return;
          }
        }

        new AjaxRequest({
          type: 'POST',
          contentType: 'application/json',
          url: constants.POST1_ENDPOINT,
          data: JSON.stringify({
            appId: (_b = utils.configuration) === null || _b === void 0 ? void 0 : _b.appId,
            correlationId: (_c = utils.configuration) === null || _c === void 0 ? void 0 : _c.correlationId,
            payload: payloadData
          }),
          success: function success(response) {
            var _a;

            if ((_a = response === null || response === void 0 ? void 0 : response.req) === null || _a === void 0 ? void 0 : _a.response) {
              var data = response.req.response; // set vid to local storage from response

              try {
                if (typeof JSON.parse(data)[VID_LOCAL_STORAGE] !== 'undefined') {
                  setItemToLocalStorage(utils, VID_LOCAL_STORAGE, JSON.parse(data)[VID_LOCAL_STORAGE]);
                }

                if (typeof JSON.parse(data)[VID_FIRST_PARTY_LOCAL_STORAGE] !== 'undefined') {
                  setItemToLocalStorage(utils, VID_FIRST_PARTY_LOCAL_STORAGE, JSON.parse(data)[VID_FIRST_PARTY_LOCAL_STORAGE]);
                }

                if (typeof JSON.parse(data)[DDI_LOCAL_STORAGE] !== 'undefined') {
                  setItemToLocalStorage(utils, DDI_LOCAL_STORAGE, JSON.parse(data)[DDI_LOCAL_STORAGE]);
                }
              } catch (err) {
                triggerError(err, utils, ErrorField.tP1, ErrorLocation.P1);
              }
            } // notify parent domain that P1 sent successfully


            window.parent.postMessage(JSON.stringify({
              p1Sent: true,
              utils: utils
            }), '*');
          },
          error: function error(_, err) {
            triggerError(err, utils, ErrorField.tP1A, ErrorLocation.P1);
          }
        }).send();
      } catch (err) {
        triggerError(err, utils, ErrorField.tP1, ErrorLocation.P1);
      }
    };
    /**
     * Function which is used to collect p1 based on the Utils object
     * Can be invoked by client on demand or by triggerP1
     * @function
     *
     * @param {Utils} utils
     *
     * @returns {P1Data} payloadData
     */

    var collectP1 = function collectP1(utils) {
      var _lst;

      var _a;

      console.log('%c-> entering collectP1', 'background: #222; color: #bada55');
      var isInTreatment = utils.configuration.trt;
      var timezoneFields = collectTimezoneFields();
      var payloadData = {
        trt: isInTreatment,
        connectionData: collectNavigatorConnectionFields(),
        navigator: collectNavigatorFields(utils),
        ch: utils.configuration.ch,
        screen: collectScreenFields(),
        window: collectWindowDimensionFields(),
        // intentionally named incorrectly (FN uses referer instead of referrer)
        referer: utils.configuration.referer,
        URL: utils.configuration.u || utils.configuration.url,
        rvr: constants.FN_RELEASE_VERSION,
        tnt: utils.configuration.tnt,
        // should be visible only in IE
        activeXDefined: typeof window.ActiveXObject !== 'undefined',
        flashVersion: collectFlashVersion(),
        // first party cookie
        fp: utils.configuration.fp,
        // ddi
        lst: (_lst = {
          // temporary solution for Saucelabs issue
          // TODO: remove once fixed by Saucelab
          ddiLst: (_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.sc
        }, _defineProperty(_lst, DDI_LOCAL_STORAGE, getItemFromLocalStorage(utils, DDI_LOCAL_STORAGE)), _defineProperty(_lst, VID_LOCAL_STORAGE, getItemFromLocalStorage(utils, VID_LOCAL_STORAGE)), _defineProperty(_lst, VID_FIRST_PARTY_LOCAL_STORAGE, getItemFromLocalStorage(utils, VID_FIRST_PARTY_LOCAL_STORAGE)), _lst),
        // timezone
        tz: timezoneFields.tz,
        tzName: timezoneFields.tzName,
        dst: timezoneFields.dst,
        //web integration type - iframe or web direct
        wit: getWebIntegrationType()
      };


      var p1timingDetails = setP1TimingDetails(utils);
      payloadData.time = p1timingDetails.time;
      payloadData.pt1 = p1timingDetails.pt1;

      try {
        var checksum = generateChecksumFields(payloadData, utils);
        payloadData.pt1.ph1 = checksum.ph1;
        payloadData.asynchk = checksum.asynchk;
      } catch (error) {
        triggerError(error, utils, ErrorField.gCF, ErrorLocation.P1);
      }

      try {
        payloadData.hlb = setHeadlessAtttributes();
      } catch (error) {
        triggerError(error, utils, ErrorField.sHA, ErrorLocation.P1);
      }

      try {
        payloadData.pkc = utils.configuration.pkc;
      } catch (error) {
        triggerError(error, utils, ErrorField.pkc, ErrorLocation.FN);
      }

      if (utils.configuration.wv) {
        payloadData.wv = true;
      }

      console.log('%c -> p1 data ', 'background: #222; color: #bada55', payloadData);
      return payloadData;
    };

    /**
     * Gathers navigator plugins.
     * @function
     *
     * @param {Utils} utils
     *
     * @returns
     */
    var collectPlugins = function collectPlugins(utils) {
      var _a, _b;

      console.log('%c-> entering collectPlugins', 'background: #222; color: #bada55');
      var pluginsArray = [];
      var iePluginList = {
        pdf: ['AcroPDF.PDF', 'AcroPDF.PDF.1', 'PDF.PdfCtrl', 'PDF.PdfCtrl.5', 'PDF.PdfCtrl.1'],
        flash: ['ShockwaveFlash.ShockwaveFlash'],
        realplayer: ['rmocx.RealPlayer G2 Control', 'rmocx.RealPlayer G2 Control.1', 'RealPlayer.RealPlayer(tm) ActiveX Control (32-bit)', 'RealVideo.RealVideo(tm) ActiveX Control (32-bit)', 'RealPlayer'],
        shockwave: ['SWCtl.SWCtl'],
        wmplayer: ['WMPlayer.OCX']
      }; // MARK: private functions

      var collectNormalizedMimeTypes = function collectNormalizedMimeTypes(plugin) {
        var mimeTypesArray = [];
        var normalizedMimeType;

        for (var i = 0; i < plugin.length; i += 1) {
          if (typeof plugin.item === 'function' && _typeof(plugin.item(i)) === 'object') {
            normalizedMimeType = {
              t: plugin.item(i).type,
              s: plugin.item(i).suffixes
            };
            mimeTypesArray.push(normalizedMimeType);
          }
        }

        return mimeTypesArray;
      };

      var getPluginVersion = function getPluginVersion(activeX, pluginName) {
        var version;

        try {
          if (pluginName === 'flash') {
            version = activeX.GetVariable('$version');
            version = version.split(' ')[1].replace(/,/g, '.');
          } else if (pluginName === 'realplayer') {
            version = activeX.getVersionInfo();
          } else if (pluginName === 'wmplayer') {
            version = activeX.versionInfo;
          } else if (pluginName === 'pdf') {
            version = activeX.GetVersions().split(',')[0].split('=')[1];
          } else if (pluginName === 'shockwave') {
            version = activeX.ShockwaveVersion('');
          }
        } catch (e) {// empty
        }

        return version;
      };

      var collectNormalizedPlugins = function collectNormalizedPlugins(plugin, pluginName) {
        var i;
        var activeX;
        var iePlugin;
        var version;
        var pluginLength;

        for (i = 0; i < plugin.length; i += 1) {
          try {
            activeX = new window.ActiveXObject(plugin[i]);

            if (activeX) {
              pluginLength = utils.timing.iePlugin.length;
              utils.timing.iePlugin[pluginLength] = {};
              utils.timing.iePlugin[pluginLength].name = pluginName;
              utils.timing.iePlugin[pluginLength].start = Date.now();
              version = getPluginVersion(activeX, pluginName);
              iePlugin = {
                n: pluginName,
                fn: plugin[i],
                v: version
              };
              break;
            }

            utils.timing.iePlugin[i].end = Date.now();
          } catch (e) {// For some plugins, it is expected to throw errors here.
          }
        }

        return iePlugin;
      }; // MARK: Begin _collectPlugins() login


      var cpStart = Date.now();
      var normalizedPlugin = {};

      if (typeof navigator.plugins !== 'undefined' && navigator.plugins.length > 0) {
        for (var p = 0; p < navigator.plugins.length; p += 1) {
          var pgData = navigator.plugins[p];
          normalizedPlugin = {
            mT: collectNormalizedMimeTypes(navigator.plugins[p]),
            n: (_a = pgData.name) !== null && _a !== void 0 ? _a : '',
            v: (_b = pgData.version) !== null && _b !== void 0 ? _b : '',
            fn: pgData.filename,
            d: pgData.description
          };
          pluginsArray.push(normalizedPlugin);
        }
      } else if (typeof window.ActiveXObject !== 'undefined') {
        utils.timing.iePlugin = [];

        for (var _p in iePluginList) {
          if (Object.prototype.hasOwnProperty.call(iePluginList, _p)) {
            normalizedPlugin = collectNormalizedPlugins(iePluginList[_p], _p);

            if (normalizedPlugin) {
              pluginsArray.push(normalizedPlugin);
            }
          }
        }

        if (navigator.javaEnabled()) {
          pluginsArray.push({
            n: 'Java',
            fn: 'Java'
          });
        }
      }

      pluginsArray.sort(function (plugin1, plugin2) {
        var _a, _b;

        var pName1 = (_a = plugin1 === null || plugin1 === void 0 ? void 0 : plugin1.n) === null || _a === void 0 ? void 0 : _a.toLowerCase();
        var pName2 = (_b = plugin2 === null || plugin2 === void 0 ? void 0 : plugin2.n) === null || _b === void 0 ? void 0 : _b.toLowerCase();

        if (pName1 < pName2) {
          return -1;
        }

        if (pName1 > pName2) {
          return 1;
        }

        return 0;
      });
      utils.timing.pluginsTiming = (Date.now() - cpStart).toFixed(2); // set in payload

      return pluginsArray;
    };

    /**
     * Generates a canvas image using several drawings (not rendered to user)
     * which then gets converted into a base64-encoded data URI.
     *
     * The method returns the tail characters (currently set at 50) of that representation.
     *
     * The goal is to create a signature based on the user's web-browser, OS, etc.
     * See more details here: https://browserleaks.com/canvas
     *
     * Color-mixing techniques are employed to increase the differences in rendering.
     *
     * Note that the order of the drawing operations matter:
     * 1) Draw rectangle
     * 2) Draw texts
     * 3) Draw circles
     * @function
     *
     * @param {Utils} utils
     *
     * @returns
     */
    var setCanvasFingerprint = function setCanvasFingerprint(utils) {
      console.log('%c-> entering setCanvasFingerprint', 'background: #222; color: #bada55');

      var generateCanvasDataURL = function generateCanvasDataURL(canvas, ctx) {
        utils.timing.cvStart = Date.now();

        try {
          canvas.width = 200;
          canvas.height = 200;
          canvas.style.display = 'inline'; // Draw a rectangle that serves as a background for the text

          ctx.fillStyle = '#f60';
          ctx.fillRect(95, 1, 75, 20); // Text with lowercase/uppercase/punctuation symbols
          // There are differences in how systems draw characters with curves

          var text = 'PayPal.com, <!@#$%>';
          ctx.textBaseline = 'alphabetic';
          ctx.font = "16px 'Arial'"; // Draw 1st text

          ctx.fillStyle = '#069';
          ctx.fillText(text, 2, 15); // Draw 2nd text, offset by 2px on x and y

          ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
          ctx.fillText(text, 4, 17); // Draw 3 circles of different colors that overlap each other

          var circles = [{
            fillStyle: 'rgb(0, 255, 255)',
            arc: [100, 50, 50, 0, Math.PI * 2, true]
          }, {
            fillStyle: 'rgb(255, 0, 255)',
            arc: [50, 50, 50, 0, Math.PI * 2, true]
          }, {
            fillStyle: 'rgb(255,255,0)',
            arc: [75, 100, 50, 0, Math.PI * 2, true]
          }];
          ctx.globalCompositeOperation = 'multiply';
          circles.forEach(function (circle) {
            ctx.fillStyle = circle.fillStyle;
            ctx.beginPath();
            ctx.arc.apply(ctx, _toConsumableArray(circle.arc));
            ctx.closePath();
            ctx.fill();
          });
          var cvstr = canvas.toDataURL();
          cvstr = cvstr.slice(-50); // console.log(cvstr);

          utils.timing.cvEnd = Date.now();
          return cvstr;
        } catch (err) {
          utils.timing.cvEnd = Date.now();
          return '-1';
        }
      };

      var cv = {};

      try {
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext && canvas.getContext('2d');

        if (ctx) {
          cv.h = generateCanvasDataURL(canvas, ctx);
          cv.f = 1;
          cv.t = (utils.timing.cvEnd - utils.timing.cvStart).toFixed(2);
        } else {
          cv.h = '-1';
          cv.f = 0;
          cv.t = '0';
        }
      } catch (err) {
        cv.h = '-1';
        cv.f = 1;
        cv.t = '0';
      }

      return cv;
    };

    var collectVMAttributes = function collectVMAttributes(utils) {
      console.log('%c-> entering collectVMAttributes', 'background: #222; color: #bada55');
      var perfObj = window.performance;
      utils.timing.vmStart = Date.now();
      /**
       * WebGL - Gets GPU vendor & renderer
       * Positive case - gpu = { vendor, renderer }
       * Negative case - gpu = errorObject
       * IE11 supported
       * http://caniuse.com/#feat=webgl
       */

      var setGPUName = function setGPUName() {
        console.log('%c-> entering setGPUName', 'background: #222; color: #bada55');
        utils.timing.gpuStart = Date.now();
        var gl;

        try {
          var canvas = document.createElement('canvas');

          if (typeof canvas === 'undefined' || typeof canvas.getContext === 'undefined') {
            return;
          }

          var webGL = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

          if (webGL) {
            if (!('getExtension' in webGL) || !('getParameter' in webGL)) {
              return;
            }

            var debugInfo = webGL.getExtension('WEBGL_debug_renderer_info');

            if (debugInfo) {
              gl = {
                vendor: webGL.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL),
                renderer: webGL.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
              };
            }
          }
        } catch (error) {
          // Note that this should not block any other attributes
          triggerError(error, utils, ErrorField.vm, ErrorLocation.P2);
        }

        var gpu = {
          vendor: gl === null || gl === void 0 ? void 0 : gl.vendor,
          renderer: gl === null || gl === void 0 ? void 0 : gl.renderer
        };
        utils.timing.gpuTiming = (Date.now() - utils.timing.gpuStart).toFixed(2);
        return gpu;
      };
      /**
       * window.performance.memory - returns memory values for ENTIRE chrome process
       * (including other tabs)
       * Chrome ONLY
       * usedJSHeapSize - amount of memory (in bytes) currently being used
       * totalJSHeapSize - amount of memory (in bytes) that the JS heap has allocated, including free space
       * jsHeapSizeLimit - amount of memory (in bytes) that the JS heap is limited to
       * https://trackjs.com/blog/monitoring-javascript-memory/
       * https://www.html5rocks.com/en/tutorials/memory/effectivemanagement/
       */


      var setJavascriptMemoryValues = function setJavascriptMemoryValues() {
        console.log('%c-> entering setJavascriptMemoryValues', 'background: #222; color: #bada55');
        utils.timing.jsMemStart = Date.now();
        var heap;

        if ('memory' in perfObj && window['chrome']) {
          var memory = perfObj['memory'];
          heap = {
            usedJSHeapSize: memory.usedJSHeapSize,
            totalJSHeapSize: memory.totalJSHeapSize,
            jsHeapSizeLimit: memory.jsHeapSizeLimit
          };
        }

        var jsMem = {
          usedJSHeapSize: heap === null || heap === void 0 ? void 0 : heap.usedJSHeapSize,
          totalJSHeapSize: heap === null || heap === void 0 ? void 0 : heap.totalJSHeapSize,
          jsHeapSizeLimit: heap === null || heap === void 0 ? void 0 : heap.jsHeapSizeLimit
        };
        utils.timing.jsMemTiming = (Date.now() - utils.timing.jsMemStart).toFixed(2);
        return jsMem;
      };
      /**
       * window.performance.timing - gathers info on loading of the page
       * Note that these properties are listed in the order
       * in which they occur during the navigation process.
       * IE 9 supported (may need to verify this)
       * https://developer.mozilla.org/en-US/docs/Web/API/PerformanceTiming
       * https://caniuse.com/#feat=nav-timing
       */


      var setPerformanceNavigationValues = function setPerformanceNavigationValues() {
        console.log('%c-> entering setPerformanceNavigationValues', 'background: #222; color: #bada55');
        utils.timing.perfNavStart = Date.now();
        var perfNav = perfObj === null || perfObj === void 0 ? void 0 : perfObj.timing;
        utils.timing.perfNavTiming = (Date.now() - utils.timing.perfNavStart).toFixed(2);
        return perfNav;
      };
      /**
       * hardwareConcurrency - Gets number of cores
       * IE not supported
       * https://developer.mozilla.org/en-US/docs/Web/API/NavigatorConcurrentHardware/hardwareConcurrency
       * https://developer.mozilla.org/en-US/docs/Web/API/NavigatorConcurrentHardware
       * http://caniuse.com/#feat=hardwareconcurrency
       */


      var setHardwareConcurrency = function setHardwareConcurrency() {
        console.log('%c-> entering setHardwareConcurrency', 'background: #222; color: #bada55');
        utils.timing.coresStart = Date.now();
        var cores;

        if (navigator.hardwareConcurrency) {
          cores = navigator.hardwareConcurrency;
        }

        utils.timing.coresTiming = (Date.now() - utils.timing.coresStart).toFixed(2);
        return cores;
      };
      /**
       * Add timing values to the vmAttributes object.
       * Should be called at the end of collection.
       */


      var setVMTimingDetails = function setVMTimingDetails() {
        var tmng = {
          cores: utils.timing.coresTiming,
          gpu: utils.timing.gpuTiming,
          jsMem: utils.timing.jsMemTiming,
          perfNav: utils.timing.perfNavTiming,
          total: (Date.now() - utils.timing.vmStart).toFixed(2)
        };
        return tmng;
      };

      var vm = {
        cores: setHardwareConcurrency(),
        gpu: setGPUName(),
        jsMem: setJavascriptMemoryValues(),
        perfNav: setPerformanceNavigationValues(),
        timing: setVMTimingDetails()
      };
      return vm;
    };

    var collectFrdAttributes = function collectFrdAttributes() {
      console.log('%c-> entering collectFrdAttributes', 'background: #222; color: #bada55');
      var fts = {}; //the amount of device memory in gigabytes.

      if (typeof navigator['deviceMemory'] !== 'undefined') {
        fts.dm = navigator['deviceMemory'].toString();
      } //screen orientation


      var orientation = screen['orientation'] || screen['msOrientation'] || screen['mozOrientation'];

      if (typeof orientation !== 'undefined') {
        fts.screenAngle = orientation.angle;
        fts.screenType = orientation.type;
      } //mime


      var mime = [];

      if (typeof navigator.mimeTypes !== 'undefined' && navigator['mimeTypes'].length > 0) {
        for (var i = 0; i < navigator['mimeTypes'].length; i++) {
          mime.push(navigator['mimeTypes'][i].type);
        }
      }

      fts.mime = mime; //buildID

      try {
        if (typeof navigator['buildID'] !== 'undefined') {
          fts.buildID = navigator['buildID'];
        }
      } catch (err) {
        fts.buildID = 'err';
      } //window.length


      if (typeof window.length !== 'undefined') {
        fts.wl = window.length;
      } //detect webdriver


      if (typeof navigator.webdriver !== 'undefined') {
        fts.wd = navigator.webdriver;
      } //detect fraudfox


      if (typeof navigator['mozPay'] !== 'undefined' || typeof navigator['mozContact'] !== 'undefined' || typeof navigator['mozGetUserMedia'] !== 'undefined' || typeof window['mozGetUserMedia'] !== 'undefined' || typeof screen['mozLockOrientation'] !== 'undefined') {
        fts.moz = true;
      } //detect customized method


      var rtc = window['RTCPeerConnection'] || window['mozRTCPeerConnection'];

      if (typeof rtc !== 'undefined') {
        fts.rtc = rtc.toString();
      } //Error Handling


      try {
        // @ts-expect-error: Object is possibly 'null'.
        null[0]();
      } catch (err) {
        fts.err = err.message;
      } //The order of screen properties when using linken sphere is unique


      var screenOrder = '';

      for (var prop in window.screen) {
        screenOrder += prop;
      }

      fts.screenOrder = hash(screenOrder).toFixed(2); //Detect which properties are overridden

      var screenFields = ['width', 'height', 'availWidth', 'availHeight', 'availTop', 'availLeft', 'colorDepth', 'pixelDepth'];
      var screenOver = '';

      for (var k = 0; k < screenFields.length; k++) {
        if (typeof Object.getOwnPropertyDescriptor(screen, screenFields[k]) !== 'undefined') {
          screenOver += '-' + k;
        }
      }

      fts.screenOver = screenOver; // Collect navigator fields that are overwritten

      var navigatorFields = ['platform', 'vendor', 'doNotTrack', 'language', 'onLine'];
      var navOver = '';

      for (var _k = 0; _k < navigatorFields.length; _k++) {
        if (typeof Object.getOwnPropertyDescriptor(navigator, navigatorFields[_k]) !== 'undefined') {
          navOver += '-' + _k;
        }
      }

      fts.navOver = navOver;
      return fts;
    };

    /**
     * Sets the P2 timing details.
     * @function
     *
     * @param {Utils} utils
     *
     * @returns {PT2}
     *
     */
    var setP2TimingDetails = function setP2TimingDetails(utils) {
      var preP2PostTime = Date.now();
      return {
        pp2: (preP2PostTime - utils.timing.start).toFixed(2),
        cd2: (preP2PostTime - utils.timing.p2Start).toFixed(2),
        cp: utils.timing.pluginsTiming
      };
    };

    /**
     * Entry point for collecting p2 data.
     * If invoked without payload, it will internally invoke collectP2 to populate data
     * If data is provided, it will use that to fire POST request
     * @function
     *
     * @param {Utils} utils
     * @param {?P2Data} payloadData
     */

    var triggerP2 = function triggerP2(utils, payloadData) {
      var _a, _b, _c;

      console.log('%c-> entering triggerP2', 'background: #222; color: #bada55');

      try {
        utils.timing.p2Start = Date.now();

        if (!payloadData || payloadData == null || typeof payloadData === 'undefined') {
          payloadData = collectP2(utils);

          if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.io) {
            saveDataForIOFeature(CollectKeys.P2, payloadData);
            return;
          }
        }

        new AjaxRequest({
          type: 'POST',
          contentType: 'application/json',
          url: constants.POST2_ENDPOINT,
          data: JSON.stringify({
            appId: (_b = utils.configuration) === null || _b === void 0 ? void 0 : _b.appId,
            correlationId: (_c = utils.configuration) === null || _c === void 0 ? void 0 : _c.correlationId,
            payload: payloadData
          }),
          success: function success(response) {
            // TODO: ADD MORE CODE
            if (response && response.req && response.req.response) {
              // TODO data as empty object {} can return Uncaught Type Error
              var data = response.req.response; // set super cookie from response

              try {
                if (typeof JSON.parse(data).sc !== 'undefined') {
                  setItemToLocalStorage(utils, SC_LOCAL_STORAGE, JSON.parse(data).sc);
                }
              } catch (err) {
                triggerError(err, utils, ErrorField.tP2, ErrorLocation.P2);
              } // notify parent domain that P2 sent successfully


              window.parent.postMessage(JSON.stringify({
                p2Sent: true,
                utils: utils
              }), '*');
            }
          },
          error: function error(_, err) {
            triggerError(err, utils, ErrorField.tP2A, ErrorLocation.P2);
          }
        }).send();
      } catch (err) {
        triggerError(err, utils, ErrorField.tP2, ErrorLocation.P2);
      }
    };
    /**
     * Sets the page visibility
     */

    var setPageVisibilityCounts = function setPageVisibilityCounts(utils) {
      var _a, _b;

      if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.localStorage) {
        return (_b = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _b === void 0 ? void 0 : _b.pvc;
      }
    };
    /**
     * Function which is used to collect p2 based on the Utils object
     * Can be invoked by client on demand or by triggerP2
     * @function
     *
     * @param {Utils} utils
     *
     * @returns {P2Data} payloadData
     */


    var collectP2 = function collectP2(utils) {
      var _a, _b, _c;

      console.log('%c-> entering collectP2', 'background: #222; color: #bada55');
      utils.configuration.trt;

      var payloadData = {
        URL: utils.configuration.u || utils.configuration.url,
        tnt: utils.configuration.tnt,
        data: {
          plugins: collectPlugins(utils),
          cv: setCanvasFingerprint(utils),
          dom: (_b = (_a = utils.configuration) === null || _a === void 0 ? void 0 : _a.parentData) === null || _b === void 0 ? void 0 : _b.dom,
          vm: collectVMAttributes(utils),
          fts: collectFrdAttributes()
        },
        sc: _defineProperty({
          httpCookie: (_c = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _c === void 0 ? void 0 : _c.sc
        }, SC_LOCAL_STORAGE, getItemFromLocalStorage(utils, SC_LOCAL_STORAGE)),
        pvc: setPageVisibilityCounts(utils),
        pt2: setP2TimingDetails(utils)
      };

      if (utils.configuration.wv) {
        payloadData.wv = true;
      }

      return payloadData;
    };

    var mouseCallback;
    var oldMouseCallback;
    /**
     * collects mouse movement if config.mm is passed in fncls script
     * and once data is collected , is sent via W GET endpoint
     * @function
     *
     * @param {Utils} utils
     * @param {MMCollectorCallBack} callback function that will invoked with the collected touch data
     */

    var collectMM = function collectMM(utils, callback) {
      var emptyMouseMovementData = {
        prevX: 0,
        prevY: 0,
        validMoveCounter: 0,
        totalMoveCounter: 0,
        prevTime: 0,
        rDT_local: '',
        rDT_raw: ''
      };
      var rData; // init mouse tracking

      var init = function init() {
        if (!utils.configuration.mmCalledOnce) {
          if (oldMouseCallback) {
            customRemoveEventListener(document, 'mousemove', oldMouseCallback);
          }

          customAddEventListener(document, 'mousemove', mouseCallback);
          rData = _extends({}, emptyMouseMovementData);
        }
      };
      /*
       * Handler for mouse event 'mousemove'
       * This method computes time difference for every move, stores current values of x, y coordinates
       * for next event
       *
       * This method also removes event listeners on mousemove event if
       * 1) 20 valid mouse moves are captured (difference of x or y or both coordinates is greather than 1 pixel)
       * 2) 50 mouse moves are captured (combination of both valid and invalid mouse moves)
       */


      var _mouseMove = function _mouseMove(event) {
        if (!('pageX' in event)) {
          customRemoveEventListener(document, 'mousemove', mouseCallback);
        } else {
          var newTime = Date.now(); // No need to do this when triggered for first time

          if (rData.totalMoveCounter !== 0) {
            var timeDiff = newTime - rData.prevTime;
            var xDiff = Math.abs(event.pageX - rData.prevX);
            var yDiff = Math.abs(event.pageY - rData.prevY);

            if (xDiff > 1 || yDiff > 1) {
              var payload = computeMousePayload(timeDiff, event);
              rData.rDT_raw += computeRawMousePayload(timeDiff, event);
              rData.rDT_local += payload;
              rData.validMoveCounter += 1;
            }
          } // Update previous events


          rData.prevTime = newTime;
          rData.prevX = event.pageX;
          rData.prevY = event.pageY;
          rData.totalMoveCounter++; // Stop collecting mouse move data if these conditions satisfy

          if (rData.validMoveCounter >= 20 || rData.totalMoveCounter >= 50) {
            customRemoveEventListener(document, 'mousemove', mouseCallback);
            var rDT = rData.rDT_local + hash(rData.rDT_local) + ',' + rData.totalMoveCounter;
            var rDTRaw = rData.rDT_raw.slice(0, -1);
            callback({
              rDT: rDT,
              rDTRaw: rDTRaw
            });
          }
        }
      };
      /*
       * Obfuscates x, y and time coordinates and writes to rDT_local string
       */


      var computeMousePayload = function computeMousePayload(timeDiff, event) {
        var num = 5123,
            max = 10,
            min = 1;
        var rndm = Math.floor(Math.random() * (max - min + 1)) + min;
        var x_obf = num * rndm + event.pageX;
        var y_obf = num * rndm + event.pageY;
        var timeDiff_obf = num * rndm + timeDiff;
        return x_obf + ',' + y_obf + ',' + timeDiff_obf + ':';
      };

      var computeRawMousePayload = function computeRawMousePayload(timediff, event) {
        return event.pageX + ',' + event.pageY + ',' + timediff + ':';
      };

      if (mouseCallback !== undefined) {
        // set the old callback only if there is an existing one (this applies for retriggers)
        oldMouseCallback = mouseCallback;
      }

      mouseCallback = _mouseMove;
      return init;
    };

    // Defines the reasons for posting the touch payload
    var PostReasons = {
      TIMER_LIMIT: 1,
      EVENT_LIMIT: 2,
      GESTURE_LIMIT: 3,
      UNLOAD_EVENT: 4 //window unload event trigger

    }; // Defines various limits of different cases

    var TouchLimits = {
      GLOBAL_TIMER: 3000,
      GLOBAL_EVENTS_LIMIT: 750,
      GLOBAL_GESTURE_LIMIT: 5,
      SINGLE_GESTURE_TIMER: 2000,
      SUBSAMPLE_INTERVAL: 10,
      SINGLE_GESTURE_EVENT_LIMIT: 200 //Total event limit before subsampling the list

    }; //Defines different touch event types

    var EventTypes = {
      ACTION_DOWN: 1,
      ACTION_MOVE: 2,
      ACTION_UP: 3,
      ACTION_SUBSAMPLE: 4,
      ACTION_FORCE: 5 //Force Touch Change

    };
    var populateSingleTouchEventPayload = function populateSingleTouchEventPayload(event, count, type) {
      var eventData = {
        ty: String(type)
      };

      if (type < 4) {
        eventData['x'] = String(parseFloat(event.screenX.toFixed(7)));
        eventData['y'] = String(parseFloat(event.screenY.toFixed(7)));
      } // Add checks for limiting the data content type


      if (event.radiusX > 0) {
        eventData['r'] = String(parseFloat(event.radiusX.toFixed(7)));
      }

      if (event.force > 0) {
        eventData['f'] = String(parseFloat(event.force.toFixed(7)));
      }

      if (count > 1) {
        eventData['tc'] = String(count);
      }

      return eventData;
    };
    var hasTouchSupport = function hasTouchSupport(utils) {
      return !utils.configuration.tmCalledOnce && ('ontouchstart' in window || 'msMaxTouchPoints' in navigator || 'DocumentTouch' in window || 'TouchEvent' in window || 'maxTouchPoints' in navigator);
    };
    var updateTouchData = function updateTouchData(globalTouchCounter, event, type, touchData) {
      var eventData = populateSingleTouchEventPayload(event.changedTouches[0], event.changedTouches.length, type);
      touchData.push(eventData);
      return globalTouchCounter + 1;
    };
    var resetTouchEventCollector = function resetTouchEventCollector(touchEventCollector) {
      touchEventCollector.data = [];
      touchEventCollector.didTouchStart = false;
      touchEventCollector.eventEndTime = '0';
      touchEventCollector.eventStartTime = '0';
      touchEventCollector.previousX = 0;
      touchEventCollector.previousY = 0;
    };
    var resetGlobalTouchCollector = function resetGlobalTouchCollector(globalTouchCollector) {
      globalTouchCollector.counter = 0;
      globalTouchCollector.data = [];
      globalTouchCollector.reason = 0;
    };
    var clearActionDownFlow = function clearActionDownFlow(touchDownId) {
      clearInterval(touchDownId);
    };
    var clearSingleEventTimer = function clearSingleEventTimer(singleEventEndId) {
      clearTimeout(singleEventEndId);
    }; //If the count is more than SINGLE_GESTURE_EVENT_LIMIT, pick every nth item and return the list (n = count/SINGLE_GESTURE_EVENT_LIMIT)

    var endGestureAndSubSamplify = function endGestureAndSubSamplify(touchGestureCollector) {
      var currentSubSamples = [];
      var subSampleSize = Math.ceil(touchGestureCollector.data.length / TouchLimits.SINGLE_GESTURE_EVENT_LIMIT);
      currentSubSamples.push(touchGestureCollector.data[0]);

      for (var i = 1; i < touchGestureCollector.data.length - 1; i += subSampleSize) {
        currentSubSamples.push(touchGestureCollector.data[i]);
      }

      currentSubSamples.push(touchGestureCollector.data[touchGestureCollector.data.length - 1]);
      touchGestureCollector.data = currentSubSamples;
    };

    var touchCallback;
    var oldTouchCallback;
    var unloadCallback;
    var oldUnloadCallback;
    /**
     * Collects touch-movement data.
     * Touch Listener added over the Parent document.
     * The collected data is passed via the W POST endpoint
     * @function
     *
     * @param {Utils} utils
     * @param {TMCollectorCallBack} callback function that will invoked with the collected touch data
     */

    var collectTM = function collectTM(utils, callback) {
      var globalTouchCollector = {
        data: [],
        counter: 0,
        reason: 0
      };
      var touchGestureCollector = {
        data: [],
        eventStartTime: '0',
        eventEndTime: '0',
        previousX: 0,
        previousY: 0,
        didTouchStart: false
      };
      var touchTimer = {
        timeoutId: undefined,
        isRunning: false,
        touchDownId: undefined,
        singleEventEndId: undefined
      };
      var isDataSent = false;
      var isForceChangeListener = false; // init touch tracking

      var init = function init() {
        if (hasTouchSupport(utils)) {
          // for retrigger , if the old callback is present, its replaced with a new listener
          if (oldTouchCallback) {
            customRemoveEventListener(document, 'touchstart', oldTouchCallback);
            customRemoveEventListener(document, 'touchend', oldTouchCallback);
            customRemoveEventListener(document, 'touchmove', oldTouchCallback);

            if (isForceChangeListener) {
              customRemoveEventListener(document, 'touchforcechange', oldTouchCallback);
              isForceChangeListener = false;
            }
          }

          if (oldUnloadCallback) {
            if ('beforeunload' in window) {
              customRemoveEventListener(window, 'beforeunload', oldUnloadCallback);
            } else if ('unload' in window) {
              customRemoveEventListener(window, 'unload', oldUnloadCallback);
            }
          }

          customAddEventListener(document, 'touchstart', touchCallback);
          customAddEventListener(document, 'touchend', touchCallback);
          customAddEventListener(document, 'touchmove', touchCallback);

          if ('ontouchforcechange' in window.document) {
            customAddEventListener(document, 'touchforcechange', touchCallback);
            isForceChangeListener = true;
          } // if the page is unloaded , stop the touch event and send the data


          if ('beforeunload' in window) {
            customAddEventListener(window, 'beforeunload', unloadCallback);
          } else if ('unload' in window) {
            customAddEventListener(window, 'unload', unloadCallback);
          }
        }
      };

      var onUnload = function onUnload() {
        globalTouchCollector.reason = PostReasons.UNLOAD_EVENT;

        _postTouch();
      };
      /**
       * Invoked to remove event listeners amd clear timer
       * @function
       */


      var _endTouch = function _endTouch() {
        customRemoveEventListener(document, 'touchstart', touchCallback);
        customRemoveEventListener(document, 'touchend', touchCallback);
        customRemoveEventListener(document, 'touchmove', touchCallback);

        if (isForceChangeListener) {
          customRemoveEventListener(document, 'touchforcechange', touchCallback);
        }

        if ('beforeunload' in window) {
          customRemoveEventListener(window, 'beforeunload', oldUnloadCallback);
        } else if ('unload' in window) {
          customRemoveEventListener(window, 'unload', oldUnloadCallback);
        }

        if (touchTimer && touchTimer.isRunning) {
          touchTimer.isRunning = false;
          clearTimeout(touchTimer.timeoutId);
        }
      };
      /**
       * Sends globalTouchData as message to iframe
       * @function
       */


      var _postTouch = function _postTouch() {
        try {
          _endTouch();

          if (globalTouchCollector.data.length > 0 && !isDataSent) {
            isDataSent = true;

            if (globalTouchCollector.reason > 0) {
              var lastItem = globalTouchCollector.data[globalTouchCollector.data.length - 1];
              lastItem['res'] = globalTouchCollector.reason;
              globalTouchCollector.data[globalTouchCollector.data.length - 1] = lastItem;
            }

            var wPayloadData = {
              // first party cookie
              fp: utils.configuration.fp,
              td: globalTouchCollector.data
            };
            console.log('touch movement first party data ' + globalTouchCollector);
            callback(wPayloadData);
          }

          resetGlobalTouchCollector(globalTouchCollector);
          isDataSent = false;
        } catch (err) {
          triggerError(err, utils, ErrorField.tmPT, ErrorLocation.W);
        }
      };
      /**
       * Appends touchData to globalTouchData and resets variables
       * @function
       */


      var _generateSingleEventPayload = function _generateSingleEventPayload() {
        var _a;

        if (touchTimer.singleEventEndId) {
          clearSingleEventTimer(touchTimer.singleEventEndId);
        }

        if (((_a = touchGestureCollector === null || touchGestureCollector === void 0 ? void 0 : touchGestureCollector.data) === null || _a === void 0 ? void 0 : _a.length) >= TouchLimits.SINGLE_GESTURE_EVENT_LIMIT) {
          endGestureAndSubSamplify(touchGestureCollector);
        }

        if (globalTouchCollector.data && globalTouchCollector.data.length < TouchLimits.GLOBAL_GESTURE_LIMIT) {
          var singleEvent = {
            et: touchGestureCollector.eventEndTime,
            st: touchGestureCollector.eventStartTime,
            te: touchGestureCollector.data
          };
          globalTouchCollector.data.push(singleEvent);
        }

        resetTouchEventCollector(touchGestureCollector);
      };
      /**
       * callback function once timeout is complete
       * sets currentEventEndTime and invokes _postTouch
       * @function
       */


      var _handleTimeExpiry = function _handleTimeExpiry() {
        try {
          globalTouchCollector.reason = PostReasons.TIMER_LIMIT;

          if (touchGestureCollector.didTouchStart) {
            touchGestureCollector.eventEndTime = Date.now().toString();

            _generateSingleEventPayload();
          }

          _postTouch();
        } catch (err) {
          triggerError(err, utils, ErrorField.tmHTE, ErrorLocation.W);
        }
      };

      var _touchHandler = function _touchHandler(event) {
        try {
          var newTime = Date.now().toString();

          if (globalTouchCollector.counter >= TouchLimits.GLOBAL_EVENTS_LIMIT) {
            touchGestureCollector.eventEndTime = newTime;
            globalTouchCollector.reason = PostReasons.EVENT_LIMIT;

            _generateSingleEventPayload();

            _postTouch();

            return;
          } // set timer for post the payload


          if (globalTouchCollector.data.length === 0 && !touchTimer.isRunning) {
            touchTimer.isRunning = true;
            touchTimer.timeoutId = window.setTimeout(function () {
              _handleTimeExpiry();
            }, TouchLimits.GLOBAL_TIMER);
          }

          if (event.type === 'touchstart' && !touchGestureCollector.didTouchStart) {
            // touchstart event
            touchGestureCollector.didTouchStart = true;
            touchGestureCollector.eventStartTime = newTime;

            if ('changedTouches' in event && event.changedTouches.length > 0) {
              globalTouchCollector.counter = updateTouchData(globalTouchCollector.counter, event, EventTypes.ACTION_DOWN, touchGestureCollector.data);

              if (!isForceChangeListener) {
                touchTimer.touchDownId = window.setInterval(function () {
                  //TYPE - ACTION_DOWN_10MS
                  globalTouchCollector.counter = updateTouchData(globalTouchCollector.counter, event, EventTypes.ACTION_SUBSAMPLE, touchGestureCollector.data);
                }, TouchLimits.SUBSAMPLE_INTERVAL);
              }

              touchTimer.singleEventEndId = window.setTimeout(function () {
                // ending the single event timer
                if (touchTimer.touchDownId) {
                  clearActionDownFlow(touchTimer.touchDownId);
                }

                touchGestureCollector.eventEndTime = newTime;
                Date.now().toString();

                _generateSingleEventPayload();
              }, TouchLimits.SINGLE_GESTURE_TIMER);
            }
          } else if (event.type === 'touchmove' && touchGestureCollector.didTouchStart) {
            //touch move event
            if (touchTimer.touchDownId) {
              // ending the touch down listener
              clearActionDownFlow(touchTimer.touchDownId);
            }

            if ('changedTouches' in event && event.changedTouches.length > 0) {
              var moveEvent = event.changedTouches[0];
              var xDiff = Math.abs(moveEvent.pageX - touchGestureCollector.previousX);
              var yDiff = Math.abs(moveEvent.pageY - touchGestureCollector.previousY);

              if (xDiff > 1 || yDiff > 1) {
                globalTouchCollector.counter = updateTouchData(globalTouchCollector.counter, event, EventTypes.ACTION_MOVE, touchGestureCollector.data);
                touchGestureCollector.previousX = moveEvent.pageX;
                touchGestureCollector.previousY = moveEvent.pageY;
              }
            }
          } else if (event.type === 'touchforcechange' && touchGestureCollector.didTouchStart) {
            // orce touch change event. devices with 3d touch support
            if ('changedTouches' in event && event.changedTouches.length > 0) {
              globalTouchCollector.counter = updateTouchData(globalTouchCollector.counter, event, EventTypes.ACTION_FORCE, touchGestureCollector.data);
            }
          } else if (event.type === 'touchend' && touchGestureCollector.didTouchStart) {
            // touchend event
            if (touchTimer.touchDownId) {
              clearActionDownFlow(touchTimer.touchDownId);
            }

            touchGestureCollector.eventEndTime = newTime;

            if ('changedTouches' in event && event.changedTouches.length > 0) {
              globalTouchCollector.counter = updateTouchData(globalTouchCollector.counter, event, EventTypes.ACTION_UP, touchGestureCollector.data);
            }

            _generateSingleEventPayload();

            if (globalTouchCollector.data.length === TouchLimits.GLOBAL_GESTURE_LIMIT) {
              globalTouchCollector.reason = PostReasons.GESTURE_LIMIT;

              _postTouch();
            }
          }
        } catch (err) {
          triggerError(err, utils, ErrorField.tmTH, ErrorLocation.W);
        }
      }; // set the old callback only if there is an existing one (this applies for retriggers)


      if (touchCallback !== undefined) {
        oldTouchCallback = touchCallback;
      }

      if (unloadCallback !== undefined) {
        oldUnloadCallback = unloadCallback;
      } // sets a new callback everytime the collectAndSendTM is triggered


      touchCallback = _touchHandler;
      unloadCallback = onUnload;
      return init;
    };

    var listenerMap = {};
    var delegateHandler;
    var oldDelegateHandler;
    /**
     * Collects Typing Speed data based on TSConfig.fields and fires data to
     * /w endpoint
     * @function
     *
     * @param {Utils} utils
     * @param {TSConfig} config
     *  {
     *    "type": "UL",
     *    "fields": [{"id":"email"},{"id":"password", "min": 8}]
     *  }
     *
     */

    var collectTS = function collectTS(utils, config, callback) {
      var delegateEvents = false;
      var firefoxBrowser = false;
      var fieldMap = {};
      var fieldsArrayLength = 0;
      var prevKeyPress;
      var tsType = '';
      var keeperArray = {
        '8': '',
        '9': '',
        '13': '',
        '16': '',
        '17': '',
        '18': '',
        '37': '',
        '38': '',
        '39': '',
        '40': '',
        '46': '',
        '224': '',
        '91': '',
        '93': '',
        '219': '',
        '220': '',
        '000': '' //autocomplete

      };
      var controlArray = {
        '17': '',
        '224': '',
        '91': '',
        '93': '' //Chrome,Safari: Right command

      };
      /**
       * Init typing speed
       * @function
       */

      var init = function init() {
        config = config || {};

        if (utils.configuration.tsCalledOnce && !config.fields) {
          return;
        }

        tsType = config.type;
        var fieldsArray = config.fields;
        delegateEvents = safelySetBoolean(config.delegate, false);

        if ('InstallTrigger' in window || typeof window['__firefox__'] !== 'undefined') {
          firefoxBrowser = true;
        }

        if (delegateEvents) {
          // If delegate is true in config, attach a single event handler to the <body> element
          _registerDelegateFieldListeners(fieldsArray);
        } else {
          // Attach event listeners individually
          for (var i = 0; i < fieldsArray.length; i++) {
            var fieldObj = fieldsArray[i];

            if (fieldObj) {
              _registerFieldListeners(fieldObj);
            }
          } //Only check for prefill in when events are NOT delegated


          if (fieldsArray.length > 0) {
            // Important to set timeout to 200ms so browsers have time to prefill!
            setTimeout(function () {
              _checkForPrefill(fieldsArray);
            }, 200);
          }
        }
      };
      /**
       * Register event listeners to capture key-down and key-up for each field element
       * But this is delegate event listeners from document.body
       *
       * @function
       *
       * @param {TSField[]} fieldsArray
       */


      var _registerDelegateFieldListeners = function _registerDelegateFieldListeners(fieldsArray) {
        var ks = new Handler();

        var _delegateHandler = function _delegateHandler(event) {
          // IE8
          var target = event.target || event.srcElement;
          var clickedId = target && target.id;

          if (Object.prototype.hasOwnProperty.call(fieldMap, clickedId)) {
            ks.capture(event);
          }
        };

        fieldsArrayLength = fieldsArray.length;

        if (delegateHandler !== undefined) {
          oldDelegateHandler = delegateHandler;
        }

        delegateHandler = _delegateHandler;

        for (var i = 0; i < fieldsArrayLength; i++) {
          var fieldObj = fieldsArray[i];

          if (fieldObj) {
            fieldMap[fieldObj.id] = new FieldModel(fieldObj.id, fieldObj.min, document.body);
            listenerMap[fieldObj.id] = delegateHandler;
          }
        }

        if (oldDelegateHandler !== undefined) {
          customRemoveEventListener(document.body, 'keydown', oldDelegateHandler);
          customRemoveEventListener(document.body, 'keyup', oldDelegateHandler);
          customRemoveEventListener(document.body, 'paste', oldDelegateHandler);

          if (firefoxBrowser) {
            customRemoveEventListener(document.body, 'change', oldDelegateHandler);
          }
        }
        /**
         * Attaches the event listener to the <body> element.
         * Typically used for to handle events on fields that get dynamically rendered.
         */


        customAddEventListener(document.body, 'keydown', delegateHandler);
        customAddEventListener(document.body, 'keyup', delegateHandler);
        customAddEventListener(document.body, 'paste', delegateHandler); // adding change event listener only to identify firefox autocomplete

        if (firefoxBrowser) {
          customAddEventListener(document.body, 'change', delegateHandler);
        }
      };
      /**
       * Register event listeners to capture key-down and key-up for each field element
       * @function
       *
       * @param {TSField} fieldObj
       */


      var _registerFieldListeners = function _registerFieldListeners(fieldObj) {
        var fieldElement = document.getElementById(fieldObj.id);

        if (fieldElement !== null && typeof fieldElement !== 'undefined') {
          var ks = new Handler(fieldObj.id, fieldObj.min, fieldElement);

          if (listenerMap[fieldObj.id] !== undefined) {
            customRemoveEventListener(fieldElement, 'keydown', listenerMap[fieldObj.id]);
            customRemoveEventListener(fieldElement, 'keyup', listenerMap[fieldObj.id]);
            customRemoveEventListener(fieldElement, 'paste', listenerMap[fieldObj.id]);

            if (firefoxBrowser) {
              customRemoveEventListener(fieldElement, 'change', listenerMap[fieldObj.id]);
            }
          }

          var tlistener = function tlistener(e) {
            ks.capture(e);
          };

          listenerMap[fieldObj.id] = tlistener;
          fieldMap[fieldObj.id] = ks.fieldModel;
          customAddEventListener(fieldElement, 'keydown', tlistener);
          customAddEventListener(fieldElement, 'keyup', tlistener);
          customAddEventListener(fieldElement, 'paste', tlistener); // adding change event listener only to identify firefox autocomplete

          if (firefoxBrowser) {
            customAddEventListener(fieldElement, 'change', tlistener);
          }
        }
      };
      /**
       * If all the fields are prefilled, then the user may be able to submit the form.
       * Thus, we should submit W as it is possible we may not capture any further keystrokes.
       *
       * NOTE: Chrome does not fire "change" event until user has interacted
       * with the page, for security purposes. For instance, if a site is hijacked by XSS,
       * Chrome doesn't want password-harvesting to happen on page-load.
       * @function
       *
       * @param fieldsArray
       */


      var _checkForPrefill = function _checkForPrefill(fieldsArray) {
        for (var i = 0; i < fieldsArray.length; i++) {
          var thisField = fieldMap[fieldsArray[i].id];

          if (thisField !== null && typeof thisField !== 'undefined') {
            thisField.pf_psu = _fieldHasAutofillPseudoClass(thisField.fieldElement);
            thisField.pf_val = _fieldHasValuePresent(thisField.fieldElement);

            if (thisField.pf_psu || thisField.pf_val) {
              _sendTs(thisField);
            }
          }
        }
      };
      /**
       * Checks for the :-webkit-autofill pseudo-class.
       * @function
       *
       * @param field
       *
       * @returns {boolean}
       */


      var _fieldHasAutofillPseudoClass = function _fieldHasAutofillPseudoClass(field) {
        // Wrapped in try/catch because this selector may not exist on the browser
        try {
          var s = '#' + field.id + ':-webkit-autofill';

          if (document.querySelector(s)) {
            return true;
          }
        } catch (e) {// empty
        }

        return false;
      };
      /**
       * Checks for the existence of a value in the field.
       * @function
       *
       * @param field
       *
       * @returns {boolean}
       */


      var _fieldHasValuePresent = function _fieldHasValuePresent(field) {
        if (field.value) {
          return true;
        }

        return false;
      };
      /**
       * Send the collect data via w
       * @function
       *
       * @param {any} fieldModel
       */


      var _sendTs = function _sendTs(fieldModel) {
        fieldsArrayLength--;

        if (!delegateEvents || fieldsArrayLength === 0) {
          customRemoveEventListener(fieldModel.fieldElement, 'keydown', listenerMap[fieldModel.id]);
          customRemoveEventListener(fieldModel.fieldElement, 'keyup', listenerMap[fieldModel.id]);
          customRemoveEventListener(fieldModel.fieldElement, 'paste', listenerMap[fieldModel.id]);

          if (firefoxBrowser) {
            customRemoveEventListener(fieldModel.fieldElement, 'change', listenerMap[fieldModel.id]);
          }
        }

        if (delegateEvents) {
          delete fieldMap[fieldModel.id];
          delete listenerMap[fieldModel.id];
        }

        var output = {
          elid: fieldModel.id,
          sid: utils.configuration.appId,
          tst: tsType,
          wsps: fieldModel.wsps ? fieldModel.wsps : false,
          ts: fieldModel.ts === '' ? fieldModel.ts : fieldModel.ts + 'Uh:' + hash(fieldModel.ts),
          pf: {
            psu: fieldModel.pf_psu,
            val: fieldModel.pf_val
          }
        };
        callback(wrapItemAsKey(output, 'tsobj'));
      };
      /**
       * Event handler that gets attached to keydown and keyup events.
       * @function
       *
       * @param {?string} id
       * @param {?number} min
       * @param {?HTMLElement} fieldElement
       */


      var Handler = function Handler(id, min, fieldElement) {
        this.fieldModel = new FieldModel(id, min, fieldElement);
      };
      /**
       * Keydown/keyup event-handler.
       * @function
       */


      Handler.prototype.capture = function (e) {
        try {
          var thisField;
          var keynum;

          if (delegateEvents) {
            var target = e.target || e.srcElement;
            thisField = fieldMap[target.id];
          } else {
            thisField = this.fieldModel;
          }

          if (window.event) {
            // IE
            keynum = e.keyCode;
          } else if (e.which) {
            // Netscape/Firefox/Opera
            keynum = e.which;
          } //for autocomplete, assign '000' to keynum
          //Password Manager on Chrome has the keynum === 0 for auto-complete


          if (typeof keynum === 'undefined' || keynum === 0) {
            keynum = '000';
          }

          var currTime = Date.now();
          var delta = currTime - thisField.baseTime;
          thisField.baseTime = currTime;

          if (e.type === 'keydown') {
            prevKeyPress = 'keydown';

            if (keynum in keeperArray) {
              thisField.ts += 'Dk' + keynum + ':' + delta;
              thisField.specialCount = thisField.specialCount + 1; //Identify control / cmd key for copy paste on password

              if (keynum in controlArray) {
                thisField.controlCount = thisField.controlCount + 1;
              }
            } else {
              thisField.ts += 'Di' + thisField.keyIndex + ':' + delta;
              thisField.keyIndexArray[keynum] = thisField.keyIndex;
              thisField.keyIndex++;
            }
          } else if (e.type === 'keyup') {
            prevKeyPress = 'keyup';

            if (keynum in keeperArray) {
              thisField.ts += 'Uk' + keynum + ':' + delta; //Identify control / cmd key for copy paste on password

              if (keynum in controlArray) {
                thisField.controlCount = thisField.controlCount + 1;
              }

              if (keynum === '000') {
                //autocomplete is done, ready to send w
                thisField.isReadyToSend = true;
              }
            } else if (thisField.keyIndexArray[keynum] !== undefined) {
              thisField.ts += 'Ui' + thisField.keyIndexArray[keynum] + ':' + delta;
            }
          } else if (e.type === 'paste' && thisField.ts.length === 0) {
            //wsps is only for capture mouse paste
            thisField.wsps = true;
            thisField.isReadyToSend = true;
          } else if (e.type === 'change' && firefoxBrowser && typeof prevKeyPress === 'undefined') {
            // this is custom code for only firefox autocomplete scenario only
            // to fix the issue where keyup and keydown events are not fired
            if (keynum in keeperArray) {
              thisField.ts += 'Dk' + keynum + ':' + delta + 'Uk' + keynum + ':' + '1'; //Identify control / cmd key for copy paste on password

              if (keynum === '000') {
                //autocomplete is done, ready to send w
                thisField.isReadyToSend = true;
              }
            }
          } //Check if we are ready to send w


          if (thisField.keyIndex + thisField.specialCount >= thisField.min || thisField.controlCount > 1 && thisField.keyIndex > 0 || thisField.isReadyToSend) {
            _sendTs(thisField);
          }
        } catch (err) {
          triggerError(err, utils, ErrorField.ts, ErrorLocation.W);
        }
      };
      /**
       * Constructor for a Field model.
       * @function
       *
       * @param {?string} id
       * @param {?number} min
       * @param {?HTMLElement} fieldElement
       */


      var FieldModel = function FieldModel(id, min, fieldElement) {
        this.id = id;
        this.min = min || 8;
        this.fieldElement = fieldElement;
        this.baseTime = Date.now();
        this.isReadyToSend = false;
        this.keyIndex = 0;
        this.controlCount = 0;
        this.specialCount = 0;
        this.keyIndexArray = [];
        this.ts = '';
        this.wsps = false;
        this.pf_psu = false;
        this.pf_val = false;
      };

      return init;
    };

    /**
     * Method to insert an image, firing a GET call once the image's src attribute is set.
     *
     * Endpoints:
     *  p3 - used to collect ipV6
     *  w - used to collect telemetry data (mouse-movement / typing-speed)
     *
     * Examples:
     *  insertImage(constants.POST3_ENDPOINT);
     *  insertImage(constants.W_ENDPOINT, data);
     *
     * @function
     *
     * @param {string} baseURL
     * @param {Utils} utils
     * @param {P3_W_Data} data
     */
    var insertImage = function insertImage(baseURL, utils, data) {
      console.log('%c-> entering insertImage', 'background: #222; color: #bada55', data);
      var img = document.createElement('img');
      var src = baseURL + '?f=' + utils.configuration.correlationId + '&s=' + encodeURIComponent(utils.configuration.appId);

      if (utils.configuration.fp) {
        src += '&fp=' + encodeURIComponent(JSON.stringify(utils.configuration.fp));
      }

      if (typeof data !== 'undefined') {
        src += '&d=' + encodeURIComponent(JSON.stringify(data));
      } // Execute the GET call on the endpoint by setting the src


      img.src = src;
    };

    var checkIfSIDCreated = function checkIfSIDCreated() {
      var sid = getCookieValueByName(SID_COOKIE);
      return sid !== undefined;
    };
    var createSIDCookie = function createSIDCookie() {
      var newCookieValue = generateNewSID();
      setClientCookie(SID_COOKIE, newCookieValue, {
        'max-age': SID_COOKIE_EXPIRATION
      }); // 15 mins
    };

    var setClientCookie = function setClientCookie(name, value) {
      var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      options = _extends({
        path: '/',
        samesite: 'None',
        secure: true,
        domain: constants.SID_COOKIE_DOMAIN
      }, options);
      var updatedCookie = name + '=' + encodeURIComponent(value);

      for (var optionKey in options) {
        updatedCookie += '; ' + optionKey;
        var optionValue = options[optionKey];

        if (optionValue !== true) {
          updatedCookie += '=' + optionValue;
        }
      }

      document.cookie = updatedCookie + ';';
    };

    var generateNewSID = function generateNewSID() {
      var ct = Date.now();
      var slt = getRandomChars(8, 12) + getRandomChars(5, 9);
      var finalSID = constructEncodedSID({
        ct: ct,
        slt: slt
      });
      return finalSID;
    };

    var constructEncodedSID = function constructEncodedSID(sid) {
      var result = '';

      for (var _i = 0, _Object$entries = Object.entries(sid); _i < _Object$entries.length; _i++) {
        var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
            key = _Object$entries$_i[0],
            value = _Object$entries$_i[1];

        result += key + '=' + value + ';';
      }

      var version = 1;
      var scrambledResult = scramble(result);
      return scrambledResult + version + getRandomNumber(0, 9); // append (version with random number) in the end that will be stripped in backend
    };
    /**
     * Helper function that generates random string of characters
     * @function
     * @param {number} min position of character to start from in a 36 character random string
     * @param {number} max position of character to end with in a 36 character random string
     */


    var getRandomChars = function getRandomChars(min, max) {
      return Math.random().toString(36).substring(min, max);
    };
    /**
     * Gets the integer of the input at the given index.
     * ex. offset(1968963554, 0) returns 1, offset(1968963554, 1) returns 9 and so on
     * @param {number} input whose offset integer needs to be calculated
     * @param i index of the input integer
     * @returns
     */


    var offset = function offset(input, index) {
      return parseInt(input.toString().charAt(index % input.toString().length));
    };
    /**
     * returns the scrambled string based on the ROT13 algorithm
     * @param input string to scramble
     * @returns scrambled string
     */


    var scramble = function scramble(input) {
      var salt = 1968963554; // hardcoded salt for now

      return input.split('').map(function (_char, index) {
        return String.fromCharCode(_char.charCodeAt(0) + offset(salt, index));
      }).join('');
    };

    /* eslint-disable @typescript-eslint/no-explicit-any */

    /**
     * Entrypoint for sending audit features.
     * All Audit feature has to use these APIs
     *
     * Use postInstantPayload -> independent audit posts which are User behavior dependent or time consuming
     * Uze registerAuditFeature & appendAuditPayload for other audit features which are combined for single audit post
     * Features doesnt need parent document and can be triggered here directly
     * @function
     *
     * @param {Utils} utils
     * @param {boolean} isMultiple
     */

    var triggerAudit = function triggerAudit(utils, isMultiple) {
      var _a, _b, _c, _d;

      console.log('%c-> entering triggerAudit', 'background: #222; color: #bada55');

      try {
        new AjaxRequest({
          type: 'POST',
          contentType: 'application/json',
          url: constants.AUDIT_ENDPOINT,
          data: JSON.stringify({
            appId: (_a = utils.configuration) === null || _a === void 0 ? void 0 : _a.appId,
            correlationId: (_b = utils.configuration) === null || _b === void 0 ? void 0 : _b.correlationId,
            payload: isMultiple ? (_c = utils.audit) === null || _c === void 0 ? void 0 : _c.auditPayloads : (_d = utils.audit) === null || _d === void 0 ? void 0 : _d.instantPayload
          }),
          error: function onError(_, error) {
            triggerError(error, utils, ErrorField.tA, ErrorLocation.AD);
          }
        }).send();

        if (isMultiple) {
          // Reset once all audit features have been collected and sent
          utils.audit.auditPayloads = [];
          utils.audit.finalCheckAuditPayload = false;
          utils.audit.auditFeatureCount = 0;
          utils.audit.auditFeatureList = [];
        } else {
          utils.audit.instantPayload = [];
        }
      } catch (err) {
        triggerError(err, utils, ErrorField.tPA, ErrorLocation.PA);
      }
    };
    /**
     * Appends feature to instantPayload and invokes triggerAudit to POST data
     * @function
     *
     * @param {Utils} utils
     * @param {InstantPayloadAuditFeature} data
     */

    var postInstantPayload = function postInstantPayload(utils, data) {
      utils.audit.instantPayload.push(data);
      triggerAudit(utils, false);
    };

    /**
     * Entry point for triggering W POST  data.
     * It is invoked with touch data
     * @function
     *
     * @param {Utils} utils
     * @param {WPostData} payloadData
     */

    var triggerWPost = function triggerWPost(utils, payloadData) {
      var _a, _b;

      console.log('%c-> entering triggerWPost', 'background: #222; color: #bada55');

      try {
        new AjaxRequest({
          type: 'POST',
          contentType: 'application/json',
          url: constants.POSTW_ENDPOINT,
          data: JSON.stringify({
            appId: (_a = utils.configuration) === null || _a === void 0 ? void 0 : _a.appId,
            correlationId: (_b = utils.configuration) === null || _b === void 0 ? void 0 : _b.correlationId,
            payload: payloadData
          }),
          error: function onError(_, error) {
            triggerError(error, utils, ErrorField.tWA, ErrorLocation.W);
          }
        }).send();
      } catch (err) {
        triggerError(err, utils, ErrorField.tPW, ErrorLocation.PW);
      }
    };

    /**
     *  Trigger all FN calls for collectIO feature
     */

    var triggerFNCalls = function triggerFNCalls() {
      var _a, _b;

      if (window.PAYPAL && window.PAYPAL.asyncData && ((_a = window.PAYPAL.asyncData.d) === null || _a === void 0 ? void 0 : _a.utils) && !((_b = window.PAYPAL.asyncData.d) === null || _b === void 0 ? void 0 : _b.ctd)) {
        //set ctd (collected) to true once the collect is called to avoid multiple calls with same data.
        window.PAYPAL.asyncData.d.ctd = true;
        var utils = window.PAYPAL.asyncData.d.utils; // P3 call

        insertImage(constants.POST3_ENDPOINT, utils); //beacon call

        if (utils.configuration.bu) {
          triggerBeacon(utils);
        }

        var keys = Object.keys(CollectKeys);

        for (var j = 0; j < keys.length; j++) {
          var urlKey = keys[j];

          if (window.PAYPAL.asyncData.d[urlKey]) {
            switch (urlKey) {
              case 'P1':
                triggerP1(utils, window.PAYPAL.asyncData.d[urlKey]);
                break;

              case 'P2':
                triggerP2(utils, window.PAYPAL.asyncData.d[urlKey]);
                break;

              case 'W_MM':
                insertImage(constants.W_ENDPOINT, utils, window.PAYPAL.asyncData.d[urlKey]);
                break;

              case 'W_TD':
                {
                  var wPayloadData = window.PAYPAL.asyncData.d[urlKey];
                  triggerWPost(utils, wPayloadData);
                  break;
                }

              case 'W_TS':
                {
                  var typingDataArray = window.PAYPAL.asyncData.d[urlKey];

                  for (var i = 0; i < typingDataArray.length; i++) {
                    var data = typingDataArray[i];
                    insertImage(constants.W_ENDPOINT, utils, data);
                  }

                  break;
                }

              case 'PA':
                {
                  var paAuditArray = window.PAYPAL.asyncData.d[urlKey];

                  for (var _i = 0; _i < paAuditArray.length; _i++) {
                    var paAuditdata = paAuditArray[_i];
                    postInstantPayload(utils, paAuditdata);
                  }

                  break;
                }
            }
          }
        }

        delete window.PAYPAL.asyncData.d;
      }
    };

    /**
     * Loads the Device FingerPrint script and saves it for auditing
     * @param {Utils} utils
     * @param {loadDeviceFingerPrintCallBack} callback
     */

    var loadDeviceFingerPrintJs = function loadDeviceFingerPrintJs(utils, callback) {
      var scriptLoadStartTime = performance.now();
      var script = document.createElement('script');
      script.type = 'text/javascript';
      script.id = 'scriptdfp';
      script.async = true;

      script.onload = function () {
        // timeout to give time for the promises to resolve in dfp.js
        setTimeout(function () {
          var scriptLoadEndTime = performance.now();
          var scriptLoadTime = scriptLoadEndTime - scriptLoadStartTime;
          console.log('%c-> loadDeviceFingerPrintJs script loaded. Script Load Time -> ' + scriptLoadTime, 'background: #222; color: #bada55');

          if (typeof dfp !== 'undefined') {
            var data = populateDeviceFingerPrintData(dfp, scriptLoadTime, utils);
            callback(data);
          }
        }, DFP_DELAY_TIME);
      };

      script.src = constants.DFP_FEATURES_URL;
      document.getElementsByTagName('head')[0].appendChild(script);
    };

    var populateDeviceFingerPrintData = function populateDeviceFingerPrintData(dfp, scriptLoadTime, utils) {
      return {
        utils: utils,
        fields: {
          dfp: [{
            d: dfp,
            corrId: utils.configuration.correlationId,
            sourceId: utils.configuration.appId,
            slt: scriptLoadTime,
            clt: dfp.ttDfp
          }]
        },
        dfp: true
      };
    };
    /**
     * sends the Device FingerPrint payload through audit call
     * @param {Utils} utils
     * @param {IDFPFeatureMessage} data
     */


    var triggerDFPPayload = function triggerDFPPayload(utils, data) {
      if (data && data.fields && data.fields.dfp) {
        var deviceFingerPrintFeature = data.fields;

        if (utils.configuration.io) {
          saveDataForIOFeature(CollectKeys.PA, deviceFingerPrintFeature);
        } else {
          postInstantPayload(utils, deviceFingerPrintFeature);
        }
      }
    };

    /**
     * Loads the browser browserFeatures script and saves it for auditing
     * @param {Utils} utils
     * @param {MessageEventSource} evtSource
     * @param {string} eventOrigin
     */

    var loadBrowserFeaturesJs = function loadBrowserFeaturesJs(utils, callback) {
      var scriptLoadStartTime = performance.now();
      var script = document.createElement('script');
      script.type = 'text/javascript';
      script.id = 'scriptbf';
      script.async = true;

      script.onload = function () {
        var scriptLoadEndTime = performance.now();
        var scriptLoadTime = scriptLoadEndTime - scriptLoadStartTime;
        console.log('%c-> loadDeviceFingerPrintJs script loaded. Script Load Time -> ' + scriptLoadTime, 'background: #222; color: #bada55');

        if (typeof bf !== 'undefined') {
          var data = populateBrowserFeaturesData(bf, tt, scriptLoadTime, utils);
          callback(data);
        }
      };

      script.src = constants.BROWSER_FEATURES_URL;
      document.getElementsByTagName('head')[0].appendChild(script);
    };

    var populateBrowserFeaturesData = function populateBrowserFeaturesData(bf, collectionTime, scriptLoadTime, utils) {
      return {
        utils: utils,
        fields: {
          bf: [{
            d: bf,
            corrId: utils.configuration.correlationId,
            sourceId: utils.configuration.appId,
            slt: scriptLoadTime,
            clt: collectionTime
          }]
        },
        bf: true
      };
    };
    /**
     * sends the browser Features payload through audit call
     * @param {Utils} utils
     * @param {IBrowserFeatureMessage} data
     */


    var triggerBFPayload = function triggerBFPayload(utils, data) {
      if (data && data.fields && data.fields.bf) {
        var browserFeatureData = data.fields;

        if (utils.configuration.io) {
          saveDataForIOFeature(CollectKeys.PA, browserFeatureData);
        } else {
          postInstantPayload(utils, browserFeatureData);
        }
      }
    };

    var GEO_LOCATION = 'geolocation';
    var GRANTED_STATE = 'granted';
    /**
     * Collects GeoLocation information asynchronously
     * First permission information is requested and if user has given permission, then we access location information
     * Once location information is captured, we invoke a callback with the collected data
     * @function
     *
     * @param {Utils} utils
     * @param {AsyncGeoLocationCollectorCallBack} callback invoked with the collected location data
     * @returns
     */

    var collectAsyncGeoLocationData = function collectAsyncGeoLocationData(utils, callback) {
      var _a;

      var permissionStartTime = performance.now();
      (_a = navigator.permissions) === null || _a === void 0 ? void 0 : _a.query({
        name: GEO_LOCATION
      }).then(function (status) {
        var permissionEndTime = performance.now();

        if (status.state == GRANTED_STATE && GEO_LOCATION in navigator) {
          var locationStartTime = performance.now();
          navigator.geolocation.getCurrentPosition(function (position) {
            var locationEndTime = performance.now();
            callback({
              loc: [{
                coords: getLocationCoordinateData(position.coords),
                corrId: utils.configuration.correlationId,
                sourceId: utils.configuration.appId,
                locationTime: locationEndTime - locationStartTime,
                permissionTime: permissionEndTime - permissionStartTime
              }]
            });
          });
        }
      });
    };
    /**
     * Helper method to get non-empty location coordinate data
     * @function
     *
     * @param {GeolocationCoordinates} coord
     * @returns {CoordinateData} coordinate data
     */

    var getLocationCoordinateData = function getLocationCoordinateData(coord) {
      var results = {};
      var locationFields = ['accuracy', 'altitude', 'altitudeAccuracy', 'heading', 'latitude', 'longitude', 'speed'];

      for (var k = 0; k < locationFields.length; k++) {
        var locationField = coord[locationFields[k]];

        if (locationField) {
          results[locationFields[k]] = locationField;
        }
      }

      return results;
    };

    /**
     * Loads the mouse movement model and performs warm up call
     * @param {Utils} utils
     */

    var loadMouseMovementModel = function loadMouseMovementModel(utils) {
      var scriptLoadStartTime = performance.now();
      var script = document.createElement('script');
      script.type = 'text/javascript';
      script.id = 'scriptsgmm';
      script.async = true;

      script.onload = function () {
        var scriptLoadEndTime = performance.now();
        var scriptLoadTime = scriptLoadEndTime - scriptLoadStartTime;
        console.log('%c-> loadMouseMovementModel script loaded. Script Load Time -> ' + scriptLoadTime, 'background: #222; color: #bada55');
        utils.configuration.sgmmScriptLoadTime = scriptLoadTime;

        if (typeof sgmm !== 'undefined') {
          var mousemove = new sgmm();
          mousemove.model_warmup();
          utils.configuration.sgmmModel = mousemove;
          console.log('loadMouseMovementModel ***** sgmmModel ready');
        }
      };

      script.src = constants.MOUSE_MODEL_URL;
      document.getElementsByTagName('head')[0].appendChild(script);
    };
    var triggerSGMMModelGetFeature = function triggerSGMMModelGetFeature(utils, rDTRaw, callback) {
      if (utils.configuration.sgmmModel != null && rDTRaw != null) {
        var sgmmFeatureFetchStartTime = performance.now();
        utils.configuration.sgmmModel.get_feature(rDTRaw).then(function (feature_vector) {
          var sgmmGetFeatureLoadTime = performance.now() - sgmmFeatureFetchStartTime;
          console.log('mouse movement model feature vector' + feature_vector);
          var data = populateSGMMData(feature_vector, utils.configuration.sgmmScriptLoadTime, sgmmGetFeatureLoadTime, utils);
          callback(data);
        });
      }
    };
    /**
     * sends the browser Features payload through audit call
     * @param {Utils} utils
     * @param {ISGMMFeatureMessage} data
     */

    var triggerSGMMPayload = function triggerSGMMPayload(utils, data) {
      if (data && data.fields && data.fields.sgmm) {
        var sgmmData = data.fields;
        postInstantPayload(utils, sgmmData);
      }
    };

    var populateSGMMData = function populateSGMMData(fv, scriptLoadTime, sgmmGetFeatureLoadTime, utils) {
      return {
        utils: utils,
        fields: {
          sgmm: [{
            fv: fv,
            corrId: utils.configuration.correlationId,
            sourceId: utils.configuration.appId,
            slt: scriptLoadTime,
            flt: sgmmGetFeatureLoadTime
          }]
        },
        sgmm: true
      };
    };

    var FI_P3 = 'p3';
    var FI_P3_6 = '6';
    /**
     * Federated Identity domains (xoom, venmo, izettle etc ) specific config
     * @function
     *
     * @param utils
     * @param config
     */

    var federatedIdentityCheck = function federatedIdentityCheck(utils) {
      try {
        utils.configuration.tnt = TNT.paypal;
        var domain = getLocation(document.URL);
        var dmn = domain['hostname'].replace(/^(?:https?:\/\/)?(?:www\.)?/i, '').split('/')[0];
        var ppTestEnvFI = checkDomainPattern(constants.PP_TESTENV_FI_REGEX, domain.hostname);
        var ppFederatedIdentityDomain = checkDomainPattern(constants.PP_FI_DMN_REGEX, domain.hostname);

        if (ppFederatedIdentityDomain == true || ppTestEnvFI == true) {
          ppFederatedIdentityEnvReplaceURL(constants.URL_KEYS, dmn, ppFederatedIdentityDomain);
          utils.configuration.tnt = getFITenantName(ppFederatedIdentityDomain == true ? constants.PP_FI_DMN_REGEX : constants.PP_TESTENV_FI_REGEX, domain.hostname);
        }
      } catch (error) {
        triggerError(error, utils, ErrorField.TNT, ErrorLocation.FI_MFA);
      }

      return utils;
    };

    var getFITenantName = function getFITenantName(regEx, dmn) {
      var tenantName = TNT.paypal;
      var federatedIdentityResult = dmn.match(regEx);

      if (federatedIdentityResult) {
        var domainParts = federatedIdentityResult[0].split('.');

        if (domainParts.length < 2) {
          return tenantName;
        }

        var domain = domainParts[domainParts.length - 2];
        return TNT[domain];
      }

      return tenantName;
    };

    var ppFederatedIdentityEnvReplaceURL = function ppFederatedIdentityEnvReplaceURL(keys, dmn, ppFederatedIdentityDomain) {
      if (dmn) {
        for (var j = 0; j < keys.length; j++) {
          var urlKey = constants[keys[j]];
          var cnKey = getLocation(urlKey);

          if (cnKey.pathname.length > 1) {
            if (ppFederatedIdentityDomain == true && urlKey.includes(FI_P3)) {
              var p3Domain = getP3Domain(dmn);
              setURL(keys[j], constants.URL_HTTPS_PREFIX + p3Domain + cnKey.pathname);
            } else {
              setURL(keys[j], constants.URL_HTTPS_PREFIX + dmn + cnKey.pathname);
            }
          } else {
            setURL(keys[j], constants.URL_HTTPS_PREFIX + dmn);
          }
        }
      }
    };

    var getP3Domain = function getP3Domain(dmn) {
      var firstIndex = dmn.indexOf('.');

      if (firstIndex === -1) {
        return dmn;
      }

      return dmn.slice(0, firstIndex) + FI_P3_6 + dmn.slice(firstIndex, dmn.length);
    };

    /**
     * calls the DAS promises and update in config pkc
     * @param {Utils} utils
     * @param {MessageEventSource} evtSource
     * @param {string} eventOrigin
     */

    var promiseUvpaState = PromiseStates.INIT,
        promiseCmaState = PromiseStates.INIT;
    var pkcPromises = []; // Public credentials Variables

    var pkcuvpa,
        pkccma = DeviceAuthenticatorStates.TIMEOUT; // Public credentials Variables

    var pkccap = {
      cc: DeviceAuthenticatorStates.TIMEOUT,
      cm: DeviceAuthenticatorStates.TIMEOUT,
      ht: DeviceAuthenticatorStates.TIMEOUT,
      pkp: DeviceAuthenticatorStates.TIMEOUT,
      uvp: DeviceAuthenticatorStates.TIMEOUT
    }; //Final Data

    var pkc = {
      uvpa: DeviceAuthenticatorStates.TIMEOUT,
      cma: DeviceAuthenticatorStates.TIMEOUT,
      cc: DeviceAuthenticatorStates.TIMEOUT,
      ht: DeviceAuthenticatorStates.TIMEOUT,
      pkp: DeviceAuthenticatorStates.TIMEOUT
    };
    var pkct = {
      slt: 0,
      uvpat: 0,
      cmat: 0,
      capt: 0
    };
    var scriptStartTime,
        uvpaStartTime,
        capStartTime,
        cmaStartTime = 0;
    /*
     loadPublicKeyCredentialFeaturesJs collects information from PublicKeyCredential APIs
     uvpa - isUserVerifyingPlatformAuthenticatorAvailable
     cma - isConditionalMediationAvailable
     cap - getClientCapabilities
     Inside cap, cc - conditionalCreate, cm - conditionalMediation , ht - hybridTransport
                 pkp - passkeyPlatformAuthenticator, uvp - userVerifyingPlatformAuthenticator
    */

    var loadPublicKeyCredentialFeaturesJs = function loadPublicKeyCredentialFeaturesJs(utils, callback) {
      reInit();

      if ('PublicKeyCredential' in window) {
        var pkcAny = window.PublicKeyCredential;

        if ('isUserVerifyingPlatformAuthenticatorAvailable' in PublicKeyCredential) {
          // Promise started and it is added to the array
          // Promise can return availability or throw error
          promiseUvpaState = PromiseStates.STARTED;
          var uvpaPromise = pkcAny.isUserVerifyingPlatformAuthenticatorAvailable().then(function (available) {
            pkcuvpa = available ? DeviceAuthenticatorStates.AVAILABLE : DeviceAuthenticatorStates.UNAVAILABLE;
            pkct.uvpat = Math.round(performance.now() - uvpaStartTime);
            promiseUvpaState = PromiseStates.COMPLETED;
          })["catch"](function () {
            pkcuvpa = DeviceAuthenticatorStates.ERROR;
            pkct.uvpat = Math.round(performance.now() - uvpaStartTime);
            promiseUvpaState = PromiseStates.COMPLETED;
          });
          pkcPromises.push(uvpaPromise);
        } else {
          pkcuvpa = DeviceAuthenticatorStates.API_UNSUPPORTED;
          pkct.uvpat = Math.round(performance.now() - uvpaStartTime);
        }

        if ('isConditionalMediationAvailable' in PublicKeyCredential) {
          // Promise started and it is added to the array
          // Promise can return availability or throw error
          promiseCmaState = PromiseStates.STARTED;
          var cmaPromise = pkcAny.isConditionalMediationAvailable().then(function (available) {
            pkccma = available ? DeviceAuthenticatorStates.AVAILABLE : DeviceAuthenticatorStates.UNAVAILABLE;
            pkct.cmat = Math.round(performance.now() - cmaStartTime);
            promiseCmaState = PromiseStates.COMPLETED;
          })["catch"](function () {
            pkccma = DeviceAuthenticatorStates.ERROR;
            pkct.cmat = Math.round(performance.now() - cmaStartTime);
            promiseCmaState = PromiseStates.COMPLETED;
          });
          pkcPromises.push(cmaPromise);
        } else {
          pkccma = DeviceAuthenticatorStates.API_UNSUPPORTED;
          pkct.cmat = Math.round(performance.now() - cmaStartTime);
        }

        if ('getClientCapabilities' in window.PublicKeyCredential) {
          // Promise started and it is added to the array
          // Promise can return availability or throw error
          //boolean values of conditionalCreate,passkeyPlatformAuthenticator,hybridTransport updated to cap
          //conditionalMediation,userVerifyingPlatformAuthenticator are combined to cma and uvpa
          pkcAny.getClientCapabilities().then(function (capabilities) {
            pkccap.cc = capabilities.conditionalCreate == true ? DeviceAuthenticatorStates.AVAILABLE : DeviceAuthenticatorStates.UNAVAILABLE;
            pkccap.cm = capabilities.conditionalMediation == true ? DeviceAuthenticatorStates.AVAILABLE : DeviceAuthenticatorStates.UNAVAILABLE;
            pkccap.ht = capabilities.hybridTransport == true ? DeviceAuthenticatorStates.AVAILABLE : DeviceAuthenticatorStates.UNAVAILABLE;
            pkccap.pkp = capabilities.passkeyPlatformAuthenticator == true ? DeviceAuthenticatorStates.AVAILABLE : DeviceAuthenticatorStates.UNAVAILABLE;
            pkccap.uvp = capabilities.userVerifyingPlatformAuthenticator == true ? DeviceAuthenticatorStates.AVAILABLE : DeviceAuthenticatorStates.UNAVAILABLE;
            pkct.capt = Math.round(performance.now() - capStartTime);
          })["catch"](function () {
            updateCapability(pkccap, DeviceAuthenticatorStates.ERROR);
            pkct.capt = Math.round(performance.now() - capStartTime);
          });
        } else {
          updateCapability(pkccap, DeviceAuthenticatorStates.API_UNSUPPORTED);
          pkct.capt = Math.round(performance.now() - capStartTime);
        }
      } else {
        pkcuvpa = DeviceAuthenticatorStates.API_UNSUPPORTED;
        pkct.uvpat = Math.round(performance.now() - uvpaStartTime);
        pkccma = DeviceAuthenticatorStates.API_UNSUPPORTED;
        pkct.cmat = Math.round(performance.now() - cmaStartTime);
        updateCapability(pkccap, DeviceAuthenticatorStates.API_UNSUPPORTED);
        pkct.capt = Math.round(performance.now() - capStartTime);
      } //initialize utils.configuration.pkc to timeout or api unsupported


      updateResult(utils);

      if (promiseCmaState == PromiseStates.INIT && promiseUvpaState == PromiseStates.INIT) {
        pkct.slt = Math.round(performance.now() - scriptStartTime);
        postPkcData(callback);
      } else if ( //Promise started. Wait for promise completion or have timeout
      promiseCmaState == PromiseStates.STARTED || promiseUvpaState == PromiseStates.STARTED) {
        promiseCompletion(utils, pkcPromises).then(function () {
          updateResult(utils);
          pkct.slt = Math.round(performance.now() - scriptStartTime);
          postPkcData(callback);
        })["catch"](function () {
          updateResult(utils);
          pkct.slt = Math.round(performance.now() - scriptStartTime);
          postPkcData(callback);
        });
      }
    };
    var promiseCompletion = function promiseCompletion(utils, promises) {
      return new Promise(function (resolve) {
        //For each promise completion, update the shared pkc object.
        Promise.all(promises.map(function (p) {
          return p.then(function (value) {
            updateResult(utils);
            return value;
          })["catch"](function () {
            return null;
          });
        })).then(function (results) {
          resolve(results);
          promiseUvpaState = PromiseStates.INIT;
          promiseCmaState = PromiseStates.INIT;
        });
      });
    };

    var updateCapability = function updateCapability(pkccap, value) {
      pkccap.cc = value;
      pkccap.cm = value;
      pkccap.ht = value;
      pkccap.pkp = value;
      pkccap.uvp = value;
    };

    function updateResult(utils) {
      pkc.uvpa = determineDasValue(pkcuvpa, pkccap.uvp);
      pkc.cma = determineDasValue(pkccma, pkccap.cm);
      pkc.cc = pkccap.cc;
      pkc.ht = pkccap.ht;
      pkc.pkp = pkccap.pkp;
      utils.configuration.pkc = pkc;
    }

    function postPkcData(callback) {
      var wPayloadData = {
        pkc: pkc,
        slt: pkct.slt,
        uvpat: pkct.uvpat,
        cmat: pkct.cmat,
        capt: pkct.capt
      };
      callback(wPayloadData);
    }

    function reInit() {
      pkcPromises = [];
      pkcuvpa = DeviceAuthenticatorStates.TIMEOUT;
      pkccma = DeviceAuthenticatorStates.TIMEOUT;
      updateCapability(pkccap, DeviceAuthenticatorStates.TIMEOUT);
      scriptStartTime = performance.now();
      uvpaStartTime = performance.now();
      capStartTime = performance.now();
      cmaStartTime = performance.now();
      pkct.cmat = 0;
      pkct.uvpat = 0;
      pkct.capt = 0;
      pkct.slt = 0;
    }

    var determineDasValue = function determineDasValue(key1, key2) {
      if (key1 == DeviceAuthenticatorStates.AVAILABLE || key2 == DeviceAuthenticatorStates.AVAILABLE) {
        return DeviceAuthenticatorStates.AVAILABLE;
      } else if (key1 == DeviceAuthenticatorStates.UNAVAILABLE || key2 == DeviceAuthenticatorStates.UNAVAILABLE) {
        return DeviceAuthenticatorStates.UNAVAILABLE;
      } else if (key1 == DeviceAuthenticatorStates.TIMEOUT || key2 == DeviceAuthenticatorStates.TIMEOUT) {
        return DeviceAuthenticatorStates.TIMEOUT;
      } else if (key1 == DeviceAuthenticatorStates.API_UNSUPPORTED || key2 == DeviceAuthenticatorStates.API_UNSUPPORTED) {
        return DeviceAuthenticatorStates.API_UNSUPPORTED;
      } else if (key1 == DeviceAuthenticatorStates.ERROR || key2 == DeviceAuthenticatorStates.ERROR) {
        return DeviceAuthenticatorStates.ERROR;
      }
    };

    /**
     * Entry point for fraudnet script.
     * This is loaded on the parent window and again within the iframe
     */
    var initAndCollect = function initAndCollect() {
      console.log('%c-> entering initAndCollect', 'background: #222; color: #bada55');
      var utils = {
        timing: {
          start: Date.now()
        }
      };

      try {
        // get configuration from fncls script
        var configBlock = document.querySelector("script[fncls='".concat(constants.FNCLS, "']"));

        if (configBlock && configBlock.type === 'application/json') {
          // set config
          var _config = JSON.parse(configBlock.text);

          console.log('%c-> fncls-config', 'background: #222; color: #bada55', _config);
          utils = resolveConfig(utils, _config); //url and referer

          utils.configuration.referer = document.referrer;
          utils.configuration.url = document.URL; // collect  device authenticator state data

          if (!utils.configuration.pkcCollected) {
            try {
              loadPublicKeyCredentialFeaturesJs(utils, function (data) {
                triggerWPost(utils, data);
              });
              utils.configuration.pkcCollected = true;
            } catch (error) {
              triggerError(error, utils, ErrorField.pkc, ErrorLocation.FN);
            }
          }

          utils = federatedIdentityCheck(utils);
          console.log('%c-> utils-config', 'background: #222; color: #bada55', utils); // SID cookie dropping logic

          try {
            if (!checkIfSIDCreated()) {
              console.log('%c-> creating new SID cookie', 'background: #222; color: #bada55');
              createSIDCookie();
            }
          } catch (error) {// do nothing
          } // beacon


          if (!utils.configuration.io && utils.configuration.bu) {
            triggerBeacon(utils);
          } // caching


          if (utils.configuration.cd && isCachingFeatureAvailable(utils)) {
            return;
          }

          if (utils.configuration.io) {
            window.PAYPAL.asyncData.d = {};
            window.PAYPAL.asyncData.d.utils = utils;
            window.PAYPAL.asyncData.d.ctd = false;
          } // P1 call


          triggerP1(utils); // P2 call

          triggerP2(utils);

          if (!utils.configuration.io) {
            // P3 call
            insertImage(constants.POST3_ENDPOINT, utils);
          } // typing speed


          if (_config.ts) {
            console.log('%c-> entering collectTS', 'background: #222; color: #bada55');
            collectTS(utils, _config.ts, function (data) {
              var _a;

              if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.io) {
                saveDataForIOFeature(CollectKeys.W_TS, data);
              } else {
                insertImage(constants.W_ENDPOINT, utils, data);
              }
            })();
            utils.configuration.tsCalledOnce = true;
          } // mouse movement


          if (utils.configuration.mm) {
            console.log('%c-> entering collectMM', 'background: #222; color: #bada55');
            collectMM(utils, function (data) {
              var _a;

              if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.io) {
                saveDataForIOFeature(CollectKeys.W_MM, {
                  rDT: data.rDT
                });
              } else {
                insertImage(constants.W_ENDPOINT, utils, {
                  rDT: data.rDT
                });
              } // collect mousemovement sgmm.js data


              triggerSGMMModelGetFeature(utils, data.rDTRaw, function (data) {
                var _a;

                if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.io) {
                  saveDataForIOFeature(CollectKeys.PA, data.fields);
                } else {
                  triggerSGMMPayload(utils, data);
                }
              });
            })();
            utils.configuration.mmCalledOnce = true;
          } // init touch movement


          if (!utils.configuration.tmCalledOnce) {
            console.log('%c-> entering collectTM', 'background: #222; color: #bada55');
            collectTM(utils, function (data) {
              var _a;

              if ((_a = utils === null || utils === void 0 ? void 0 : utils.configuration) === null || _a === void 0 ? void 0 : _a.io) {
                saveDataForIOFeature(CollectKeys.W_TD, data);
              } else {
                triggerWPost(utils, data);
              }
            })();
            utils.configuration.tmCalledOnce = true;
          }

          if (!utils.configuration.sgmmCollectedOnce) {
            var isInTreatment = utils.configuration.trt;

            if (isInTreatment && !utils.configuration.ppGeo) {
              try {
                loadMouseMovementModel(utils);
                utils.configuration.sgmmCollectedOnce = true;
              } catch (error) {
                triggerError(error, utils, ErrorField.sgmm, ErrorLocation.FN);
              }
            }
          } // collect location data


          try {
            collectAsyncGeoLocationData(utils, function (data) {
              if (utils.configuration.io) {
                saveDataForIOFeature(CollectKeys.PA, data);
              } else {
                postInstantPayload(utils, data);
              }
            });
          } catch (error) {
            triggerError(error, utils, ErrorField.cAGD, ErrorLocation.W);
          } // collect dfp.js data


          if (!utils.configuration.dfpCollected) {
            var isInTreatmentDFP = utils.configuration.trtDFP;

            if (isInTreatmentDFP && !utils.configuration.ppGeo) {
              try {
                loadDeviceFingerPrintJs(utils, function (data) {
                  triggerDFPPayload(utils, data);
                });
                utils.configuration.dfpCollected = true;
              } catch (error) {
                triggerError(error, utils, ErrorField.bf, ErrorLocation.FN);
              }
            }
          } // collect bf.js data


          if (!utils.configuration.bfCollected) {
            var _isInTreatment = utils.configuration.trt;

            if (_isInTreatment && !utils.configuration.ppGeo) {
              // collect browser Features bf.js
              try {
                loadBrowserFeaturesJs(utils, function (data) {
                  triggerBFPayload(utils, data);
                });
                utils.configuration.bfCollected = true;
              } catch (error) {
                triggerError(error, utils, ErrorField.bf, ErrorLocation.FN);
              }
            }
          }
        } else {
          triggerError(new Error('NONE'), utils, ErrorField.init, ErrorLocation.FN);
        }
      } catch (error) {
        triggerError(error, utils, ErrorField.init, ErrorLocation.FN);
      }
    };
    var collect = function collect() {
      console.log('%c-> entering collect', 'background: #222; color: #bada55');
      triggerFNCalls();
    };

    /**
     * browser.ts is used for generating the bundle which would be hosted at a CDN
     * and added by the client. This ensures that fn is executed immediately
     */
    /* eslint-enable @typescript-eslint/no-explicit-any */

    var PAYPAL = window.PAYPAL || {};
    PAYPAL.asyncData = {};
    PAYPAL.asyncData.initAndCollect = initAndCollect;
    PAYPAL.asyncData.collect = collect;
    PAYPAL.asyncData.initAndCollect();

})();

/*! 2025 dl-pp-latm@paypal.com ver(5.1.19) */
/*
* latmconf.js v5.1.19 - 09-23-2025
* Copyright (c) 2025 dl-pp-latm@paypal.com
*/
(function () {
    'use strict';

    (function () {

      function _arrayLikeToArray(r, a) {
        (null == a || a > r.length) && (a = r.length);
        for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
        return n;
      }
      function _arrayWithHoles(r) {
        if (Array.isArray(r)) return r;
      }
      function _iterableToArrayLimit(r, l) {
        var t = null == r ? null : 'undefined' != typeof Symbol && r[Symbol.iterator] || r['@@iterator'];
        if (null != t) {
          var e,
            n,
            i,
            u,
            a = [],
            f = !0,
            o = !1;
          try {
            if (i = (t = t.call(r)).next, 0 === l) {
              if (Object(t) !== t) return;
              f = !1;
            } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
          } catch (r) {
            o = !0, n = r;
          } finally {
            try {
              if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
            } finally {
              if (o) throw n;
            }
          }
          return a;
        }
      }
      function _nonIterableRest() {
        throw new TypeError('Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.');
      }
      function _slicedToArray(r, e) {
        return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
      }
      function _typeof(o) {
        '@babel/helpers - typeof';

        return _typeof = 'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator ? function (o) {
          return typeof o;
        } : function (o) {
          return o && 'function' == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? 'symbol' : typeof o;
        }, _typeof(o);
      }
      function _unsupportedIterableToArray(r, a) {
        if (r) {
          if ('string' == typeof r) return _arrayLikeToArray(r, a);
          var t = {}.toString.call(r).slice(8, -1);
          return 'Object' === t && r.constructor && (t = r.constructor.name), 'Map' === t || 'Set' === t ? Array.from(r) : 'Arguments' === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
        }
      }
      var latmconf = window.latmconf = window.latmconf || {};
      latmconf.loadRedactRegEx = function () {
        return {
          redactedEmail: /([a-z0-9_\-.+]+)@\w+(\.\w+)*|(email=)[^&/?]+/gi,
          redactedUSSSN: /(\b\d{3}[ -.]\d{2}[ -.]\d{4}\b)|(SSN=)[^&/?]+/gi,
          redactedIPAddress: /(\d{1,3}(\.\d{1,3}){3}|[0-9A-F]{4}(:[0-9A-F]{4}){5}(::|(:0000)+)|(IPAddress)[^&/?]+)/gi,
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
          redactedName: /((firstname=)|(first_name=)|(lastname=)|(last_name=)|(name=)|(surname=))[^&/?]+/gi,
          redactedLocation: /((location=)|(location_lng=)|(location_lat=)|(longitude=)|(latitude=))[^&/?]+/gi
        };
      };
      var FraudnetPageRegEx = /walletweb:.*bank:confirminstantly/i;
      latmconf.isFNEnabled = function (page) {
        var isEnabled = false;
        if (FraudnetPageRegEx.test(page || '')) {
          isEnabled = true;
        }
        return isEnabled;
      };
      var compByURLPath = {
        '/myaccount/summary': 'summarynodeweb'
      };
      latmconf.initCompByURLPath = function () {
        var path = window.location.pathname;
        var normalizedPath = path.replace(/\/+$/, '');
        if (compByURLPath[normalizedPath]) {
          return compByURLPath[normalizedPath];
        }
        for (var _i = 0, _Object$entries = Object.entries(compByURLPath); _i < _Object$entries.length; _i++) {
          var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
            key = _Object$entries$_i[0],
            value = _Object$entries$_i[1];
          var regex = new RegExp('^'.concat(key));
          if (regex.test(normalizedPath)) {
            return value;
          }
        }
        return '';
      };
      latmconf.loadSprigSurvey = function (surveyId) {
        var isSprigInit = window.Sprig && window.Sprig.config && window.Sprig.loaded;
        if (isSprigInit) {
          if (typeof surveyId === 'string' || typeof surveyId === 'number' && Number.isInteger(surveyId)) {
            window.Sprig('displaySurvey', surveyId);
          } else {
            console.error('Invalid args[0] surveyId. It must be a string or a whole number.');
          }
        } else {
          console.error('Sprig not initialized.');
        }
      };
      latmconf.trackSprigEvent = function (eventName) {
        var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
        var isSprigInit = window.Sprig && window.Sprig.config && window.Sprig.loaded;
        if (isSprigInit) {
          if (typeof eventName === 'string') {
            if (_typeof(params) === 'object') {
              var userId = params.userId,
                properties = params.properties,
                showSurveyCallback = params.showSurveyCallback;
              var payload = {
                eventName: eventName
              };
              if (userId) {
                payload.userId = userId;
              }
              if (properties && _typeof(properties) === 'object') {
                payload.properties = properties;
              }
              if (showSurveyCallback && typeof showSurveyCallback === 'function') {
                payload.showSurveyCallback = showSurveyCallback;
              }
              window.Sprig('identifyAndTrack', payload);
            } else {
              console.error('Invalid args[1] params. It must be an object.');
            }
          } else {
            console.error('Invalid args[0] eventName. It must be a string.');
          }
        } else {
          console.error('Sprig not initialized.');
        }
      };
      var botManager = {
        'name': 'botManager',
        'enableCookieConsent': false,
        'enable': true,
        'setup': {
          'scriptSrc': 'https://ddbm2.paypal.com/tags.js',
          'preLoadScript': function preLoadScript(vendor, cb) {
            window.ddjskey = 'C992DCAFEE25FA95C6492C61EB3328';
            window.ddoptions = {
              endpoint: 'https://ddbm2.paypal.com/js/',
              ajaxListenerPath: ['paypal.com'],
              dryRun: [5]
            };
            cb();
          }
        },
        'component': ['hermesnodeweb', 'checkoutuinodeweb', 'modularcheckoutnodeweb']
      };
      var sprig = {
        'name': 'sprig',
        'enableCookieConsent': false,
        'enable': true,
        'setup': {
          'scriptSrc': 'https://www.paypalobjects.com/pa/3pjs/sprig/2.33.3/sprig-web-controller-sdk.js',
          'preLoadScript': function preLoadScript(vendor, cb) {
            var excludedPages = /\/invoice\/(invoice-template-generator|features-help)/;
            var comp = window.laDataLayer && window.laDataLayer.comp || '';
            if (comp === 'invoicingnodeweb' && excludedPages.test(window.location.href)) {
              vendor.setup.scriptSrc = '';
              return cb(vendor);
            }
            window.Sprig = function () {
              S._queue.push(arguments);
            };
            var S = window.Sprig;
            S._queue = [];
            S.config = {
              envId: 'Bi6I_Jb0_',
              controllerSDKURL: 'https://www.paypalobjects.com/pa/3pjs/sprig/2.33.3/sprig-web-controller-sdk.js',
              viewSDKURL: 'https://www.paypalobjects.com/pa/3pjs/sprig/2.33.3/sprig-web-view-sdk.js'
            };
            var hostname = window.location && window.location.hostname || '';
            var internalDomain = /\.(paypal(inc|corp))\.com$/i;
            var userId = '';
            if (internalDomain.test(hostname)) {
              userId = window.fpti && window.fpti.internal_user || '';
            } else {
              userId = window.fpti && window.fpti.cust || '';
            }
            S('setUserId', userId);
            var localeCode = window.fpti && window.fpti.rsta || 'en_US';
            S('setAttributes', {
              locale_code: localeCode
            });
            cb(vendor);
          }
        },
        'component': ['addtrackingnodeweb', 'bizaccountingnodeweb', 'bizactivitynodeweb', 'bizmanagenodeweb', 'bizmanageusersnodeweb', 'bizmoneynodeweb', 'bizperformancenodeweb', 'bizprofilenodeweb', 'bizreportingnodeweb', 'bizsignupnodeweb', 'btdocsnodeweb', 'capeuinodeweb', 'causemisspiggynodeweb', 'control_panel', 'crcrevsvcnodeweb', 'crcrevsvcnextnodeweb', 'creditapplyweb', 'devdashnodeweb', 'devdemoportalnodeweb', 'devdiscoverynodeweb', 'devdoc', 'developerstudionodeweb', 'disputesnodeweb', 'donatenodeweb', 'fundsmanagementnodeweb', 'growthnodeweb', 'helpcenternodeweb', 'idassurancenodeweb', 'invoicingnodeweb', 'mepnodeweb', 'nocodenodeweb', 'poolsnodeweb', 'ppapireference', 'privacynodeweb', 'progressivenodeweb', 'p2pnodeweb', 'rescenterhomenodeweb', 'rescenternodeweb', 'restoreaccessnodeweb', 'shippingnodeweb', 'summarynodeweb', 'unifiedonboardnodeweb', 'unifiedsettingsnodeweb', 'unifiedtxnmngrnodeweb', 'virtualterminalnodeweb']
      };
      var tealeaf = {
        'name': 'tealeaf',
        'enableCookieConsent': false,
        'enable': {
          'type': 'fn',
          'name': 'conditionalValue',
          'args': ['.paypal.com$', 'fetchHostname']
        },
        'setup': {
          'scriptSrc': ['https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/patleaf.js', 'https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/patlcfg.js'],
          'preLoadScript': function preLoadScript(vendor, cb) {
            var comp = window.laDataLayer && window.laDataLayer.comp || '';
            var domain = window.laDataLayer && window.laDataLayer.domain || '';
            if (comp === 'fptigovnodeweb' && vendor.setup && vendor.setup.scriptSrc) {
              vendor.setup.scriptSrc = ['https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/patleaf.js', 'https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/lighthouseIQ/lhqpatlcfg.js'];
            }
            if (domain.includes('sandbox.paypal.com') && vendor.setup && vendor.setup.scriptSrc) {
              vendor.setup.scriptSrc = ['https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/patleaf.js', 'https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/sandbox/sandboxpatlcfg.js'];
            }
            if (domain.includes('safetyhub.paypal.com') && vendor.setup && vendor.setup.scriptSrc) {
              vendor.setup.scriptSrc = ['https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/patleaf.js', 'https://www.paypalobjects.com/staging/pa/3pjs/tl/6.4.65/safetyhub/safetyhubpatlcfg.js'];
            }
            cb(vendor);
          },
          'shouldLoadScriptInSequence': true
        },
        'component': ['addtrackingnodeweb', 'apnodeweb', 'authchallengenodeweb', 'authnodeweb', 'bankingbundlenodeweb', 'billingnodeweb', 'billinguinodeweb', 'bizactivitynodeweb', 'bizcomponentsnodeweb', 'bizlistingnodeweb', 'bizmoneynodeweb', 'bizmanageusersnodeweb', 'bizmanagenodeweb', 'bizperformancenodeweb', 'bizprofilenodeweb', 'bizprovisionnodeweb', 'bizreportingnodeweb', 'bizsignupnodeweb', 'biztransactionsnodeweb', 'bizwalletnodeweb', 'buttonfactorynodeweb', 'capeuinodeweb', 'causefundraisernodeweb', 'checkoutuinodeweb', 'compliancedashboardweb', 'commercesetupnodeweb', 'compgilersnodeweb', 'consappios', 'conspartneronbnodeweb', 'coralnodeweb', 'crcacqportablenodeweb', 'crcinstacqnodeweb', 'crcrevsvcnodeweb', 'creditapplyweb', 'creditloanbldrnodeweb', 'creditnodeweb', 'cspreportnodeweb', 'debitcardnodeweb', 'disputesnodeweb', 'donatenodeweb', 'dpnodeweb', 'dualcontrolnodeweb', 'fptigovnodeweb', 'groupsnodeweb', 'growthnodeweb', 'heliosnodeweb', 'helpcenternodeweb', 'hermesnodeweb', 'homeinfonodeweb', 'idassurancenodeweb', 'invoicingnodeweb', 'latinumnodeweb', 'mepnodeweb', 'merchantbillingnodeweb', 'merchantsignupnodeweb', 'merchmoneynodeweb', 'modularcheckoutnodeweb', 'moneynodeweb', 'onboardingnodeweb', 'p2pnodeweb', 'pepnodeweb', 'pixnodeweb', 'policydashboardnodeweb', 'poolsnodeweb', 'ppdgnodeweb', 'ppme', 'ppmenodeweb', 'progressivenodeweb', 'referralsnodeweb', 'reportingnodeweb', 'rescenternodeweb', 'rescenterhomenodeweb', 'restoreaccessnodeweb', 'rewardsnodeweb', 'risksimmerchantnodeweb', 'risksimadvmerchnodeweb', 'savingsnodeweb', 'securitysettingnodeweb', 'selfhelpnodeweb', 'selfservicenodeweb', 'settingsnodeweb', 'shiplabel', 'shippingnodeweb', 'shoplistnodeweb', 'smartcomponentnodeweb', 'smartchatnodeweb', 'smarthelpnodeweb', 'smcnodeweb', 'solutionuxnodeweb', 'summarynodeweb', 'tradingnodeweb', 'unifiedloginnodeweb', 'unifiedonboardnodeweb', 'unifiedtxnmngrnodeweb', 'virtualterminalnodeweb', 'walletexpnodeweb', 'workingcapitalnodeweb', 'xoonboardingnodeweb']
      };
      latmconf.loadPageViews = function () {
        return [];
      };
      latmconf.loadTagConfig = function (tagName) {
        return {}[tagName];
      };
      latmconf.loadVendorDefault = function (vendor) {
        return {
          botManager: botManager,
          sprig: sprig,
          tealeaf: tealeaf
        }[vendor];
      };
      latmconf.loadTags = function (comp) {
        return {
          activationnodeweb: [],
          addtrackingnodeweb: [],
          apnodeweb: [],
          authchallengenodeweb: [],
          authnodeweb: [],
          bankingbundlenodeweb: [],
          billingnodeweb: [],
          billinguinodeweb: [],
          bizaccountingnodeweb: [],
          bizactivitynodeweb: [],
          bizcomponentsnodeweb: [],
          bizlistingnodeweb: [],
          bizmanagenodeweb: [],
          bizmanageusersnodeweb: [],
          bizmoneynodeweb: [],
          bizperformancenodeweb: [],
          bizprofilenodeweb: [],
          bizprovisionnodeweb: [],
          bizreportingnodeweb: [],
          bizsignupnodeweb: [],
          biztransactionsnodeweb: [],
          bizwalletnodeweb: [],
          brcappnodeweb: [],
          btdocsnodeweb: [],
          btpwebsite: [],
          buttonfactorynodeweb: [],
          capeuinodeweb: [],
          causefundraisernodeweb: [],
          causemisspiggynodeweb: [],
          checkoutuinodeweb: [],
          compliancedashboardweb: [],
          commercesetupnodeweb: [],
          compgilersnodeweb: [],
          connectnodeweb: [],
          consonbdnodeweb: [],
          conspartneronbnodeweb: [],
          control_panel: [],
          coralnodeweb: [],
          cponboardingnodeweb: [],
          crcacqportablenodeweb: [],
          crcinstacqnodeweb: [],
          crcrevsvcnodeweb: [],
          crcrevsvcnextnodeweb: [],
          creditapplyweb: [],
          creditloanbldrnodeweb: [],
          creditnodeweb: [],
          cspreportnodeweb: [],
          debitcardnodeweb: [],
          devdashnodeweb: [],
          devdemoportalnodeweb: [],
          devdiscoverynodeweb: [],
          devdoc: [],
          developerstudionodeweb: [],
          directdepositnodeweb: [],
          disputesnodeweb: [],
          donatenodeweb: [],
          dpnodeweb: [],
          dualcontrolnodeweb: [],
          financeportalnodeweb: [],
          fptigovnodeweb: [],
          fundsmanagementnodeweb: [],
          groupsnodeweb: [],
          growthnodeweb: [],
          heliosnodeweb: [],
          helpcenternodeweb: [],
          hermesnodeweb: [],
          homeinfonodeweb: [],
          honeyapp: [],
          idassurancenodeweb: [],
          identityappsnodeweb: [],
          invoicingnodeweb: [],
          latinumnodeweb: [],
          marketingnodeweb: [],
          mepnodeweb: [],
          merchantbillingnodeweb: [],
          merchanthubnodeweb: [],
          merchantsignupnodeweb: [],
          merchmoneynodeweb: [],
          modularcheckoutnodeweb: [],
          moneynodeweb: [],
          mppnodeweb: [],
          nocodenodeweb: [],
          onboardingnodeweb: [],
          p2pnodeweb: [],
          padnodeweb: [],
          pepnodeweb: [],
          pixnodeweb: [],
          policydashboardnodeweb: [],
          policydashboardweb: [],
          poolsnodeweb: [],
          ppapireference: [],
          ppcmsnodeweb: [],
          ppdgnodeweb: [],
          ppme: [],
          ppmenodeweb: [],
          privacynodeweb: [],
          profilenodeweb: [],
          progressivenodeweb: [],
          qrcnodeweb: [],
          referralsnodeweb: [],
          reportingnodeweb: [],
          rescenternodeweb: [],
          rescenterhomenodeweb: [],
          restoreaccessnodeweb: [],
          rewardsnodeweb: [],
          risksimmerchantnodeweb: [],
          risksimadvmerchnodeweb: [],
          savingsnodeweb: [],
          securitysettingnodeweb: [],
          selfhelpnodeweb: [],
          selfservicenodeweb: [],
          settingsnodeweb: [],
          shiplabel: [],
          shippingnodeweb: [],
          shoplistnodeweb: [],
          smartchat: [],
          smartchatnodeweb: [],
          smartcomponentnodeweb: [],
          smarthelpnodeweb: [],
          smcnodeweb: [],
          solutionuxnodeweb: [],
          summarynodeweb: [],
          tagmanagernodeweb: [],
          tradingnodeweb: [],
          ucsnodeweb: [],
          unifiedloginnodeweb: [],
          unifiedonboardnodeweb: [],
          unifiedsettingsnodeweb: [],
          unifiedtxnmngrnodeweb: [],
          virtualterminalnodeweb: [],
          walletexpnodeweb: [],
          workingcapitalnodeweb: [],
          xoonboardingnodeweb: []
        }[comp];
      };
      latmconf.loadJs = function (comp) {
        var compJSMap = {
          'hermesnodeweb': ['botManager', 'tealeaf'],
          'checkoutuinodeweb': ['botManager', 'tealeaf'],
          'modularcheckoutnodeweb': ['botManager', 'tealeaf'],
          'addtrackingnodeweb': ['sprig', 'tealeaf'],
          'bizaccountingnodeweb': ['sprig'],
          'bizactivitynodeweb': ['sprig', 'tealeaf'],
          'bizmanagenodeweb': ['sprig', 'tealeaf'],
          'bizmanageusersnodeweb': ['sprig', 'tealeaf'],
          'bizmoneynodeweb': ['sprig', 'tealeaf'],
          'bizperformancenodeweb': ['sprig', 'tealeaf'],
          'bizprofilenodeweb': ['sprig', 'tealeaf'],
          'bizreportingnodeweb': ['sprig', 'tealeaf'],
          'bizsignupnodeweb': ['sprig', 'tealeaf'],
          'btdocsnodeweb': ['sprig'],
          'capeuinodeweb': ['sprig', 'tealeaf'],
          'causemisspiggynodeweb': ['sprig'],
          'control_panel': ['sprig'],
          'crcrevsvcnodeweb': ['sprig', 'tealeaf'],
          'crcrevsvcnextnodeweb': ['sprig'],
          'creditapplyweb': ['sprig', 'tealeaf'],
          'devdashnodeweb': ['sprig'],
          'devdemoportalnodeweb': ['sprig'],
          'devdiscoverynodeweb': ['sprig'],
          'devdoc': ['sprig'],
          'developerstudionodeweb': ['sprig'],
          'disputesnodeweb': ['sprig', 'tealeaf'],
          'donatenodeweb': ['sprig', 'tealeaf'],
          'fundsmanagementnodeweb': ['sprig'],
          'growthnodeweb': ['sprig', 'tealeaf'],
          'helpcenternodeweb': ['sprig', 'tealeaf'],
          'idassurancenodeweb': ['sprig', 'tealeaf'],
          'invoicingnodeweb': ['sprig', 'tealeaf'],
          'mepnodeweb': ['sprig', 'tealeaf'],
          'nocodenodeweb': ['sprig'],
          'poolsnodeweb': ['sprig', 'tealeaf'],
          'ppapireference': ['sprig'],
          'privacynodeweb': ['sprig'],
          'progressivenodeweb': ['sprig', 'tealeaf'],
          'p2pnodeweb': ['sprig', 'tealeaf'],
          'rescenterhomenodeweb': ['sprig', 'tealeaf'],
          'rescenternodeweb': ['sprig', 'tealeaf'],
          'restoreaccessnodeweb': ['sprig', 'tealeaf'],
          'shippingnodeweb': ['sprig', 'tealeaf'],
          'summarynodeweb': ['sprig', 'tealeaf'],
          'unifiedonboardnodeweb': ['sprig', 'tealeaf'],
          'unifiedsettingsnodeweb': ['sprig'],
          'unifiedtxnmngrnodeweb': ['sprig', 'tealeaf'],
          'virtualterminalnodeweb': ['sprig', 'tealeaf'],
          'apnodeweb': ['tealeaf'],
          'authchallengenodeweb': ['tealeaf'],
          'authnodeweb': ['tealeaf'],
          'bankingbundlenodeweb': ['tealeaf'],
          'billingnodeweb': ['tealeaf'],
          'billinguinodeweb': ['tealeaf'],
          'bizcomponentsnodeweb': ['tealeaf'],
          'bizlistingnodeweb': ['tealeaf'],
          'bizprovisionnodeweb': ['tealeaf'],
          'biztransactionsnodeweb': ['tealeaf'],
          'bizwalletnodeweb': ['tealeaf'],
          'buttonfactorynodeweb': ['tealeaf'],
          'causefundraisernodeweb': ['tealeaf'],
          'compliancedashboardweb': ['tealeaf'],
          'commercesetupnodeweb': ['tealeaf'],
          'compgilersnodeweb': ['tealeaf'],
          'conspartneronbnodeweb': ['tealeaf'],
          'coralnodeweb': ['tealeaf'],
          'crcacqportablenodeweb': ['tealeaf'],
          'crcinstacqnodeweb': ['tealeaf'],
          'creditloanbldrnodeweb': ['tealeaf'],
          'creditnodeweb': ['tealeaf'],
          'cspreportnodeweb': ['tealeaf'],
          'debitcardnodeweb': ['tealeaf'],
          'dpnodeweb': ['tealeaf'],
          'dualcontrolnodeweb': ['tealeaf'],
          'fptigovnodeweb': ['tealeaf'],
          'groupsnodeweb': ['tealeaf'],
          'heliosnodeweb': ['tealeaf'],
          'homeinfonodeweb': ['tealeaf'],
          'latinumnodeweb': ['tealeaf'],
          'merchantbillingnodeweb': ['tealeaf'],
          'merchantsignupnodeweb': ['tealeaf'],
          'merchmoneynodeweb': ['tealeaf'],
          'moneynodeweb': ['tealeaf'],
          'onboardingnodeweb': ['tealeaf'],
          'pepnodeweb': ['tealeaf'],
          'pixnodeweb': ['tealeaf'],
          'policydashboardnodeweb': ['tealeaf'],
          'ppdgnodeweb': ['tealeaf'],
          'ppme': ['tealeaf'],
          'ppmenodeweb': ['tealeaf'],
          'referralsnodeweb': ['tealeaf'],
          'reportingnodeweb': ['tealeaf'],
          'rewardsnodeweb': ['tealeaf'],
          'risksimmerchantnodeweb': ['tealeaf'],
          'risksimadvmerchnodeweb': ['tealeaf'],
          'savingsnodeweb': ['tealeaf'],
          'securitysettingnodeweb': ['tealeaf'],
          'selfhelpnodeweb': ['tealeaf'],
          'selfservicenodeweb': ['tealeaf'],
          'settingsnodeweb': ['tealeaf'],
          'shiplabel': ['tealeaf'],
          'shoplistnodeweb': ['tealeaf'],
          'smartcomponentnodeweb': ['tealeaf'],
          'smartchatnodeweb': ['tealeaf'],
          'smarthelpnodeweb': ['tealeaf'],
          'smcnodeweb': ['tealeaf'],
          'solutionuxnodeweb': ['tealeaf'],
          'tradingnodeweb': ['tealeaf'],
          'unifiedloginnodeweb': ['tealeaf'],
          'walletexpnodeweb': ['tealeaf'],
          'workingcapitalnodeweb': ['tealeaf'],
          'xoonboardingnodeweb': ['tealeaf']
        };
        var vendors = compJSMap[comp] || [];
        var vCount = vendors.length;
        return {
          vendors: vendors,
          vCount: vCount
        };
      };
    })();

})();

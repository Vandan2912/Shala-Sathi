import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

const AD_UNIT_ID = __DEV__
  ? TestIds.INTERSTITIAL
  : 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX'; // Replace with real ID before release

let interstitial = InterstitialAd.createForAdRequest(AD_UNIT_ID, {
  requestNonPersonalizedAdsOnly: true,
});

let adLoaded = false;

const loadAd = () => {
  interstitial = InterstitialAd.createForAdRequest(AD_UNIT_ID, {
    requestNonPersonalizedAdsOnly: true,
  });
  interstitial.addAdEventListener(AdEventType.LOADED, () => {
    adLoaded = true;
  });
  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    adLoaded = false;
    loadAd(); // preload next
  });
  interstitial.addAdEventListener(AdEventType.ERROR, () => {
    adLoaded = false;
  });
  interstitial.load();
};

// Preload on startup
loadAd();

export const showInterstitialAd = (onDone?: () => void) => {
  if (adLoaded) {
    if (onDone) {
      interstitial.addAdEventListener(AdEventType.CLOSED, onDone);
    }
    interstitial.show();
  } else {
    onDone?.();
  }
};

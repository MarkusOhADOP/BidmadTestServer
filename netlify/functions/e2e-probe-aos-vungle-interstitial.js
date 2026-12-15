// Temporary probe (delete after use): Vungle's public Android sample app (Vungle/VungleAds-SDK PlacementFragment.kt),
// to tell whether ADOP's Android Vungle app 6501590bd38855ef54aae19c or the harness causes "Ads retry-after: Server is busy".
export const handler = async () => ({
  statusCode: 200,
  body: JSON.stringify({"command": "ok", "isFBB": "N", "status": "200", "type": "full", "ads": {"e2e-probe-aos-vungle-interstitial": {
    "adcode": "643d1db1143d3bfd6bcf6510", "pubid": "INTERSTITIAL_NON_BIDDING-5048200", "passback": "",
    "adtype": "1e1947d2-eff2-11e9-9e1d-02c31b446301", "advidx": "1e1947d2-eff2-11e9-9e1d-02c31b446301",
    "areaidx": "e2e-probe-aos-vungle-interstitial", "adweight": "100", "adv_price": "1", "order": "1", "width": "1", "height": "1"}}}),
});

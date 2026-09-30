// AppLovin MAX interstitial (iOS ad unit 2c979161e23bbf3d).
// adcode = SDK key (appId), pubid = MAX ad-unit identifier (placementId).
// Used by the MAX partner-bundle consumer smoke test (dummy client apps).
export const handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      command: "ok",
      isFBB: "N",
      status: "200",
      type: "interstitial",
      ads: {
        "a1b2c3d4-0014-4000-8000-applovinmxfull": {
          adcode:
            "XdnXU3f54cTAyFTQyu2k6zU78GyvMWhDJF7BIlJ2Ms94r3CRiveA_ewD-2fGbkSHO5H0tTS_pfoo7XAMmfFNBK",
          pubid: "2c979161e23bbf3d",
          passback: "",
          adtype: "31534d43-944a-11ec-8e02-021baddf8c08",
          advidx: "31534d43-vidx-0000-0000-applovinmxful",
          areaidx: "a1b2c3d4-0014-4000-8000-applovinmxfull",
          adweight: "100",
          adv_price: "1",
          order: "1",
          width: "1",
          height: "1",
        },
      },
    }),
  };
};

// Reward load fail: the only waterfall entry fails to load. Expects a single load-fail callback and no show/close logs.
// Used by the BidmadRewardAd (OpenBiddingHelper) scenario tests.
// BidmadSDK-DevSuite iOS — TEST adapter fixture.
export const handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      command: "ok",
      isFBB: "N",
      status: "200",
      type: "reward",
      ads: {
        "4d0926de-2970-4869-a5c9-39be311f7996": {
          adcode: "reward-load-fail-test-01",
          pubid: "",
          passback: "",
          adtype: "testtest-test-test-test-testtesttest",
          advidx: "42acf5d9-731f-4749-8f4a-d47aabc96ed2",
          areaidx: "4d0926de-2970-4869-a5c9-39be311f7996",
          adweight: "100",
          adv_price: "0",
          order: "1",
          width: "720",
          height: "1230",
        },
      },
    }),
  };
};

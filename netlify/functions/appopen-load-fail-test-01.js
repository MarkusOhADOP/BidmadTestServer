// App open load fail: the only waterfall entry fails to load. Expects a single load-fail callback.
// BidmadSDK-DevSuite iOS — TEST adapter fixture.
export const handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      command: "ok",
      isFBB: "N",
      status: "200",
      type: "full",
      ads: {
        "4847bce4-efb2-4a95-8d05-30535adc0a82": {
          adcode: "appopen-load-fail-test-01",
          pubid: "",
          passback: "",
          adtype: "testtest-test-test-test-testtesttest",
          advidx: "eee7fdd6-a0f6-46d3-9448-9d0eb0d81c82",
          areaidx: "4847bce4-efb2-4a95-8d05-30535adc0a82",
          adweight: "100",
          adv_price: "0",
          order: "1",
          width: "1",
          height: "1",
        },
      },
    }),
  };
};

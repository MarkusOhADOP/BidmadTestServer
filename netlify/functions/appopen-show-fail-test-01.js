// App open loads, then fails to present. Expects load, show-fail callbacks, a showfail log and no close log.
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
        "4a371383-2c89-45a6-93ee-cdccc46dea19": {
          adcode: "appopen-show-fail-test-01",
          pubid: "",
          passback: "",
          adtype: "testtest-test-test-test-testtesttest",
          advidx: "df74f553-bc30-40c2-aa7e-e9c6e24ae6ac",
          areaidx: "4a371383-2c89-45a6-93ee-cdccc46dea19",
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

// App open load -> show -> click -> close. Expects load, show, click, close callbacks and one each of the show/click/close logs.
// type is not read for app open: BMBaseAd passes the ad type explicitly.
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
        "f1ec76da-0fbb-4c67-b6c7-da58851ce967": {
          adcode: "appopen-click-close-test-01",
          pubid: "",
          passback: "",
          adtype: "testtest-test-test-test-testtesttest",
          advidx: "84939b79-d137-4241-84c5-a171f9358726",
          areaidx: "f1ec76da-0fbb-4c67-b6c7-da58851ce967",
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

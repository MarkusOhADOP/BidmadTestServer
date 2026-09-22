// PlatformViewLink (Hybrid Composition) 검증용 TEST 어댑터 워터폴.
// 사용: OBH FlutterBannerRefined 에서 zoneId 가 UUID 가 아니면 이 라우트 이름으로 매핑된다.
export const handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      "command": "ok",
      "isFBB": "N",
      "status": "200",
      "type": "banner",
      "ads": {
            "pvl-moloco": {
                  "adcode": "moloco-real-vast",
                  "pubid": "",
                  "passback": "",
                  "adtype": "testtest-test-test-test-testtesttest",
                  "advidx": "pvl-moloco",
                  "areaidx": "pvl-moloco",
                  "adweight": 100,
                  "adv_price": "1",
                  "order": "1",
                  "width": "300",
                  "height": "250"
            }
      }
}),
  };
};

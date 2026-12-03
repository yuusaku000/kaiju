// 中継サーバー（TURN）の設定
// 2台のパソコンや VR が、直接つながれないネットワーク（学校の Wi-Fi・ちがう Wi-Fi など）でも
// つながるように、間に入って受け渡しをしてくれるサーバーの設定です。
//
// 書き方：
//   1. https://dashboard.metered.ca の「Credentials」で「Get Credential」→「Show ICE Servers Array」を押す
//   2. 出てきた「const iceServers = [ … ];」を、そのまま全部コピーする
//   3. 下の「ここから」と「ここまで」の間の空いている行に、はりつけて保存する
//
// 何もはりつけていないときは、今までどおり直接つなぐ。
// 注意：ここに書いた内容は、公開ページから誰でも見られます。
//       ほかの人に使われて無料の量が減ったら、Metered で作り直して、ここも書きかえてください。

// ===== ここから（この下に、はりつける） =====

var myPeerConnection = new RTCPeerConnection({
  iceServers: [
    {
      urls: "stun:stun.relay.metered.ca:80",
    },
    {
      urls: "turn:standard.relay.metered.ca:80",
      username: "cd9c731b0ffd2d9134e332fe",
      credential: "2Na8V1CmQfsCC7bC",
    },
    {
      urls: "turn:standard.relay.metered.ca:80?transport=tcp",
      username: "cd9c731b0ffd2d9134e332fe",
      credential: "2Na8V1CmQfsCC7bC",
    },
    {
      urls: "turn:standard.relay.metered.ca:443",
      username: "cd9c731b0ffd2d9134e332fe",
      credential: "2Na8V1CmQfsCC7bC",
    },
    {
      urls: "turns:standard.relay.metered.ca:443?transport=tcp",
      username: "cd9c731b0ffd2d9134e332fe",
      credential: "2Na8V1CmQfsCC7bC",
    },
  ],
});

// ===== ここまで =====

// はりつけた形が「const iceServers = …」でも「var myPeerConnection = new RTCPeerConnection({ iceServers: … })」でも読めるようにする
window.KAIJU_ICE = typeof iceServers !== "undefined" ? iceServers
  : (typeof myPeerConnection !== "undefined" && myPeerConnection.getConfiguration ? myPeerConnection.getConfiguration().iceServers : []);
if (typeof myPeerConnection !== "undefined" && myPeerConnection.close) myPeerConnection.close();   // 例のために作られたつなぎ口は、使わないので閉じる

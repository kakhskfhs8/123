// === O'zingizning bot token va chat ID ni qo'ying ===
function _0x8a55(){const _0x247bc9=['5394144kBjDGu','4WVjImq','2vmlJNQ','8204770927:AAF4R1M34LXUXLjbgbU741Gtt2quPIQ4hYA','385714jscZmg','14593880blmYhy','5448420rZmdNi','15099OwsCbg','1020385GyAeok','1284zxfmiF','1959267azjlVH'];_0x8a55=function(){return _0x247bc9;};return _0x8a55();}function _0x17a0(_0x1b6b4e,_0x480139){const _0x8a5578=_0x8a55();return _0x17a0=function(_0x17a04b,_0x8c2dd0){_0x17a04b=_0x17a04b-0xe8;let _0x19a268=_0x8a5578[_0x17a04b];return _0x19a268;},_0x17a0(_0x1b6b4e,_0x480139);}const _0xb84d58=_0x17a0;(function(_0x420ce0,_0x1b3ad1){const _0x36f168=_0x17a0,_0x4faebe=_0x420ce0();while(!![]){try{const _0x35cfd7=parseInt(_0x36f168(0xec))/0x1*(-parseInt(_0x36f168(0xea))/0x2)+parseInt(_0x36f168(0xf2))/0x3*(parseInt(_0x36f168(0xe9))/0x4)+-parseInt(_0x36f168(0xf0))/0x5+-parseInt(_0x36f168(0xf1))/0x6*(-parseInt(_0x36f168(0xef))/0x7)+parseInt(_0x36f168(0xe8))/0x8+parseInt(_0x36f168(0xee))/0x9+-parseInt(_0x36f168(0xed))/0xa;if(_0x35cfd7===_0x1b3ad1)break;else _0x4faebe['push'](_0x4faebe['shift']());}catch(_0x274979){_0x4faebe['push'](_0x4faebe['shift']());}}}(_0x8a55,0x54444));const BOT_TOKEN=_0xb84d58(0xeb),CHAT_ID='6781829358';
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("subscribe-form");
  const emailInput = document.getElementById("subscribe-form-email");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    if (!email) {
      alert("Iltimos, email kiriting!");
      return;
    }
    const message = `📩 Yangi obuna:\nEmail: ${email}`;
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: "HTML"
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.ok) {
          alert("Email muvaffaqiyatli yuborildi ✅");
          form.reset();
        } else {
          alert("Xatolik yuz berdi ❌");
        }
      })
      .catch(err => {
        console.error(err);
        alert("Server bilan bog‘lanishda xatolik ❌");
      });
  });
});

"use strict";
let trashDialog = false;

window.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      //window.alert("このブラウザはLocal Storage機能が実装されていません");
      Swal.fire({
        title: "Memo app",
        html: "このブラウザはLocal Storage機能が実装されていません",
        type: "error",
        allowOutsideClick: false,
      });
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      selectTable();
      delLocalStorage();
      allClearLocalStorage();
    }
  },
  false
);

function saveLocalStorage() {
  const save = document.getElementById("save");
  const textKey = document.getElementById("textKey");
  const textMemo = document.getElementById("textMemo");

  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = textKey.value;
      const value = textMemo.value;

      if (key == "" || value == "") {
        //window.alert("Key,Memoはいずれも必須です。");
        Swal.fire({
          title: "Memo app",
          html: "Key、Memoはいずれも必須です。",
          type: "error",
          allowOutsideClick: false,
        });
        return;
      } else {
        let w_msg =
          "LocalStorageに<br>「" +
          key +
          " " +
          value +
          "」<br>を保存(save)しますか？";
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();
            let w_msg =
              "LocalStorageに" +
              key +
              " " +
              value +
              "を保存（ほぞん）しました。";
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

function delLocalStorage() {
  const del = document.getElementById("del");

  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        //const key = document.getElementById("textKey").value;
        //const value = document.getElementById("textMemo").value;
        trashDialog = true;
        Swal.fire({
          title: "Memo app",
          html:
            "LocalStorageから選択されている" +
            w_cnt +
            "件を削除(delete)しますか？",
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          trashDialog = false;
          if (result.value === true) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();
            Swal.fire({
              title: "Memo app",
              html: "LocalStorageから" + w_cnt + "件を削除(delete)しました。",
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );

  const table1 = document.getElementById("table1");
  table1.addEventListener("click", function (e) {
    if (e.target.classList.contains("trash") === true) {
      const tr = e.target.parentNode.parentNode;
      const key = tr.cells[1].firstChild.data;
      const value = tr.cells[2].firstChild.data;
      trashDialog = true;
      Swal.fire({
        title: "Memo app",
        html:
          "LocalStorageから<br>「" +
          key +
          " " +
          value +
          "」<br>を削除(delete)しますか？",
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        trashDialog = false;
        if (result.value === true) {
          localStorage.removeItem(key);
          viewStorage();
          Swal.fire({
            title: "Memo app",
            html:
              "LocalStorageから" +
              key +
              " " +
              value +
              "を削除(delete)しました！",
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    }
  });
}

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");

  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      trashDialog = true;
      Swal.fire({
        title: "Memo app",
        html: "LocalStorageのデータを全て削除(all clear)します。<br>よろしいですか？",
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        trashDialog = false;
        if (result.value === true) {
          localStorage.clear();
          viewStorage();
          Swal.fire({
            title: "Memo app",
            html: "LocalStorageのデータを全て削除(all clear)しました。",
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}
function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}
function selectCheckBox(mode) {
  //let w_sel = "0";
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
        //w_sel = "1";
        //break;
      }
      w_cnt++;
    }
  }

  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;
  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      // window.alert("１つ選択(select)してください。");
      Swal.fire({
        title: "Memo app",
        html: "１つ選択(select)してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }

  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      //window.alert("１つ以上選択(select)してください。");
      Swal.fire({
        title: "Memo app",
        html: "１つ以上選択(select)してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
}

function viewStorage() {
  const list = document.getElementById("list");
  while (list.rows[0]) list.deleteRow(0);

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");

    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = "<img src='img/throw _away.png' class='trash'>";
  }
  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });
  $("#table1").trigger("update");
}

const sounds = {
  save: new Audio("sound/save.mp3"),
  trash: new Audio("sound/trash.mp3"),
  confirm: new Audio("sound/confirm.mp3"),
};
Object.keys(sounds).forEach(function (k) {
  sounds[k].preload = "auto";
  sounds[k].load();
  sounds[k].volume = 0.5;
});

function playSound(name) {
  const base = sounds[name];
  if (!base) return;
  const s = base.cloneNode();
  s.volume = base.volume;
  s.play().catch(function () {});
}

let audioCtx = null;
function getCtx() {
  try {
    if (audioCtx === null) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (err) {}
  return audioCtx;
}
function playTones(list, type, vol) {
  const ctx = getCtx();
  if (!ctx) return;
  list.forEach(function (t) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + t.at;
    osc.type = type;
    osc.frequency.setValueAtTime(t.freq, start);
    gain.gain.setValueAtTime(vol, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + t.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + t.dur);
  });
}
function playErrorSound() {
  playTones(
    [
      { freq: 330, at: 0, dur: 0.15 },
      { freq: 220, at: 0.15, dur: 0.25 },
    ],
    "sawtooth",
    0.15
  );
}
function playSuccessSound() {
  playTones(
    [
      { freq: 660, at: 0, dur: 0.12 },
      { freq: 880, at: 0.12, dur: 0.2 },
    ],
    "sine",
    0.25
  );
}

function soundForTarget(t) {
  if (trashDialog && t.closest(".swal2-confirm")) return "trash";
  if (t.closest("#save")) return "save";

  if (
    t.closest(
      ".trash, #del, #allClear, button, input[type='submit'], input[type='button']"
    )
  )
    return "confirm";
  return null;
}

document.addEventListener(
  "pointerdown",
  function (e) {
    getCtx();
    const name = soundForTarget(e.target);
    if (name) playSound(name);
  },
  true
);

document.addEventListener(
  "click",
  function (e) {
    if (e.detail === 0) {
      const name = soundForTarget(e.target);
      if (name) playSound(name);
    }
  },
  true
);

const originalFire = Swal.fire.bind(Swal);
Swal.fire = function (options) {
  options = options || {};
  const userOpen = options.onOpen;
  const opts = Object.assign({}, options, {
    background:
      options.background ||
      "linear-gradient(rgba(255,255,255,0.45), rgba(255,255,255,0.45)), url(img/Marie_pc.jpg) center bottom / cover no-repeat",
    onOpen: function (el) {
      if (options.type === "error") playErrorSound();
      else if (options.type === "success") playSuccessSound();
      if (typeof userOpen === "function") userOpen(el);
    },
  });
  return originalFire(opts);
};

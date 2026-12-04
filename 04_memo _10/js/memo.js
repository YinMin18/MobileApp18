"use strict";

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
        Swal.fire({
          title: "Memo app",
          html:
            "LocalStorageから選択されている" +
            w_cnt +
            "件を削除(delete)しますか？",
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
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
      Swal.fire({
        title: "Memo app",
        html: "LocalStorageのデータを全て削除(all clear)します。<br>よろしいですか？",
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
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

const saveSound = new Audio("sound/save.mp3");
const trashSound = new Audio("sound/trash.mp3");
const confirmSound = new Audio("sound/confirm.mp3");

[saveSound, trashSound, confirmSound].forEach(function (s) {
  s.preload = "auto";
  s.load();
  s.volume = 0.5;
});

function playSound(sound) {
  sound.currentTime = 0;
  sound.play().catch(function () {});
}

document.addEventListener(
  "pointerdown",
  function (e) {
    if (e.target.closest("#save")) {
      playSound(saveSound);
    } else if (e.target.closest(".trash, #del, #allClear")) {
      playSound(trashSound);
    } else if (e.target.closest("button, input[type='submit']")) {
      playSound(confirmSound);
    }
  },
  true
);

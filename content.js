(function() {
    // 1. Create the Custom Modal UI
    const injectStyles = () => {
        const style = document.createElement('style');
        style.innerHTML = `
            #custom-assess-modal {
                position: fixed; top: 20%; left: 50%; transform: translateX(-50%);
                width: 400px; background: #222; color: #fff; padding: 20px;
                border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                z-index: 10000; font-family: sans-serif; border: 1px solid #444;
            }
            #custom-assess-modal h3 { margin: 0 0 10px 0; color: #007bff; font-size: 16px; }
            #custom-assess-modal p { margin: 10px 0; font-size: 14px; line-height: 1.4; }
            #custom-assess-modal input { 
                width: 100%; padding: 10px; margin: 15px 0; background: #333; 
                border: 1px solid #555; color: #fff; border-radius: 4px; box-sizing: border-box;
            }
            .modal-btns { display: flex; justify-content: flex-end; gap: 10px; }
            .modal-btns button { padding: 8px 16px; border-radius: 4px; border: none; cursor: pointer; }
            #btn-ok { background: #007bff; color: white; }
            #btn-cancel { background: #444; color: white; }
        `;
        document.head.appendChild(style);
    };

    const showModal = (title, question) => {
        return new Promise((resolve) => {
            const modal = document.createElement('div');
            modal.id = 'custom-assess-modal';
            modal.innerHTML = `
                <h3>${title}</h3>
                <p>${question}</p>
                <p style="font-size: 12px; color: #aaa;">Enter score (5 = Best, 1 = Worst, 0 = No Info)</p>
                <input type="text" id="modal-input" value="5" autofocus>
                <div class="modal-btns">
                    <button id="btn-cancel">Cancel</button>
                    <button id="btn-ok">OK</button>
                </div>
            `;
            document.body.appendChild(modal);

            const input = document.getElementById('modal-input');
            input.focus();
            input.select();

            const cleanup = (val) => {
                modal.remove();
                resolve(val);
            };

            document.getElementById('btn-ok').onclick = () => cleanup(input.value);
            document.getElementById('btn-cancel').onclick = () => cleanup(null);
            input.onkeydown = (e) => {
                if (e.key === 'Enter') cleanup(input.value);
                if (e.key === 'Escape') cleanup(null);
            };
        });
    };

    const run = async () => {
        injectStyles();
        const questionTables = document.querySelectorAll('table[id^="RBL"]');
        const total = questionTables.length;

        if (total === 0) return;

        for (let i = 0; i < total; i++) {
            let rblTable = document.getElementById('RBL' + i);
            let row = rblTable.closest('tr');
            let questionText = row ? row.cells[1].innerText.trim() : "Question " + (i + 1);

            let score = await showModal(`Assessment Helper - Question ${i + 1}/${total}`, questionText);

            if (score === null) break;

            if (["0", "1", "2", "3", "4", "5"].includes(score)) {
                let radio = document.querySelector(`input[name="RBL${i}"][value="${score}"]`);
                if (radio) radio.click();
            } else {
                alert("Invalid score. Please enter 0-5.");
                i--;
            }
        }
        console.log("Assessment completed.");
    };

    setTimeout(run, 1000);
})();


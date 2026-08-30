document.addEventListener('DOMContentLoaded', () => {
  // 1. Blokir total fungsi alert/popup bawaan browser
  window.alert = function(msg) {
    showToast(msg, 'warning');
  };
  window.confirm = function() { return false; };
  window.prompt = function() { return null; };

  // 2. Sistem Toast Custom Container
  const toastContainer = document.createElement('div');
  toastContainer.id = 'toastContainer';
  document.body.appendChild(toastContainer);

  const showToast = (message, type = 'info') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  };

  // Elements Input & Interface
  const inputId = document.getElementById('inputId');
  const btnRandomId = document.getElementById('btnRandomId');
  const inputNama = document.getElementById('inputNama');
  const inputFoto = document.getElementById('inputFoto');
  const photoPreviewContainer = document.getElementById('photoPreviewContainer');
  const photoPreview = document.getElementById('photoPreview');
  const btnClosePhoto = document.getElementById('btnClosePhoto');
  const inputTempatLahir = document.getElementById('inputTempatLahir');
  const inputTglLahir = document.getElementById('inputTglLahir');
  const inputAlamat = document.getElementById('inputAlamat');
  const inputStatus = document.getElementById('inputStatus');
  const btnBerlaku = document.getElementById('btnBerlaku');
  const inputPenandatangan = document.getElementById('inputPenandatangan');
  const inputCustomColor = document.getElementById('inputCustomColor');
  const colorBtns = document.querySelectorAll('.color-btn');

  // Preview Elements
  const cardPreview = document.getElementById('cardPreview');
  const cardId = document.getElementById('cardId');
  const cardNama = document.getElementById('cardNama');
  const cardImg = document.getElementById('cardImg');
  const cardTtl = document.getElementById('cardTtl');
  const cardAlamat = document.getElementById('cardAlamat');
  const cardStatus = document.getElementById('cardStatus');
  const cardBerlaku = document.getElementById('cardBerlaku');
  const cardSigImg = document.getElementById('cardSigImg');
  const cardPenandatangan = document.getElementById('cardPenandatangan');

  // Modals
  const modalBerlaku = document.getElementById('modalBerlaku');
  const btnSeumurHidup = document.getElementById('btnSeumurHidup');
  const inputCustomBerlaku = document.getElementById('inputCustomBerlaku');
  const btnSetCustomBerlaku = document.getElementById('btnSetCustomBerlaku');
  const btnCloseModalBerlaku = document.getElementById('btnCloseModalBerlaku');

  const modalDownload = document.getElementById('modalDownload');
  const btnOpenDownload = document.getElementById('btnOpenDownload');
  const btnProcessDownload = document.getElementById('btnProcessDownload');
  const btnCloseModalDownload = document.getElementById('btnCloseModalDownload');
  const inputFilename = document.getElementById('inputFilename');

  // Real-time Input System
  const bindInput = (inputEl, targetEl, defaultText) => {
    inputEl.addEventListener('input', () => {
      targetEl.textContent = inputEl.value.trim() || defaultText;
    });
  };

  bindInput(inputId, cardId, 'ID: -');
  bindInput(inputNama, cardNama, '-');
  bindInput(inputAlamat, cardAlamat, '-');
  bindInput(inputStatus, cardStatus, '-');
  bindInput(inputPenandatangan, cardPenandatangan, '-');

  // Acak ID
  btnRandomId.addEventListener('click', () => {
    const randomNum = 'ID-' + Math.floor(100000 + Math.random() * 900000);
    inputId.value = randomNum;
    cardId.textContent = randomNum;
    showToast('ID Berhasil diacak!', 'success');
  });

  // Gabungan Tempat & Tanggal Lahir (TTL)
  const updateTTL = () => {
    const tempat = inputTempatLahir.value.trim() || '-';
    const tgl = inputTglLahir.value ? new Date(inputTglLahir.value).toLocaleDateString('id-ID') : '-';
    cardTtl.textContent = `${tempat}, ${tgl}`;
  };
  inputTempatLahir.addEventListener('input', updateTTL);
  inputTglLahir.addEventListener('change', updateTTL);

  // Upload Foto Profil
  inputFoto.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        photoPreview.src = evt.target.result;
        cardImg.src = evt.target.result;
        photoPreviewContainer.classList.remove('hidden');
        showToast('Foto berhasil dimuat!', 'success');
      };
      reader.readAsDataURL(file);
    }
  });

  btnClosePhoto.addEventListener('click', () => {
    inputFoto.value = '';
    photoPreview.src = '';
    cardImg.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'><path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'/><circle cx='12' cy='7' r='4'/></svg>";
    photoPreviewContainer.classList.add('hidden');
    showToast('Foto dihapus!', 'warning');
  });

  // Modal Masa Berlaku
  btnBerlaku.addEventListener('click', () => modalBerlaku.classList.remove('hidden'));
  btnCloseModalBerlaku.addEventListener('click', () => modalBerlaku.classList.add('hidden'));

  btnSeumurHidup.addEventListener('click', () => {
    cardBerlaku.textContent = 'Seumur Hidup';
    document.getElementById('labelBerlakuDisplay').textContent = 'Seumur Hidup';
    modalBerlaku.classList.add('hidden');
    showToast('Masa berlaku diatur: Seumur Hidup', 'success');
  });

  btnSetCustomBerlaku.addEventListener('click', () => {
    if (inputCustomBerlaku.value) {
      const formattedDate = new Date(inputCustomBerlaku.value).toLocaleDateString('id-ID');
      cardBerlaku.textContent = formattedDate;
      document.getElementById('labelBerlakuDisplay').textContent = formattedDate;
      modalBerlaku.classList.add('hidden');
      showToast(`Masa berlaku diatur: ${formattedDate}`, 'success');
    } else {
      showToast('Pilih tanggal berlaku terlebih dahulu!', 'warning');
    }
  });

  // Ubah Warna Background Card
  colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.getAttribute('data-color');
      cardPreview.style.backgroundColor = color;
      inputCustomColor.value = color;
      showToast('Warna latar diperbarui!', 'success');
    });
  });

  inputCustomColor.addEventListener('input', (e) => {
    cardPreview.style.backgroundColor = e.target.value;
  });

  // Canvas Tanda Tangan (Touch & Mouse Support)
  const canvas = document.getElementById('sigCanvas');
  const ctx = canvas.getContext('2d');
  let isDrawing = false;
  let history = [];
  let step = -1;

  const pushHistory = () => {
    step++;
    if (step < history.length) { history.length = step; }
    history.push(canvas.toDataURL());
    updateSigPreview();
  };

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    isDrawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    e.preventDefault();
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const pos = getPos(e);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000000';
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    e.preventDefault();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      isDrawing = false;
      pushHistory();
    }
  };

  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  window.addEventListener('mouseup', stopDrawing);

  canvas.addEventListener('touchstart', startDrawing);
  canvas.addEventListener('touchmove', draw);
  canvas.addEventListener('touchend', stopDrawing);

  document.getElementById('btnClearSig').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pushHistory();
    showToast('Tanda tangan dibersihkan!', 'warning');
  });

  document.getElementById('btnUndo').addEventListener('click', () => {
    if (step > 0) {
      step--;
      let canvasPic = new Image();
      canvasPic.src = history[step];
      canvasPic.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(canvasPic, 0, 0);
        updateSigPreview();
      };
      showToast('Undo tanda tangan', 'info');
    } else if (step === 0) {
      step = -1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      updateSigPreview();
      showToast('Undo tanda tangan', 'info');
    }
  });

  document.getElementById('btnRedo').addEventListener('click', () => {
    if (step < history.length - 1) {
      step++;
      let canvasPic = new Image();
      canvasPic.src = history[step];
      canvasPic.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(canvasPic, 0, 0);
        updateSigPreview();
      };
      showToast('Redo tanda tangan', 'info');
    }
  });

  const updateSigPreview = () => {
    cardSigImg.src = canvas.toDataURL();
  };

  // Blokir konteks dan drag bawaan browser pada preview foto
  cardImg.addEventListener('contextmenu', e => e.preventDefault());
  cardImg.addEventListener('dragstart', e => e.preventDefault());

  // System Download dengan Format Nama: "Daus Card - [nama file].png"
  btnOpenDownload.addEventListener('click', () => {
    inputFilename.value = '';
    modalDownload.classList.remove('hidden');
    inputFilename.focus();
  });

  btnCloseModalDownload.addEventListener('click', () => modalDownload.classList.add('hidden'));

  btnProcessDownload.addEventListener('click', () => {
    const rawFilename = inputFilename.value.trim();

    if (!rawFilename) {
      showToast('Nama file gambar wajib diisi!', 'warning');
      inputFilename.focus();
      return;
    }

    const websiteName = document.title || 'Daus Card';
    const finalFilename = `${websiteName} - ${rawFilename}.png`;

    btnProcessDownload.innerText = 'Memproses...';
    btnProcessDownload.disabled = true;

    html2canvas(cardPreview, {
      scale: 3,
      useCORS: true,
      backgroundColor: null
    }).then(renderedCanvas => {
      const link = document.createElement('a');
      link.download = finalFilename;
      link.href = renderedCanvas.toDataURL('image/png');
      link.click();
      
      btnProcessDownload.innerText = 'Download';
      btnProcessDownload.disabled = false;
      modalDownload.classList.add('hidden');
      showToast('ID Card berhasil didownload!', 'success');
    }).catch(err => {
      console.error(err);
      showToast('Gagal memproses gambar.', 'warning');
      btnProcessDownload.innerText = 'Download';
      btnProcessDownload.disabled = false;
    });
  });
});

// ============================================
// Nossa História — música, volume e animações
// ============================================

// ============================================
// 🎵 PLAYLIST — para adicionar uma música:
//   1. coloque o arquivo .mp3 na pasta assets
//   2. copie uma linha abaixo e troque o título, o artista e o arquivo
// A playlist toca na ordem abaixo e recomeça do início quando acaba.
// Para mudar a ordem, é só trocar as linhas de lugar.
// Com uma música só, ela fica se repetindo.
// ============================================
const playlist = [
  { title: "Heaven", artist: "Bryan Adams", src: "assets/musica-2.mp3" },
  { title: "Eu, Você, o Mar e Ela", artist: "Luan Santana", src: "assets/musica-4.mp3" },
  { title: "Linha do Tempo", artist: "Victor & Leo", src: "assets/musica.mp3" },
  { title: "Seu Astral", artist: "Jorge & Mateus", src: "assets/musica-3.mp3" },
  // { title: "Nome da música", artist: "Artista", src: "assets/musica-5.mp3" },
];

// Música que já fica escolhida quando a página abre (1 = primeira da lista)
const startTrack = 1;


// 1. Player
const music = document.getElementById("pageMusic");
const soundPlayer = document.getElementById("soundPlayer");
const soundBtn = document.getElementById("soundBtn");
const soundLabel = soundBtn.querySelector(".sound-label");
const soundTrack = document.getElementById("soundTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playlistToggle = document.getElementById("playlistToggle");
const playlistPanel = document.getElementById("playlistPanel");
const playlistTracks = document.getElementById("playlistTracks");
const volumeSlider = document.getElementById("volumeSlider");
const volumeIcon = document.querySelector(".volume-icon");

let current = 0;

// Monta a lista de músicas no painel
playlist.forEach((track, index) => {
  const item = document.createElement("li");
  item.innerHTML = `
    <button type="button" class="playlist-track">
      <span class="track-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="track-eq" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="track-info">
        <span class="track-title"></span>
        <span class="track-artist"></span>
      </span>
    </button>`;
  item.querySelector(".track-title").textContent = track.title;
  item.querySelector(".track-artist").textContent = track.artist;
  if (!track.artist) item.querySelector(".track-artist").remove();
  item.querySelector("button").addEventListener("click", () => {
    if (index === current && !music.paused) return;
    playTrack(index);
  });
  playlistTracks.appendChild(item);
});

// Com uma música só, deixa ela em loop e esconde anterior/próxima
music.loop = playlist.length === 1;
prevBtn.hidden = nextBtn.hidden = playlist.length < 2;

function loadTrack(index) {
  current = (index + playlist.length) % playlist.length;
  music.src = playlist[current].src;
  const { title, artist } = playlist[current];
  soundTrack.textContent = artist ? `${title} · ${artist}` : title;
  playlistTracks.querySelectorAll("li").forEach((li, i) => {
    li.classList.toggle("active", i === current);
  });
}

async function playTrack(index) {
  if (index !== undefined && index !== current) loadTrack(index);
  try {
    await music.play();
  } catch (error) {
    soundLabel.textContent = "Música indisponível";
    setTimeout(() => setPlaying(false), 2000);
  }
}

function setPlaying(playing) {
  soundPlayer.classList.toggle("playing", playing);
  soundBtn.setAttribute("aria-pressed", String(playing));
  soundLabel.textContent = playing ? "Pausar som" : "Ativar som";
}

soundBtn.addEventListener("click", () => {
  if (music.paused) playTrack();
  else music.pause();
});

prevBtn.addEventListener("click", () => {
  // Se já tocou mais de 3s, volta ao começo da mesma música
  if (music.currentTime > 3) { music.currentTime = 0; return; }
  playTrack(current - 1);
});
nextBtn.addEventListener("click", () => playTrack(current + 1));

// Quando a música acaba, vai para a próxima (e recomeça a lista no fim)
music.addEventListener("ended", () => playTrack(current + 1));

music.addEventListener("pause", () => setPlaying(false));
music.addEventListener("play", () => setPlaying(true));

// Abrir/fechar a playlist
function togglePlaylist(open) {
  playlistPanel.hidden = !open;
  playlistToggle.setAttribute("aria-expanded", String(open));
  playlistToggle.setAttribute("aria-label", open ? "Fechar playlist" : "Abrir playlist");
  soundPlayer.classList.toggle("open", open);
}
playlistToggle.addEventListener("click", () => togglePlaylist(playlistPanel.hidden));
document.addEventListener("click", (event) => {
  if (!playlistPanel.hidden && !soundPlayer.contains(event.target)) togglePlaylist(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !playlistPanel.hidden) togglePlaylist(false);
});

loadTrack(startTrack - 1);


// 2. Barrinha de volume
function updateVolume() {
  const value = Number(volumeSlider.value);
  music.volume = value / 100;
  music.muted = value === 0;
  volumeIcon.textContent = value === 0 ? "🔇" : value < 50 ? "🔉" : "🔊";
  // Pinta a parte preenchida da barrinha
  volumeSlider.style.setProperty("--fill", value + "%");
}

volumeSlider.addEventListener("input", updateVolume);
updateVolume();


// 3. Momentos aparecem enquanto a página rola
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));


// 4. Corações flutuando (iguais aos da página inicial)
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-30px";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (7 + Math.random() * 7) + "s";
  document.querySelector(".hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 15000);
}

setInterval(createHeart, 1600);


// ============================================
// 5. MODO EDIÇÃO — abra historia.html?editar para digitar os textinhos
//    direto na página. Tudo fica salvo neste navegador enquanto você escreve.
//    No fim, clique em "Baixar página com os textos" e substitua o
//    historia.html do site pelo arquivo baixado.
// ============================================
const EDITABLE = [
  ".timeline-intro",
  ".timeline-message p",
  ".timeline-note-title",
  ".timeline-polaroid figcaption",
  ".timeline-soon-text",
].join(", ");
const EDIT_STORAGE = "nossaHistoria.textos";

if (new URLSearchParams(location.search).has("editar")) {
  startEditMode();
}

function startEditMode() {
  const editBar = document.getElementById("editBar");
  const editStatus = document.getElementById("editStatus");
  const fields = [...document.querySelectorAll(EDITABLE)];
  const saved = JSON.parse(localStorage.getItem(EDIT_STORAGE) || "{}");
  const originals = fields.map(el => el.textContent);

  document.body.classList.add("editing");
  editBar.hidden = false;
  // Mostra tudo de uma vez (sem esperar a animação de rolagem)
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("show"));

  fields.forEach((el, i) => {
    if (saved[i] !== undefined) el.textContent = saved[i];
    try { el.contentEditable = "plaintext-only"; } catch { el.contentEditable = "true"; }
    if (el.contentEditable !== "plaintext-only") el.contentEditable = "true";
    el.spellcheck = true;
    el.dataset.editIndex = i;

    // Cola sempre como texto simples (sem formatação de outros sites)
    el.addEventListener("paste", (event) => {
      event.preventDefault();
      const text = (event.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, text);
    });

    el.addEventListener("input", () => {
      saved[i] = el.innerText.replace(/\n$/, "");
      localStorage.setItem(EDIT_STORAGE, JSON.stringify(saved));
      editStatus.textContent = "salvo ✓";
      clearTimeout(el._statusTimer);
      el._statusTimer = setTimeout(() => (editStatus.textContent = "clique num texto para escrever"), 1500);
    });
  });

  document.getElementById("editReset").addEventListener("click", () => {
    if (!confirm("Apagar tudo o que você escreveu e voltar aos textos originais?")) return;
    localStorage.removeItem(EDIT_STORAGE);
    fields.forEach((el, i) => (el.textContent = originals[i]));
    Object.keys(saved).forEach(key => delete saved[key]);
  });

  document.getElementById("editDownload").addEventListener("click", async () => {
    // Pega o arquivo original e troca só os textos, mantendo todo o resto igual
    const source = await fetch(location.pathname, { cache: "no-store" }).then(r => r.text());
    const doc = new DOMParser().parseFromString(source, "text/html");
    const target = [...doc.querySelectorAll(EDITABLE)];
    fields.forEach((el, i) => {
      if (target[i]) target[i].textContent = el.innerText.replace(/\n$/, "");
    });
    const html = "<!DOCTYPE html>\n" + doc.documentElement.outerHTML + "\n";
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    link.download = "historia.html";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  });
}

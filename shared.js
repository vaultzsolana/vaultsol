// Shared nav + phantom connect logic for all pages
// Include this in every page

const PAGES = {
  home:    'index.html',
  pools:   'pools.html',
  staking: 'staking.html',
  verify:  'verify.html',
  token:   'token.html',
  docs:    'docs.html',
};

function goTo(page) {
  window.location.href = PAGES[page] || 'index.html';
}

// Phantom wallet connect
let walletAddress = sessionStorage.getItem('walletAddress') || null;

function getConnectBtn() { return document.getElementById('connectBtn'); }

function updateNavWallet() {
  const btn = getConnectBtn();
  if (!btn) return;
  if (walletAddress) {
    const short = walletAddress.slice(0,4) + '...' + walletAddress.slice(-4);
    btn.innerHTML = `${PHANTOM_LOGO}<span class="wallet-dot"></span>${short}`;
    btn.classList.add('connected');
    btn.onclick = disconnectWallet;
  } else {
    btn.innerHTML = `${PHANTOM_LOGO}Connect Wallet`;
    btn.classList.remove('connected');
    btn.onclick = connectPhantom;
  }
}

// Phantom ghost logo SVG (inline, matches Phantom brand)
const PHANTOM_LOGO = `<svg width="18" height="18" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0">
  <rect width="128" height="128" rx="32" fill="#AB9FF2"/>
  <path d="M110.584 64.964c0 22.832-18.452 41.326-41.22 41.326-10.784 0-20.6-4.142-27.923-10.914L22 113.673V77.846c-3.91-5.57-6.21-12.372-6.21-19.738C15.79 35.276 34.244 16.78 57.01 16.78c5.628 0 10.993 1.076 15.906 3.026 1.98-4.298 6.286-7.276 11.283-7.276 5.001 0 9.308 2.982 11.286 7.284 8.98 5.94 15.1 15.896 15.1 28.15z" fill="white"/>
  <ellipse cx="76.5" cy="59.5" rx="7.5" ry="9.5" fill="#AB9FF2"/>
  <ellipse cx="51.5" cy="59.5" rx="7.5" ry="9.5" fill="#AB9FF2"/>
</svg>`;

async function connectPhantom() {
  const provider = window?.solana;
  if (!provider?.isPhantom) {
    window.open('https://phantom.app/', '_blank');
    return;
  }
  try {
    const resp = await provider.connect();
    walletAddress = resp.publicKey.toString();
    sessionStorage.setItem('walletAddress', walletAddress);
    updateNavWallet();
    if (typeof onWalletConnect === 'function') onWalletConnect(walletAddress);
  } catch (e) {
    console.error('Phantom connect error:', e);
  }
}

function disconnectWallet() {
  walletAddress = null;
  sessionStorage.removeItem('walletAddress');
  updateNavWallet();
  if (typeof onWalletDisconnect === 'function') onWalletDisconnect();
}

window.addEventListener('DOMContentLoaded', () => {
  updateNavWallet();
});

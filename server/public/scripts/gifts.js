// Render all gifts on the list page (home)
const renderGifts = async () => {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return; // only on index.html
  
    const response = await fetch('/gifts');
    const data = await response.json();
  
    if (Array.isArray(data) && data.length > 0) {
      data.forEach(gift => {
        const card = document.createElement('div');
        card.classList.add('card');
  
        const topContainer = document.createElement('div');
        topContainer.classList.add('top-container');
        topContainer.style.backgroundImage = `url(${gift.image})`;
  
        const bottomContainer = document.createElement('div');
        bottomContainer.classList.add('bottom-container');
  
        const name = document.createElement('h3');
        name.textContent = gift.name;
        bottomContainer.appendChild(name);
  
        const pricePoint = document.createElement('p');
        pricePoint.textContent = 'Price: ' + gift.pricePoint;
        bottomContainer.appendChild(pricePoint);
  
        const audience = document.createElement('p');
        audience.textContent = 'Great For: ' + gift.audience;
        bottomContainer.appendChild(audience);
  
        const link = document.createElement('a');
        link.textContent = 'Read More >';
        link.setAttribute('role', 'button');
        link.href = `/gift.html?id=${gift.id}`; // go to detail page
        bottomContainer.appendChild(link);
  
        card.appendChild(topContainer);
        card.appendChild(bottomContainer);
        mainContent.appendChild(card);
      });
    } else {
      const message = document.createElement('h2');
      message.textContent = 'No Gifts Available 😞';
      mainContent.appendChild(message);
    }
  };
  
  // Render a single gift on the detail page
  const renderGift = async () => {
    const giftContent = document.getElementById('gift-content');
    if (!giftContent) return; // only on gift.html
  
    const params = new URLSearchParams(window.location.search);
    const requestedID = parseInt(params.get('id'));
  
    const response = await fetch('/gifts');
    const data = await response.json();
  
    const gift = Array.isArray(data) ? data.find(g => g.id === requestedID) : null;
  
    if (gift) {
      document.getElementById('image').src = gift.image;
      document.getElementById('name').textContent = gift.name;
      document.getElementById('submittedBy').textContent = 'Submitted by: ' + gift.submittedBy;
      document.getElementById('submittedOn').textContent = 'Submitted on: ' + gift.submittedOn;
      document.getElementById('pricePoint').textContent = 'Price: ' + gift.pricePoint;
      document.getElementById('audience').textContent = 'Great For: ' + gift.audience;
      document.getElementById('description').textContent = gift.description;
      document.title = `UnEarthed - ${gift.name}`;
    } else {
      // invalid or missing id → custom 404
      window.location.href = '/404.html';
    }
  };
  
  // ---------- page bootstrap ----------
  // Detect which page we're on by DOM, not by URL string.
  (function () {
    if (document.getElementById('main-content')) {
      // Home page
      renderGifts();
    } else if (document.getElementById('gift-content')) {
      // Detail page
      renderGift();
    } else {
      // Any other page → 404
      window.location.href = '/404.html';
    }
  })();
  
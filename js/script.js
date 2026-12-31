/* =========================================
   ROYAL DOUBLE-DOOR GATE CONTROLLER
   Guest-name personalization removed.
========================================= */
const $ = id => document.getElementById(id);
let photos = [], photoIndex = 0, musicUrl = '';

function petals(n = 28) {
    for (let i = 0; i < n; i++) {
        const p = document.createElement('span');
        p.className = 'petal';
        p.textContent = ['✿', '❀', '✽'][Math.floor(Math.random() * 3)];
        p.style.left = Math.random() * 100 + 'vw';
        p.style.fontSize = (10 + Math.random() * 13) + 'px';
        p.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
        p.style.animationDuration = (5 + Math.random() * 5) + 's';
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 11000);
    }
}

(function initRoyalGate() {
    const gate = $('gate');
    const gateArch = $('gateArch');
    const openButton = $('openInvite');
    const centerButton = $('openInviteCenter');
    if (!gate || !gateArch || !openButton) return;

    let isOpening = false;
    const openButtons = [openButton, centerButton].filter(Boolean);

    const openGate = () => {
        if (isOpening) return;
        isOpening = true;

        openButtons.forEach(button => {
            button.disabled = true;
            button.setAttribute('aria-busy', 'true');
        });

        // Start music directly from this user gesture (browser autoplay rules).
        const bgMusic = $('bgMusic');
        const musicBtn = $('musicBtn');
        if (bgMusic) {
            const playAttempt = bgMusic.play();
            if (playAttempt && typeof playAttempt.then === 'function') {
                playAttempt.then(() => {
                    if (musicBtn) musicBtn.textContent = '♫ Pause Music';
                }).catch(error => {
                    // The invitation still opens if the browser blocks audio.
                    console.warn('Wedding music could not start:', error);
                });
            }
        }

        // Both the centre P&I medallion and bottom CTA open the same double doors.
        gateArch.classList.add('open');
        petals(35);

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const doorDuration = reducedMotion ? 180 : 1900;

        window.setTimeout(() => {
            gate.classList.add('dismiss');

            window.setTimeout(() => {
                const invitation = $('invitation');
                if (invitation) {
                    invitation.scrollIntoView({
                        behavior: reducedMotion ? 'auto' : 'smooth',
                        block: 'start'
                    });
                }
                window.setTimeout(() => {
                    gate.style.display = 'none';
                    openButtons.forEach(button => button.removeAttribute('aria-busy'));
                }, reducedMotion ? 180 : 850);
            }, reducedMotion ? 0 : 250);
        }, doorDuration);
    };

    openButtons.forEach(button => button.addEventListener('click', openGate));
})();

function countdown(){const target=new Date('2027-01-26T16:00:00+05:30').getTime(),diff=target-Date.now();if(diff<=0){$('countdown').innerHTML='<p class="eyebrow" style="grid-column:1/-1">The celebration day is here!</p>';return}const v=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(v[i]).padStart(2,'0'))}countdown();setInterval(countdown,1000);
$('calendarBtn')?.addEventListener('click',()=>{const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pankaj and Isha//Wedding//EN','BEGIN:VEVENT','UID:pankaj-isha-wedding-20270126@example.invalid','DTSTAMP:20261123T000000Z','DTSTART:20270126T103000Z','DTEND:20270126T173000Z','SUMMARY:Wedding of Pankaj Dewangan and Isha Dewangan','LOCATION:Anand Nagar, Bhainsbod, Balod, Chhattisgarh, India','DESCRIPTION:Wedding celebrations from 4 PM; Pheras Muhurat at 8 PM.','END:VEVENT','END:VCALENDAR'].join('\r\n');const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Pankaj-Isha-Wedding.ics';a.click();URL.revokeObjectURL(url)});
$('copyAddress')?.addEventListener('click',async()=>{const address='Anand Nagar, Bhainsbod, Balod, Chhattisgarh, India';try{await navigator.clipboard.writeText(address);$('copyStatus').textContent='Address copied successfully.'}catch(e){$('copyStatus').textContent=address}});

/* ==================================
   OUR MOMENTS - STATIC PHOTO GALLERY
================================== */

const galleryPhotos = [
    { url: 'assets/Image2.png', caption: 'A beautiful beginning' },
    { url: 'assets/Image3.png', caption: 'Our happiest memories' },
    { url: 'assets/Image4.png', caption: 'Every love story has a meeting point… ours was the beginning of forever.' },
    { url: 'assets/Image1.png', caption: 'The Day Our Forever Began' },
];

function renderPhoto() {
    const img = $('galleryImage');
    const caption = $('galleryCaption');
    const dots = $('photoDots');

    if (!img || !caption || !dots) return;

    img.src = galleryPhotos[photoIndex].url;
    img.alt = galleryPhotos[photoIndex].caption;

    caption.textContent = galleryPhotos[photoIndex].caption;

    dots.innerHTML = '';

    galleryPhotos.forEach((photo, index) => {
        const dot = document.createElement('button');

        dot.className = 'dot' +
            (index === photoIndex ? ' active' : '');

        dot.type = 'button';
        dot.setAttribute('aria-label', 'Show photograph ' + (index + 1));

        dot.addEventListener('click', () => {
            photoIndex = index;
            renderPhoto();
        });

        dots.appendChild(dot);
    });
}

function movePhoto(direction) {
    photoIndex =
        (photoIndex + direction + galleryPhotos.length)
        % galleryPhotos.length;

    renderPhoto();
}

$('prevPhoto')?.addEventListener('click', () => {
    movePhoto(-1);
});

$('nextPhoto')?.addEventListener('click', () => {
    movePhoto(1);
});

// Mobile swipe support
let touchX = 0;

$('galleryView')?.addEventListener('touchstart', event => {
    touchX = event.changedTouches[0].screenX;
}, { passive: true });

$('galleryView')?.addEventListener('touchend', event => {
    const difference =
        event.changedTouches[0].screenX - touchX;

    if (Math.abs(difference) > 40) {
        movePhoto(difference < 0 ? 1 : -1);
    }
}, { passive: true });

// Load first photograph
renderPhoto();

// Background Wedding Music
const bgMusic = $('bgMusic');
const musicBtn = $('musicBtn');

// Show the music control only when the audio file can actually be loaded.
if (musicBtn) musicBtn.hidden = true;
if (bgMusic && bgMusic.getAttribute('src')) {
    bgMusic.addEventListener('canplay', () => {
        if (musicBtn) musicBtn.hidden = false;
    }, { once: true });
    bgMusic.addEventListener('error', () => {
        if (musicBtn) musicBtn.hidden = true;
    }, { once: true });
    bgMusic.load();
}

// Play / Pause functionality
musicBtn?.addEventListener('click', async () => {
    if (!bgMusic) return;

    if (bgMusic.paused) {
        try {
            await bgMusic.play();
            musicBtn.textContent = '♫ Pause Music';
        } catch (error) {
            console.error('Music playback failed:', error);
            musicBtn.textContent = '♫ Play Our Music';
        }
    } else {
        bgMusic.pause();
        musicBtn.textContent = '♫ Play Our Music';
    }
});

// Pause music when visitor leaves the page.
document.addEventListener('visibilitychange', () => {
    if (document.hidden && bgMusic && !bgMusic.paused) {
        bgMusic.pause();
        if (musicBtn) musicBtn.textContent = '♫ Play Our Music';
    }
});

// Version 3 scratch-to-reveal interaction. Works with mouse, stylus and touch.
(function initScratchReveal(){
 const card = $('date')?.querySelector('.scratch-date-card');
 const canvas = $('scratchCanvas');
 const countdown = $('countdown');

 if (!card || !canvas) return;

 // Hide countdown until the wedding date is revealed
 if (countdown) {
   countdown.style.display = 'none';
 }

 const ctx = canvas.getContext('2d', {
   willReadFrequently: true
 });
 
 let drawing=false, revealed=false, lastCheck=0, clearedDistance=0, lastPoint=null;
 
 function sizeCanvas(){
   const rect=card.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
   canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const g=ctx.createLinearGradient(0,0,rect.width,rect.height);
   g.addColorStop(0,'#d9b86d');g.addColorStop(.35,'#f3dfaa');g.addColorStop(.7,'#b98a43');g.addColorStop(1,'#e8cc8b');
   ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);
   // Fine gold foil texture.
   for(let i=0;i<420;i++){ctx.fillStyle=i%2?'rgba(255,255,255,.18)':'rgba(105,67,25,.12)';const x=Math.random()*rect.width,y=Math.random()*rect.height;ctx.fillRect(x,y,Math.random()*2+0.5,Math.random()*2+0.5)}
   ctx.strokeStyle='rgba(255,248,220,.55)';ctx.lineWidth=1;ctx.strokeRect(9,9,rect.width-18,rect.height-18);
   ctx.globalCompositeOperation='destination-out';
 }
 
 function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
 
 function scratch(e){
   if(!drawing||revealed)return;
   const p=point(e);ctx.globalCompositeOperation='destination-out';
   ctx.beginPath();ctx.arc(p.x,p.y,25,0,Math.PI*2);ctx.fill();
   if(lastPoint){const dx=p.x-lastPoint.x,dy=p.y-lastPoint.y;clearedDistance+=Math.hypot(dx,dy)}
   lastPoint=p;
   const now=Date.now();if(now-lastCheck>450){lastCheck=now;checkProgress()}
 }
 function checkProgress(){
   if(revealed)return;
   const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
   let clear=0,total=0;
   // Sample every 32nd pixel for quick mobile performance.
   for(let i=3;i<pixels.length;i+=128){total++;if(pixels[i]<30)clear++}
   if(clear/Math.max(total,1)>.30||clearedDistance>canvas.width*1.25)reveal();
 }


 function reveal() {

   // Prevent multiple reveal triggers
   if (revealed) return;

   revealed = true;

   // Reveal the wedding date card
   card.classList.add('is-revealed');

   // Show countdown only after scratch completion
   if (countdown) {
      countdown.style.display = '';
   }

   // Update scratch instruction
   $('scratchStatus').textContent =
      'Our special day is revealed! Let the celebrations begin!';

   $('scratchInstruction').setAttribute(
      'aria-hidden',
      'true'
   );

   // Disable further scratching
   canvas.style.pointerEvents = 'none';

   // Trigger fireworks and confetti
   celebrate();
  }

 
  function celebrate() {

    // Celebration colours
    const colors = [
        '#d4a84e',
        '#f7df9c',
        '#b94d65',
        '#fff0c8',
        '#ff6b6b',
        '#4ecdc4',
        '#a78bfa',
        '#ffffff'
    ];

    // Create party popper from left and right sides
    
    function launchConfetti(side) {

        const startX = side === 'left' ? 2 : 98;

        const colors = [
            '#ff1744',
            '#ff9100',
            '#ffea00',
            '#00e676',
            '#00b0ff',
            '#d500f9',
            '#ff4081',
            '#ffffff'
        ];

        for (let i = 0; i < 100; i++) {

            const particle = document.createElement('span');

            particle.className = 'side-confetti';

            // Random paper dimensions
            const width = 7 + Math.random() * 9;
            const height = 12 + Math.random() * 15;

            particle.style.width = width + 'px';
            particle.style.height = height + 'px';

            particle.style.left = startX + 'vw';
            particle.style.top = (60 + Math.random() * 25) + 'vh';

            particle.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            // Spread particles towards centre and across screen
            const direction = side === 'left' ? 1 : -1;

            const x = direction * (200 + Math.random() * 500);
            const y = -(200 + Math.random() * 450);

            particle.style.setProperty('--x', x + 'px');
            particle.style.setProperty('--y', y + 'px');

            particle.style.setProperty(
                '--rotation',
                (Math.random() * 1440 - 720) + 'deg'
            );

            particle.style.setProperty(
                '--duration',
                (1.8 + Math.random() * 1.5) + 's'
            );

            document.body.appendChild(particle);

            setTimeout(() => particle.remove(), 3500);
        }
    }


    // Fire both party poppers simultaneously
    launchConfetti('left');
    launchConfetti('right');


    // Extra falling confetti from the top
    for (let i = 0; i < 70; i++) {

        const particle = document.createElement('span');

        particle.className = 'celebration-particle';

        particle.textContent = ['✦', '✧', '❀', '✿', '🌸', '✨'][
            Math.floor(Math.random() * 6)
        ];

        particle.style.setProperty('--x', Math.random() * 100 + 'vw');

        particle.style.setProperty(
            '--size',
            (10 + Math.random() * 18) + 'px'
        );

        particle.style.setProperty(
            '--duration',
            (2 + Math.random() * 3) + 's'
        );

        particle.style.setProperty(
            '--drift',
            (Math.random() * 220 - 110) + 'px'
        );

        particle.style.setProperty(
            '--spin',
            (Math.random() * 900 - 450) + 'deg'
        );

        particle.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 5500);
    }

    // Fireworks from different screen positions
    for (let i = 0; i < 7; i++) {

        const firework = document.createElement('span');

        firework.className = 'firework-burst';

        firework.style.setProperty(
            '--x',
            (10 + Math.random() * 80) + 'vw'
        );

        firework.style.setProperty(
            '--y',
            (12 + Math.random() * 45) + 'vh'
        );

        document.body.appendChild(firework);

        setTimeout(() => firework.remove(), 1500);
    }

    // Flower petals
    if (typeof petals === 'function') {
        petals(24);
    }
  }

 canvas.addEventListener('pointerdown',e=>{if(revealed)return;drawing=true;lastPoint=null;canvas.setPointerCapture?.(e.pointerId);scratch(e);e.preventDefault()});
 canvas.addEventListener('pointermove',e=>{if(drawing){scratch(e);e.preventDefault()}});
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>canvas.addEventListener(ev,()=>{drawing=false;lastPoint=null}));
 $('revealDateBtn')?.addEventListener('click',reveal);
 if('ResizeObserver'in window){new ResizeObserver(()=>{if(!revealed)sizeCanvas()}).observe(card)}else{window.addEventListener('resize',()=>{if(!revealed)sizeCanvas()})}
 sizeCanvas();
})();


document.querySelectorAll('.event-card-v3').forEach(card => {
    const button = card.querySelector('.event-expand');

    if (!button) return;

    button.addEventListener('click', () => {
        const isOpen = card.classList.contains('is-expanded');

        // Close all other event cards
        document.querySelectorAll('.event-card-v3').forEach(item => {
            item.classList.remove('is-expanded');

            const otherButton = item.querySelector('.event-expand');
            if (otherButton) {
                otherButton.setAttribute('aria-expanded', 'false');
            }
        });

        // Toggle selected card
        if (!isOpen) {
            card.classList.add('is-expanded');
            button.setAttribute('aria-expanded', 'true');
        }
    });
});


/* =====================================================
   NEW GUEST FEATURES — WhatsApp RSVP, wishes, sharing & maps
   The page is static: submissions are handed to WhatsApp,
   not stored in a server database.
===================================================== */
(function initGuestFeatures() {
    // WhatsApp destination: existing family contact from the original invitation.
    // Use digits only, including India's country code (91).
    const FAMILY_WHATSAPP = '918319542515';

    const openWhatsApp = (message, recipient = FAMILY_WHATSAPP) => {
        const base = recipient
            ? `https://wa.me/${recipient}`
            : 'https://wa.me/';
        const url = `${base}?text=${encodeURIComponent(message)}`;

        // Navigate directly: this avoids popup blockers and opens the WhatsApp
        // app on phones (or WhatsApp Web on desktop). No response is stored.
        window.location.href = url;
    };

    const rsvpForm = $('rsvpForm');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (event) => {
            event.preventDefault();
            if (!rsvpForm.reportValidity()) return;

            const name = $('rsvpName').value.trim();
            const attendance = $('rsvpAttendance').value;
            const note = $('rsvpNote')?.value.trim() || '';
            if (!name || !attendance) return;

            const message = [
                'Wedding RSVP — Pankaj & Isha (Chandni)',
                `Name: ${name}`,
                `Response: ${attendance}`,
                note ? `Message: ${note}` : ''
            ].filter(Boolean).join('\n');

            // Navigate directly from the form submission so mobile browsers
            // open the WhatsApp app reliably without a popup being blocked.
            const whatsappUrl = `https://wa.me/${FAMILY_WHATSAPP}?text=${encodeURIComponent(message)}`;
            window.location.href = whatsappUrl;
        });
    }

    const guestbookForm = $('guestbookForm');
    if (guestbookForm) {
        guestbookForm.addEventListener('submit', (event) => {
            event.preventDefault();
            if (!guestbookForm.reportValidity()) return;

            const name = $('wishName').value.trim();
            const messageText = $('wishMessage').value.trim();
            if (!name || !messageText) return;

            openWhatsApp(
                `Wedding wishes for Pankaj & Isha (Chandni)\nFrom: ${name}\n\n${messageText}`
            );
        });
    }

    const shareButton = $('shareInviteBtn');
    if (shareButton) {
        shareButton.addEventListener('click', () => {
            const pageUrl = window.location.href.split('#')[0];
            const message = [
                'You are warmly invited to the wedding celebrations of Pankaj & Isha (Chandni), with the blessings of the Dewangan families.',
                '',
                '26 January 2027 · Balod, Chhattisgarh',
                '',
                `Wedding invitation: ${pageUrl}`
            ].join('\n');

            // wa.me without a phone number lets the guest choose the recipient.
            openWhatsApp(message, '');
        });
    }

    // Add a Google Maps search link to each event card using the venue text
    // already displayed on that card. The known wedding/reception pins are kept.
    document.querySelectorAll('.event-card-v3').forEach((card) => {
        const locationDetail = Array.from(card.querySelectorAll('.event-detail')).find((detail) => {
            const icon = detail.querySelector('span');
            return icon && icon.textContent.includes('📍');
        });
        if (!locationDetail || card.querySelector('.event-map-link')) return;

        const address = locationDetail.querySelector('strong')?.textContent.trim();
        if (!address) return;

        const title = card.querySelector('h3')?.textContent.trim() || 'Wedding event';
        let mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        if (title.includes('Wedding')) mapUrl = 'https://maps.app.goo.gl/3EC66euFgG1UUqxSA';
        if (title.includes('Reception')) mapUrl = 'https://maps.app.goo.gl/6R2Q9X31qfDfBDFLA';

        const link = document.createElement('a');
        link.className = 'event-map-link';
        link.href = mapUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = '📍 View event location';
        locationDetail.insertAdjacentElement('afterend', link);
    });
})();

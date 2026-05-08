document.addEventListener("DOMContentLoaded", () => {
  // 1. NAVBAR SCROLL
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 2. MOBILE MENU
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
      });
    });
  }

  // 3. TYPEWRITER EFFECT
  const phrases = [
    "→ Learn to talk to AI like an expert",
    "→ Build real AI-powered tools",
    "→ Go from zero to production-ready",
    "→ Join 2,400+ AI practitioners"
  ];
  let currentPhraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriterText = document.getElementById("typewriter-text");

  function type() {
    if(!typewriterText) return;
    const currentPhrase = phrases[currentPhraseIndex];
    if (isDeleting) {
      typewriterText.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterText.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }
  if(typewriterText) setTimeout(type, 1000);

  // 4. TERMINAL ANIMATION
  const terminalBody = document.getElementById("terminal-body");
  const lines = [
    { text: "$ forge --model claude-3.5", class: "term-green" },
    { text: "> Loading PromptForge AI...", class: "term-blue" },
    { text: "> System: You are an expert...", class: "term-purple" },
    { text: "> User: Explain transformers", class: "term-white" },
    { text: "> AI: Transformers use attention...", class: "term-green", type: true }
  ];
  let terminalIndex = 0;
  function addTerminalLine() {
    if(!terminalBody || terminalIndex >= lines.length) return;
    const lineData = lines[terminalIndex];
    const p = document.createElement("p");
    p.className = `terminal-line ${lineData.class}`;
    terminalBody.appendChild(p);

    if (lineData.type) {
      let charIdx = 0;
      function typeTerminal() {
        if (charIdx < lineData.text.length) {
          p.textContent += lineData.text.charAt(charIdx);
          charIdx++;
          setTimeout(typeTerminal, 40);
        } else {
          const cursor = document.createElement("span");
          cursor.className = "cursor";
          cursor.textContent = "_";
          p.appendChild(cursor);
        }
      }
      typeTerminal();
    } else {
      p.textContent = lineData.text;
      terminalIndex++;
      setTimeout(addTerminalLine, 800);
    }
  }
  setTimeout(addTerminalLine, 1000);

  // 5. SCROLL OBSERVER
  const scrollElements = document.querySelectorAll(".scroll-anim");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Count Up Logic for Stats
        if (entry.target.id === "stats" && !entry.target.dataset.counted) {
          entry.target.dataset.counted = "true";
          const statNums = entry.target.querySelectorAll(".stat-num");
          statNums.forEach(num => {
            const target = parseFloat(num.getAttribute("data-target"));
            let current = 0;
            const duration = 1500;
            const stepTime = Math.max(10, duration / target);
            const increment = target / (duration / 10);
            
            function easeOutQuart(x) {
              return 1 - Math.pow(1 - x, 4);
            }
            
            let startTime = null;
            function countAnimation(currentTime) {
              if(!startTime) startTime = currentTime;
              const progress = (currentTime - startTime) / duration;
              if (progress < 1) {
                const currentVal = target * easeOutQuart(progress);
                num.textContent = target % 1 !== 0 ? currentVal.toFixed(1) : Math.floor(currentVal);
                requestAnimationFrame(countAnimation);
              } else {
                num.textContent = target;
              }
            }
            requestAnimationFrame(countAnimation);
          });
        }
      }
    });
  }, { threshold: 0.1 });

  scrollElements.forEach(el => observer.observe(el));

  // 7. DAY CARD ACCORDION
  const dayHeaders = document.querySelectorAll(".day-header");
  dayHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const card = header.parentElement;
      card.classList.toggle("expanded");
    });
  });

  // 8. FAQ ACCORDION
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(q => {
    q.addEventListener("click", () => {
      const item = q.parentElement;
      const wasActive = item.classList.contains("active");
      document.querySelectorAll(".faq-item").forEach(el => el.classList.remove("active"));
      if (!wasActive) {
        item.classList.add("active");
      }
    });
  });

  // 9. VIDEO EMBED LOGIC
  const dayCards = document.querySelectorAll(".day-card");
  dayCards.forEach(card => {
    const videoUrl = card.getAttribute("data-video-url");
    const containerWrapper = card.querySelector(".video-container-wrapper");
    if (!containerWrapper) return;
    
    // Label header
    const headerRow = document.createElement("div");
    headerRow.className = "video-section-header";
    headerRow.innerHTML = `
      <div class="video-label">🎬 Session Recording</div>
      <div class="timing-badge" style="background:transparent;">90 min</div>
    `;
    
    // Video Container
    const videoContainer = document.createElement("div");
    videoContainer.className = "video-container";
    
    if (videoUrl && videoUrl.trim() !== "") {
      if (videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be")) {
        // Extract ID
        let videoId = "";
        if (videoUrl.includes("youtu.be/")) {
          videoId = videoUrl.split("youtu.be/")[1]?.split("?")[0];
        } else {
          const urlParams = new URLSearchParams(videoUrl.split("?")[1]);
          videoId = urlParams.get("v");
        }
        videoContainer.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1" allowfullscreen></iframe>`;
      } else {
        videoContainer.innerHTML = `<video controls src="${videoUrl}"></video>`;
      }
    } else {
      // Placeholder
      videoContainer.innerHTML = `
        <svg class="video-placeholder-icon" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/>
          <polygon points="10 8 16 12 10 16 10 8"/>
        </svg>
        <div class="video-placeholder-text">Video coming soon</div>
      `;
    }
    
    containerWrapper.appendChild(headerRow);
    containerWrapper.appendChild(videoContainer);
  });

  // 10. PDF DOWNLOAD LOGIC
  const pdfButtons = document.querySelectorAll(".download-pdf-btn");
  pdfButtons.forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation(); // Prevent accordion toggle
      const card = btn.closest(".day-card");
      if (!card) return;
      
      const dayNum = card.getAttribute("data-day");
      const dayColor = card.getAttribute("data-color");
      const dayTitle = card.querySelector(".day-info h3").innerText;
      const daySubtitle = card.querySelector(".day-info p").innerText;
      
      // Notify user
      const originalText = btn.innerHTML;
      btn.innerHTML = "⏳ Generating...";
      
      // Use setTimeout to allow UI update before heavy processing
      setTimeout(() => {
        generatePDF(dayNum, dayTitle, daySubtitle, dayColor, card);
        btn.innerHTML = originalText;
      }, 100);
    });
  });

  function generatePDF(dayNum, title, subtitle, color, card) {
    if (!window.jspdf) {
      alert("PDF library is still loading. Please try again in a moment.");
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
      format: 'a4',
      orientation: 'portrait',
      unit: 'mm'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;

    // Helper: Hex to RGB
    function hexToRgb(hex) {
      var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 83, g: 74, b: 183 };
    }
    const colorRgb = hexToRgb(color);

    // PAGE 1: COVER
    doc.setFillColor(13, 11, 26); // #0D0B1A
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Day Number
    doc.setTextColor(colorRgb.r, colorRgb.g, colorRgb.b);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(48);
    doc.text(`DAY ${dayNum}`, margin, 60);

    // Title
    doc.setTextColor(240, 238, 248); // whiteish
    doc.setFontSize(28);
    const splitTitle = doc.splitTextToSize(title, pageWidth - 2 * margin);
    doc.text(splitTitle, margin, 80);
    
    // Line below title
    doc.setDrawColor(colorRgb.r, colorRgb.g, colorRgb.b);
    doc.setLineWidth(1);
    doc.line(margin, 85 + (splitTitle.length - 1) * 10, margin + 100, 85 + (splitTitle.length - 1) * 10);

    // Subtitle
    doc.setTextColor(160, 154, 196);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    const splitSub = doc.splitTextToSize(subtitle, pageWidth - 2 * margin);
    doc.text(splitSub, margin, 100 + (splitTitle.length - 1) * 10);

    // Footer Cover
    doc.setTextColor(107, 100, 148);
    doc.setFontSize(11);
    doc.text("PromptForge AI — Master AI. Shape the Future.", margin, pageHeight - 30);

    // PAGE 2+: CONTENT
    let cursorY = margin + 15;
    
    function addHeader() {
      doc.addPage();
      cursorY = margin + 10;
      doc.setDrawColor(colorRgb.r, colorRgb.g, colorRgb.b);
      doc.setLineWidth(1);
      doc.line(0, 0, pageWidth, 0); // top border

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(160, 154, 196);
      doc.text(`Day ${dayNum} — ${title}`, pageWidth - margin, margin, { align: "right" });
      cursorY += 10;
      doc.setTextColor(26, 23, 48); // text-primary dark for light theme
    }
    
    function checkPageAdd(heightNeeded) {
      if (cursorY + heightNeeded > pageHeight - margin - 15) {
        addHeader();
      }
    }

    addHeader();

    // TOPICS
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(colorRgb.r, colorRgb.g, colorRgb.b);
    doc.text("TOPICS COVERED", margin, cursorY);
    cursorY += 10;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(26, 23, 48);
    
    const topics = card.querySelectorAll(".topics-list li");
    topics.forEach((t, i) => {
      const tText = `${i+1}. ${t.innerText}`;
      const splitT = doc.splitTextToSize(tText, pageWidth - 2 * margin);
      checkPageAdd(splitT.length * 6);
      doc.text(splitT, margin, cursorY);
      cursorY += splitT.length * 6 + 2;
    });

    cursorY += 10;
    
    // VISUAL DIAGRAMS SECTION
    // Custom drawing based on Day
    checkPageAdd(50);
    if (dayNum === "1") {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text("Token Visualization Example:", margin, cursorY);
      cursorY += 8;
      // Draw tokens
      const tW = 25;
      const tX = margin;
      doc.setDrawColor(100); doc.setLineWidth(0.5); doc.setFillColor(240);
      doc.roundedRect(tX, cursorY, tW, 10, 2, 2, 'FD');
      doc.roundedRect(tX + 30, cursorY, tW+10, 10, 2, 2, 'FD');
      doc.roundedRect(tX + 70, cursorY, tW, 10, 2, 2, 'FD');
      doc.setFont("courier", "normal"); doc.setFontSize(10);
      doc.text(" Gen", tX+2, cursorY+7);
      doc.text(" erative", tX+32, cursorY+7);
      doc.text(" AI", tX+72, cursorY+7);
      cursorY += 20;
    } else if (dayNum === "2") {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text("The I-C-I-O Framework:", margin, cursorY);
      cursorY += 8;
      doc.setDrawColor(colorRgb.r, colorRgb.g, colorRgb.b);
      doc.setLineWidth(0.5);
      doc.rect(margin, cursorY, 150, 40);
      doc.line(margin, cursorY+10, margin+150, cursorY+10);
      doc.line(margin, cursorY+20, margin+150, cursorY+20);
      doc.line(margin, cursorY+30, margin+150, cursorY+30);
      doc.line(margin+15, cursorY, margin+15, cursorY+40);
      doc.setFont("helvetica", "bold"); doc.setFontSize(11);
      doc.text("I", margin+5, cursorY+7); doc.text("C", margin+5, cursorY+17);
      doc.text("I", margin+5, cursorY+27); doc.text("O", margin+5, cursorY+37);
      doc.setFont("helvetica", "normal");
      doc.text("Instruction: What do you want the AI to DO?", margin+20, cursorY+7);
      doc.text("Context: Background info it needs to know", margin+20, cursorY+17);
      doc.text("Input: The actual data/text to process", margin+20, cursorY+27);
      doc.text("Output: Format, length, style required", margin+20, cursorY+37);
      cursorY += 50;
    } else if (dayNum === "3") {
      doc.setFont("helvetica", "bold"); doc.setFontSize(12);
      doc.text("Prompt Chain Pipeline:", margin, cursorY);
      cursorY += 10;
      doc.setDrawColor(100); doc.setFillColor(245);
      doc.rect(margin, cursorY, 35, 15, 'FD');
      doc.rect(margin+55, cursorY, 35, 15, 'FD');
      doc.rect(margin+110, cursorY, 35, 15, 'FD');
      doc.text("Extract", margin+8, cursorY+10);
      doc.text("Analyze", margin+62, cursorY+10);
      doc.text("Synthesize", margin+115, cursorY+10);
      // Arrows
      doc.line(margin+35, cursorY+7.5, margin+55, cursorY+7.5);
      doc.line(margin+52, cursorY+5.5, margin+55, cursorY+7.5);
      doc.line(margin+52, cursorY+9.5, margin+55, cursorY+7.5);
      doc.line(margin+90, cursorY+7.5, margin+110, cursorY+7.5);
      doc.line(margin+107, cursorY+5.5, margin+110, cursorY+7.5);
      doc.line(margin+107, cursorY+9.5, margin+110, cursorY+7.5);
      cursorY += 25;
    } else if (dayNum === "5") {
      doc.setFont("helvetica", "bold"); doc.setFontSize(12);
      doc.text("RAG Pipeline:", margin, cursorY);
      cursorY += 10;
      doc.setDrawColor(100); doc.setFillColor(245);
      const bx = margin;
      doc.rect(bx, cursorY, 25, 10, 'FD'); doc.text("CHUNK", bx+3, cursorY+7);
      doc.line(bx+25, cursorY+5, bx+35, cursorY+5);
      doc.rect(bx+35, cursorY, 25, 10, 'FD'); doc.text("EMBED", bx+37, cursorY+7);
      doc.line(bx+60, cursorY+5, bx+70, cursorY+5);
      doc.rect(bx+70, cursorY, 25, 10, 'FD'); doc.text("STORE", bx+72, cursorY+7);
      doc.line(bx+95, cursorY+5, bx+105, cursorY+5);
      doc.rect(bx+105, cursorY, 30, 10, 'FD'); doc.text("RETRIEVE", bx+107, cursorY+7);
      cursorY += 25;
    } else if (dayNum === "6") {
      doc.setFont("helvetica", "bold"); doc.setFontSize(12);
      doc.text("RACE Framework:", margin, cursorY);
      cursorY += 8;
      doc.setDrawColor(colorRgb.r, colorRgb.g, colorRgb.b);
      doc.rect(margin, cursorY, 70, 20); doc.rect(margin+70, cursorY, 70, 20);
      doc.rect(margin, cursorY+20, 70, 20); doc.rect(margin+70, cursorY+20, 70, 20);
      doc.text("R: Relevance", margin+5, cursorY+8);
      doc.text("A: Accuracy", margin+75, cursorY+8);
      doc.text("C: Coherence", margin+5, cursorY+28);
      doc.text("E: Efficiency", margin+75, cursorY+28);
      cursorY += 50;
    }


    // INSTRUCTOR NOTES
    checkPageAdd(20);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(colorRgb.r, colorRgb.g, colorRgb.b);
    doc.text("INSTRUCTOR NOTES", margin, cursorY);
    cursorY += 10;

    const notesNodes = card.querySelector(".notes-body").childNodes;
    
    notesNodes.forEach(node => {
      if (node.nodeName === "P" || node.nodeName === "PRE") {
        let text = node.innerText || node.textContent;
        if (!text.trim()) return;
        
        let isCode = node.nodeName === "PRE";
        
        if (isCode) {
          doc.setFont("courier", "normal");
          doc.setFontSize(10);
          doc.setFillColor(245, 245, 248);
          
          const lines = doc.splitTextToSize(text, pageWidth - 2 * margin - 10);
          const boxHeight = lines.length * 5 + 10;
          checkPageAdd(boxHeight);
          
          doc.rect(margin, cursorY, pageWidth - 2 * margin, boxHeight, 'F');
          doc.setTextColor(50);
          doc.text(lines, margin + 5, cursorY + 8);
          cursorY += boxHeight + 5;
        } else {
          // Parse basic bold tags **text**
          // Since jsPDF doesn't support inline rich text easily, we just print the text,
          // but we can try to render it simply. For simplicity, just render normal.
          doc.setFont("helvetica", "normal");
          doc.setFontSize(12);
          doc.setTextColor(26, 23, 48);
          // Strip ** for cleaner look since we can't easily inline bold
          text = text.replace(/\*\*/g, ""); 
          
          const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
          checkPageAdd(lines.length * 6);
          doc.text(lines, margin, cursorY);
          cursorY += lines.length * 6 + 4;
        }
      }
    });

    cursorY += 10;

    // LAB ACTIVITY
    checkPageAdd(40);
    const labP = card.querySelector(".lab-activity p").innerText;
    
    doc.setFillColor(240, 250, 245);
    doc.setDrawColor(29, 158, 117);
    doc.setLineWidth(1.5);
    
    const labLines = doc.splitTextToSize(labP, pageWidth - 2 * margin - 15);
    const labHeight = labLines.length * 6 + 20;
    checkPageAdd(labHeight);
    
    doc.rect(margin, cursorY, pageWidth - 2 * margin, labHeight, 'F');
    doc.line(margin, cursorY, margin, cursorY + labHeight);
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(29, 158, 117);
    doc.text("Hands-On Lab", margin + 10, cursorY + 10);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(26, 23, 48);
    doc.text(labLines, margin + 10, cursorY + 20);
    
    cursorY += labHeight + 10;

    // Add page numbers to all pages (except cover)
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 2; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(160, 154, 196);
      doc.text(`Page ${i-1}`, pageWidth / 2, pageHeight - margin, { align: "center" });
      doc.text("© PromptForge AI", pageWidth - margin, pageHeight - margin, { align: "right" });
    }

    const titleSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    doc.save(`PromptForge-Day-${dayNum}-${titleSlug}.pdf`);
  }
  // 11. ENROLL MODAL LOGIC
  const enrollModal = document.getElementById("enroll-modal");
  const modalOverlay = document.querySelector(".modal-overlay");
  const modalClose = document.querySelector(".modal-close");
  const enrollForm = document.getElementById("enroll-form");
  
  const openModalElements = document.querySelectorAll('a[href="#enroll"], .btn-enroll');
  
  openModalElements.forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      enrollModal.classList.add("active");
    });
  });

  function closeModal() {
    if (enrollModal) enrollModal.classList.remove("active");
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOverlay) modalOverlay.addEventListener("click", closeModal);
  
  if (enrollForm) {
    enrollForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Enrollment successful! Processing payment...");
      closeModal();
    });
  }
});

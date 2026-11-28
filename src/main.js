// NC ProCleaning Main JavaScript Interactions
// Modelado a partir dos padrões da Skill alicerce-mota-layout (v2.0)
import { servicesList } from './servicesData.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Header Scroll Detection (Mota threshold: 80px)
  const header = document.getElementById('main-header');

  const handleScroll = () => {
    if (window.scrollY > 80) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOpenIcon = document.querySelector('.menu-open-icon');
  const menuCloseIcon = document.querySelector('.menu-close-icon');
  let isMenuOpen = false;

  const toggleMobileMenu = () => {
    isMenuOpen = !isMenuOpen;
    mobileMenuBtn.setAttribute('aria-expanded', isMenuOpen ? 'true' : 'false');

    if (isMenuOpen) {
      mobileMenu.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-4');
      mobileMenu.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
      menuOpenIcon.classList.add('hidden');
      menuCloseIcon.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('opacity-0', 'pointer-events-none', '-translate-y-4');
      mobileMenu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
      menuOpenIcon.classList.remove('hidden');
      menuCloseIcon.classList.add('hidden');
    }
  };

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close on mobile menu link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (isMenuOpen) toggleMobileMenu();
      });
    });
  }

  // 3. Single-Open Accordion with Morphing Icon (Mota Blueprint FAQ)
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other items first (Single-Open behavior)
      faqItems.forEach(otherItem => {
        const otherTrigger = otherItem.querySelector('.faq-trigger');
        const otherContent = otherItem.querySelector('.faq-content');
        const otherIcon = otherItem.querySelector('.faq-icon');

        otherTrigger.setAttribute('aria-expanded', 'false');
        otherContent.style.maxHeight = null;
        otherIcon.classList.remove('rotate-45', 'bg-[#237D86]', 'text-white');
        otherIcon.classList.add('bg-[#EAF5F6]', 'text-[#237D86]');
        otherItem.classList.remove('border-[#237D86]', 'shadow-md');
      });

      // Toggle current
      if (!isExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
        icon.classList.remove('bg-[#EAF5F6]', 'text-[#237D86]');
        icon.classList.add('rotate-45', 'bg-[#237D86]', 'text-white');
        item.classList.add('border-[#237D86]', 'shadow-md');
      }
    });
  });

  // 4. Render 21 Services in Catalog Grid (The Maids style: 3 cols mobile, 4-5 desktop)
  const servicesCatalogGrid = document.getElementById('services-catalog-grid');
  if (servicesCatalogGrid) {
    servicesCatalogGrid.innerHTML = servicesList.map(srv => `
      <button type="button" 
        data-service-trigger="${srv.id}" 
        class="service-catalog-item group" 
        aria-haspopup="dialog" 
        aria-label="View ${srv.name} details">
        <div class="service-catalog-icon">
          ${srv.iconSvg}
        </div>
        <span class="service-catalog-title">
          ${srv.titleLines.map(line => `<span class="block">${line}</span>`).join('')}
        </span>
      </button>
    `).join('');
  }

  // 5. Interactive Service Modal Component (The Maids Visuals + WhatsApp Direct)
  const serviceModal = document.getElementById('service-modal');
  const modalContainer = document.getElementById('modal-container');
  const modalIconContainer = document.getElementById('modal-icon-container');
  const modalTitle = document.getElementById('modal-title');
  const modalHeadline = document.getElementById('modal-headline');
  const modalDescription = document.getElementById('modal-description');
  const modalFeatures = document.getElementById('modal-features');
  const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');
  const modalEstimateFormBtn = document.getElementById('modal-estimate-form-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  let activeTriggerElement = null;
  let savedScrollPosition = 0;

  const openServiceModal = (serviceId, triggerEl) => {
    const data = servicesList.find(s => s.id === serviceId);
    if (!data || !serviceModal) return;

    activeTriggerElement = triggerEl;

    // Fill modal data & Icon
    if (modalIconContainer) {
      modalIconContainer.innerHTML = data.iconSvg;
    }
    if (modalTitle) modalTitle.textContent = data.name;
    if (modalHeadline) modalHeadline.textContent = data.subtitle;
    if (modalDescription) modalDescription.textContent = data.description;
    if (modalFeatures) {
      modalFeatures.innerHTML = data.features.map(feat => `
        <li class="flex items-start gap-3 text-sm text-[#1C3543]">
          <span class="w-5 h-5 rounded-full bg-[#EAF5F6] text-[#237D86] flex items-center justify-center shrink-0 mt-0.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
            </svg>
          </span>
          <span class="leading-relaxed">${feat}</span>
        </li>
      `).join('');
    }

    // WhatsApp Message Custom Link
    if (modalWhatsappBtn) {
      const message = `Hello! I found NC ProCleaning's website and would like to request a free quote for ${data.name}.`;
      const waUrl = `https://wa.me/19512199248?text=${encodeURIComponent(message)}`;
      modalWhatsappBtn.setAttribute('href', waUrl);
    }

    // Set fallback button to pre-fill online form
    if (modalEstimateFormBtn) {
      modalEstimateFormBtn.setAttribute('data-service-name', data.name);
    }

    // Show modal cleanly in fixed viewport
    serviceModal.classList.remove('hidden');
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus({ preventScroll: true });
  };

  const closeServiceModal = () => {
    if (!serviceModal) return;

    serviceModal.classList.add('hidden');
    document.body.classList.remove('modal-open');

    if (activeTriggerElement) {
      activeTriggerElement.focus({ preventScroll: true });
    }
  };

  // Attach event delegation for service triggers with stopPropagation and preventDefault
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-service-trigger]');
    if (trigger) {
      e.preventDefault();
      e.stopPropagation();
      const serviceId = trigger.getAttribute('data-service-trigger');
      openServiceModal(serviceId, trigger);
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeServiceModal();
    });
  }

  // Click on background overlay closes modal, click inside container does nothing
  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        closeServiceModal();
      }
    });
  }

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && serviceModal && !serviceModal.classList.contains('hidden')) {
      closeServiceModal();
    }
  });

  // Modal Alternative CTA -> Scroll to estimate form and pre-fill
  if (modalEstimateFormBtn) {
    modalEstimateFormBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = modalEstimateFormBtn.getAttribute('data-service-name');
      closeServiceModal();

      const propertyTypeSelect = document.getElementById('propertyType');
      if (propertyTypeSelect && serviceName) {
        if (serviceName.includes('Restaurant')) propertyTypeSelect.value = 'Restaurant';
        else if (serviceName.includes('Office') || serviceName.includes('Small Business')) propertyTypeSelect.value = 'Office';
        else if (serviceName.includes('School')) propertyTypeSelect.value = 'School';
        else if (serviceName.includes('Commercial') || serviceName.includes('Apartment')) propertyTypeSelect.value = 'Commercial Building';
        else propertyTypeSelect.value = 'Other Commercial Property';
      }

      const estimateSection = document.getElementById('estimate');
      if (estimateSection) {
        setTimeout(() => {
          estimateSection.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    });
  }

  // 6. Lead Generation Form with WhatsApp Direct Integration
  const form = document.getElementById('estimate-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = document.getElementById('btn-text');
  const btnSpinner = document.getElementById('btn-spinner');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const requiredInputs = form.querySelectorAll('input[required], select[required]');

      requiredInputs.forEach(input => {
        const errorMsg = input.parentElement.querySelector('.error-msg');
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('border-red-500');
          if (errorMsg) errorMsg.classList.remove('hidden');
        } else {
          input.classList.remove('border-red-500');
          if (errorMsg) errorMsg.classList.add('hidden');
        }
      });

      if (!isValid) return;

      // Extract form values
      const fullName = document.getElementById('fullName').value.trim();
      const company = document.getElementById('company').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const propertyType = document.getElementById('propertyType').value;
      const city = document.getElementById('city').value.trim();
      const facilitySize = document.getElementById('facilitySize').value.trim();
      const cleaningRequirements = document.getElementById('cleaningRequirements').value;
      const details = document.getElementById('details').value.trim();

      // UI Loading state
      submitBtn.disabled = true;
      btnText.textContent = 'Preparing WhatsApp Quote...';
      btnSpinner.classList.remove('hidden');

      // WhatsApp Message Formatting
      const waMessage = `*New Commercial Estimate Request - NC ProCleaning*
👤 *Contact:* ${fullName}
🏢 *Company:* ${company}
📍 *City/Area:* ${city}
📋 *Property Type:* ${propertyType}
📐 *Facility Size:* ${facilitySize || 'Not specified'}
⏰ *Frequency:* ${cleaningRequirements}
📞 *Phone:* ${phone}
✉️ *Email:* ${email}
${details ? `📝 *Notes:* ${details}` : ''}`.trim();

      setTimeout(() => {
        submitBtn.disabled = false;
        btnText.textContent = 'REQUEST MY FREE ESTIMATE';
        btnSpinner.classList.add('hidden');

        feedback.className = 'mb-6 p-4 rounded-xl text-sm font-medium bg-[#237D86]/20 text-[#65AEB6] border border-[#237D86]/40 block';
        feedback.textContent = 'Thank you! Opening WhatsApp to send your commercial estimate details directly to our team...';

        const waUrl = `https://wa.me/19512199248?text=${encodeURIComponent(waMessage)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        form.reset();
        setTimeout(() => {
          feedback.className = 'hidden';
        }, 8000);
      }, 700);
    });
  }

  // 7. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

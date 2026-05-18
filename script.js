document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    }
  );

  sections.forEach(section => observer.observe(section));

  const floatingCards = document.querySelectorAll('.floating');
  floatingCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });

  const buttons = document.querySelectorAll('.btn-primary, .header-btn');
  buttons.forEach(button => {
    button.addEventListener('mousemove', event => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px) scale(1.02)`;
    });
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });
});

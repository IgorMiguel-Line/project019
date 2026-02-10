document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    const teamMembers = document.querySelectorAll('.team-grid li');

    // Navegação dos Cards
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const url = card.getAttribute('data-link');
            if (url) window.open(url, '_blank');
        });

        card.addEventListener('mousedown', () => card.style.transform = 'scale(0.96)');
        card.addEventListener('mouseup', () => card.style.transform = 'translateY(-12px) scale(1)');
    });

    // Hover nos nomes da equipe
    teamMembers.forEach(member => {
        member.addEventListener('mouseover', () => {
            member.style.color = '#ffcc00';
            member.style.borderColor = '#ffcc00';
            member.style.background = 'rgba(255, 204, 0, 0.05)';
        });
        
        member.addEventListener('mouseout', () => {
            member.style.color = '#fff';
            member.style.borderColor = 'rgba(255, 204, 0, 0.1)';
            member.style.background = 'transparent';
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const competitorData = {
        sympla: {
            name: 'Sympla',
            description: 'Maior plataforma brasileira de gestão e venda de ingressos online, consolidada em eventos pagos de médio e grande porte. Cobra taxas que podem inviabilizar pequenos produtores.',
            differentiator: 'Diferencia-se ao priorizar eventos pequenos e gratuitos, com listagem sem custo e destaque acessível, alinhado à missão de dar voz à juventude e promover impacto social.',
            coords: { x: 7, y: 8 }
        },
        eventbrite: {
            name: 'Eventbrite',
            description: 'Player global do setor, com grande alcance e foco em ticketing profissional. Possui viés internacional e pouco direcionamento para necessidades locais ou da juventude.',
            differentiator: 'Atua como solução nativa, local e pensada para jovens de cidades fora dos grandes polos, inovando a partir da escuta ativa do público jovem.',
            coords: { x: 9, y: 9 }
        },
        ingresse: {
            name: 'Ingresse',
            description: 'Plataforma nacional voltada para festas e shows pagos, especialmente em capitais. Foco em entretenimento noturno e eventos com ticketing.',
            differentiator: 'Amplia o escopo para cultura independente, coletivos juvenis e eventos gratuitos, promovendo inclusão e diversidade para que qualquer produtor possa participar.',
            coords: { x: 6, y: 7 }
        },
        fever: {
            name: 'Fever',
            description: 'Curadoria premium de experiências exclusivas e pagas, voltada a públicos de maior poder aquisitivo, com pouca atenção à comunidade jovem.',
            differentiator: 'Foca na descoberta e participação comunitária, em vez de experiências de luxo, fortalecendo a cena local de forma acessível.',
            coords: { x: 8, y: 6 }
        },
        portais: {
            name: 'Portais de Cultura (Ex: Catraca Livre)',
            description: 'Funcionam por curadoria editorial, centralizados em eventos populares de grandes cidades. Modelo menos interativo e colaborativo.',
            differentiator: 'Oferece uma plataforma interativa e colaborativa, em que a própria comunidade jovem cadastra e atualiza eventos, reforçando a escuta ativa.',
            coords: { x: 5, y: 4 }
        },
        redes: {
            name: 'Redes Sociais (Facebook/Instagram)',
            description: 'Ferramentas de eventos com alcance massivo, mas dependentes de algoritmos e impulsionamento pago, tornando a descoberta fragmentada.',
            differentiator: 'Centraliza e organiza a experiência com filtros e mapa, colocando a tecnologia a serviço das pessoas para uma descoberta mais orgânica e justa.',
            coords: { x: 10, y: 2 }
        }
    };

    const ctx = document.getElementById('competitorsChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'bubble',
        data: {
            datasets: [{
                label: 'KDABOA',
                data: [{ x: 2, y: 2, r: 15 }],
                backgroundColor: 'rgba(111, 66, 193, 0.8)',
                borderColor: 'rgba(111, 66, 193, 1)',
                borderWidth: 2,
            }, {
                label: 'Concorrentes',
                data: Object.values(competitorData).map(c => ({ ...c.coords, r: 10, key: c.name })),
                backgroundColor: 'rgba(52, 58, 64, 0.6)',
                borderColor: 'rgba(52, 58, 64, 1)',
                borderWidth: 1,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const element = elements[0];
                    const dataset = chart.data.datasets[element.datasetIndex];
                    if (dataset.label === 'Concorrentes') {
                        const dataPoint = dataset.data[element.index];
                        const key = Object.keys(competitorData).find(k => competitorData[k].name === dataPoint.key);
                        if (key) {
                            updateCompetitorInfo(competitorData[key]);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Modelo de Negócio (Pago/Premium ➞)',
                        font: { size: 14 }
                    },
                    max: 11
                },
                x: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Alcance Geográfico (Hiperlocal ➞ Global)',
                        font: { size: 14 }
                    },
                    max: 11
                }
            },
            plugins: {
                legend: {
                    display: true,
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            if (context.dataset.label === 'KDABOA') return 'KDABOA';
                            return context.raw.key || 'Concorrente';
                        }
                    }
                }
            }
        }
    });

    function updateCompetitorInfo(data) {
        document.getElementById('competitor-name').textContent = data.name;
        document.getElementById('competitor-desc').textContent = data.description;
        document.getElementById('competitor-diff').textContent = data.differentiator;
        document.getElementById('competitor-diff-container').classList.remove('hidden');
    }

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href').substring(1) === entry.target.id);
                });
            }
        });
    }, { rootMargin: '-50% 0px -50% 0px' });

    sections.forEach(section => {
        observer.observe(section);
    });
});
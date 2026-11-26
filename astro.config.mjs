// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    site: 'https://ProfPrivi.github.io',
    base: '/tps_terza', // (ricorda lo slash iniziale!)
    integrations: [
        starlight({
            title: 'Appunti di TPS per la Terza',
            logo: {
                src: './src/assets/greppi_net.png',
            },
            customCss: [
                './src/styles/custom.css',
            ],
            // 2. Inietta i componenti personalizzati
            components: {
                ThemeSelect: './src/components/MenuToggle.astro',
                SiteTitle: './src/components/ScrollProgress.astro',
                Footer: './src/components/PageFooter.astro',
            },   

            sidebar: [
                // --- PRIMA CATEGORIA ---
                {
                    label: "🔢 Teoria e codifica dell'informazione",                     
                    collapsed: true,                        
                    items: [
                        { label: '1.1 Concetti di Informazione e trasmissione', link: '/lezione11/' },
                        { label: "1.2 Dai linguaggi naturali all'elaborazione dei dati", link: '/lezione12/' },
                        { label: '1.3 La teoria della comunicazione e le interfacce utente', link: '/lezione13/' },
                        { label: '1.4 Sistemi posizionali e Sistema Binario', link: '/lezione14/' },
                        { label: "1.5 L'Aritmetica Binaria e i Calcoli della CPU", link: '/lezione15/' },
                        { label: "1.6 Sistemi Ottale, Esadecimale e Raggruppamenti", link: '/lezione16/' },
                        { label: "1.7 Organizzazione della memoria e Numeri Interi", link: '/lezione17/' },
                        { label: "1.8 Numeri Reali, Virgola Mobile e Normalizzazione", link: '/lezione18/' },
                        { label: "1.9 Lo Standard IEEE 754 per la Virgola Mobile", link: '/lezione19/' },
                        { label: "1.10 La codifica dei testi e dei caratteri", link: '/lezione110/' },
                        { label: "1.11 Grafica digitale: Immagini Vettoriali e Raster", link: '/lezione111/' },
                        { label: "1.12 I formati Multimediali: Audio e Video", link: '/lezione112/' },
                    ]
                }, // <-- Virgola importantissima che separa le categorie!
                {
                    label: "🖥️ Caratteristiche generali dei sistemi operativi",                     
                    collapsed: true,                        
                    items: [
                        { label: '2.1 Aspetti introduttivi ai Sistemi Operativi', link: '/lezione21/' },
                        { label: '2.2 Risorse hardware e software del computer', link: '/lezione22/' },
                        { label: '2.3 Le origini e i primi Sistemi Operativi (Batch)', link: '/lezione23/' },
                        { label: '2.4 I Sistemi Operativi Multiprogrammati', link: '/lezione24/' },
                        { label: '2.5 Sistemi Time Sharing e basati sulle priorità', link: '/lezione25/' },
                        { label: '2.6 Funzioni e Struttura del Sistema Operativo', link: '/lezione26/' },
                        { label: "2.7 L'Architettura di Von Neumann", link: '/lezione27/' },
                        { label: "2.8 Gerarchia delle Memorie e Memorie di Massa", link: '/lezione28/' },
                    ]
                },
                {
                    label: '⚙️ Gestione dei Processi',
                    collapsed: true,
                    items: [
                        { autogenerate: { directory: 'processi' } },
                    ],
                }, // <-- Virgola importantissima che separa le categorie!    
                {
                    label: '⚖️ Educazione Civica',
                    collapsed: true,
                    items: [
                        // { label: 'Confini reali e confini virtuali', link: '/civica/' }
                    ]
                } // <-- Niente virgola qui, perché è l'ultima categoria
            ],
        }),
    ],
});
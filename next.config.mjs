/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/loja', destination: '/vt21/loja.html' },
        { source: '/papeis', destination: '/vt21/papeis.html' },
        { source: '/termos', destination: '/vt21/termos.html' },
        { source: '/termos.html', destination: '/vt21/termos.html' },
        { source: '/politica-de-privacidade', destination: '/vt21/politica-de-privacidade.html' },
        { source: '/politica-de-privacidade.html', destination: '/vt21/politica-de-privacidade.html' },
        { source: '/', destination: '/vt21/index.html' },
        { source: '/app.js', destination: '/vt21/app.js' },
        { source: '/contato.css', destination: '/vt21/contato.css' },
        { source: '/contato.html', destination: '/vt21/contato.html' },
        { source: '/contato', destination: '/vt21/contato.html' },
        { source: '/contato.js', destination: '/vt21/contato.js' },
        { source: '/d7d.html', destination: '/vt21/d7d.html' },
        { source: '/d7d', destination: '/vt21/d7d.html' },
        { source: '/desplugue.css', destination: '/vt21/desplugue.css' },
        { source: '/desplugue.html', destination: '/vt21/desplugue.html' },
        { source: '/desplugue-dark', destination: '/vt21/desplugue.html' },
        { source: '/desplugue', destination: '/vt21/desplugue.html' },
        { source: '/desplugue.js', destination: '/vt21/desplugue.js' },
        { source: '/diagnostic.js', destination: '/vt21/diagnostic.js' },
        { source: '/diagnostico.html', destination: '/vt21/diagnostico.html' },
        { source: '/diagnostico', destination: '/vt21/diagnostico.html' },
        { source: '/edicao.css', destination: '/vt21/edicao.css' },
        { source: '/editorial.css', destination: '/vt21/editorial.css' },
        { source: '/editorial.js', destination: '/vt21/editorial.js' },
        { source: '/empresas.html', destination: '/vt21/empresas.html' },
        { source: '/empresas', destination: '/vt21/empresas.html' },
        { source: '/essencial.html', destination: '/vt21/essencial.html' },
        { source: '/essencial', destination: '/vt21/essencial.html' },
        { source: '/index.html', destination: '/vt21/index.html' },
        { source: '/index', destination: '/vt21/index.html' },
        { source: '/mentoria.html', destination: '/vt21/mentoria.html' },
        { source: '/mentoria', destination: '/vt21/mentoria.html' },
        { source: '/movimento.css', destination: '/vt21/movimento.css' },
        { source: '/movimento.js', destination: '/vt21/movimento.js' },
        { source: '/offline.css', destination: '/vt21/offline.css' },
        { source: '/ritmo.css', destination: '/vt21/ritmo.css' },
        { source: '/ritmo.js', destination: '/vt21/ritmo.js' },
        { source: '/style.css', destination: '/vt21/style.css' },
        { source: '/vitor.jpeg', destination: '/novo-luxo/assets/vitor.jpeg' },
        { source: '/assets/:path*', destination: '/novo-luxo/assets/:path*' }
      ]
    };
  }
};

export default nextConfig;

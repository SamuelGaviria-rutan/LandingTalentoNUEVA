const fs = require('fs');
const raw = JSON.parse(fs.readFileSync('aliados.json', 'utf8'));

const tags = ['Empresas', 'Formadores', 'Atracción', 'Servicios de empleo'];

const countryMap = (rawStr) => {
  if (!rawStr) return 'Colombia';
  const s = rawStr.toLowerCase();
  if (s.includes('rusia')) return 'Rusia';
  if (s.includes('reino unido')) return 'Reino Unido';
  if (s.includes('estados unidos') || s.includes('ee.uu.')) return 'EE.UU.';
  if (s.includes('brasil')) return 'Brasil';
  if (s.includes('nicaragua')) return 'Nicaragua';
  if (s.includes('alemania')) return 'Alemania';
  if (s.includes('chile')) return 'Chile';
  if (s.includes('costa rica')) return 'Costa Rica';
  if (s.includes('argentina')) return 'Argentina';
  if (s.includes('india')) return 'India';
  if (s.includes('ecuador')) return 'Ecuador';
  if (s.includes('suiza')) return 'Suiza';
  if (s.includes('europa')) return 'Europa';
  return 'Colombia';
};

const result = raw.map(r => {
  let tipos = [];
  const sec = r.Sector ? r.Sector.toLowerCase() : '';
  const desc = r.Descripcion ? r.Descripcion.toLowerCase() : '';

  if (sec.includes('educación') || sec.includes('formación') || sec.includes('edtech') || desc.includes('capacitar') || desc.includes('escuela') || desc.includes('educativ') || desc.includes('universid') || desc.includes('enseña') || desc.includes('taller')) {
    tipos.push('Formadores');
  }
  if (sec.includes('bpo') || sec.includes('reclutamiento') || sec.includes('recursos humanos') || sec.includes('staffing') || desc.includes('empleo') || desc.includes('contratación') || desc.includes('talento humano')) {
    tipos.push('Servicios de empleo');
  }
  if (desc.includes('atraer') || sec.includes('marketing') || sec.includes('martech') || sec.includes('publicidad') || desc.includes('demanda') || desc.includes('audiencia')) {
    tipos.push('Atracción');
  }
  if (tipos.length === 0 || sec.includes('software') || sec.includes('ti') || sec.includes('industrial') || sec.includes('fintech') || sec.includes('ecommerce') || sec.includes('tecnología') || desc.includes('empresa') || desc.includes('compañía') || sec.includes('consultoría')) {
    tipos.push('Empresas');
  }

  // Deduplicate
  tipos = [...new Set(tipos)];
  
  if (tipos.length === 0) tipos.push('Empresas');

  return {
    nombre: r.Empresas,
    descripcion: r.Descripcion,
    pais: countryMap(r.Pais),
    tipos: tipos,
    logo: (r.Empresas.substring(0, 2).toUpperCase()),
    color: '#212121',
    tecnologia: r['Tecnología Emergente'] || '',
    beneficios: '',
    web: r['Pagina Web'] || '',
    social: r['Red social '] || ''
  };
});

fs.writeFileSync('aliados_converted.json', JSON.stringify(result, null, 2));

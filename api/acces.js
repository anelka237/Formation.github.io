const MODULES = {
  '1': process.env.PASSWORD_MODULE_1,
  '2': process.env.PASSWORD_MODULE_2,
  '3': process.env.PASSWORD_MODULE_3
};

const tentatives = new Map();

function trop(ip) {
  const maintenant = Date.now();
  const liste = (tentatives.get(ip) || []).filter(t => maintenant - t < 60000);
  liste.push(maintenant);
  tentatives.set(ip, liste);
  return liste.length > 10;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, erreur: 'Méthode non autorisée' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'inconnu';
  if (trop(ip)) return res.status(429).json({ ok: false, erreur: 'Trop d’essais, patientez une minute.' });

  const { cle, module: numero } = req.body || {};
  if (!cle || typeof cle !== 'string' || cle.length > 100) {
    return res.status(400).json({ ok: false, erreur: 'Clé manquante.' });
  }

  try {
    const reponse = await fetch(
      'https://api.chariow.com/v1/licenses/' + encodeURIComponent(cle.trim()),
      { headers: { Authorization: 'Bearer ' + process.env.CHARIOW_API_KEY } }
    );

    if (reponse.status === 404) return res.status(403).json({ ok: false, erreur: 'Clé incorrecte.' });
    if (!reponse.ok) return res.status(502).json({ ok: false, erreur: 'Vérification impossible, réessayez.' });

    const { data } = await reponse.json();

    if (!data || data.is_expired === true || data.status === 'revoked') {
      return res.status(403).json({ ok: false, erreur: 'Licence expirée ou révoquée.' });
    }

    const numeroModule = String(numero || '');
    const motDePasse = MODULES[numeroModule];
    if (!motDePasse) return res.status(404).json({ ok: false, erreur: 'Module introuvable.' });

    return res.status(200).json({ ok: true, module: numeroModule, motDePasse });
  } catch (e) {
    return res.status(500).json({ ok: false, erreur: 'Erreur du serveur.' });
  }
};

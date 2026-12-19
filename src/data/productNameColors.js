// Brand-label colours for product names (taken from the Cadell "All brand LBL" artwork).
// Each product name is split into coloured parts, e.g. "Sitapil" (magenta) + "D" (orange).
// Anything not listed here falls back to the single colour in `productNameColors`.

const NAVY = '#2F2483';
const RED = '#E3000F';
const MAGENTA = '#B60A7F';
const BLACK = '#1B1B19';
const GREEN = '#008D3A';

export const productNameSegments = {
  // ---- cardiac ----
  'Amlosure AT': [['Amlosure ', '#017D37'], ['AT', '#571F71']],
  'Cilicad 5': [['Cilicad 5', RED]],
  'Cilicad 10': [['Cilicad 10', RED]],
  'Cilicad T': [['Cilicad T', RED]],
  'Olmicheck 20': [['Olmicheck ', '#EA5707'], ['20', '#A51680']],
  'Olmicheck 40': [['Olmicheck ', '#EA5707'], ['40', '#A51680']],
  'Olmicheck H': [['Olmicheck H', '#EA5707']],
  'Ontel 20': [['Ontel ', NAVY], ['20', '#019EE3']],
  'Ontel 40': [['Ontel ', NAVY], ['40', '#019EE3']],
  'Ontel AM': [['Ontel AM', GREEN]],
  'Ontel AMH': [['Ontel ', RED], ['AMH', NAVY]],
  'Ontel H': [['Ontel H', RED]],
  'Powermet AM': [['Powermet ', NAVY], ['AM', '#049FE3']],
  'Powermet XL 25': [['Powermet ', '#7C1F65'], ['XL 25', RED]],
  'Powermet XL 50': [['Powermet ', '#7C1F65'], ['XL 50', RED]],
  'Rosucad 5': [['Rosucad 5', RED]],
  'Rosucad 10': [['Rosucad 10', RED]],
  'Rosucad 10 F': [['Rosucad 10 F', NAVY]],
  'Rosucad Gold 10': [['Rosucad Gold ', RED], ['10', NAVY]],
  'Rosucad Gold 20': [['Rosucad Gold ', RED], ['20', NAVY]],
  'Thyrovo 12.5': [['Thyrovo ', BLACK], ['12.5', NAVY]],
  'Thyrovo 25': [['Thyrovo ', NAVY], ['25', BLACK]],
  'Thyrovo 50': [['Thyrovo ', NAVY], ['50', BLACK]],

  // ---- diabetic ----
  'Accuglim M1': [['Accuglim ', '#AD4482'], ['M1', NAVY]],
  'Accuglim M2': [['Accuglim ', '#AD4482'], ['M2', NAVY]],
  'Accuglim M1 Fort': [['Accuglim ', RED], ['M1 Fort', NAVY]],
  'Accuglim M2 Fort': [['Accuglim ', RED], ['M2 Fort', NAVY]],
  'Accuglim MP1': [['Accuglim ', '#EF7C00'], ['MP1', NAVY]],
  'Accuglim MP2': [['Accuglim ', '#EF7C00'], ['MP2', NAVY]],
  'Dapadel': [['Dapadel', NAVY]],
  'Dapadel M': [['Dapadel ', NAVY], ['M', RED]],
  // only the "L 5" label was supplied; same scheme used for the other Empavita variants
  'Empavita 10': [['Empavita ', '#890155'], ['10', '#016728']],
  'Empavita 25': [['Empavita ', '#890155'], ['25', '#016728']],
  'Empavita L5': [['Empavita ', '#890155'], ['L5', '#016728']],
  'Empavita M 12.5': [['Empavita ', '#890155'], ['M 12.5', '#016728']],
  'Rejufast OD': [['Rejufast ', NAVY], ['OD', RED]],
  'Rejufast PG': [['Rejufast ', NAVY], ['PG', RED]],
  'Sitapil 50': [['Sitapil ', MAGENTA], ['50', NAVY]],
  'Sitapil 100': [['Sitapil ', MAGENTA], ['100', NAVY]],
  'Sitapil D': [['Sitapil ', MAGENTA], ['D', '#EB5D07']],
  'Sitapil DM 500': [['Sitapil ', NAVY], ['DM 500', RED]],
  'Sitapil GM Fort': [['Sitapil ', MAGENTA], ['GM Fort', '#009EE3']],
  'Sitapil M 50': [['Sitapil ', MAGENTA], ['M 50', RED]],
  'Tenlicad M 20': [['Tenlicad M 20', '#00501C']],
  'Vilapil 50': [['Vilapil ', '#00477C'], ['50', '#E30210']],
  'Vilapil 100 SR': [['Vilapil ', '#00477C'], ['100 SR', '#E40146']],
  'Vilapil M': [['Vilapil ', '#00477C'], ['M', '#EF7A02']],
  'Vilapil D': [['Vilapil ', '#581F72'], ['D', '#DA6802']],
  'Volpost 0.2': [['Volpost 0.2', NAVY]],
  'Volpost 0.3': [['Volpost 0.3', NAVY]],
  'Volpost M 0.2': [['Volpost ', '#E40143'], ['M 0.2', NAVY]],
  'Volpost M 0.3': [['Volpost ', '#E40143'], ['M 0.3', NAVY]],
  'Volpost GM 1': [['Volpost ', '#CA0F14'], ['GM 1', '#226D91']],
  'Volpost GM 2': [['Volpost ', '#CA0F14'], ['GM 2', '#226D91']],

  // ---- general medicine ----
  'Ambright EX': [['Ambright ', '#EA6601'], ['EX', '#332570']],
  'Ambright LX': [['Ambright ', '#352375'], ['LX', '#EA6503']],
  'Azicad': [['Azicad', '#A61480']],
  'Cefect 200': [['Cefect ', '#014375'], ['200', '#046391']],
  'Cefect O': [['Cefect ', '#014476'], ['O', '#0492D4']],
  'Cetwet M': [['Cetwet M', '#018AC4']],
  'Pentodell 40': [['Pentodell 40', '#AE4582']],
  'Pentodell DSR': [['Pentodell DSR', '#C9122C']],
  'Rabirap D': [['Rabirap D', '#A61380']],

  // ---- gynaecology ----
  'Cadofer': [['Cadofer', '#EB5D06']],
  'Cadofer XT': [['Cadofer ', '#EB5D06'], ['XT', '#1C1C1A']],
  'Calcilow XT': [['Calcilow ', '#019640'], ['XT', '#039FE3']],
  'Fitpro Mom': [['Fitpro Mom', '#E30145']],

  // ---- orthopedic ----
  'Etocad': [['Etocad', NAVY]],
  'Etocad 90': [['Etocad ', NAVY], ['90', '#F07F01']],
  'Etocad TH4': [['Etocad TH4', NAVY]],
  'Onenac P': [['Onenac P', BLACK]],
  'Onenac SP': [['Onenac SP', BLACK]],
  'Onenac TH 4': [['Onenac TH 4', BLACK]],
  'Onenac TH 8': [['Onenac TH 8', BLACK]],
};

export const defaultProductNameColor = '#0B2A4A';

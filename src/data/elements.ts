export interface Element {
  atomicNumber: number;
  symbol: string;
  name: string;
  nameGu: string;
  atomicMass: string;
  category: string;
  group: number | null;
  period: number;
  electronegativity: string;
  electronConfig: string;
  meltingPoint: string;
  boilingPoint: string;
  density: string;
  discoveredBy: string;
  description: string;
}

export const CATEGORY_COLORS: Record<string, string> = {
  'Alkali Metal': '#EF5350',
  'Alkaline Earth Metal': '#FF8A65',
  'Transition Metal': '#FFA726',
  'Post-Transition Metal': '#66BB6A',
  'Metalloid': '#26C6DA',
  'Nonmetal': '#42A5F5',
  'Halogen': '#AB47BC',
  'Noble Gas': '#EC407A',
  'Lanthanide': '#8D6E63',
  'Actinide': '#78909C',
};

export const ELEMENTS: Element[] = [
  { atomicNumber: 1, symbol: 'H', name: 'Hydrogen', nameGu: 'હાઇડ્રોજન', atomicMass: '1.008', category: 'Nonmetal', group: 1, period: 1, electronegativity: '2.20', electronConfig: '1s¹', meltingPoint: '-259.16 °C', boilingPoint: '-252.88 °C', density: '0.0000899 g/cm³', discoveredBy: 'Henry Cavendish (1766)', description: 'સૌથી હળવો અને સૌથી વધુ વિપુલ રાસાયણિક તત્વ. બ્રહ્માંડમાં 75% સામૂહિક ધારણ કરે છે.' },
  { atomicNumber: 2, symbol: 'He', name: 'Helium', nameGu: 'હિલિયમ', atomicMass: '4.003', category: 'Noble Gas', group: 18, period: 1, electronegativity: 'N/A', electronConfig: '1s²', meltingPoint: '-272.20 °C', boilingPoint: '-268.93 °C', density: '0.000164 g/cm³', discoveredBy: 'Janssen & Lockyer (1868)', description: 'બ્રહ્માંડમાં બીજો સૌથી વધુ વિપુલ તત્વ. નિષ્ક્રિય ગેસ, ઓછી ઘનતા.' },
  { atomicNumber: 3, symbol: 'Li', name: 'Lithium', nameGu: 'લિથિયમ', atomicMass: '6.941', category: 'Alkali Metal', group: 1, period: 2, electronegativity: '0.98', electronConfig: '[He] 2s¹', meltingPoint: '180.54 °C', boilingPoint: '1342 °C', density: '0.534 g/cm³', discoveredBy: 'Johan Arfwedson (1817)', description: 'સૌથી હળવી ધાતુ. બેટરીઓ અને મિશ્ર ધાતુઓમાં ઉપયોગ.' },
  { atomicNumber: 4, symbol: 'Be', name: 'Beryllium', nameGu: 'બેરિલિયમ', atomicMass: '9.012', category: 'Alkaline Earth Metal', group: 2, period: 2, electronegativity: '1.57', electronConfig: '[He] 2s²', meltingPoint: '1287 °C', boilingPoint: '2469 °C', density: '1.85 g/cm³', discoveredBy: 'Louis Vauquelin (1798)', description: 'કઠોર, ભૂખરી ધાતુ. એરોસ્પેસ ઉદ્યોગમાં ઉપયોગ.' },
  { atomicNumber: 5, symbol: 'B', name: 'Boron', nameGu: 'બોરોન', atomicMass: '10.811', category: 'Metalloid', group: 13, period: 2, electronegativity: '2.04', electronConfig: '[He] 2s² 2p¹', meltingPoint: '2075 °C', boilingPoint: '4000 °C', density: '2.34 g/cm³', discoveredBy: 'Gay-Lussac & Thénard (1808)', description: 'ઉપ-ધાત્વ. ઉચ્ચ ગલનબિંદુ ધરાવે છે.' },
  { atomicNumber: 6, symbol: 'C', name: 'Carbon', nameGu: 'કાર્બન', atomicMass: '12.011', category: 'Nonmetal', group: 14, period: 2, electronegativity: '2.55', electronConfig: '[He] 2s² 2p²', meltingPoint: '3550 °C', boilingPoint: '4827 °C', density: '2.267 g/cm³', discoveredBy: 'Ancient times', description: 'જીવસૃષ્ટિનો આધાર. હીરા અને ગ્રેફાઇટ સ્વરૂપે જોવા મળે.' },
  { atomicNumber: 7, symbol: 'N', name: 'Nitrogen', nameGu: 'નાઇટ્રોજન', atomicMass: '14.007', category: 'Nonmetal', group: 15, period: 2, electronegativity: '3.04', electronConfig: '[He] 2s² 2p³', meltingPoint: '-210.01 °C', boilingPoint: '-195.79 °C', density: '0.00116 g/cm³', discoveredBy: 'Daniel Rutherford (1772)', description: 'વায়ુમંડળના 78% ભાગ ધારણ કરે. ખાતર ઉત્પાદનમાં ઉપયોગ.' },
  { atomicNumber: 8, symbol: 'O', name: 'Oxygen', nameGu: 'ઓક્સિજન', atomicMass: '15.999', category: 'Nonmetal', group: 16, period: 2, electronegativity: '3.44', electronConfig: '[He] 2s² 2p⁴', meltingPoint: '-218.79 °C', boilingPoint: '-182.96 °C', density: '0.00133 g/cm³', discoveredBy: 'Carl Wilhelm Scheele (1771)', description: 'જીવન માટે આવશ્યક. વાયુ શ્વાસ અને દહન માટે જરૂરી.' },
  { atomicNumber: 9, symbol: 'F', name: 'Fluorine', nameGu: 'ફ્લોરીન', atomicMass: '18.998', category: 'Halogen', group: 17, period: 2, electronegativity: '3.98', electronConfig: '[He] 2s² 2p⁵', meltingPoint: '-219.62 °C', boilingPoint: '-188.12 °C', density: '0.00158 g/cm³', discoveredBy: 'Henri Moissan (1886)', description: 'સૌથી વધુ ઇલેક્ટ્રોનેગેટિવ તત્વ. ખૂબ પ્રતિક્રિયાશીલ.' },
  { atomicNumber: 10, symbol: 'Ne', name: 'Neon', nameGu: 'નિઓન', atomicMass: '20.180', category: 'Noble Gas', group: 18, period: 2, electronegativity: 'N/A', electronConfig: '[He] 2s² 2p⁶', meltingPoint: '-248.59 °C', boilingPoint: '-246.05 °C', density: '0.000839 g/cm³', discoveredBy: 'Ramsay & Travers (1898)', description: 'નિઓન સાઇન્સ માટે પ્રખ્યાત. નિષ્ક્રિય ગેસ.' },
  { atomicNumber: 11, symbol: 'Na', name: 'Sodium', nameGu: 'સોડિયમ', atomicMass: '22.990', category: 'Alkali Metal', group: 1, period: 3, electronegativity: '0.93', electronConfig: '[Ne] 3s¹', meltingPoint: '97.72 °C', boilingPoint: '883 °C', density: '0.971 g/cm³', discoveredBy: 'Humphry Davy (1807)', description: 'ખૂબ પ્રતિક્રિયાશીલ ધાતુ. મીઠાનો ઘટક.' },
  { atomicNumber: 12, symbol: 'Mg', name: 'Magnesium', nameGu: 'મેગ્નેશિયમ', atomicMass: '24.305', category: 'Alkaline Earth Metal', group: 2, period: 3, electronegativity: '1.31', electronConfig: '[Ne] 3s²', meltingPoint: '650 °C', boilingPoint: '1090 °C', density: '1.738 g/cm³', discoveredBy: 'Joseph Black (1755)', description: 'હળવી ધાતુ. ક્લોરોફિલ અને જૈવ પ્રક્રિયા માટે આવશ્યક.' },
  { atomicNumber: 13, symbol: 'Al', name: 'Aluminum', nameGu: 'એલ્યુમિનિયમ', atomicMass: '26.982', category: 'Post-Transition Metal', group: 13, period: 3, electronegativity: '1.61', electronConfig: '[Ne] 3s² 3p¹', meltingPoint: '660.32 °C', boilingPoint: '2519 °C', density: '2.698 g/cm³', discoveredBy: 'Hans Christian Ørsted (1825)', description: 'સૌથી વધુ ઉપયોગ થતી ધાતુ. ઉડ્ડયન, પેકેજિંગ, બાંધકામ.' },
  { atomicNumber: 14, symbol: 'Si', name: 'Silicon', nameGu: 'સિલિકોન', atomicMass: '28.086', category: 'Metalloid', group: 14, period: 3, electronegativity: '1.90', electronConfig: '[Ne] 3s² 3p²', meltingPoint: '1414 °C', boilingPoint: '3265 °C', density: '2.329 g/cm³', discoveredBy: 'Jöns Jacob Berzelius (1824)', description: 'અર્ધવાહક. ઇલેક્ટ્રોનિક્સ, સૌર ઊર્જા, કમ્પ્યૂટર ચિપ.' },
  { atomicNumber: 15, symbol: 'P', name: 'Phosphorus', nameGu: 'ફૉસ્ફરસ', atomicMass: '30.974', category: 'Nonmetal', group: 15, period: 3, electronegativity: '2.19', electronConfig: '[Ne] 3s² 3p³', meltingPoint: '44.15 °C', boilingPoint: '280.5 °C', density: '1.823 g/cm³', discoveredBy: 'Hennig Brand (1669)', description: 'DNA, ATP અને જૈવ અણુઓ માટે આવશ્યક.' },
  { atomicNumber: 16, symbol: 'S', name: 'Sulfur', nameGu: 'ગંધક (સલ્ફર)', atomicMass: '32.065', category: 'Nonmetal', group: 16, period: 3, electronegativity: '2.58', electronConfig: '[Ne] 3s² 3p⁴', meltingPoint: '115.21 °C', boilingPoint: '444.72 °C', density: '2.067 g/cm³', discoveredBy: 'Ancient times', description: 'પ્રાચીન કાળથી ઓળખાતું. ગંધ ધરાવે, ઔષધ ઉત્પાદનમાં ઉપયોગ.' },
  { atomicNumber: 17, symbol: 'Cl', name: 'Chlorine', nameGu: 'ક્લોરીન', atomicMass: '35.453', category: 'Halogen', group: 17, period: 3, electronegativity: '3.16', electronConfig: '[Ne] 3s² 3p⁵', meltingPoint: '-101.5 °C', boilingPoint: '-34.04 °C', density: '0.00299 g/cm³', discoveredBy: 'Carl Wilhelm Scheele (1774)', description: 'જંતુ નાશક. પાણી શુદ્ધિ, PVC, દવાઓ.' },
  { atomicNumber: 18, symbol: 'Ar', name: 'Argon', nameGu: 'આર્ગોન', atomicMass: '39.948', category: 'Noble Gas', group: 18, period: 3, electronegativity: 'N/A', electronConfig: '[Ne] 3s² 3p⁶', meltingPoint: '-189.35 °C', boilingPoint: '-185.85 °C', density: '0.001633 g/cm³', discoveredBy: 'Rayleigh & Ramsay (1894)', description: 'ઓળખ: વેલ્ડિંગ, પ્રકાશ બલ્બ, ઇલેક્ટ્રોનિક ઉત્પાદન.' },
  { atomicNumber: 19, symbol: 'K', name: 'Potassium', nameGu: 'પોટેશિયમ', atomicMass: '39.098', category: 'Alkali Metal', group: 1, period: 4, electronegativity: '0.82', electronConfig: '[Ar] 4s¹', meltingPoint: '63.38 °C', boilingPoint: '759 °C', density: '0.862 g/cm³', discoveredBy: 'Humphry Davy (1807)', description: 'ખૂબ પ્રતિક્રિયાશીલ. ખાતર, ઔષધ અને ખોરાક સ્વાસ્થ્ય.' },
  { atomicNumber: 20, symbol: 'Ca', name: 'Calcium', nameGu: 'કૅલ્શિયમ', atomicMass: '40.078', category: 'Alkaline Earth Metal', group: 2, period: 4, electronegativity: '1.00', electronConfig: '[Ar] 4s²', meltingPoint: '842 °C', boilingPoint: '1484 °C', density: '1.54 g/cm³', discoveredBy: 'Humphry Davy (1808)', description: 'હાડકાં અને દાંત માટે આવશ્યક. ચૂના પથ્થરનો ઘટક.' },
  { atomicNumber: 26, symbol: 'Fe', name: 'Iron', nameGu: 'લોખંડ (આયર્ન)', atomicMass: '55.845', category: 'Transition Metal', group: 8, period: 4, electronegativity: '1.83', electronConfig: '[Ar] 3d⁶ 4s²', meltingPoint: '1538 °C', boilingPoint: '2861 °C', density: '7.874 g/cm³', discoveredBy: 'Ancient times', description: 'પ્રાચીન ધાતુ. ઈમારત, વાહન, ઔઝાર ઉત્પાદનમાં.' },
  { atomicNumber: 29, symbol: 'Cu', name: 'Copper', nameGu: 'તાંબુ (કૉપર)', atomicMass: '63.546', category: 'Transition Metal', group: 11, period: 4, electronegativity: '1.90', electronConfig: '[Ar] 3d¹⁰ 4s¹', meltingPoint: '1084.62 °C', boilingPoint: '2562 °C', density: '8.96 g/cm³', discoveredBy: 'Ancient times', description: 'ઉત્તમ વાહક. ઈ-સ્ક્રૂ, વાહન, ઇલેક્ટ્રોનિક્સ.' },
  { atomicNumber: 30, symbol: 'Zn', name: 'Zinc', nameGu: 'જસત (ઝિંક)', atomicMass: '65.38', category: 'Transition Metal', group: 12, period: 4, electronegativity: '1.65', electronConfig: '[Ar] 3d¹⁰ 4s²', meltingPoint: '419.53 °C', boilingPoint: '907 °C', density: '7.133 g/cm³', discoveredBy: 'Andreas Sigismund Marggraf (1746)', description: 'ગૅલ્વેનાઇઝેશન, ઔષધ, ડ્રાય સેલ.' },
  { atomicNumber: 47, symbol: 'Ag', name: 'Silver', nameGu: 'ચાંદી (સિલ્વર)', atomicMass: '107.868', category: 'Transition Metal', group: 11, period: 5, electronegativity: '1.93', electronConfig: '[Kr] 4d¹⁰ 5s¹', meltingPoint: '961.78 °C', boilingPoint: '2162 °C', density: '10.501 g/cm³', discoveredBy: 'Ancient times', description: 'ઉત્તમ વાહક. ઘરેણા, ઔષધ, ઇલેક્ટ્રોનિક્સ.' },
  { atomicNumber: 79, symbol: 'Au', name: 'Gold', nameGu: 'સોનું (ગોલ્ડ)', atomicMass: '196.967', category: 'Transition Metal', group: 11, period: 6, electronegativity: '2.54', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', meltingPoint: '1064.18 °C', boilingPoint: '2856 °C', density: '19.282 g/cm³', discoveredBy: 'Ancient times', description: 'કિંમતી ધાતુ. ઘરેણા, ઇ-ઉપકરણ, ચલણ.' },
  { atomicNumber: 82, symbol: 'Pb', name: 'Lead', nameGu: 'સીસું (લેડ)', atomicMass: '207.2', category: 'Post-Transition Metal', group: 14, period: 6, electronegativity: '2.33', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', meltingPoint: '327.46 °C', boilingPoint: '1749 °C', density: '11.342 g/cm³', discoveredBy: 'Ancient times', description: 'ભારે ધાતુ. બેટરી, રેડિયેશન સુરક્ષા.' },
  { atomicNumber: 92, symbol: 'U', name: 'Uranium', nameGu: 'યુરેનિયમ', atomicMass: '238.029', category: 'Actinide', group: null, period: 7, electronegativity: '1.38', electronConfig: '[Rn] 5f³ 6d¹ 7s²', meltingPoint: '1132.2 °C', boilingPoint: '4131 °C', density: '19.05 g/cm³', discoveredBy: 'Martin Heinrich Klaproth (1789)', description: 'કિરણોત્સારી. પરમાણુ ઊર્જામાં ઉપયોગ.' },
];

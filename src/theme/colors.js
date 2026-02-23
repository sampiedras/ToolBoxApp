export const lightTheme = {
  // Fondos y Superficies
  background: '#FDFDFD',      // Fondo principal claro
  surface: '#FFFFFF',         // Fondo de cards y secciones
  
  // Marca y Acentos
  primary: '#ff4929',         // Rojo naranja vibrante
  primaryGlow: 'rgba(255, 73, 41, 0.12)', // Resplandor suave para sombras/foco
  
  // Textos
  textPrimary: '#120a09',     // Texto principal (Casi negro)
  textSecondary: '#6b5e5c',   // Texto secundario (Gris cálido)
  textMuted: '#A09593',       // Texto para placeholders o deshabilitado
  
  // Formulario e Inputs
  inputBackground: '#F5F2F1', // Gris muy claro para el fondo del input
  inputBorder: '#E0D8D6',     // Borde sutil
  inputBorderActive: '#ff4929', // Borde al ganar el foco
  
  // Skeletons (Estados de carga)
  skeletonBase: '#E0D8D6',
  skeletonHighlight: '#F5F2F1'
};

export const darkTheme = {
  // Fondos y Superficies
  background: '#120a09',      // Fondo oscuro profundo
  surface: '#1c1211',         // Fondo de cards (un poco más claro que el background)
  
  // Marca y Acentos
  primary: '#ff4929',         // Mismo color de marca para identidad
  primaryGlow: 'rgba(255, 73, 41, 0.4)', // Resplandor neón más intenso en modo oscuro
  
  // Textos
  textPrimary: '#FFFFFF',     // Texto principal blanco
  textSecondary: '#a19290',   // Gris cálido claro
  textMuted: '#5C504E',       // Texto oscuro para estados secundarios
  
  // Formulario e Inputs
  inputBackground: '#261b1a', // Fondo oscuro para el input
  inputBorder: '#3d2b29',     // Borde café oscuro
  inputBorderActive: '#ff4929',
  
  // Skeletons (Estados de carga)
  skeletonBase: '#261b1a',
  skeletonHighlight: '#3d2b29'
};

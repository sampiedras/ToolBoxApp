const { lightTheme, darkTheme } = require('@theme/colors');

describe('theme/colors', () => {
  describe('lightTheme', () => {
    it('tiene los campos de fondo y superficie', () => {
      expect(lightTheme.background).toBe('#FDFDFD');
      expect(lightTheme.surface).toBe('#FFFFFF');
    });
    it('tiene primary y primaryGlow', () => {
      expect(lightTheme.primary).toBe('#ff4929');
      expect(lightTheme.primaryGlow).toContain('255, 73, 41');
    });
    it('tiene textos y inputs definidos', () => {
      expect(lightTheme.textPrimary).toBeDefined();
      expect(lightTheme.textSecondary).toBeDefined();
      expect(lightTheme.inputBackground).toBeDefined();
      expect(lightTheme.inputBorderActive).toBe('#ff4929');
    });
  });

  describe('darkTheme', () => {
    it('tiene fondo oscuro', () => {
      expect(darkTheme.background).toBe('#120a09');
      expect(darkTheme.surface).toBe('#1c1211');
    });
    it('mantiene el mismo primary que light', () => {
      expect(darkTheme.primary).toBe(lightTheme.primary);
    });
    it('tiene texto claro', () => {
      expect(darkTheme.textPrimary).toBe('#FFFFFF');
    });
  });
});
